module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        console.log(`Logged in as ${client.user.tag}`);
        // Optionally register slash commands globally or guild-specific here
    },
};