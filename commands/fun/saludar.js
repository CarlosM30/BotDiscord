// commands/fun/saludar.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('saludar')
        .setDescription('Saluda a un usuario o a todos con un GIF')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario a quien quieres saludar')
                .setRequired(false)
        ),

    async execute(interaction) {
        const userToGreet = interaction.options.getUser('usuario');

        const gifs = [
            "https://media1.tenor.com/m/FJzcVnWgHjgAAAAC/wave.gif",
            "https://media1.tenor.com/m/vNapCUP0d3oAAAAC/pjsk-pjsk-anime.gif",
            "https://media1.tenor.com/m/kSnQFkbEzj8AAAAC/anime-bluespringride.gif",
            "https://media1.tenor.com/m/63f1FDKJdDYAAAAC/anime-girl.gif",
            "https://media1.tenor.com/m/_g11bRHLxxAAAAAd/anime-anime-girl.gif"
        ];

        const randomGif = gifs[Math.floor(Math.random() * gifs.length)];

        const content = userToGreet
            ? `¡Hola ${userToGreet.username}! ¿Cómo estás? 👋`
            : '¡Hola a todos! ¡Espero que estén pasando un excelente día! 👋';

        await interaction.reply({
            content,
            files: [randomGif],
        });
    }
};