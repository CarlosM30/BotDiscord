const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'avatar',
    description: 'Obtén el avatar del usuario',
    run: async (message) => {
        // Comprobar si se mencionó a un usuario
        const target = message.mentions.users.first() || message.author;
        if (!target) return message.reply("Introduce un usuario válido.");

        // Obtener el miembro del servidor
        const member = await message.guild.members.fetch(target.id);
        if (!member) return message.reply("No se pudo encontrar al usuario en el servidor.");

        // Obtener la URL del avatar
        const avatar = member.user.displayAvatarURL({ size: 512, dynamic: true });

        // Crear el embed con el avatar del usuario
        const embed = new EmbedBuilder()
            .setColor('Blurple')
            .setTitle(`Avatar de ${member.user.tag}`)
            .setImage(avatar)
            .setFooter({ text: `Solicitado por ${message.author.tag}` });

        // Enviar el embed como respuesta
        message.reply({ embeds: [embed] });
    },
};
