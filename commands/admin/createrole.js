// commands/admin/createrole.js
const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('createrole')
        .setDescription('Crea un nuevo rol en el servidor')
        .addStringOption(option =>
            option.setName('nombre')
                .setDescription('Nombre del nuevo rol')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('color')
                .setDescription('Color del rol (en inglés, ej: BLUE, RED, GREEN)')
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),

    async execute(interaction) {
        const roleName = interaction.options.getString('nombre');
        const roleColor = interaction.options.getString('color') || 'Blue';

        try {
            const newRole = await interaction.guild.roles.create({
                name: roleName,
                color: roleColor.toUpperCase(),
                permissions: []
            });

            return interaction.reply(`✅ Rol **${newRole.name}** creado exitosamente con color **${roleColor.toUpperCase()}**.`);
        } catch (error) {
            console.error('Error al crear el rol:', error);
            return interaction.reply({ content: '❌ Hubo un error al intentar crear el rol.', ephemeral: true });
        }
    }
};
