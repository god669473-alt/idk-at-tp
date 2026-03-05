const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Display help information'),
    async execute(interaction) {
        const helpText = `**Available Commands:**
/link - Generate a link
/premium-link - Generate a premium link (premium users only)
/verify - Begin verification process
/stats - Show bot statistics (admins)

**Admin Commands:**
/addlink, /removelink, /addpremium, /removepremium, /blacklist, /unblacklist, /stats
`;
        await interaction.reply({ content: helpText, ephemeral: true });
    },
};