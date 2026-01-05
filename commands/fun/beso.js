// commands/fun/beso.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('beso')
        .setDescription('Da un beso a un usuario o haz que dos usuarios se besen')
        .addUserOption(option =>
            option.setName('usuario1')
                .setDescription('Persona que da o recibe el beso')
                .setRequired(true)
        )
        .addUserOption(option =>
            option.setName('usuario2')
                .setDescription('Segundo usuario que participa en el beso (opcional)')
                .setRequired(false)
        ),

    async execute(interaction) {
        const usuario1 = interaction.options.getUser('usuario1');
        const usuario2 = interaction.options.getUser('usuario2');

        const kissGifs = [
            "https://media.giphy.com/media/FqBTvSNjNzeZG/giphy.gif",
            "https://media.giphy.com/media/bGm9FuBCGg4SY/giphy.gif",
            "https://media.giphy.com/media/nyGFcsP0kAobm/giphy.gif",
            "https://media.giphy.com/media/wOtkVwroA6yzK/giphy.gif",
            "https://media.giphy.com/media/eWJAotWFRkLkW2XYld/giphy.gif",
            "https://media.giphy.com/media/ET7y3ktpBxlZ8lR3TW/giphy.gif",
            "https://media.giphy.com/media/KS6EoHDsbHb1wrJGJB/giphy.gif",
            "https://media.giphy.com/media/jR22gdcPiOLaE/giphy.gif"
        ];

        const randomGif = kissGifs[Math.floor(Math.random() * kissGifs.length)];

        if (usuario2) {
            await interaction.reply({
                content: `💋 ${usuario1} y ${usuario2} se dieron un beso.`,
                files: [randomGif]
            });
        } else {
            await interaction.reply({
                content: `💋 ${interaction.user} le dio un beso a ${usuario1}.`,
                files: [randomGif]
            });
        }
    }
};
