/*module.exports = {
    name: 'clear',
    description: 'Borra cierta cantidad de mensajes de un canal',
    run: async (message, args) => {
        // Verificar si el usuario proporcionó un número válido de mensajes a borrar
        const deleteCount = parseInt(args[0], 10);

        if (!deleteCount || deleteCount < 1 || deleteCount > 100) {
            return message.reply("Debes proporcionar un número entre 1 y 100 para la cantidad de mensajes a eliminar.");
        }

        // Intentar borrar los mensajes
        try {
            // Elimina el mensaje del comando
            await message.delete();

            // Obtener y borrar mensajes del canal
            const fetchedMessages = await message.channel.messages.fetch({ limit: deleteCount });
            await message.channel.bulkDelete(fetchedMessages);

            // Enviar confirmación de que se han borrado los mensajes (opcional)
            const confirmationMessage = await message.channel.send(`${deleteCount} mensajes eliminados correctamente.`);
            //setTimeout(() => confirmationMessage.delete(), 5000); // Elimina el mensaje de confirmación después de 5 segundos

        } catch (error) {
            console.error(error);
            message.channel.send("Hubo un error al intentar eliminar mensajes en este canal.");
        }
    }
};
*/
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'clear',
    description: 'Borra cierta cantidad de mensajes de un canal',
    run: async (message, args) => {
        // Verificar si el usuario proporcionó un número válido de mensajes a borrar
        const deleteCount = parseInt(args[0], 10);

        if (!deleteCount || deleteCount < 1 || deleteCount > 100) {
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Rojo para errores
                .setTitle('❌ Error')
                .setDescription('Debes proporcionar un número entre **1 y 100** para la cantidad de mensajes a eliminar.')
                .setFooter({ text: `Solicitado por ${message.author.username}`, iconURL: message.author.displayAvatarURL() })
                .setTimestamp();
            return message.reply({ embeds: [errorEmbed] });
        }

        try {
            await message.delete(); // Borra el comando del usuario

            // Obtener mensajes recientes
            const fetchedMessages = await message.channel.messages.fetch({ limit: deleteCount });

            // Filtrar mensajes demasiado antiguos (más de 14 días)
            const now = Date.now();
            const messagesToDelete = fetchedMessages.filter(msg => (now - msg.createdTimestamp) < 1209600000); // 14 días en ms

            if (messagesToDelete.size === 0) {
                const errorEmbed = new EmbedBuilder()
                    .setColor(0xFF0000)
                    .setTitle('⚠️ Mensajes demasiado antiguos')
                    .setDescription('No se pueden eliminar mensajes de más de **14 días**.')
                    .setFooter({ 
                        text: `Sistema de Moderación - ${message.client.user.username}`, 
                        iconURL: message.client.user.displayAvatarURL() 
                    })
                    .setTimestamp();
                    message.channel.send({ embeds: [errorEmbed] }).then(msg => {
                        setTimeout(() => msg.delete(), 5000); // Borra el mensaje después de 5 segundos
                    });
                
                    return;
                
            }

            // Eliminar los mensajes filtrados
            await message.channel.bulkDelete(messagesToDelete);

            // Confirmación opcional
            const successEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Verde para éxito
                .setTitle('✅ Eliminación exitosa')
                .setDescription(`Se han eliminado **${messagesToDelete.size}** mensajes correctamente.`)
                .setFooter({ 
                    text: `Sistema de Moderacion - ${message.client.user.username}`, iconURL: message.client.user.displayAvatarURL() })
                .setTimestamp();
            const confirmationMessage = await message.channel.send({ embeds: [successEmbed] });

            setTimeout(() => confirmationMessage.delete(), 5000); // Elimina la confirmación tras 5 segundos

        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('❌ Error inesperado')
                .setDescription('Hubo un error al intentar eliminar los mensajes.\n```' + error.message + '```')
                .setFooter({ text: `Sistema de Moderacion - ${message.client.user.username}`, iconURL: message.client.user.displayAvatarURL() })
                .setTimestamp();
            const confirmationMessage = await message.channel.send({ embeds: [errorEmbed] });
            setTimeout(() => confirmationMessage.delete(), 5000);
        }
    }
};