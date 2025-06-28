module.exports = {
    name: 'animar',
    description: 'Enviar un mensaje de ánimo a un usuario o hacer que un usuario anime a otro',
    run: async (message, args) => {
        const usersToCheer = message.mentions.users;

        if (usersToCheer.size === 2) {
            const usersArray = Array.from(usersToCheer.values());
            const cheerer = usersArray[0];
            const cheered = usersArray[1];

            const cheerGifs = [
                "https://media.giphy.com/media/l3q2XhfQ8oCkm1Ts4/giphy.gif",
                "https://media.giphy.com/media/yoJC2Olx0ekMy2nX7W/giphy.gif",
                "https://media.giphy.com/media/26AHJplSaQQmIykf2/giphy.gif",
                "https://media.giphy.com/media/l2SpOLa7fPWub8DdO/giphy.gif",
                "https://media.giphy.com/media/3oz8xLd9DJq2l2VFtu/giphy.gif"
            ];

            const randomGif = cheerGifs[Math.floor(Math.random() * cheerGifs.length)];

            await message.channel.send({
                content: `${cheerer} le da ánimo a ${cheered}: "¡Tú puedes! 💪"`,
                files: [randomGif],
            });
        } else if (usersToCheer.size === 1) {
            const cheered = usersToCheer.first();

            const cheerGifs = [
                "https://media.giphy.com/media/l3q2XhfQ8oCkm1Ts4/giphy.gif",
                "https://media.giphy.com/media/yoJC2Olx0ekMy2nX7W/giphy.gif",
                "https://media.giphy.com/media/26AHJplSaQQmIykf2/giphy.gif",
                "https://media.giphy.com/media/l2SpOLa7fPWub8DdO/giphy.gif",
                "https://media.giphy.com/media/3oz8xLd9DJq2l2VFtu/giphy.gif"
            ];

            const randomGif = cheerGifs[Math.floor(Math.random() * cheerGifs.length)];

            await message.channel.send({
                content: `¡${message.author} le da ánimo a ${cheered}! 💪`,
                files: [randomGif],
            });
        } else {
            return message.reply("¡Debes mencionar al menos a una persona para animarlo!");
        }

        await message.delete();
    }
};
