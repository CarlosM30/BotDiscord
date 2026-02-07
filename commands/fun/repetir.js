// commands/fun/repetir.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('repetir')
        .setDescription('Repite el mensaje que escribas.')
        .addStringOption(option =>
            option.setName('texto')
                .setDescription('El mensaje que quieres que repita el bot')
                .setRequired(true)
        ),

    async execute(interaction) {
        const textToRepeat = interaction.options.getString('texto');

        await interaction.reply({
            content: `📝 ${textToRepeat}`,
        });
    }
};
