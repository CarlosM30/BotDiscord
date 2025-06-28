const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const axios = require('axios');

module.exports = {
    name: 'repetir',
    description: 'Reproduce un mensaje en el canal de voz.',
    async run(message, args) {
        if (!args.length) {
            return message.channel.send('¡Necesitas proporcionar un mensaje para que hable!');
        }

        const voiceChannel = message.member.voice.channel;
        if (!voiceChannel) {
            return message.channel.send('¡Necesitas estar en un canal de voz para que el bot hable!');
        }

        const connection = joinVoiceChannel({
            channelId: voiceChannel.id,
            guildId: message.guild.id,
            adapterCreator: message.guild.voiceAdapterCreator,
        });

        const player = createAudioPlayer();

        // Texto a voz - usando un servicio de TTS (por ejemplo, VoiceRSS)
        const textToSpeak = args.join(' ');
        const audioUrl = `https://api.voicerss.org/?key=b1e17fa159bc4da68d754e1d274db6fc&hl=es-es&src=${encodeURIComponent(textToSpeak)}`; // Cambia a tu servicio TTS

        // Asegúrate de que la URL sea válida y devuelve un recurso de audio
        try {
            const response = await axios.get(audioUrl, { responseType: 'arraybuffer' });

            // Verifica el tipo de contenido
            const contentType = response.headers['content-type'];
            if (!contentType.startsWith('audio/')) {
                throw new Error('La respuesta no es un archivo de audio.');
            }

            const buffer = Buffer.from(response.data); // Convierte el audio a un Buffer
            const resource = createAudioResource(buffer, { inlineVolume: true });

            player.play(resource);
            connection.subscribe(player);

            player.on('error', error => {
                console.error('Error en el reproductor:', error.message);
                message.channel.send('Ocurrió un error al intentar hablar.');
            });

            // Maneja la desconexión del canal de voz
            connection.on('disconnected', () => {
                console.log('Desconectado del canal de voz.');
                connection.destroy();
            });

            // Mensaje de confirmación
            message.channel.send(`Hablando: "${textToSpeak}"`);

            // Maneja el estado del reproductor
            player.on(AudioPlayerStatus.Idle, () => {
                console.log('La reproducción ha terminado.');
                connection.destroy(); // Desconectar al finalizar la reproducción
            });
        } catch (error) {
            console.error('Error al obtener el recurso de audio:', error.message);
            message.channel.send('No se pudo obtener el audio para el mensaje.');
        }
    },
};
