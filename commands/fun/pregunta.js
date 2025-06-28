module.exports = {
    name: 'pregunta',
    description: 'Contesta verdadero o falso a una pregunta',
    run: async (message, args) => {
        const question = args.join(" "); // Obtener la pregunta después del comando
        const trueOrFalse = Math.random() < 0.5 ? "Verdadero" : "Falso"; // Generar probabilidad (50% para cada opción)

        if (!question) {
            return message.reply("¡Debes hacer una pregunta!");
        }

        // Eliminar el mensaje original del comando
        await message.delete();

        // Responder con "Verdadero" o "Falso"
        message.channel.send(`Pregunta: **${question}**\nRespuesta: **${trueOrFalse}** 🎲`);
    }
};
