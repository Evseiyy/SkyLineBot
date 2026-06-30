const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

const config = require('../config');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('сервер')
        .setDescription('Информация о Minecraft сервере'),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setTitle('🏙️ SkyLine Community')
            .setDescription(
`📡 IP: ${config.serverInfo.ip}

📦 Версия: ${config.serverInfo.version}

🟢 Статус: Онлайн`
            )
            .setColor('#3498DB')
            .setTimestamp();

        await interaction.reply({
            embeds: [embed]
        });
    }
};