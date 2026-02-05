// deploy-global.js
const { REST, Routes } = require('discord.js');
const fs = require('fs');
require('dotenv').config();

const commands = [];
const commandFolders = fs.readdirSync('./commands');

console.log('Cargando comandos desde los archivos...');
for (const folder of commandFolders) {
    const commandFiles = fs.readdirSync(`./commands/${folder}`).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        const command = require(`./commands/${folder}/${file}`);
        if (command.data) {
            commands.push(command.data.toJSON());
        } else {
            console.warn(`⚠️ Comando en ${folder}/${file} no tiene una propiedad "data" válida.`);
        }
    }
}

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
    try {
        console.log(`📡 Registrando ${commands.length} comandos (/) de forma GLOBAL...`);

        // El cambio clave está aquí: Routes.applicationCommands
        // Nota que ya NO necesita el GUILD_ID.
        const data = await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands },
        );

        console.log(`✅ ¡${data.length} comandos globales registrados correctamente!`);
    } catch (error) {
        console.error('❌ Error al registrar comandos globales:', error);
    }
})();