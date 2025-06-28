module.exports = {
    name: 'spam',
    description: 'Menciona a un usuario una cantidad de veces en el canal.',
    run: async (message, args) => {
        // Verifica que se haya mencionado un usuario
        const userToSpam = message.mentions.users.first();
        if (!userToSpam) {
            return message.channel.send('Debes mencionar a un usuario para espamear.');
        }

        // Verifica que se haya proporcionado una cantidad válida de veces
        const spamCount = parseInt(args[1]);
        if (isNaN(spamCount) || spamCount <= 0) {
            return message.channel.send('Debes especificar una cantidad válida de veces.');
        }

        // Loop para enviar el mensaje las veces indicadas
        for (let i = 0; i < spamCount; i++) {
            await message.channel.send(`<@${userToSpam.id}>`);
        }
    },
};
