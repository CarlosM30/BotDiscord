// commands/admin/mute.js
const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mute')
        .setDescription('Silencia a un usuario en el canal de voz')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Usuario a silenciar')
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
            return interaction.reply({ content: '❌ El usuario no está conectado a ningún canal de voz.', ephemeral: true });
        }

        try {
            await voiceState.setMute(true, `Silenciado por ${interaction.user.tag}`);
            await interaction.reply(`🔇 **${user.tag}** ha sido silenciado en su canal de voz.`);
        } catch (error) {
            console.error('Error al silenciar al usuario:', error);
            await interaction.reply({ content: '❌ No se pudo silenciar al usuario. Asegúrate de que el bot tiene permisos suficientes.', ephemeral: true });
        }
    }
};
