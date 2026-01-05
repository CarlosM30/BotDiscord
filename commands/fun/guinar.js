// commands/fun/guiñar.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('guiñar')
        .setDescription('Envía un guiño a uno o dos usuarios')
        .addUserOption(option =>
            option.setName('usuario1')
                .setDescription('Usuario que guiña o recibe el guiño')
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

        const winkGifs = [
            "https://media1.tenor.com/m/P7hCyZlzDH4AAAAd/wink-anime.gif",
            "https://media1.tenor.com/m/Cjw0fXX7LwwAAAAC/kushima-kamome.gif",
            "https://media1.tenor.com/m/QBBvCPUGsckAAAAC/anime-wink-wink.gif",
            "https://media.tenor.com/EcoHisMzZGcAAAAM/starful.gif",
            "https://media1.tenor.com/m/-5AUG9ixQZgAAAAC/anime-girl.gif"
        ];

        const randomGif = winkGifs[Math.floor(Math.random() * winkGifs.length)];

        if (usuario2) {
            await interaction.reply({
                content: `😉 ${usuario1} le guiña un ojo a ${usuario2}`,
                files: [randomGif]
            });
        } else {
            await interaction.reply({
                content: `😉 ${interaction.user} le guiña un ojo a ${usuario1}`,
                files: [randomGif]
            });
        }
    }
};
