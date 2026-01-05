const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Borra cierta cantidad de mensajes del canal')
        .addIntegerOption(option =>
            option.setName('cantidad')
                .setDescription('Cantidad de mensajes a borrar (1-100)')
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

    async execute(interaction) {
        const deleteCount = interaction.options.getInteger('cantidad');

        if (deleteCount < 1 || deleteCount > 100) {
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('❌ Error')
                .setDescription('Debes proporcionar un número entre **1 y 100** para la cantidad de mensajes a eliminar.')
                .setFooter({ text: `Solicitado por ${interaction.user.username}`, iconURL: interaction.user.displayAvatarURL() })
                .setTimestamp();
            return interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }

        try {
            // Obtener mensajes recientes
            const fetchedMessages = await interaction.channel.messages.fetch({ limit: deleteCount });

            // Filtrar mensajes con menos de 14 días
            const now = Date.now();
            const TWO_WEEKS = 14 * 24 * 60 * 60 * 1000;
            const messagesToDelete = fetchedMessages.filter(msg => (now - msg.createdTimestamp) < TWO_WEEKS);

            if (messagesToDelete.size === 0) {
                const errorEmbed = new EmbedBuilder()
                    .setColor(0xFF0000)
                    .setTitle('⚠️ Mensajes demasiado antiguos')
                    .setDescription('No se pueden eliminar mensajes de más de **14 días**.')
                    .setFooter({
                        text: `Sistema de Moderación - ${interaction.client.user.username}`,
                        iconURL: interaction.client.user.displayAvatarURL()
                    })
                    .setTimestamp();

                return interaction.reply({ embeds: [errorEmbed], ephemeral: true });
            }

            await interaction.channel.bulkDelete(messagesToDelete);

            const successEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('✅ Eliminación exitosa')
                .setDescription(`Se han eliminado **${messagesToDelete.size}** mensajes correctamente.`)
                .setFooter({
                    text: `Sistema de Moderación - ${interaction.client.user.username}`,
                    iconURL: interaction.client.user.displayAvatarURL()
                })
                .setTimestamp();

            await interaction.reply({ embeds: [successEmbed], ephemeral: true });

        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('❌ Error inesperado')
                .setDescription('Hubo un error al intentar eliminar los mensajes.\n```' + error.message + '```')
                .setFooter({
                    text: `Sistema de Moderación - ${interaction.client.user.username}`,
                    iconURL: interaction.client.user.displayAvatarURL()
                })
                .setTimestamp();
            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    },
};

/*const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'clear',
    description: 'Borra cierta cantidad de mensajes de un canal',
    run: async (message, args) => {
        // Verificar si el usuario proporcionó un número válido de mensajes a borrar
        const deleteCount = parseInt(args[0], 10);

        if (!deleteCount || deleteCount < 1 || deleteCount > 100) {
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000) // Rojo para errores
                .setTitle('❌ Error')
                .setDescription('Debes proporcionar un número entre **1 y 100** para la cantidad de mensajes a eliminar.')
                .setFooter({ text: `Solicitado por ${message.author.username}`, iconURL: message.author.displayAvatarURL() })
                .setTimestamp();
            return message.reply({ embeds: [errorEmbed] });
        }

        try {
            await message.delete(); // Borra el comando del usuario

            // Obtener mensajes recientes
            const fetchedMessages = await message.channel.messages.fetch({ limit: deleteCount });

            // Filtrar mensajes demasiado antiguos (más de 14 días)
            const now = Date.now();
            const messagesToDelete = fetchedMessages.filter(msg => (now - msg.createdTimestamp) < 1209600000); // 14 días en ms

            if (messagesToDelete.size === 0) {
                const errorEmbed = new EmbedBuilder()
                    .setColor(0xFF0000)
                    .setTitle('⚠️ Mensajes demasiado antiguos')
                    .setDescription('No se pueden eliminar mensajes de más de **14 días**.')
                    .setFooter({ 
                        text: `Sistema de Moderación - ${message.client.user.username}`, 
                        iconURL: message.client.user.displayAvatarURL() 
                    })
                    .setTimestamp();
                    message.channel.send({ embeds: [errorEmbed] }).then(msg => {
                        setTimeout(() => msg.delete(), 5000); // Borra el mensaje después de 5 segundos
                    });
                
                    return;
                
            }

            // Eliminar los mensajes filtrados
            await message.channel.bulkDelete(messagesToDelete);

            // Confirmación opcional
            const successEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Verde para éxito
                .setTitle('✅ Eliminación exitosa')
                .setDescription(`Se han eliminado **${messagesToDelete.size}** mensajes correctamente.`)
                .setFooter({ 
                    text: `Sistema de Moderacion - ${message.client.user.username}`, iconURL: message.client.user.displayAvatarURL() })
                .setTimestamp();
            const confirmationMessage = await message.channel.send({ embeds: [successEmbed] });

            setTimeout(() => confirmationMessage.delete(), 5000); // Elimina la confirmación tras 5 segundos

        } catch (error) {
            console.error(error);
            const errorEmbed = new EmbedBuilder()
                .setColor(0xFF0000)
                .setTitle('❌ Error inesperado')
                .setDescription('Hubo un error al intentar eliminar los mensajes.\n```' + error.message + '```')
                .setFooter({ text: `Sistema de Moderacion - ${message.client.user.username}`, iconURL: message.client.user.displayAvatarURL() })
                .setTimestamp();
            const confirmationMessage = await message.channel.send({ embeds: [errorEmbed] });
            setTimeout(() => confirmationMessage.delete(), 5000);
        }
    }
};*/