/*module.exports = {
    name: 'mute',
    description: 'Silencia un usuario',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos de administrador
        if (!message.member.permissions.has('MANAGE_ROLES')) {
            return message.reply("No tienes permisos para silenciar usuarios.");
        }

        // Verificar que se ha mencionado a un usuario
        const userToMute = message.mentions.users.first();
        if (!userToMute) {
            return message.reply("Debes mencionar a un usuario para silenciar.");
        }

        // Verificar que el usuario mencionado está en el servidor
        const memberToMute = message.guild.members.cache.get(userToMute.id);
        if (!memberToMute) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Intentar asignar el rol de mute (debes crear un rol de "Muted" en el servidor con permisos restringidos)
        const muteRole = message.guild.roles.cache.find(role => role.name === "Muted");
        if (!muteRole) {
            return message.reply("No se encontró el rol 'Muted'. Asegúrate de haber creado uno.");
        }

        try {
            await memberToMute.roles.add(muteRole);
            message.channel.send(`**${userToMute.tag}** ha sido silenciado.`);
        } catch (error) {
            console.error(error);
            message.reply("Hubo un error al intentar silenciar al usuario.");
        }
    }
};*/

module.exports = {
    name: 'mute',
    description: 'Silencia a un usuario en los canales de voz, incluso a ti mismo',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos para gestionar mensajes
        if (!message.member.permissions.has('MANAGE_MESSAGES')) {
            return message.reply("No tienes permisos para silenciar usuarios.");
        }

        // Verificar que se ha mencionado a un usuario
        const userToMute = message.mentions.users.first();
        if (!userToMute) {
            return message.reply("Debes mencionar a un usuario para silenciar.");
        }

        // Verificar que el usuario mencionado está en el servidor
        const memberToMute = message.guild.members.cache.get(userToMute.id);
        if (!memberToMute) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Verificar si el usuario está conectado a un canal de voz
        const voiceState = memberToMute.voice;
        if (!voiceState.channel) {
            return message.reply("El usuario no está conectado a un canal de voz.");
        }

        try {
            // Silenciar al usuario en el canal de voz actual
            await voiceState.setMute(true, `Silenciado por ${message.author.tag}`);
            message.channel.send(`**${userToMute.tag}** ha sido silenciado en su canal de voz.`);
            await message.react('🔇'); // Confirmación visual
        } catch (error) {
            console.error("Error al intentar silenciar al usuario:", error);
            message.reply("Hubo un error al intentar silenciar al usuario. Asegúrate de que tengo permisos suficientes.");
        }
    }
};



