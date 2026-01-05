// commands/admin/move.js
const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('move')
        .setDescription('Mueve a un usuario a otro canal de voz')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario que deseas mover')
                .setRequired(true)
        )
        .addChannelOption(option =>
            option.setName('canal')
                .setDescription('El canal de voz de destino')
                .setRequired(true)
                .addChannelTypes(ChannelType.GuildVoice)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.MoveMembers),

    async execute(interaction) {
        const user = interaction.options.getUser('usuario');
        const targetChannel = interaction.options.getChannel('canal');

        if (targetChannel.type !== ChannelType.GuildVoice) {
            return interaction.reply({ content: '❌ El canal especificado no es un canal de voz.', ephemeral: true });
        }

        const member = interaction.guild.members.cache.get(user.id);
        if (!member) {
            return interaction.reply({ content: '❌ El usuario no está en este servidor.', ephemeral: true });
        }

        const voiceState = member.voice;
        if (!voiceState || !voiceState.channel) {
            return interaction.reply({ content: '❌ El usuario no está conectado a ningún canal de voz.', ephemeral: true });
        }

        try {
            await voiceState.setChannel(targetChannel, `Movido por ${interaction.user.tag}`);
            await interaction.reply(`🔀 **${user.tag}** ha sido movido a **${targetChannel.name}**.`);
        } catch (error) {
            console.error('Error al mover al usuario:', error);
            await interaction.reply({ content: '❌ No se pudo mover al usuario. Verifica que el bot tenga permisos suficientes.', ephemeral: true });
        }
    }
};
