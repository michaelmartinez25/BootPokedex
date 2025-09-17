export function cleanInput(input: string): string[] {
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