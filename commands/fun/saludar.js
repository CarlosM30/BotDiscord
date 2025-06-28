module.exports = {
    name: 'saludar',
    description: 'Saludar a un usuario o a todos en el chat con un GIF',
    run: async (message, args) => {
        const usersToGreet = message.mentions.users;

        // Verificar si se mencionó a un usuario
        if (usersToGreet.size === 1) {
            const userToGreet = usersToGreet.first();  // El usuario al que se saluda

            // Lista de URLs de GIFs de saludo
            const greetingGifs = [
                "https://media.giphy.com/media/3o7bu3XrkmnYg1uHRG/giphy.gif", // GIF 1
                "https://media.giphy.com/media/3o6fJd6lLguPfbYFeA/giphy.gif", // GIF 2
                "https://media.giphy.com/media/26FPJEscw3yOU0r5y/giphy.gif", // GIF 3
                "https://media.giphy.com/media/l0NwJZkdD5mO7qVdi/giphy.gif", // GIF 4
                "https://media.giphy.com/media/3o6Zt25Vdzx0oe7Fw4/giphy.gif"  // GIF 5
            ];

            // Seleccionar un GIF al azar
            const randomGif = greetingGifs[Math.floor(Math.random() * greetingGifs.length)];

            // Enviar el saludo con el GIF
            await message.channel.send({
                content: `¡Hola ${userToGreet.username}! ¿Cómo estás? 👋`,
                files: [randomGif],
            });
        } else if (usersToGreet.size === 0) {
            // Si no se menciona a nadie, saludar a todos
            const generalGreetingGifs = [
                "https://media.giphy.com/media/xT5LMDX3y4BKl8n0mM/giphy.gif", // GIF 1
                "https://media.giphy.com/media/l0MYzhYlHeYt4Ik7i/giphy.gif", // GIF 2
                "https://media.giphy.com/media/26FL9c1sH9WeBh6Ug/giphy.gif", // GIF 3
                "https://media.giphy.com/media/l3q2s1pI7yB67ETGs/giphy.gif", // GIF 4
                "https://media.giphy.com/media/X4r3tbN3a0Vj4/giphy.gif"      // GIF 5
            ];

            // Seleccionar un GIF al azar
            const randomGif = generalGreetingGifs[Math.floor(Math.random() * generalGreetingGifs.length)];

            // Enviar el saludo a todos con el GIF
            await message.channel.send({
                content: "¡Hola a todos! ¡Espero que estén pasando un excelente día! 👋",
                files: [randomGif],
            });
        } else {
            return message.reply("¡Solo puedes mencionar a una persona a la vez para saludar! 👋");
        }

        // Eliminar el mensaje del comando
        await message.delete();
    }
};
