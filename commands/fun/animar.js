// commands/fun/animar.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('animar')
        .setDescription('Envía un mensaje de ánimo a uno o dos usuarios')
        .addUserOption(option =>
            option.setName('usuario1')
                .setDescription('Usuario que recibirá ánimo')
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

        const cheerGifs = [
            "https://media1.tenor.com/m/WtzHpqklEiIAAAAC/anime-excited.gif",
            "https://media1.tenor.com/m/iRkL6OMGhU4AAAAC/alarm.gif",
            "https://media1.tenor.com/m/iO6-5NqMkAYAAAAd/belphie-belphegor.gif",
            "https://media.tenor.com/sAV2xw72xGwAAAAi/pat.gif",
            "https://media1.tenor.com/m/9l5X-BZj7RwAAAAC/peke-yutori-peke.gif"
        ];

        const selectedGif = cheerGifs[Math.floor(Math.random() * cheerGifs.length)];

        if (usuario2) {
            await interaction.reply({
                content: `🙌 ${usuario1} le da ánimo a ${usuario2}: "¡Tú puedes! 💪"`,
                files: [selectedGif]
            });
        } else {
            await interaction.reply({
                content: `💪 ${interaction.user} le da ánimo a ${usuario1}`,
                files: [selectedGif]
            });
        }
    }
};
