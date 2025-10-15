#!/usr/bin/env node

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';

// ANSI escape codes for bold and yellow color
const boldYellow = '\x1b[1m\x1b[33m'; // Bold and Yellow
const reset = '\x1b[0m'; // Reset the formatting

// Display the ASCII logo in bold and yellow
console.log(`${boldYellow}
 _____                   ____  _                   _ 
|  _  |___ _ _ _ ___ ___|    \\|_|___ ___ ___ ___ _| |
|   __| . | | | | -_|  _|  |  | |_ -|  _| . |  _| . |
|__|  |___|_____|___|_| |____/|_|___|___|___|_| |___|
                    by RonaldZav
${reset}`);

// Resolve __dirname in ES modules
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Get the project name (or use a default name)
const projectName = process.argv[2] || 'example-bot';

// Path to the template that will be used to generate the project
const templatePath = path.join(__dirname, '../templates/default');
// Target path where the template will be copied
const targetPath = path.join(process.cwd(), projectName);

console.log(`Creating project "${projectName}"...`);

fs.copy(templatePath, targetPath)
    .then(() => {
        console.log(`✅ Project created at: ${targetPath}`);
        console.log(`📦 Installing dependencies...`);
        // Run `npm install --no-progress` in the new project's folder
        exec('npm install --no-progress', { cwd: targetPath }, (error, stdout, stderr) => {
            if (error) {
                console.error(`❌ Error installing dependencies:\n${stderr}`);
                process.exit(1);
            }
            console.log(`✅ Project is ready!`);
            console.log(`👉 Go to the project folder: cd ${projectName}`);
            console.log(`🚀 Start with: npm run start`);
        });
    })
    .catch(err => {
        console.error('❌ Error creating the project:', err);
    });
