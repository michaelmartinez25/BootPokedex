import * as readline from 'node:readline';
export function cleanInput(input) {
    // User inputs will be split, with each element stripped of whitespace and set to lowercase
    var final = [];
    var clean = input.trim().split(' ');
    for (const i in clean) {
        clean[i] = clean[i].trim().toLowerCase();
        if (clean[i] != '' && clean[i] != ' ') {
            final.push(clean[i]);
        }
    }
    return final;
}
export function startREPL() {
    const { createInterface } = readline;
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    rl.prompt();
    rl.on('line', (line) => {
        var command = cleanInput(line);
        if (command.length == 0) {
            rl.prompt();
        }
        else {
            console.log("Your command was: " + command[0]);
            rl.prompt();
        }
    });
}
