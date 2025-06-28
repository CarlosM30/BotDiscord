require('dotenv').config();
const { Client, Events, GatewayIntentBits } = require("discord.js");
const path = require('path');
const fs = require('fs');

// Crear nuevo cliente de discord
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ],
});

// Función para obtener archivos de todas las subcarpetas
const getCommandFiles = (dir) => {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach((file) => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(getCommandFiles(filePath)); // Recursivo para subcarpetas
        } else if (file.endsWith('.js')) {
            results.push(filePath); // Agregar solo archivos .js
        }
    });
    return results;
};

// Creando nuestro primer evento
client.on(Events.ClientReady, async () => {
    console.log(`Conectado como ${client.user.username}!`);
});

// Respuestas a mensajes
client.on(Events.MessageCreate, async (message) => {
    if (message.author.bot) return; // Ignora los mensajes de otros bots
    if (message.content.startsWith('-w')) {
        const args = message.content.slice(2).trim().split(/ +/); // Elimina el prefijo y recorta los espacios
        const commandName = args.shift().toLowerCase(); // Obtiene el comando

        // Obtener todos los archivos de comando de la carpeta 'commands'
        const commandFiles = getCommandFiles(path.join(__dirname, 'commands'));

        // Buscar el comando solicitado
        const commandFile = commandFiles.find((file) => file.endsWith(`${commandName}.js`));
        if (commandFile) {
            try {
                const command = require(commandFile); // Cargar el comando
                await command.run(message, args); // Ejecutar el comando
            } catch (error) {
                console.error(`Error al ejecutar el comando -${commandName}:`, error);
                message.reply(`Ocurrió un error al ejecutar el comando \`${commandName}\`.`);
            }
        } else {
            return message.reply(`El comando \`${commandName}\` no existe.`);
        }
    } else {
        // Lógica para manejar menciones aquí
        const userIdToWatch = '781421480265252914'; // Reemplaza esto con el ID del usuario que deseas que el bot responda

        // Verificar si el mensaje menciona al usuario específico
        if (message.mentions.has(userIdToWatch)) {
            message.reply(`¡Has mencionado a <@${userIdToWatch}>!\n¡Por el momento él no puede contestar!`);
        }
    }
});

// Dar la bienvenida
client.on(Events.GuildMemberAdd, async (member) => {
    const welcomeChannelId = '1292677856970932255'; // ID del canal de bienvenida
    const channel = await client.channels.fetch(welcomeChannelId);

    if (channel) {
        channel.send(`**<@${member.user.id}> bienvenido a la comunidad!!**`);
    } else {
        console.error(`El canal con ID ${welcomeChannelId} no se encontró.`);
    }
});


// Conectar cliente a nuestra aplicación de discord
client.login(process.env.DISCORD_TOKEN);
