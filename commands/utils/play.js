const { joinVoiceChannel, createAudioPlayer, createAudioResource } = require('@discordjs/voice');
const ytdl = require('ytdl-core');

module.exports = {
    name: 'play',
    description: 'Reproduce una canción en el canal de voz a partir de una URL de YouTube.',
    async execute(interaction) {
        const channel = interaction.member.voice.channel;

        if (!channel) {
            return interaction.reply('¡Necesitas estar en un canal de voz para reproducir música!');
        }

        // Reemplaza con la URL de YouTube correspondiente
        const youtubeUrl = 'https://www.youtube.com/watch?v=V-wCqCNJ6_Y'; // Debes ingresar aquí la URL de la canción que deseas reproducir

        // Crear el reproductor y el recurso de audio
        const player = createAudioPlayer();
        const resource = createAudioResource(ytdl(youtubeUrl, { filter: 'audioonly' }));

        // Unirse al canal de voz
        const connection = joinVoiceChannel({
            channelId: channel.id,
            guildId: interaction.guild.id,
            adapterCreator: interaction.guild.voiceAdapterCreator,
        });

        // Reproducir la canción
        player.play(resource);
        connection.subscribe(player);

        player.on('finish', () => {
            connection.destroy(); // Desconectar del canal de voz al terminar
        });

        return interaction.reply(`Reproduciendo la canción en ${channel.name}`);
    },
};
