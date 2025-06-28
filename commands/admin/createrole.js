module.exports = {
    name: 'createrole',
    description: 'Crea un rol nuevo',
    run: async (message, args) => {
        // Verificar que el usuario que ejecuta el comando tiene permisos de administrador
        if (!message.member.permissions.has('MANAGE_ROLES')) {
            return message.reply("No tienes permisos para crear roles.");
        }

        // Verificar si se ha proporcionado un nombre para el rol
        const roleName = args.join(" ");
        if (!roleName) {
            return message.reply("Debes proporcionar un nombre para el nuevo rol.");
        }

        // Intentar crear el rol
        try {
            const newRole = await message.guild.roles.create({
                name: roleName,
                color: 'BLUE', // Puedes cambiar el color del rol
                permissions: [] // Aquí puedes definir permisos específicos
            });
            message.channel.send(`Rol **${newRole.name}** creado exitosamente.`);
        } catch (error) {
            console.error(error);
            message.reply("Hubo un error al intentar crear el rol.");
        }
    }
};
