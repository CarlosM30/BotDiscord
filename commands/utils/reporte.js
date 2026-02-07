// commands/utils/reporte.js
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
    .setName('reporte')
    .setDescription('Envía un reporte de usuario o un bug al staff')
    .addStringOption(option =>
        option.setName('tipo')
            .setDescription('¿Qué deseas reportar?')
            .setRequired(true)
            .addChoices(
                { name: 'Usuario', value: 'usuario' },
                { name: 'Bug o error técnico', value: 'bug' }
            )
    )
    .addStringOption(option =>
        option.setName('motivo')
            .setDescription('Motivo del reporte')
            .setRequired(true)
            .addChoices(
                { name: 'Lenguaje ofensivo', value: 'lenguaje' },
                { name: 'Spam', value: 'spam' },
                { name: 'Comportamiento tóxico', value: 'toxico' },
                { name: 'Contenido inapropiado', value: 'contenido' },
                { name: 'Bug o fallo técnico', value: 'bug' },
                { name: 'Otro', value: 'otro' }
            )
    )
    .addStringOption(option =>
        option.setName('detalle')
            .setDescription('Describe con más detalle el problema')
            .setRequired(true)
    )
    .addUserOption(option =>
        option.setName('usuario')
            .setDescription('Selecciona al usuario que deseas reportar (si aplica)')
            .setRequired(false)
    ),


    async execute(interaction) {
        const tipo = interaction.options.getString('tipo');
        const usuarioReportado = interaction.options.getUser('usuario');
        const motivo = interaction.options.getString('motivo');
        const detalle = interaction.options.getString('detalle');

        // 🛠️ Reemplaza por el canal real donde llegan los reportes
        const canalReportes = interaction.guild.channels.cache.get('1391592509792059494');

        if (!canalReportes || !canalReportes.isTextBased()) {
            return await interaction.reply({ content: '❌ No se encontró el canal de reportes.', ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setTitle('📢 Nuevo reporte')
            .setColor('Red')
            .addFields(
                { name: 'Tipo de reporte', value: tipo === 'usuario' ? '👤 Usuario' : '🐞 Bug', inline: true },
                { name: 'Motivo', value: motivo.replace(/^\w/, c => c.toUpperCase()), inline: true },
                { name: 'Detalles', value: detalle }
            )
            .setFooter({ text: `Enviado por ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() })
            .setTimestamp();

        if (tipo === 'usuario' && usuarioReportado) {
            embed.addFields({ name: 'Usuario reportado', value: `${usuarioReportado.tag} (${usuarioReportado.id})` });
        }

        await canalReportes.send({ embeds: [embed] });

        await interaction.reply({ content: '✅ Tu reporte ha sido enviado al staff.', ephemeral: true });
    }
};
