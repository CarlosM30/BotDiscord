module.exports = {
    name: 'abrazo',
    description: 'Dar un abrazo a un usuario o hacer que dos usuarios se abracen',
    run: async (message, args) => {
        const usersToHug = message.mentions.users;

        if (usersToHug.size === 0) {
            return message.reply("¡Debes mencionar al menos a una persona para darle un abrazo! 🤗");
        }

        if (usersToHug.size === 1) {
            // Solo un usuario mencionado
            const userToHug = usersToHug.first();

            // Lista de URLs de GIFs de abrazos
            const hugGifs = [
                "https://media.giphy.com/media/l2QDM9Jnim1YVILXa/giphy.gif", // GIF 1
                "https://media.giphy.com/media/od5H3PmEG5EVq/giphy.gif",    // GIF 2
                "https://media.giphy.com/media/49mdjsMrH7oze/giphy.gif",    // GIF 3
                "https://media.giphy.com/media/5eyhBKLvYhafu/giphy.gif",    // GIF 4
                "https://media.giphy.com/media/hnNyVPIXgLdle/giphy.gif"     // GIF 5
            ];

            const randomGif = hugGifs[Math.floor(Math.random() * hugGifs.length)];

            await message.channel.send({
                content: `${message.author} le dio un abrazo a ${userToHug}! 🤗`,
                files: [randomGif],
            });

        } else if (usersToHug.size === 2) {
            // Dos usuarios mencionados
            const [firstUser, secondUser] = usersToHug.map(user => user);

            // Lista de URLs de GIFs de abrazos
            const hugGifs = [
                "https://media.giphy.com/media/l2QDM9Jnim1YVILXa/giphy.gif", // GIF 1
                "https://media.giphy.com/media/od5H3PmEG5EVq/giphy.gif",    // GIF 2
                "https://media.giphy.com/media/49mdjsMrH7oze/giphy.gif",    // GIF 3
                "https://media.giphy.com/media/5eyhBKLvYhafu/giphy.gif",    // GIF 4
                "https://media.giphy.com/media/hnNyVPIXgLdle/giphy.gif"     // GIF 5
            ];

            const randomGif = hugGifs[Math.floor(Math.random() * hugGifs.length)];

            await message.channel.send({
                content: `${firstUser} y ${secondUser} se dieron un abrazo! 🤗`,
                files: [randomGif],
            });
        } else {
            return message.reply("¡Solo puedes mencionar a una o dos personas para el comando de abrazo!");
        }

        // Eliminar el mensaje del comando
        await message.delete();
    }
};
