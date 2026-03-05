const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('admin')
        .setDescription('Admin helper command with subcommands')
        .addSubcommand(sub =>
            sub.setName('addlink').setDescription('Add a link to the pool').addStringOption(opt => opt.setName('url').setRequired(true))
        )
        .addSubcommand(sub =>
            sub.setName('removelink').setDescription('Remove a link').addStringOption(opt => opt.setName('url').setRequired(true))
        )
        .addSubcommand(sub =>
            sub.setName('addpremium').setDescription('Grant premium').addUserOption(opt => opt.setName('user').setRequired(true))
        )
        .addSubcommand(sub =>
            sub.setName('removepremium').setDescription('Revoke premium').addUserOption(opt => opt.setName('user').setRequired(true))
        )
        .addSubcommand(sub =>
            sub.setName('blacklist').setDescription('Blacklist a user').addUserOption(opt => opt.setName('user').setRequired(true))
        )
        .addSubcommand(sub =>
            sub.setName('unblacklist').setDescription('Unblacklist a user').addUserOption(opt => opt.setName('user').setRequired(true))
        )
        .addSubcommand(sub =>
            sub.setName('stats').setDescription('Show statistics')
        ),
    async execute(interaction) {
        // routing for each subcommand
        switch (interaction.options.getSubcommand()) {
            case 'addlink':
                // TODO implement
                await interaction.reply({ content: 'Link added (not really yet)', ephemeral: true });
                break;
            case 'removelink':
                await interaction.reply({ content: 'Link removed (not really yet)', ephemeral: true });
                break;
            case 'addpremium':
                await interaction.reply({ content: 'Premium granted (not really yet)', ephemeral: true });
                break;
            case 'removepremium':
                await interaction.reply({ content: 'Premium revoked (not really yet)', ephemeral: true });
                break;
            case 'blacklist':
                await interaction.reply({ content: 'User blacklisted (not really yet)', ephemeral: true });
                break;
            case 'unblacklist':
                await interaction.reply({ content: 'User unblacklisted (not really yet)', ephemeral: true });
                break;
            case 'stats':
                await interaction.reply({ content: 'Stats placeholder', ephemeral: true });
                break;
        }
    },
};