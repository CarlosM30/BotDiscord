require('dotenv').config();
const { Client, Events, GatewayIntentBits, Collection, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, AttachmentBuilder } = require("discord.js");
const path = require('path');
const fs = require('fs');

// Importa tu conexión a la base de datos
const connection = require('./database.js');

// Estado del autoresponder
const autoresponderState = require('./autoresponderState');

// Crear nuevo cliente de Discord
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildVoiceStates 
    ],
});

client.commands = new Collection();

// Función recursiva para obtener todos los archivos .js de subcarpetas
const getCommandFiles = (dir) => {
    let results = [];
    const list = fs.readdirSync(dir);
    for (const file of list) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            results = results.concat(getCommandFiles(filePath));
        } else if (file.endsWith('.js')) {
            results.push(filePath);
        }
    }
    return results;
};

// Cargar comandos tipo slash
const commandFiles = getCommandFiles(path.join(__dirname, 'commands'));
for (const file of commandFiles) {
    const command = require(file);
    if (command.data && command.execute) {
        client.commands.set(command.data.name, command);
    }
}

// ✅ Evento: Bot listo
client.on(Events.ClientReady, async () => {
    console.log(`✅ Conectado como ${client.user.tag}`);
});

// ✅ Evento: Slash Commands
client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(`❌ Error al ejecutar el comando ${interaction.commandName}`, error);
        await interaction.reply({ content: '❌ Ocurrió un error al ejecutar el comando.', ephemeral: true });
    }
});

// ✅ Evento: Comandos por mensaje (-w) y autoresponder
client.on(Events.MessageCreate, async (message) => {
    if (message.author.bot) return;

    // 🧠 Autoresponder por mención
    message.mentions.users.forEach(user => {
        if (autoresponderState[user.id]) {
            message.channel.send(`🔁 ¡Hey <@${user.id}> fue mencionado!`);
        }
    });

    // 🎯 Comando por prefijo -w
    if (message.content.startsWith('-w')) {
        const args = message.content.slice(2).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();
        const commandFile = commandFiles.find((file) => file.endsWith(`${commandName}.js`));

        if (commandFile) {
            try {
                const command = require(commandFile);
                if (typeof command.run === 'function') {
                    await command.run(message, args);
                } else {
                    message.reply('⚠️ Este comando no tiene una función válida.');
                }
            } catch (error) {
                console.error(`❌ Error al ejecutar el comando -${commandName}:`, error);
                message.reply(`❌ Ocurrió un error al ejecutar el comando \`${commandName}\`.`);
            }
        } else {
            message.reply(`❓ El comando \`${commandName}\` no existe.`);
        }
    }
});

// ✅ Evento: Mensaje de bienvenida con canal dinámico desde DB
client.on(Events.GuildMemberAdd, async (member) => {
    try {
        connection.query(
            'SELECT canal_bienvenida, canal_reglas FROM servidores_config WHERE id_servidor = ?',
            [member.guild.id],
            async (error, results) => {
                if (error) {
                    console.error('Error al consultar canales:', error);
                    return;
                }
                if (results.length === 0) {
                    console.log(`No hay configuración para el servidor ${member.guild.id}`);
                    return;
                }

                const welcomeChannelId = results[0].canal_bienvenida;
                const rulesChannelId = results[0].canal_reglas;

                const channel = await member.guild.channels.fetch(welcomeChannelId).catch(() => null);
                if (!channel) {
                    console.log(`No se encontró el canal de bienvenida ${welcomeChannelId} en el servidor ${member.guild.id}`);
                    return;
                }

                // 🎥 Lista de GIFs SOLO desde la web
                const gifUrls = [
                    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExaHFhcDk2a3JsN3pyeXJtOWhlN3F2eXJlNTRkZHI4NmswdnJqZzAzMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/q0s0NVKnLk5WGvsLh3/giphy.gif',
                    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHhwbjk5MjVpdDIyMmdsYW5oZXF6MW03cnVtbHZmd251djVhYmhyaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/yyVph7ANKftIs/giphy.gif',
                    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YTJheGd6eXhrbDdiNmRrZXUwaWNod291djhhcmJmNWVtZmZvbzh3ZiZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/bcKmIWkUMCjVm/giphy.gif',
                    'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cTkyenF4cDlvZzR0Y3k3aHBoeTV5dDg4anI3cTAxMHRxbDFnaTYydSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/EvpaQ7YVPCZvG/giphy.gif',
                    'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdDc5ZmVubDM0OHN1a2dhaXlka3VpcTh6cThwdDIxbXA5ejVvbjlsMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/VUC9YdLSnKuJy/giphy.gif',
                    'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdHhxcnQ0Ym8zZ3NqcnF5aXpydjVxNDR1MG1tYmw2dHNvb3Ayd290byZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Vubrs8QWPuTTrafHfY/giphy.gif',
                    'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnNzdmZxZTV5bmx2Mnhxb2N0dHhubHg3bWZtbGtoMTZ6MHRjdm1tcCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ztI1evVphN5bJPoblW/giphy.gif',
                ];

                // Selecciona un GIF al azar
                const selectedGif = gifUrls[Math.floor(Math.random() * gifUrls.length)];

                const colors = ['#FF0000', '#00FF00', '#0099FF', '#FFD700'];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                const fullMember = await member.guild.members.fetch(member.id);
                const welcomeEmbed = new EmbedBuilder()
                
                    .setColor(randomColor)
                    .setTitle('🎉 ¡Bienvenido a la comunidad! 🎉')
                    .setDescription(`Hola ${fullMember}, nos alegra que estés aquí. Por favor, revisa las reglas para tener la mejor experiencia.`)
                    .setThumbnail(fullMember.user.displayAvatarURL({ dynamic: true, size: 128 }))
                    .setImage(selectedGif)
                    .setTimestamp();

                const buttonRow = new ActionRowBuilder().addComponents(
                    new ButtonBuilder()
                        .setLabel('📜 Reglas')
                        .setStyle(ButtonStyle.Link)
                        .setURL(`https://discord.com/channels/${member.guild.id}/${rulesChannelId}`)
                );

                await channel.send({
                    embeds: [welcomeEmbed],
                    components: [buttonRow],
                });
            }
        );
    } catch (err) {
        console.error('❌ Error al enviar mensaje de bienvenida:', err);
    }
});



const streamersAllowed = [
    '781421480265252914', // ID usuario 1
    '754029247135481857', // ID usuario 2
    // agrega más IDs aquí
];

const activeStreams = new Set(); // Para controlar streams activos y evitar spam

client.on('presenceUpdate', (oldPresence, newPresence) => {
    if (!newPresence) return;

    const member = newPresence.member;
    if (!member) return;

    // Verificar si el usuario está en la lista permitida
    if (!streamersAllowed.includes(member.id)) return;

    const channelId = '1389140548538863646'; // Cambia aquí

    const streamingActivity = newPresence.activities.find(activity => activity.type === 'STREAMING');
    const wasStreaming = oldPresence?.activities.some(activity => activity.type === 'STREAMING');

    // Si empezó a streamear y no estaba streameando antes
    if (streamingActivity && !wasStreaming) {
        if (activeStreams.has(member.id)) return; // Ya avisado, evita spam
        activeStreams.add(member.id);

        const channel = newPresence.guild.channels.cache.get(channelId);
        if (!channel) return console.error('Canal de avisos no encontrado');

        const streamEmbed = new EmbedBuilder()
            .setColor('#9146FF') // Color morado Twitch
            .setTitle(`${member.user.tag} está en vivo! 🎥`)
            .setDescription(`Está transmitiendo: **${streamingActivity.details || streamingActivity.name}**`)
            .setURL(streamingActivity.url)
            .setThumbnail(member.user.displayAvatarURL())
            .setTimestamp();

        const buttonRow = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setLabel('Ver stream')
                .setStyle(ButtonStyle.Link)
                .setURL(streamingActivity.url)
        );

        channel.send({ content: '@everyone', embeds: [streamEmbed], components: [buttonRow] });

        // Opcional: Quitar aviso después de un tiempo (ej. 1 hora)
        setTimeout(() => activeStreams.delete(member.id), 3600 * 1000);
    }

    // Si dejó de streamear, quitarlo del set para permitir avisos futuros
    if (!streamingActivity && wasStreaming && activeStreams.has(member.id)) {
        activeStreams.delete(member.id);
    }
});

client.login(process.env.DISCORD_TOKEN);
