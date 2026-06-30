const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('пинг')
        .setDescription('Показывает задержку бота'),

    async execute(interaction) {
        await interaction.reply('🏓 Понг!');
    }
};


module.exports = {
    citizenRole: '1521502853674434740',
    logsChannel: '1521505998332891156',
    suggestionsChannel: '1521508384141213796',
    curatorRole: '1521512834255814777',
moderatorRole: '1521520067567681639',
administratorRole: '1521520216851353742',
mutedRole: '1521519906137313392',

    serverInfo: {
        ip: 'skyline.aternos.me',
        version: '1.16.5'
    }
};

