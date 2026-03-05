const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('premium-link')
        .setDescription('Generate a premium link (requires premium)')
        .addStringOption(option =>
            option.setName('type')
                .setDescription('Type of premium link')
                .setRequired(false)
        ),
    async execute(interaction) {
        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('generate_premium_link')
                .setLabel('Generate Premium Link')
                .setStyle(ButtonStyle.Success)
        );

        await interaction.reply({ content: 'Click to generate a premium link:', components: [row], ephemeral: true });
    },
};