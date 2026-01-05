const { SlashCommandBuilder } = require('discord.js');
const connection = require('../../database.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('configurar')
        .setDescription('Configura canales de bienvenida, sugerencias, reportes y reglas')
        .addChannelOption(option => option.setName('bienvenida').setDescription('Canal de bienvenida').setRequired(true))
        .addChannelOption(option => option.setName('sugerencias').setDescription('Canal de sugerencias').setRequired(true))
        .addChannelOption(option => option.setName('reportes').setDescription('Canal de reportes').setRequired(true))
        .addChannelOption(option => option.setName('reglas').setDescription('Canal de reglas').setRequired(true)),

    async execute(interaction) {
        const idServidor = interaction.guild.id;
        const canalBienvenida = interaction.options.getChannel('bienvenida').id;
        const canalSugerencias = interaction.options.getChannel('sugerencias').id;
        const canalReportes = interaction.options.getChannel('reportes').id;
        const canalReglas = interaction.options.getChannel('reglas').id;

        const sql = `
          INSERT INTO servidores_config (id_servidor, canal_bienvenida, canal_sugerencias, canal_reportes, canal_reglas)
          VALUES (?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            canal_bienvenida = VALUES(canal_bienvenida),
            canal_sugerencias = VALUES(canal_sugerencias),
            canal_reportes = VALUES(canal_reportes),
            canal_reglas = VALUES(canal_reglas)
        `;

        connection.query(sql, [idServidor, canalBienvenida, canalSugerencias, canalReportes, canalReglas], (error) => {
            if (error) {
                console.error(error);
                return interaction.reply({ content: '❌ Error al guardar la configuración.', ephemeral: true });
            }
            interaction.reply({ content: '✅ Configuración guardada correctamente.', ephemeral: true });
        });
    },
};
