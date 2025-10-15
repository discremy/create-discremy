#!/usr/bin/env node
const PowerDiscord = require('../lib/PowerDiscord');

// Obtén el comando pasado (por ejemplo, "start")
const command = process.argv[2];

switch (command) {
    case 'start':
        const bot = new PowerDiscord();
        bot.connect().catch(err => console.error('Error starting:', err));
        break;
    default:
        console.log('Unknown command. Use: powerdiscord start');
        break;
}
