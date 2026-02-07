// commands/utils/rolinfo.js
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rolinfo')
        .setDescription('Muestra información de un rol')
        .addRoleOption(option =>
            option.setName('rol')
                .setDescription('El rol del que quieres información')
                .setRequired(true)
        ),

    async execute(interaction) {
        const role = interaction.options.getRole('rol');

        const embed = new EmbedBuilder()
            .setTitle(`📎 Información del rol: ${role.name}`)
            .setColor(role.color || 'Grey')
            .addFields(
                { name: '🆔 ID', value: role.id, inline: true },
                { name: '🟡 Color', value: role.hexColor, inline: true },
                { name: '👤 Miembros', value: `${role.members.size}`, inline: true },
                { name: '📆 Creado', value: `<t:${Math.floor(role.createdTimestamp / 1000)}:R>`, inline: true },
                { name: '🚩 Mencionable', value: role.mentionable ? 'Sí' : 'No', inline: true },
                { name: '📌 Posición', value: `${role.position}`, inline: true }
            );

        await interaction.reply({ embeds: [embed] });
    }
};
