// commands/admin/ban.js
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Banea a un usuario del servidor')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario que quieres banear')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('razon')
                .setDescription('La razón del baneo')
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

    async execute(interaction) {
        const user = interaction.options.getUser('usuario');
        const reason = interaction.options.getString('razon') || 'Sin razón especificada';

        const member = interaction.guild.members.cache.get(user.id);
        if (!member) {
            return interaction.reply({ content: '❌ El usuario no está en este servidor.', ephemeral: true });
        }

        try {
            await member.ban({ reason });
            return interaction.reply(`🚫 **${user.tag}** ha sido baneado del servidor.\n📝 Razón: ${reason}`);
        } catch (error) {
            console.error('Error al banear:', error);
            return interaction.reply({ content: '❌ Hubo un error al intentar banear al usuario.', ephemeral: true });
        }
    }
};
