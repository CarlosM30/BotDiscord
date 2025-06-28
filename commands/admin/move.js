module.exports = {
    name: 'move',
    description: 'Mueve a un usuario a otro canal de voz',
    run: async (message, args) => {
        // Verificar permisos
        if (!message.member.permissions.has('MOVE_MEMBERS')) {
            return message.reply("No tienes permisos para mover usuarios entre canales.");
        }

        // Verificar usuario mencionado
        const userToMove = message.mentions.users.first();
        if (!userToMove) {
            return message.reply("Debes mencionar a un usuario para mover.");
        }

        // Obtener miembro del servidor
        const memberToMove = message.guild.members.cache.get(userToMove.id);
        if (!memberToMove) {
            return message.reply("El usuario no está en este servidor.");
        }

        // Verificar si el usuario está en un canal de voz
        const voiceState = memberToMove.voice;
        if (!voiceState.channel) {
            return message.reply("El usuario no está conectado a un canal de voz.");
        }

        // Obtener canal de destino
        const targetChannelNameOrId = args.slice(1).join(' ');
        if (!targetChannelNameOrId) {
            return message.reply("Debes proporcionar el nombre o ID del canal de destino.");
        }

        const targetChannel = message.guild.channels.cache.find(
            channel =>
                channel.id === targetChannelNameOrId || // Buscar por ID
                channel.name.toLowerCase() === targetChannelNameOrId.toLowerCase() // Buscar por nombre
        );

        if (!targetChannel || targetChannel.type !== 'GUILD_VOICE') {
            return message.reply("No se encontró un canal de voz con ese nombre o ID.");
        }

        // Intentar mover al usuario
        try {
            await voiceState.setChannel(targetChannel, `Movido por ${message.author.tag}`);
            message.channel.send(`**${userToMove.tag}** ha sido movido a **${targetChannel.name}**.`);
        } catch (error) {
            console.error("Error al intentar mover al usuario:", error);
            message.reply("Hubo un error al intentar mover al usuario. Asegúrate de que el bot tiene permisos suficientes.");
        }
    }
};
