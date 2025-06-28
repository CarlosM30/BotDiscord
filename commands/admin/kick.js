module.exports = {
    name: 'kick',
    description: 'Expulsa un usuario',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos de administrador
        if (!message.member.permissions.has('KICK_MEMBERS')) {
            return message.reply("No tienes permisos para expulsar usuarios.");
        }

        // Verificar que se ha mencionado a un usuario
        const userToKick = message.mentions.users.first();
        if (!userToKick) {
            return message.reply("Debes mencionar a un usuario para expulsar.");
        }

        // Verificar que el usuario mencionado está en el servidor
        const memberToKick = message.guild.members.cache.get(userToKick.id);
        if (!memberToKick) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Intentar expulsar al usuario
        try {
            await memberToKick.kick(args.slice(1).join(' ') || 'Sin razón especificada');
            message.channel.send(`**${userToKick.tag}** ha sido expulsado del servidor.`);
        } catch (error) {
            console.error(error);
            message.reply("Hubo un error al intentar expulsar al usuario.");
        }
    }
};
