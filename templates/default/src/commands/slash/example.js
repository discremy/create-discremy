const { ApplicationCommandOptionType } = require("discord.js");

module.exports = {
    name: "example",
    description: "Example command.",
    userPerms: [],
    botPerms: [],
    options: [
        {
            name: "option",
            description: "Selecciona el módulo a configurar",
            type: ApplicationCommandOptionType.String,
            required: true,
            choices: [
                { name: "One", value: "one-option" },
                { name: "Two", value: "two-option" },
            ]
        },
    ],

    run: async (client, interaction) => {

        await interaction.reply("Hello World");
    }};