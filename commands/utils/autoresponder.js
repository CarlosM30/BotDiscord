/*const autoresponderState = require('../autoresponderState'); // Asegúrate de importar el objeto

module.exports = {
    name: 'autoresponder',
    description: 'Activa o desactiva la respuesta automática a las menciones para un usuario específico.',
    run: async (message, args) => {
        const userIdToWatch = message.author.id; // Tomar el ID del usuario que ejecuta el comando
        const isEnabled = args[0] === 'on'; // Espera 'on' o 'off' como argumento

        if (isEnabled) {
            message.reply(`Las respuestas automáticas están ahora ACTIVADAS para <@${userIdToWatch}>.`);
            autoresponderState[userIdToWatch] = true; // Guardar estado como activado
        } else {
            message.reply(`Las respuestas automáticas están ahora DESACTIVADAS para <@${userIdToWatch}>.`);
            autoresponderState[userIdToWatch] = false; // Guardar estado como desactivado
        }
    }
};
*/