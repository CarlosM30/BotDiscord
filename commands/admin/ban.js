module.exports = {
    name: 'ban',
    description: 'Banea a un usuario',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos de administrador
        if (!message.member.permissions.has('BAN_MEMBERS')) {
            return message.reply("No tienes permisos para banear usuarios.");
        }

        // Verificar que se ha mencionado a un usuario
        const userToBan = message.mentions.users.first();
        if (!userToBan) {
            return message.reply("Debes mencionar a un usuario para banear.");
        }

        // Verificar que el usuario mencionado está en el servidor
        const memberToBan = message.guild.members.cache.get(userToBan.id);
        if (!memberToBan) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Intentar banear al usuario
        try {
            await memberToBan.ban({ reason: args.slice(1).join(' ') || 'Sin razón especificada' });
            message.channel.send(`**${userToBan.tag}** ha sido baneado del servidor.`);
        } catch (error) {
            console.error(error);
            message.reply("Hubo un error al intentar banear al usuario.");
        }
    }
};
