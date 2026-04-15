import type { State } from './types.js';

export function startREPL(state: State): void {
    state.rl.on('line', async (line) => {
        const words = cleanInput(line);
        if (words.length === 0) {
            state.rl.prompt();
            return;
        }

        const commandName = words[0];
        const command = state.commands[commandName];

        if (command) {
            try {
                await command.callback(state, ...words.slice(1));
            } catch (error: unknown) {
                console.error(error);
            }
        } else {
            console.log('Unknown command');
        }

        state.rl.prompt();
    });

    state.rl.on('close', () => {
        process.exit(0);
    });

    state.rl.prompt();
}

export function cleanInput(input: string): string[] {
    return input
        .split(/\s+/)
        .map((word) => word.toLowerCase().trim())
        .filter(Boolean);
}
