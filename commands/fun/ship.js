// commands/fun/ship.js
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ship')
        .setDescription('Calcula la compatibilidad entre dos usuarios y crea un nombre de pareja.')
        .addUserOption(option =>
            option.setName('usuario1')
                .setDescription('El primer usuario del ship.')
                .setRequired(true))
        .addUserOption(option =>
            option.setName('usuario2')
                .setDescription('El segundo usuario (si se omite, serás tú).')
                .setRequired(false)), // Es opcional

    async execute(interaction) {
        // 1. Obtener los usuarios de las opciones del comando
        const user1 = interaction.options.getUser('usuario1');
        // Si no se proporciona un segundo usuario, se usa la persona que ejecutó el comando
        const user2 = interaction.options.getUser('usuario2') || interaction.user;

        // --- Verificaciones Previas ---
        /*if (user1.bot || user2.bot) {
            return await interaction.reply({ content: '❌ Los bots no tienen sentimientos, no puedes shippearlos.', ephemeral: true });
        }*/
        if (user1.id === user2.id) {
            return await interaction.reply({ content: '💕 ¡El amor propio es lo más importante! Te shippeas contigo mismo al 100%.', ephemeral: true });
        }
        // --- Fin Verificaciones ---

        // 2. Generar un porcentaje de compatibilidad DETERMINISTA
        // Se basa en los IDs de los usuarios para que el resultado sea siempre el mismo para la misma pareja.
        const sortedIds = [user1.id, user2.id].sort(); // Ordenar IDs para que ship(A,B) sea igual que ship(B,A)
        const combinedId = sortedIds[0] + sortedIds[1];

        let sum = 0;
        for (let i = 0; i < combinedId.length; i++) {
            sum += combinedId.charCodeAt(i);
        }
        const compatibility = sum % 101; // Resultado de 0 a 100

        // 3. Crear el nombre de la pareja
        // Tomamos la primera mitad del primer nombre y la segunda mitad del segundo.
        const name1 = user1.displayName;
        const name2 = user2.displayName;
        const shipName = name1.slice(0, Math.ceil(name1.length / 2)) + name2.slice(Math.floor(name2.length / 2));

        // 4. Crear una barra de progreso visual
        const filledBlocks = Math.round(compatibility / 10);
        const emptyBlocks = 10 - filledBlocks;
        const progressBar = '❤️'.repeat(filledBlocks) + '🖤'.repeat(emptyBlocks);

        // 5. Determinar un comentario divertido basado en el porcentaje
        let shipComment;
        if (compatibility < 25) {
            shipComment = "Parece que solo pueden ser amigos... 😬";
        } else if (compatibility < 50) {
            shipComment = "Hay una pequeña chispa, ¿quizás? 🤔";
        } else if (compatibility < 75) {
            shipComment = "¡Uy! Aquí hay bastante potencial. 😉";
        } else {
            shipComment = "¡Esto es amor verdadero! ¡Que suene la marcha nupcial! 💒";
        }

        // 6. Construir el mensaje de respuesta (Embed)
        const shipEmbed = new EmbedBuilder()
            .setColor('#FFC0CB') // Un color rosa
            .setTitle('💖 Calculadora de Amor 💖')
            .setDescription(`Analizando la compatibilidad entre **${user1.displayName}** y **${user2.displayName}**...`)
            .addFields(
                { name: '💞 Nombre de Pareja', value: `**${shipName}**`, inline: true },
                { name: '📈 Compatibilidad', value: `**${compatibility}%**`, inline: true },
                { name: '📊 Medidor de Amor', value: progressBar },
                { name: '💌 Veredicto del Amor', value: `*${shipComment}*` }
            )
            .setThumbnail('https://media.tenor.com/4Oz_B30BYqEAAAAM/kaguya-sama-love-is-war-fujiwara-chika.gif') // Un corazón para decorar
            .setFooter({ text: `Shippeo solicitado por ${interaction.user.tag}`})
            .setTimestamp();
        
        await interaction.reply({ embeds: [shipEmbed] });
    }
};