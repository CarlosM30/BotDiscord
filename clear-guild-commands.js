// clear-guild-commands.js
import { REST, Routes } from 'discord.js';
import 'dotenv/config';

const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;
const TOKEN = process.env.DISCORD_TOKEN;

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
    try {
        console.log(`🔍 Buscando comandos en el servidor ${GUILD_ID}...`);

        const commands = await rest.get(
            Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID)
        );

        if (!commands.length) {
            console.log('✅ No hay comandos registrados en el servidor.');
            return;
        }

        for (const command of commands) {
            console.log(`🗑️ Borrando comando: ${command.name}`);
            await rest.delete(
                Routes.applicationGuildCommand(CLIENT_ID, GUILD_ID, command.id)
            );
        }

        console.log('✅ Todos los comandos del servidor fueron eliminados.');
    } catch (error) {
        console.error('❌ Error al borrar comandos del servidor:', error);
    }
})();
