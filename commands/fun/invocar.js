module.exports = {
    name: 'invocar',
    description: 'Invoca a un usuario con un GIF épico o cómico de invocación',
    run: async (message, args) => {
        const usersToSummon = message.mentions.users;

        if (usersToSummon.size === 0) {
            return message.reply("¡Debes mencionar al menos a una persona para invocarla! 🧙‍♂️");
        }

        if (usersToSummon.size === 1) {
            // Solo un usuario mencionado
            const userToSummon = usersToSummon.first();

            // Lista de URLs de GIFs de invocación
            const summonGifs = [
                "https://media.giphy.com/media/l0HUpt2s9Pclgt9Vm/giphy.gif", // Invocación mágica
                "https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif", // Círculo de invocación
                "https://media.giphy.com/media/26AHONQ79FdWZhAI0/giphy.gif", // Portal dimensional
                "https://media.giphy.com/media/xT9IgG50Fb7Mi0prBC/giphy.gif", // Relámpagos dramáticos
                "https://media.giphy.com/media/3o6ZsYm5Yu3Ph6EXsk/giphy.gif"  // Llamada épica
            ];

            const randomGif = summonGifs[Math.floor(Math.random() * summonGifs.length)];

            await message.channel.send({
                content: `${message.author} ha invocado a ${userToSummon} desde otra dimensión! 🌀✨`,
                files: [randomGif],
            });

        } else {
            return message.reply("¡Solo puedes invocar a una persona a la vez con este comando! 🧙‍♀️");
        }

        // Eliminar el mensaje del comando
        await message.delete();
    }
};
