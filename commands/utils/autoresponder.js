const { SlashCommandBuilder } = require('discord.js');
const autoresponderState = require('../../autoresponderState');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('autoresponder')
        .setDescription('Activa o desactiva la respuesta automática a tus menciones.')
        .addStringOption(option =>
            option.setName('estado')
                .setDescription('Activar o desactivar autorespuesta')
                .setRequired(true)
                .addChoices(
                    { name: 'Activar', value: 'on' },
                    { name: 'Desactivar', value: 'off' },
                )
        ),

    async execute(interaction) {
        const userId = interaction.user.id;
        const action = interaction.options.getString('estado');

        autoresponderState[userId] = action === 'on';

        await interaction.reply({
            content: `🔧 Autorespuesta ${action === 'on' ? 'ACTIVADA' : 'DESACTIVADA'} para ti.`,
            ephemeral: true,
        });
    },
};
