// commands/utils/sugerencia.js
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('sugerencia')
        .setDescription('Envía una sugerencia al canal de sugerencias')
        .addStringOption(option =>
            option.setName('contenido')
                .setDescription('Escribe tu sugerencia')
                .setRequired(true)
        ),

    async execute(interaction) {
        const contenido = interaction.options.getString('contenido');

        // 🔧 Reemplaza este ID por el de tu canal real de sugerencias
        const canalSugerencias = interaction.guild.channels.cache.get('1391592376287629473');

        if (!canalSugerencias || !canalSugerencias.isTextBased()) {
            return await interaction.reply({ content: '❌ No se encontró el canal de sugerencias.', ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setTitle('📬 Nueva sugerencia')
            .setDescription(contenido)
            .setColor('Yellow')
            .setFooter({ text: `Enviado por ${interaction.user.tag}`, iconURL: interaction.user.displayAvatarURL() })
            .setTimestamp();

        const mensaje = await canalSugerencias.send({ embeds: [embed] });

        // ✅ Añadir reacciones automáticamente
        try {
            await mensaje.react('👍');
            await mensaje.react('👎');
        } catch (err) {
            console.error('Error al agregar reacciones:', err);
        }

        await interaction.reply({ content: '✅ Tu sugerencia ha sido enviada.', ephemeral: true });
    }
};
