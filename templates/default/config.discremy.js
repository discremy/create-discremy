const { GatewayIntentBits } = require("discord.js")

module.exports = {
    bot: {
        token: "",
        clientId: "",
        clientSecret: "",
    },
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.GuildInvites,
        GatewayIntentBits.MessageContent
    ],
    api: {
        enabled: false,
        port: 3000
    },
    modules: {
        mongodb: {
            enabled: false,
            uri: "mongodb+srv://<user>:<password>@<host>/",
            name: "powerdiscord" // Name of your database
        }
    }
}
