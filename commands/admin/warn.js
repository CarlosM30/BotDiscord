// commands/admin/warn.js
const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
// Asegúrate de que la ruta al archivo de la base de datos sea correcta desde esta ubicación
const connection = require('../../database.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('warn')
        .setDescription('Advierte a un usuario por romper las reglas.')
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers) // Permiso para moderar miembros
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('El usuario que recibirá la advertencia.')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('razon')
                .setDescription('La razón de la advertencia.')
                .setRequired(true)),

    async execute(interaction) {
        const targetUser = interaction.options.getUser('usuario');
        const reason = interaction.options.getString('razon');
        const targetMember = await interaction.guild.members.fetch(targetUser.id);

        // --- Verificaciones Previas ---
        if (targetUser.bot) {
            return await interaction.reply({ content: '❌ No puedes advertir a un bot.', ephemeral: true });
        }
        if (targetUser.id === interaction.user.id) {
            return await interaction.reply({ content: '❌ No puedes advertirte a ti mismo.', ephemeral: true });
        }
        if (targetMember.permissions.has(PermissionFlagsBits.ModerateMembers)) {
            return await interaction.reply({ content: '❌ No puedes advertir a otro miembro del staff.', ephemeral: true });
        }
        // --- Fin Verificaciones ---

        await interaction.deferReply({ ephemeral: true }); // Respuesta solo visible para el moderador

        try {
            // 1. Guardar la advertencia en la base de datos
            const insertQuery = 'INSERT INTO advertencias (id_servidor, id_usuario, id_moderador, razon) VALUES (?, ?, ?, ?)';
            connection.query(insertQuery, [interaction.guild.id, targetUser.id, interaction.user.id, reason], async (err, results) => {
                if (err) {
                    console.error("Error al insertar advertencia:", err);
                    await interaction.followUp('❌ Hubo un error al registrar la advertencia en la base de datos.');
                    return;
                }

                // 2. Intentar enviar un MD al usuario advertido
                const dmEmbed = new EmbedBuilder()
                    .setColor('Orange')
                    .setTitle('⚠️ Has recibido una advertencia')
                    .setDescription(`Has sido advertido en el servidor **${interaction.guild.name}**.`)
                    .addFields(
                        { name: 'Razón', value: reason },
                        { name: 'Moderador', value: interaction.user.tag }
                    )
                    .setTimestamp();
                
                await targetUser.send({ embeds: [dmEmbed] }).catch(dmError => {
                    console.log(`No se pudo enviar MD a ${targetUser.tag}. Error: ${dmError.message}`);
                });

                // 3. Comprobar el total de advertencias y tomar acción si es necesario
                const countQuery = 'SELECT COUNT(*) AS total_warnings FROM advertencias WHERE id_servidor = ? AND id_usuario = ?';
                connection.query(countQuery, [interaction.guild.id, targetUser.id], async (countErr, countResults) => {
                    if (countErr) {
                        console.error("Error al contar advertencias:", countErr);
                        await interaction.followUp('✅ Advertencia registrada, pero no se pudo verificar el total.');
                        return;
                    }

                    const warnCount = countResults[0].total_warnings;
                    const BAN_THRESHOLD = 3; // Límite de advertencias antes del baneo

                    // Embed de confirmación para el canal
                    const confirmationEmbed = new EmbedBuilder()
                        .setColor('Green')
                        .setTitle('✅ Usuario Advertido')
                        .setDescription(`**${targetUser.tag}** ha sido advertido.`)
                        .addFields(
                            { name: 'Razón', value: reason },
                            { name: 'Advertencias totales', value: `${warnCount}` }
                        )
                        .setFooter({ text: `Advertido por ${interaction.user.tag}`})
                        .setTimestamp();
                    
                    // Enviar confirmación al canal donde se usó el comando (público)
                    await interaction.channel.send({ embeds: [confirmationEmbed] });
                    // Enviar confirmación al moderador (privado)
                    await interaction.followUp('La advertencia ha sido registrada y notificada.');


                    // 4. Lógica de baneo automático
                    if (warnCount >= BAN_THRESHOLD) {
                        try {
                            await targetMember.ban({ reason: `Acumulación de ${warnCount} advertencias.` });
                            const banEmbed = new EmbedBuilder()
                                .setColor('Red')
                                .setTitle('⛔ Usuario Baneado Automáticamente')
                                .setDescription(`**${targetUser.tag}** ha sido baneado por alcanzar el límite de **${BAN_THRESHOLD}** advertencias.`)
                                .setTimestamp();
                            await interaction.channel.send({ embeds: [banEmbed] });
                        } catch (banError) {
                            console.error("Error al banear automáticamente:", banError);
                            await interaction.channel.send(`⚠️ No se pudo banear a **${targetUser.tag}**. Revisa mis permisos.`);
                        }
                    }
                });
            });
        } catch (error) {
            console.error(error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: '❌ Ocurrió un error inesperado.', ephemeral: true });
            } else {
                await interaction.followUp({ content: '❌ Ocurrió un error inesperado.', ephemeral: true });
            }
        }
    }
};