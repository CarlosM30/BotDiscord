// commands/admin/undeafen.js
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('undeafen')
        .setDescription('Desensordece a un usuario en un canal de voz')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario que deseas desensordecer')
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

    async execute(interaction) {
        const user = interaction.options.getUser('usuario');
        const member = interaction.guild.members.cache.get(user.id);

        if (!member) {
            return interaction.reply({ content: '❌ El usuario no está en este servidor.', ephemeral: true });
        }

        const voiceState = member.voice;
        if (!voiceState || !voiceState.channel) {
            return interaction.reply({ content: '❌ El usuario no está conectado a un canal de voz.', ephemeral: true });
        }

        try {
            await voiceState.setDeaf(false, `Desensordecido por ${interaction.user.tag}`);
            await interaction.reply(`🔊 **${user.tag}** ha sido desensordecido en su canal de voz.`);
        } catch (error) {
            console.error('Error al desensordecer al usuario:', error);
            await interaction.reply({ content: '❌ No se pudo desensordecer al usuario. Verifica que el bot tenga permisos.', ephemeral: true });
        }
    }
};
