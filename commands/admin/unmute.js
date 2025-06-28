module.exports = {
    name: 'unmute',
    description: 'Desilencia a un usuario en los canales de voz',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos para gestionar mensajes
        if (!message.member.permissions.has('MANAGE_MESSAGES')) {
            return message.reply("No tienes permisos para desilenciar usuarios.");
        }

        // Verificar que se ha mencionado a un usuario
        const userToUnmute = message.mentions.users.first();
        if (!userToUnmute) {
            return message.reply("Debes mencionar a un usuario para desilenciar.");
        }

        // Verificar que el usuario mencionado está en el servidor
        const memberToUnmute = message.guild.members.cache.get(userToUnmute.id);
        if (!memberToUnmute) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Verificar si el usuario está conectado a un canal de voz
        const voiceState = memberToUnmute.voice;
        if (!voiceState.channel) {
            return message.reply("El usuario no está conectado a un canal de voz.");
        }

        try {
            // Desilenciar al usuario en el canal de voz actual
            await voiceState.setMute(false, `Desilenciado por ${message.author.tag}`);
            message.channel.send(`**${userToUnmute.tag}** ha sido desilenciado en su canal de voz.`);
            await message.react('🔊'); // Confirmación visual
        } catch (error) {
            console.error("Error al intentar desilenciar al usuario:", error);
            message.reply("Hubo un error al intentar desilenciar al usuario. Asegúrate de que tengo permisos suficientes.");
        }
    }
};
