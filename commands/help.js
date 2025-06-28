/*const fs = require('fs');
const path = require('path');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'help',
    description: 'Muestra la lista de comandos disponibles',
    run: async (message) => {
        const commandList = [];

        // Leer las carpetas de comandos
        const commandFolders = fs.readdirSync(__dirname); // Cambiado a __dirname para apuntar a la carpeta de comandos

        for (const folder of commandFolders) {
            // Ignorar el archivo help.js
            if (folder === 'help.js') continue;

            const commandFiles = fs.readdirSync(path.join(__dirname, folder)).filter(file => file.endsWith('.js'));

            if (commandFiles.length > 0) {
                // Agregar título de la carpeta como sección
                commandList.push(`**${folder.charAt(0).toUpperCase() + folder.slice(1)}**`); // Capitaliza la primera letra del nombre de la carpeta

                for (const file of commandFiles) {
                    // Requiere el comando utilizando la ruta correcta
                    const command = require(path.join(__dirname, folder, file));
                    commandList.push(`- **${command.name}**: ${command.description}`);
                }

                commandList.push(''); // Agrega un espacio después de cada sección
            }
        }

        // Crear el embed
        const embed = new EmbedBuilder()
            .setColor('#630a0a')
            .setTitle('Lista de Comandos')
            .setDescription(`\nRecuerda usar **//** antes de cada comando\n\n${commandList.join('\n')}`)
            .setFooter({ text: '¡Usa los comandos sabiamente!' })
            .setTimestamp();

        message.channel.send({ embeds: [embed] });
    },
};*/

const fs = require('fs');
const path = require('path');
const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'help',
    description: 'Muestra la lista de comandos disponibles',
    run: async (message) => {
        const fields = []; // Campos para el embed

        // Leer las carpetas de comandos
        const commandFolders = fs.readdirSync(__dirname);

        for (const folder of commandFolders) {
            // Ignorar el archivo help.js
            if (folder === 'help.js') continue;

            const commandFiles = fs.readdirSync(path.join(__dirname, folder)).filter(file => file.endsWith('.js'));

            if (commandFiles.length > 0) {
                // Obtener comandos dentro de la carpeta
                const commands = commandFiles.map(file => {
                    const command = require(path.join(__dirname, folder, file));
                    return `\`${command.name}\`: ${command.description}`;
                });

                // Agregar un campo al embed por cada carpeta
                fields.push({
                    name: `📂 ${folder.charAt(0).toUpperCase() + folder.slice(1)}`, // Capitaliza la carpeta y añade emoji
                    value: commands.join('\n'),
                    inline: false, // Asegura que cada sección ocupe todo el ancho
                });
            }
        }

        // Crear el embed
        const embed = new EmbedBuilder()
            .setColor('#630a0a') // Borde rojo
            .setTitle('📖 **Lista de Comandos**') // Título destacado
            .setDescription('¡Explora los comandos disponibles! Usa **/** antes de cada comando para ejecutarlos.')
            .setThumbnail('https://example.com/thumbnail.png') // Puedes poner un ícono personalizado
            .addFields(fields) // Agregar los campos generados
            .setFooter({ text: '¡Usa los comandos sabiamente! 🤖', iconURL: 'https://example.com/footer-icon.png' }) // Agregar ícono en el pie de página
            .setTimestamp()
            .setAuthor({
                name: 'Comandos del Bot',
                iconURL: 'https://example.com/author-icon.png', // Ícono de autor
            });

        message.channel.send({ embeds: [embed] });
    },
};
