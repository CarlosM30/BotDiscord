module.exports = {
    name: 'deafen',
    description: 'Ensordece a un usuario en los canales de voz',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos para gestionar mensajes
        if (!message.member.permissions.has('MANAGE_MESSAGES')) {
            return message.reply("No tienes permisos para ensordecer usuarios.");
        }

        // Verificar que se ha mencionado a un usuario
        const userToDeafen = message.mentions.users.first();
        if (!userToDeafen) {
            return message.reply("Debes mencionar a un usuario para ensordecer.");
        }

        // Verificar que el usuario mencionado está en el servidor
        const memberToDeafen = message.guild.members.cache.get(userToDeafen.id);
        if (!memberToDeafen) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Verificar si el usuario está conectado a un canal de voz
        const voiceState = memberToDeafen.voice;
        if (!voiceState.channel) {
            return message.reply("El usuario no está conectado a un canal de voz.");
        }

        try {
            // Ensordecer al usuario en el canal de voz actual
            await voiceState.setDeaf(true, `Ensordecido por ${message.author.tag}`);
            message.channel.send(`**${userToDeafen.tag}** ha sido ensordecido en su canal de voz.`);
            await message.react('🔇'); // Confirmación visual
        } catch (error) {
            console.error("Error al intentar ensordecer al usuario:", error);
            message.reply("Hubo un error al intentar ensordecer al usuario. Asegúrate de que tengo permisos suficientes.");
        }
    }
};
