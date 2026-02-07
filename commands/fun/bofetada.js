// commands/fun/bofetada.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('bofetada')
        .setDescription('Da una bofetada a un usuario o haz que un usuario se la dé a otro')
        .addUserOption(option =>
            option.setName('usuario1')
                .setDescription('Usuario que da o recibe la bofetada')
                .setRequired(true)
        )
        .addUserOption(option =>
            option.setName('usuario2')
                .setDescription('Segundo usuario (opcional)')
                .setRequired(false)
        ),

    async execute(interaction) {
        const usuario1 = interaction.options.getUser('usuario1');
        const usuario2 = interaction.options.getUser('usuario2');

        const slapGifs = [
            "https://media1.tenor.com/m/XiYuU9h44-AAAAAC/anime-slap-mad.gif",
            "https://media.giphy.com/media/jLeyZWgtwgr2U/giphy.gif",
            "https://media.giphy.com/media/Zau0yrl17uzdK/giphy.gif",
            "https://media.giphy.com/media/RXGNsyRb1hDJm/giphy.gif",
            "https://media1.tenor.com/m/5jBuDXkDsjYAAAAC/slap.gif",
            "https://media1.tenor.com/m/8SoReGELlnAAAAAC/anime-girl-slap.gif"
        ];

        const randomGif = slapGifs[Math.floor(Math.random() * slapGifs.length)];

        if (usuario2) {
            await interaction.reply({
                content: `👋 ${usuario1} le dio una bofetada a ${usuario2}!`,
                files: [randomGif]
            });
        } else {
            await interaction.reply({
                content: `👋 ${interaction.user} le dio una bofetada a ${usuario1}!`,
                files: [randomGif]
            });
        }
    }
};
