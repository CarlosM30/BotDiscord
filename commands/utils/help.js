const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Muestra la lista de comandos disponibles por categoría'),

    async execute(interaction) {
        const commandsRoot = path.join(__dirname, '..');
        const commandFiles = [];

        // Recorrer carpetas para obtener comandos
        function collectCommands(dir) {
            const files = fs.readdirSync(dir);
            for (const file of files) {
                const fullPath = path.join(dir, file);
                const stat = fs.statSync(fullPath);
                if (stat.isDirectory()) {
                    if (file.toLowerCase() === 'fun18') continue;
                    collectCommands(fullPath);
                } else if (file.endsWith('.js') && file !== 'help.js') {
                    commandFiles.push(fullPath);
                }
            }
        }

        collectCommands(commandsRoot);

        // Agrupar comandos por carpeta
        const grouped = {};
        for (const file of commandFiles) {
            const command = require(file);
            if (!command.data) continue;

            const folder = path.dirname(path.relative(commandsRoot, file)).split(path.sep)[0] || 'General';
            if (!grouped[folder]) grouped[folder] = [];

            grouped[folder].push(`🔹 \`/${command.data.name}\` – ${command.data.description}`);
        }

        const categories = Object.keys(grouped);
        const buttons = new ActionRowBuilder();

        categories.slice(0, 5).forEach((category, index) => {
            buttons.addComponents(
                new ButtonBuilder()
                    .setCustomId(`help-${category}`)
                    .setLabel(category.charAt(0).toUpperCase() + category.slice(1))
                    .setStyle(ButtonStyle.Primary)
            );
        });

        const embed = new EmbedBuilder()
            .setColor('#ce2c09')
            .setTitle('📘 Ayuda Interactiva')
            .setDescription('Haz clic en una categoría para ver los comandos disponibles.')
            .setFooter({
                text: '🤖 Usa los comandos con sabiduría y respeto',
                iconURL: interaction.client.user.displayAvatarURL(),
            });

        await interaction.reply({
            embeds: [embed],
            components: [buttons],
            ephemeral: true
        });

        // Crear collector para los botones
        const collector = interaction.channel.createMessageComponentCollector({
            filter: i => i.customId.startsWith('help-') && i.user.id === interaction.user.id,
            time: 60_000
        });

        collector.on('collect', async i => {
            const selected = i.customId.replace('help-', '');
            const commandsList = grouped[selected];

            const embedCategory = new EmbedBuilder()
                .setColor('#0d88ce')
                .setTitle(`📂 Comandos de ${selected.charAt(0).toUpperCase() + selected.slice(1)}`)
                .setDescription(commandsList.join('\n'))
                .setFooter({
                    text: '✅ Usa /help para volver a empezar',
                    iconURL: interaction.client.user.displayAvatarURL()
                });

            await i.update({ embeds: [embedCategory], components: [buttons], ephemeral: true });
        });

        collector.on('end', async () => {
            buttons.components.forEach(btn => btn.setDisabled(true));
            await interaction.editReply({
                components: [buttons]
            }).catch(() => {});
        });
    }
};
