const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('link')
        .setDescription('Generate a link'),
    async execute(interaction) {
        // placeholder: will be routed to button UI instead
        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('generate_link')
                .setLabel('Generate Link')
                .setStyle(ButtonStyle.Primary)
        );

        await interaction.reply({ content: 'Click the button to generate a link:', components: [row], ephemeral: true });
    },
};