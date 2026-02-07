// commands/fun/compliment.js
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('compliment')
        .setDescription('Envía un cumplido amable y positivo a un usuario.')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario que recibirá el cumplido.')
                .setRequired(true)),

    async execute(interaction) {
        const targetUser = interaction.options.getUser('usuario');
        const senderUser = interaction.user;

        // --- Easter Eggs / Casos Especiales ---
        // Si el usuario intenta elogiarse a sí mismo
        if (targetUser.id === senderUser.id) {
            return await interaction.reply({ content: '¡Qué bien que te quieras a ti mismo! Eres genial. 😊', ephemeral: true });
        }
        // Si el usuario elogia al bot
        if (targetUser.id === interaction.client.user.id) {
            return await interaction.reply('¡Aww, gracias! Tú también eres una persona increíble. ✨');
        }
        // --- Fin de Casos Especiales ---

        // Lista de cumplidos (¡puedes añadir todos los que quieras!)
        const compliments = [
            "eres una persona increíble, ¡no dejes que nadie te diga lo contrario!",
            "tienes un gusto excelente para los memes.",
            "haces que este servidor sea un lugar mucho mejor.",
            "tu creatividad y tus ideas no tienen límites.",
            "eres más brillante que mi futuro.",
            "siempre sabes qué decir para animar a los demás.",
            "eres la razón por la que el sol brilla un poco más hoy.",
            "tienes el poder de hacer sonreír a cualquiera con solo un mensaje.",
            "¡qué flow, qué estilo, qué persona tan genial eres!",
            "la positividad que irradias es contagiosa.",
            "eres una edición limitada, no hay nadie como tú.",
            "podrías sobrevivir a un apocalipsis zombie solo con tu ingenio.",
            "seguro que hasta tu sombra te admira."
        ];

        // Elegir un cumplido al azar de la lista
        const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];

        // Crear un Embed para que el mensaje sea más bonito
        const complimentEmbed = new EmbedBuilder()
            .setColor('Gold') // Un color cálido y positivo
            .setTitle('💌 ¡Un cumplido para ti!')
            .setDescription(`¡Hey <@${targetUser.id}>! ${senderUser.displayName} quiere decirte que...\n\n**${randomCompliment}**`)
            .setThumbnail('https://i.imgur.com/bW31sV9.gif') // Un gif de una estrella brillante
            .setFooter({ text: `Amabilidad enviada por ${senderUser.tag}` })
            .setTimestamp();

        // Enviar la respuesta
        await interaction.reply({ embeds: [complimentEmbed] });
    }
};