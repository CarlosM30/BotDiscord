// commands/fun/invocar.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('invocar')
        .setDescription('Invoca a un usuario con un GIF épico o cómico')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Usuario a invocar')
                .setRequired(true)
        ),

    async execute(interaction) {
        const usuario = interaction.options.getUser('usuario');

        const summonGifs = [
            "https://media1.tenor.com/m/oA5pn6dPc8EAAAAC/dmc5-vergil.gif",
            "https://media1.tenor.com/m/XeUME7gSfacAAAAC/doctor-strange-the-ancient-one.gif",
            "https://media1.tenor.com/m/f1p4OCRWRF8AAAAd/asuka-tanaka-hibike-euphonium.gif",
            "https://media1.tenor.com/m/11-41WkNb4kAAAAC/demon-city-shinjuku-anime.gif"
        ];

        const randomGif = summonGifs[Math.floor(Math.random() * summonGifs.length)];

        await interaction.reply({
            content: `🧙‍♂️ ${interaction.user} ha invocado a ${usuario} desde otra dimensión! ✨`,
            files: [randomGif]
        });
    }
};
