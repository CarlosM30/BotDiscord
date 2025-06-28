module.exports = {
    name: 'bofetada',
    description: 'Dar una bofetada a un usuario o hacer que un usuario le dé una bofetada a otro',
    run: async (message, args) => {
        const usersToSlap = message.mentions.users;

        // Verificar si se mencionaron dos usuarios
        if (usersToSlap.size === 2) {
            const usersArray = Array.from(usersToSlap.values());
            const slapper = usersArray[0];  // El usuario que da la bofetada
            const slapped = usersArray[1];  // El usuario que recibe la bofetada

            // Lista de URLs de GIFs de bofetadas
            const slapGifs = [
                "https://media.giphy.com/media/Gf3fU0qPtI6uk/giphy.gif",   // GIF 1
                "https://media.giphy.com/media/jLeyZWgtwgr2U/giphy.gif",   // GIF 2
                "https://media.giphy.com/media/Zau0yrl17uzdK/giphy.gif",   // GIF 3
                "https://media.giphy.com/media/RXGNsyRb1hDJm/giphy.gif",   // GIF 4
                "https://media.giphy.com/media/mEtSQlxqBtWWA/giphy.gif"    // GIF 5
            ];

            // Seleccionar un GIF al azar
            const randomGif = slapGifs[Math.floor(Math.random() * slapGifs.length)];

            // Enviar el mensaje con el GIF
            await message.channel.send({
                content: `${slapper} le dio una bofetada a ${slapped}! 👋`,
                files: [randomGif],
            });
        } else if (usersToSlap.size === 1) {
            // Caso en que se menciona solo un usuario
            const userToSlap = usersToSlap.first();

            // Lista de URLs de GIFs de bofetadas
            const slapGifs = [
                "https://media.giphy.com/media/Gf3fU0qPtI6uk/giphy.gif",   // GIF 1
                "https://media.giphy.com/media/jLeyZWgtwgr2U/giphy.gif",   // GIF 2
                "https://media.giphy.com/media/Zau0yrl17uzdK/giphy.gif",   // GIF 3
                "https://media.giphy.com/media/RXGNsyRb1hDJm/giphy.gif",   // GIF 4
                "https://media.giphy.com/media/mEtSQlxqBtWWA/giphy.gif"    // GIF 5
            ];

            // Seleccionar un GIF al azar
            const randomGif = slapGifs[Math.floor(Math.random() * slapGifs.length)];

            // Enviar el mensaje con el GIF
            await message.channel.send({
                content: `${message.author} le dio una bofetada a ${userToSlap}! 👋`,
                files: [randomGif],
            });
        } else {
            return message.reply("¡Debes mencionar al menos a una persona para darle una bofetada! 👋");
        }

        // Eliminar el mensaje del comando
        await message.delete();
    }
};
