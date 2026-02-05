// commands/admin/unlock.js
const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unlock')
        .setDescription('🔓 Desbloquea el canal actual, permitiendo que los miembros envíen mensajes.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

    async execute(interaction) {
        const channel = interaction.channel;
        const everyoneRole = interaction.guild.roles.everyone;

        if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
            return await interaction.reply({ 
                content: '❌ No tienes permiso para gestionar canales.', 
                ephemeral: true 
            });
        }

        try {
            // ✅ Aplazamos la respuesta aquí también.
            await interaction.deferReply();

            // Lógica para desbloquear el canal
            await channel.permissionOverwrites.edit(everyoneRole, {
                SendMessages: null, 
            });

            const unlockEmbed = new EmbedBuilder()
                .setColor('Green')
                .setTitle('🔓 Canal Desbloqueado')
                .setDescription(`Este canal ha sido desbloqueado por **${interaction.user.tag}**. Ya se pueden enviar mensajes de nuevo.`)
                .setTimestamp();

            // ✅ Usamos followUp para la respuesta final.
            await interaction.followUp({ embeds: [unlockEmbed] });

        } catch (error) {
            console.error('Error al desbloquear el canal:', error);
            await interaction.followUp({ 
                content: '❌ Hubo un error al intentar desbloquear este canal.', 
                ephemeral: true 
            });
        }
    }
};