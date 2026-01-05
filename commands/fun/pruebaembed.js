const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('pruebaembed')
        .setDescription('Envía un embed de prueba para stream'),

    async execute(interaction) {
        const streamEmbed = new EmbedBuilder()
            .setColor('#9146FF')
            .setTitle(`${interaction.user.tag} está en vivo! 🎥`)
            .setDescription(`Está transmitiendo: **Ejemplo de stream**`)
            .setURL('https://twitch.tv/ejemplo')
            .setThumbnail(interaction.user.displayAvatarURL())
            .setTimestamp();

        await interaction.reply({ embeds: [streamEmbed] });
    },
};