const client = require('../index');

module.exports = {
    name: 'interactionCreate',
    async execute(interaction) {
        if (interaction.isCommand()) {
            const command = interaction.client.commands.get(interaction.commandName);
            if (!command) return;
            try {
                await command.execute(interaction);
            } catch (error) {
                console.error(error);
                await interaction.reply({ content: 'There was an error executing that command.', ephemeral: true });
            }
        } else if (interaction.isButton()) {
            // button handling
            const id = interaction.customId;
            switch (id) {
                case 'generate_link':
                    await interaction.reply({ content: 'Link generation logic would run here.', ephemeral: true });
                    break;
                case 'generate_premium_link':
                    await interaction.reply({ content: 'Premium link logic would run here.', ephemeral: true });
                    break;
                // add additional button handlers such as verify button, captcha, etc.
                default:
                    await interaction.reply({ content: "Unhandled button interaction.", ephemeral: true });
            }
        }
    },
};