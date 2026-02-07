// commands/admin/lock.js
const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('lock')
        .setDescription('🔒 Bloquea el canal actual, impidiendo que los miembros envíen mensajes.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

    async execute(interaction) {
        // El canal donde se usó el comando
        const channel = interaction.channel;
        // El rol @everyone del servidor
        const everyoneRole = interaction.guild.roles.everyone;

        // 1. Verificación de permisos (aunque ya está en setDefaultMemberPermissions, es una buena práctica)
        if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return await interaction.reply({ 
                content: '❌ No tienes permiso para gestionar canales.', 
                ephemeral: true 
            });
        }

        try {
            // ✅ ¡AQUÍ ESTÁ LA MAGIA! Aplazamos la respuesta.
            // Esto muestra el mensaje "El bot está pensando..."
            await interaction.deferReply();

            // 2. Lógica para bloquear el canal
            await channel.permissionOverwrites.edit(everyoneRole, {
                SendMessages: false,
            });

            const lockEmbed = new EmbedBuilder()
                .setColor('Red')
                .setTitle('🔒 Canal Bloqueado')
                .setDescription(`Este canal ha sido bloqueado por **${interaction.user.tag}**. Nadie más podrá enviar mensajes hasta que sea desbloqueado.`)
                .setTimestamp();

            // ✅ Usamos followUp para enviar la respuesta final después de aplazar.
            await interaction.followUp({ embeds: [lockEmbed] });

        } catch (error) {
            console.error('Error al bloquear el canal:', error);
            // Si ya hemos aplazado, usamos followUp también para el mensaje de error.
            await interaction.followUp({ 
                content: '❌ Hubo un error al intentar bloquear este canal.', 
                ephemeral: true 
            });
        }
    }
};