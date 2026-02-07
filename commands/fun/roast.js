// commands/fun/roast.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('roast')
        .setDescription('Envía una broma amistosa a un usuario.')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario a quien quieres hacerle la broma.')
                .setRequired(true)),

    async execute(interaction) {
        const targetUser = interaction.options.getUser('usuario');

        // La lista de bromas (puedes añadir todas las que quieras)
        const roasts = [
            "eres la razón por la que el shampoo trae instrucciones.",
            "seguro que Googleas 'cómo bajar un PDF'.",
            "si la inteligencia fuera luz, estarías a oscuras.",
            "tu árbol genealógico debe ser un círculo.",
            "eres tan brillante como un agujero negro y el doble de denso.",
            "gastas más en skins que en tu futuro.",
            "la rueda del ratón de tu PC solo va para abajo en el TikTok."
        ];

        // Elegir una broma al azar
        const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];

        // Enviar la respuesta
        await interaction.reply(`<@${targetUser.id}>, ${randomRoast} 🔥`);
    }
};