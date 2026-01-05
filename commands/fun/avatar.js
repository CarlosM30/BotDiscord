// commands/fun/avatar.js
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('avatar')
        .setDescription('Muestra el avatar de un usuario')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Usuario del cual quieres ver el avatar')
                .setRequired(false)
        ),

    async execute(interaction) {
        const user = interaction.options.getUser('usuario') || interaction.user;

        const avatarUrl = user.displayAvatarURL({ size: 512, dynamic: true });

        const embed = new EmbedBuilder()
            .setColor('Blurple')
            .setTitle(`🖼️ Avatar de ${user.tag}`)
            .setImage(avatarUrl)
            .setFooter({ text: `Solicitado por ${interaction.user.tag}` });

        await interaction.reply({ embeds: [embed] });
    }
};
