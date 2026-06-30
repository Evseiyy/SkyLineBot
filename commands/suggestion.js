const {
    SlashCommandBuilder,
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('предложение')
        .setDescription('Отправить предложение администрации'),

    async execute(interaction) {

if (
    interaction.channel.id !==
    '1521504344489328834'
) {
    return interaction.reply({
        content:
            '❌ Используйте команду только в канале #предложения',
        ephemeral: true
    });
}
        const modal = new ModalBuilder()
            .setCustomId('suggestionModal')
            .setTitle('Новое предложение');

        const title = new TextInputBuilder()
            .setCustomId('title')
            .setLabel('Название предложения')
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        const description = new TextInputBuilder()
            .setCustomId('description')
            .setLabel('Описание')
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        const benefit = new TextInputBuilder()
            .setCustomId('benefit')
            .setLabel('Какую пользу принесёт?')
            .setStyle(TextInputStyle.Paragraph)
            .setRequired(true);

        modal.addComponents(
            new ActionRowBuilder().addComponents(title),
            new ActionRowBuilder().addComponents(description),
            new ActionRowBuilder().addComponents(benefit)
        );

        await interaction.showModal(modal);
    }
};