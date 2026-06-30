const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('пинг')
        .setDescription('Показывает задержку бота'),

    async execute(interaction) {
        await interaction.reply(
            `🏓 Понг! ${interaction.client.ws.ping}ms`
        );
    }
};