const fs = require('fs');

const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('варн')
        .setDescription('Выдать предупреждение')
        .addUserOption(option =>
            option
                .setName('пользователь')
                .setDescription('Кому выдать варн')
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName('причина')
                .setDescription('Причина варна')
                .setRequired(true)
        ),

    async execute(interaction) {

        const target =
            interaction.options.getUser('пользователь');

        const reason =
            interaction.options.getString('причина');

const warnings =
JSON.parse(
fs.readFileSync(
'./warnings.json',
'utf8'
)
);

if (!warnings[target.id]) {
    warnings[target.id] = 0;
}

warnings[target.id]++;

const warnCount =
warnings[target.id];

fs.writeFileSync(
'./warnings.json',
JSON.stringify(
warnings,
null,
2
)
);

        const warnChannel =
            interaction.guild.channels.cache.get(
                '1521507537654906930'
            );

        const embed =
            new EmbedBuilder()
                .setColor('#ED4245')
                .setTitle('⚠️ Выговор от куратора')
                .setDescription(
`**Пользователь:** ${target}

**Количество выговоров:** ${warnCount}/3

**Срок выговора:** 30 дней

**Причина:** ${reason}

**Выдал:** ${interaction.user}`
                )
                .setTimestamp();

        if (warnChannel) {
            await warnChannel.send({
                embeds: [embed]
            });
        }

        try {
            await target.send({
                embeds: [embed]
            });
        } catch {}

if (warnCount >= 3) {

    await interaction.guild.members.ban(
        target.id,
        {
            reason:
            'Достигнут лимит выговоров (3/3)'
        }
    );

    await warnChannel.send(
        `🔨 ${target.tag} автоматически заблокирован (3/3 выговоров)`
    );
}

        await interaction.reply({
            content:
                `✅ Варн выдан пользователю ${target}`,
            ephemeral: true
        });
    }
};