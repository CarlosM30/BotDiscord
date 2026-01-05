const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('abrazo18')
        .setDescription('Dar un abrazo +18 (solo en canales NSFW)')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Usuario al que quieres dar un abrazo')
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
                content: 'Debes mencionar a un usuario para darle un abrazo.',
                ephemeral: true
            });
        }

        const hugGifs = [
            'https://imagex1.sx.cdn.live/images/pinporn/2021/10/09/26039511.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2023/08/14/29866681.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2021/10/09/26039488.webp?width=300',
          'https://imagex1.sx.cdn.live/images/pinporn/2019/06/09/21288794.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2020/12/20/24193652.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2023/08/14/29866681.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2022/07/24/27760345.webp?width=300',
          'https://imagex1.sx.cdn.live/images/pinporn/2016/09/18/16567011.webp?width=620',
          'https://imagex1.sx.cdn.live/images/pinporn/2022/08/31/27964701.webp?width=300',
          'https://imagex1.sx.cdn.live/images/pinporn/2014/06/21/6567719.webp?width=620',// Ejemplo un poco picante pero no explícito
        ];

        const randomGif = hugGifs[Math.floor(Math.random() * hugGifs.length)];

        await interaction.reply({
            content: `${interaction.user} le da un abrazo muy especial a ${userToHug} 🤗💫`,
            files: [randomGif]
        });
    }
};
