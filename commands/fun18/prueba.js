const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('fun18')
        .setDescription('Dar un abrazo +18 (solo en canales NSFW)')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Comando divertido para mayores de 18 años')
                .setRequired(true)
        ),
    async execute(interaction) {
        const channel = interaction.channel;

        if (!channel.nsfw) {
            return interaction.reply({
                content: '⚠️ Este comando solo se puede usar en canales NSFW.',
                ephemeral: true
            });
        }

        const userToHug = interaction.options.getUser('usuario');
        if (!userToHug) {
            return interaction.reply({
                content: 'Debes mencionar a un usuario para divertirte.',
                ephemeral: true
            });
        }

        const hugGifs = [
            'https://imagex1.sx.cdn.live/images/pinporn/2022/07/24/27760345.webp?width=300',
          'https://imagex1.sx.cdn.live/images/pinporn/2020/12/20/24193652.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2016/09/18/16567011.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2022/08/31/27964701.webp?width=300',// Ejemplo un poco picante pero no explícito
        ];

        const randomGif = hugGifs[Math.floor(Math.random() * hugGifs.length)];

        await interaction.reply({
            content: `${interaction.user} se divierte con ${userToHug} 🤗💫`,
            files: [randomGif]
        });
    }
};
