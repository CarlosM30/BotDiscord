// commands/fun/decision.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('decision')
        .setDescription('Responde una pregunta con sí o no')
        .addStringOption(option =>
            option.setName('pregunta')
                .setDescription('Tu pregunta')
                .setRequired(true)
        ),

    async execute(interaction) {
        const pregunta = interaction.options.getString('pregunta');
        const respuesta = Math.random() < 0.5 ? 'Sí' : 'No';

        await interaction.reply(`🎲 Pregunta: **${pregunta}**\nRespuesta: **${respuesta}**`);
    }
};
