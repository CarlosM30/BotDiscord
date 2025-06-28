module.exports = {
    name: 'guiñar',
    description: 'Enviar un guiño a un usuario o hacer que un usuario guiñe a otro',
    run: async (message, args) => {
        const usersToWink = message.mentions.users;

        if (usersToWink.size === 2) {
            const usersArray = Array.from(usersToWink.values());
            const winker = usersArray[0];
            const winked = usersArray[1];

            const winkGifs = [
                "https://media.giphy.com/media/VFDeGtRSHswfe/giphy.gif",
                "https://media.giphy.com/media/l0HlBqJ3v8SbG7z2M/giphy.gif",
                "https://media.giphy.com/media/3o7aD5tv1ogNBtDhDi/giphy.gif",
                "https://media.giphy.com/media/LF2xTlHzaAzxC/giphy.gif",
                "https://media.giphy.com/media/Y0pXGzG3kddhK/giphy.gif"
            ];

            const randomGif = winkGifs[Math.floor(Math.random() * winkGifs.length)];

            await message.channel.send({
                content: `${winker} le guiña un ojo a ${winked} 😉`,
                files: [randomGif],
            });
        } else if (usersToWink.size === 1) {
            const winked = usersToWink.first();

            const winkGifs = [
                "https://media.giphy.com/media/VFDeGtRSHswfe/giphy.gif",
                "https://media.giphy.com/media/l0HlBqJ3v8SbG7z2M/giphy.gif",
                "https://media.giphy.com/media/3o7aD5tv1ogNBtDhDi/giphy.gif",
                "https://media.giphy.com/media/LF2xTlHzaAzxC/giphy.gif",
                "https://media.giphy.com/media/Y0pXGzG3kddhK/giphy.gif"
            ];

            const randomGif = winkGifs[Math.floor(Math.random() * winkGifs.length)];

            await message.channel.send({
                content: `${message.author} le guiña un ojo a ${winked} 😉`,
                files: [randomGif],
            });
        } else {
            return message.reply("¡Debes mencionar al menos a una persona para guiñarle un ojo!");
        }

        await message.delete();
    }
};
