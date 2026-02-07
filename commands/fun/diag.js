// commands/fun/diag.js
const { SlashCommandBuilder } = require('discord.js');
const path = require('path');
const { AttachmentBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('diag')
        .setDescription('Diagnostica a un usuario (humor)')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario a diagnosticar')
                .setRequired(true)
        ),

    async execute(interaction) {
        const user = interaction.options.getUser('usuario');
        const imagePath = path.join(__dirname, '..', '..', 'imagenes', 'diagnosticoc.jpg');

        const image = new AttachmentBuilder(imagePath);

        await interaction.reply({
            content: `🧠 ¡${interaction.user} te diagnostica con gay, ${user}!`,
            files: [image]
        });
    }
};
