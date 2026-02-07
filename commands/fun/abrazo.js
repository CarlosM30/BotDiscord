// commands/fun/abrazo.js
const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('abrazo')
        .setDescription('Dar un abrazo a uno o dos usuarios')
        .addUserOption(option =>
            option.setName('usuario1')
                .setDescription('Primer usuario que recibirá el abrazo')
                .setRequired(true)
        )
        .addUserOption(option =>
            option.setName('usuario2')
                .setDescription('Segundo usuario (opcional)')
                .setRequired(false)
        ),

    async execute(interaction) {
        const user1 = interaction.options.getUser('usuario1');
        const user2 = interaction.options.getUser('usuario2');

        const hugGifs = [
            "https://media.giphy.com/media/l2QDM9Jnim1YVILXa/giphy.gif",
            "https://media.giphy.com/media/od5H3PmEG5EVq/giphy.gif",
            "https://media.giphy.com/media/49mdjsMrH7oze/giphy.gif",
            "https://media.giphy.com/media/5eyhBKLvYhafu/giphy.gif",
            "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWN5Y3hhbzVnbjRiaHp2YXdrOG1ybXFkcXg0cXAxYjluMjU2YnJycyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/svXXBgduBsJ1u/giphy.gif",
            "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMTgxZzFucTl1MjhwZ3NuM25hNmtyb3o1c2sxZmZxeDI5bW9xczd4aCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/GMFUrC8E8aWoo/giphy.gif",
            "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YTIyeHJyZXVtY2Q5NWx6ZWxpMXVid3YxaG1wb3BzMzdjMTh3b2N2ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/DjczAlIcyK1Co/giphy.gif"
        ];

        const selectedGif = hugGifs[Math.floor(Math.random() * hugGifs.length)];

        if (user2) {
            await interaction.reply({
                content: `🤗 ¡${user1} y ${user2} se dieron un abrazo!`,
                files: [selectedGif]
            });
        } else {
            await interaction.reply({
                content: `🤗 ¡${interaction.user} le dio un abrazo a ${user1}!`,
                files: [selectedGif]
            });
        }
    }
};
