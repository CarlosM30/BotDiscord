// commands/fun/bofetada.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('spanking')
        .setDescription('Da una spanking a un usuario o haz que un usuario se la dé a otro')
        .addUserOption(option =>
            option.setName('usuario1')
                .setDescription('Usuario que da o recibe la spanking')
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
            "https://media1.tenor.com/m/Sp7yE5UzqFMAAAAC/spank-slap.gif",
            "https://media.tenor.com/Ika6v7pXO6wAAAAi/kafka-spank.gif"
        ];

        const randomGif = slapGifs[Math.floor(Math.random() * slapGifs.length)];

        if (usuario2) {
            await interaction.reply({
                content: `👋 ${usuario1} le dio una spanking a ${usuario2}!`,
                files: [randomGif]
            });
        } else {
            await interaction.reply({
                content: `👋 ${interaction.user} le dio una spanking a ${usuario1}!`,
                files: [randomGif]
            });
        }
    }
};
