// commands/admin/alerta.js
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('alerta')
        .setDescription('Envía un mensaje de alerta con un cuadro de texto')
        .addStringOption(option =>
            option.setName('texto')
                .setDescription('Texto de la alerta')
                .setRequired(true)
        ),

    async execute(interaction) {
        const textToRepeat = interaction.options.getString('texto');

        const alertaEmbed = new EmbedBuilder()
            .setColor(0xFF0000) // Rojo para alerta
            .setTitle('⚠️ ¡Alerta!')
            .setDescription(textToRepeat)
            .setFooter({
                text: `Solicitado por ${interaction.user.username}`,
                iconURL: interaction.user.displayAvatarURL()
            })
            .setTimestamp();

        await interaction.reply({
            content: '@everyone', // 👈 Aquí etiquetas a todos
            embeds: [alertaEmbed],
            allowedMentions: { parse: ['everyone'] } // 👈 Asegura que se permita la mención
        });
    }
};
