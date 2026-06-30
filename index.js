require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    EmbedBuilder
} = require('discord.js');

const config = require('./config');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

const fs = require('fs');

client.commands = new Map();

const commandFiles = fs
    .readdirSync('./commands')
    .filter(file => file.endsWith('.js'));

for (const file of commandFiles) {

    const command = require(`./commands/${file}`);

    client.commands.set(
        command.data.name,
        command
    );
}

client.once('clientReady', () => {
    console.log(`✅ Бот запущен: ${client.user.tag}`);
});

// Выдача роли + ЛС
client.on('guildMemberAdd', async member => {
    try {

        const role = member.guild.roles.cache.get(config.citizenRole);

        if (role) {
            await member.roles.add(role);
        }

        await member.send({
    embeds: [
        new EmbedBuilder()
            .setTitle('🏙️ Добро пожаловать в SkyLine Community')
            .setDescription(
`Мы рады видеть вас на нашем сервере!

📜 Ознакомьтесь с правилами.
🏙️ Вам автоматически выдана роль **Гражданин**.

Желаем приятного общения и хорошей игры!`
            )
            .setColor('#3498DB')
    ]
});

        const logs = member.guild.channels.cache.get(config.logsChannel);

        if (logs) {
            logs.send({
    embeds: [
        new EmbedBuilder()
            .setTitle('📥 Новый участник')
            .setDescription(
`**Пользователь:** ${member.user}
**Тег:** ${member.user.tag}
**ID:** ${member.id}`
            )
            .setColor('#57F287')
            .setTimestamp()
    ]
});
        }

    } catch(err) {
        console.log(err);
    }
});

// Выход
client.on('guildMemberRemove', async member => {

    const logs = member.guild.channels.cache.get(config.logsChannel);

    if(logs) {
        logs.send({
    embeds: [
        new EmbedBuilder()
            .setTitle('📤 Участник покинул сервер')
            .setDescription(
`**Пользователь:** ${member.user.tag}
**ID:** ${member.id}`
            )
            .setColor('#ED4245')
            .setTimestamp()
    ]
});
    }
});

client.on('interactionCreate', async interaction => {

    const {
        ActionRowBuilder,
        ButtonBuilder,
        ButtonStyle
    } = require('discord.js');

    // Форма предложения
    if (interaction.isModalSubmit()) {

        if (interaction.customId === 'suggestionModal') {

            const title =
                interaction.fields.getTextInputValue('title');

            const description =
                interaction.fields.getTextInputValue('description');

            const benefit =
                interaction.fields.getTextInputValue('benefit');

            const channel =
                interaction.guild.channels.cache.get(
                    config.suggestionsChannel
                );

            const buttons =
                new ActionRowBuilder()
                    .addComponents(
                        new ButtonBuilder()
                            .setCustomId('acceptSuggestion')
                            .setLabel('Принять')
                            .setStyle(ButtonStyle.Success),

                        new ButtonBuilder()
                            .setCustomId('denySuggestion')
                            .setLabel('Отклонить')
                            .setStyle(ButtonStyle.Danger)
                    );

            await channel.send({
                embeds: [{
                    title: '💡 Новое предложение',
                    description:
`👤 Автор: ${interaction.user}

📌 Название:
${title}

📝 Описание:
${description}

📈 Польза:
${benefit}

📊 Статус: ⏳ На рассмотрении`,
                    color: 0x3498DB
                }],
                components: [buttons]
            });

            return interaction.reply({
                content: '✅ Ваше предложение успешно отправлено.',
                ephemeral: true
            });
        }
    }

    // Кнопки
    if (interaction.isButton()) {

        const curatorRole = config.curatorRole;

        if (!interaction.member.roles.cache.has(curatorRole)) {
            return interaction.reply({
                content: '❌ Недостаточно прав.',
                ephemeral: true
            });
        }

        const embed = interaction.message.embeds[0];

        let status;

        if (interaction.customId === 'acceptSuggestion')
            status = '✅ Принято';

        if (interaction.customId === 'denySuggestion')
            status = '❌ Отклонено';

        const newDescription = embed.description.replace(
            '📊 Статус: ⏳ На рассмотрении',
            `📊 Статус: ${status}`
        );

        await interaction.message.edit({
            embeds: [{
                title: embed.title,
                description: newDescription,
                color: interaction.customId === 'acceptSuggestion'
                    ? 0x57F287
                    : 0xED4245
            }],
            components: []
        });

        return interaction.reply({
            content: `Предложение: ${status}`,
            ephemeral: true
        });
    }

    // Slash команды
    if (!interaction.isChatInputCommand())
        return;

    const command = client.commands.get(interaction.commandName);

    if (!command)
        return;

    try {
        await command.execute(interaction);
    } catch (error) {

        console.error(error);

        await interaction.reply({
            content: '❌ Ошибка выполнения команды',
            ephemeral: true
        });
    }
});

client.login(process.env.TOKEN);