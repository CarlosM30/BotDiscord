const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('spam')
        .setDescription('Menciona a un usuario una cantidad limitada de veces (máx 50).')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Usuario a mencionar')
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option.setName('cantidad')
                .setDescription('Número de veces a mencionar (máx 50)')
                .setRequired(true)
        ),

    async execute(interaction) {
        const userToSpam = interaction.options.getUser('usuario');
        const spamCount = interaction.options.getInteger('cantidad');

        if (spamCount < 1 || spamCount > 50) {
            return interaction.reply({ content: '❌ La cantidad debe estar entre 1 y 50.', ephemeral: true });
        }

        await interaction.reply(`Enviando ${spamCount} menciones a ${userToSpam.username}...`);

        for (let i = 0; i < spamCount; i++) {
            await interaction.channel.send(`<@${userToSpam.id}>`);
            await new Promise(resolve => setTimeout(resolve, 500)); // 0.5s entre menciones
        }

        await interaction.followUp(`✅ Listo, mencioné a ${userToSpam.username} ${spamCount} veces.`);
    }
};
