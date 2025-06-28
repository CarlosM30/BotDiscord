const path = require('path');

module.exports = {
    name: 'diag',
    description: 'Diagnostica a un usuario',
    run: async (message, args) => {
        const userToHug = message.mentions.users.first();
        const imagePath = path.join(__dirname, '..', 'imagenes', 'diagnosticoc.jpg'); // Ruta de la imagen

        if (!userToHug) {
            return message.reply("¡Debes mencionar a alguien para darle un abrazo!");
        }

        // Elimina el mensaje original del comando
        await message.delete();

        // Enviar la imagen junto con un mensaje de abrazo
        message.channel.send({
            content: `¡${message.author} Te diagnostica con gay ${userToHug}! 🤗`,
            files: [imagePath], // Enviar la imagen
        });
    }
};

