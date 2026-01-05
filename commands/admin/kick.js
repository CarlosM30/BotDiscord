// commands/admin/kick.js
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Expulsa a un usuario del servidor')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Usuario a expulsar')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('razon')
                .setDescription('Razón de la expulsión')
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

    async execute(interaction) {
        const user = interaction.options.getUser('usuario');
        const reason = interaction.options.getString('razon') || 'Sin razón especificada';
        const member = interaction.guild.members.cache.get(user.id);

        if (!member) {
            return interaction.reply({ content: '❌ El usuario no está en este servidor.', ephemeral: true });
        }

        try {
            await member.kick(reason);
            await interaction.reply(`👢 **${user.tag}** ha sido expulsado del servidor.\n📝 Razón: ${reason}`);
        } catch (error) {
            console.error('Error al expulsar:', error);
            await interaction.reply({ content: '❌ Hubo un error al intentar expulsar al usuario.', ephemeral: true });
        }
    }
};
