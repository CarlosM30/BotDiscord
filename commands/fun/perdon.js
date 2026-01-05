// commands/fun/perdon.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('perdon')
        .setDescription('Pide perdón a otro usuario con un GIF')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('A quién quieres pedirle perdón')
                .setRequired(true)
        ),

    async execute(interaction) {
        const usuario = interaction.options.getUser('usuario');

        const perdonGifs = [
            "https://media1.tenor.com/m/Fx38zSufyPwAAAAC/runya-sorry.gif",  // gato pidiendo perdón
            "https://media.tenor.com/tgfD522rY9gAAAAi/kawaii-cute.gif",  // perrito triste
            "https://media1.tenor.com/m/q6vmV7JzZaAAAAAd/anime-oops-my-fault.gif",     // perrito abrazando
            "https://media1.tenor.com/m/iBfc1TsHe30AAAAd/anime-run-anime-fall.gif", // ojitos tristes
            "https://media1.tenor.com/m/PqAXJZCs0J8AAAAC/sorry-k-on.gif"      // gif dramático
        ];

        const randomGif = perdonGifs[Math.floor(Math.random() * perdonGifs.length)];

        await interaction.reply({
            content: `🙏 ${interaction.user} le pide perdón a ${usuario}. ¡Espero que lo perdones!`,
            files: [randomGif]
        });
    }
};
