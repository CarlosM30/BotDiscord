const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'alerta',
    description: 'Envía un mensaje de alerta con un cuadro de texto',
    run: async (message, args) => {
        // Mensaje de alerta
        const alertaEmbed = new EmbedBuilder()
            .setColor(0xFF0000) // Rojo para alerta
            .setTitle('⚠️ ¡Alerta!')
            .setDescription('Este es un mensaje de advertencia importante.')
            .setFooter({ text: `Solicitado por ${message.author.username}`, iconURL: message.author.displayAvatarURL() })
            .setTimestamp();

        // Enviar el mensaje embed
        await message.channel.send({ embeds: [alertaEmbed] });
    }
};
