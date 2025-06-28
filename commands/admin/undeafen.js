module.exports = {
    name: 'undeafen',
    description: 'Desensordece a un usuario en los canales de voz',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos para gestionar mensajes
        if (!message.member.permissions.has('MANAGE_MESSAGES')) {
            return message.reply("No tienes permisos para desensordecer usuarios.");
        }

        // Verificar que se ha mencionado a un usuario
        const userToUndeafen = message.mentions.users.first();
        if (!userToUndeafen) {
            return message.reply("Debes mencionar a un usuario para desensordecer.");
        }

        // Verificar que el usuario mencionado está en el servidor
        const memberToUndeafen = message.guild.members.cache.get(userToUndeafen.id);
        if (!memberToUndeafen) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Verificar si el usuario está conectado a un canal de voz
        const voiceState = memberToUndeafen.voice;
        if (!voiceState.channel) {
            return message.reply("El usuario no está conectado a un canal de voz.");
        }

        try {
            // Desensordecer al usuario en el canal de voz actual
            await voiceState.setDeaf(false, `Desensordecido por ${message.author.tag}`);
            message.channel.send(`**${userToUndeafen.tag}** ha sido desensordecido en su canal de voz.`);
            await message.react('🔊'); // Confirmación visual
        } catch (error) {
            console.error("Error al intentar desensordecer al usuario:", error);
            message.reply("Hubo un error al intentar desensordecer al usuario. Asegúrate de que tengo permisos suficientes.");
        }
    }
};
