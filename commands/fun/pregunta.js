// commands/fun/pregunta.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('pregunta')
        .setDescription('Responde una pregunta con "Verdadero" o "Falso"')
        .addStringOption(option =>
            option.setName('texto')
                .setDescription('La pregunta que quieres hacer')
                .setRequired(true)
        ),

    async execute(interaction) {
        const pregunta = interaction.options.getString('texto');
        const respuesta = Math.random() < 0.5 ? 'Verdadero' : 'Falso';

        await interaction.reply(`🎲 Pregunta: **${pregunta}**\nRespuesta: **${respuesta}**`);
    }
};
