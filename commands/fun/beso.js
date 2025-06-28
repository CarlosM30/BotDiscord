module.exports = {
    name: 'beso',
    description: 'Dar un beso a un usuario o hacer que dos usuarios se besen',
    run: async (message, args) => {
        const usersToKiss = message.mentions.users;

        if (usersToKiss.size === 0) {
            return message.reply("¡Debes mencionar al menos a una persona para darle un beso! 😘");
        }

        if (usersToKiss.size === 1) {
            // Solo un usuario mencionado
            const userToKiss = usersToKiss.first();
            // Lista de URLs de GIFs de besos
            const kissGifs = [
                "https://media.giphy.com/media/FqBTvSNjNzeZG/giphy.gif",    // GIF 1
                "https://media.giphy.com/media/bGm9FuBCGg4SY/giphy.gif",    // GIF 2
                "https://media.giphy.com/media/nyGFcsP0kAobm/giphy.gif",    // GIF 3
                "https://media.giphy.com/media/wOtkVwroA6yzK/giphy.gif",    // GIF 4
                "https://media.giphy.com/media/jR22gdcPiOLaE/giphy.gif"     // GIF 5
            ];

            const randomGif = kissGifs[Math.floor(Math.random() * kissGifs.length)];

            await message.channel.send({
                content: `${message.author} le dio un beso a ${userToKiss}! 😘`,
                files: [randomGif],
            });

        } else if (usersToKiss.size === 2) {
            // Dos usuarios mencionados
            const [firstUser, secondUser] = usersToKiss.map(user => user);

            // Lista de GIFs de besos
            const kissGifs = [
                "https://media.giphy.com/media/FqBTvSNjNzeZG/giphy.gif",    // GIF 1
                "https://media.giphy.com/media/bGm9FuBCGg4SY/giphy.gif",    // GIF 2
                "https://media.giphy.com/media/nyGFcsP0kAobm/giphy.gif",    // GIF 3
                "https://media.giphy.com/media/wOtkVwroA6yzK/giphy.gif",    // GIF 4
                "https://media.giphy.com/media/jR22gdcPiOLaE/giphy.gif"     // GIF 5
            ];

            const randomGif = kissGifs[Math.floor(Math.random() * kissGifs.length)];

            await message.channel.send({
                content: `${firstUser} y ${secondUser} se dieron un beso! 😘`,
                files: [randomGif],
            });
        } else {
            return message.reply("¡Solo puedes mencionar a una o dos personas para el comando de beso!");
        }

        // Eliminar el mensaje del comando
        await message.delete();
    }
};
