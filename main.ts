// Reverse the lines of a UTF-8 text file and write them to stdout.
//
// Usage: node main.ts <file>
//
// Lines are separated by U+000A. A trailing newline terminates the last
// line rather than starting a new empty one, so "a\nb\n" and "a\nb" both
// contain the two lines "a" and "b". Empty input contains no lines and
// produces no output. Carriage returns are ordinary line content.
//
// The file is handled as bytes: 0x0A never occurs inside a multi-byte
// UTF-8 sequence, so splitting on that byte splits exactly on U+000A and
// every other byte of each line is copied through unchanged.

import { readFileSync } from "node:fs";

const NEWLINE = 0x0a;

function main(): void {
  const path: string | undefined = process.argv[2];
  if (path === undefined) {
    process.stderr.write("usage: node main.ts <file>\n");
    process.exitCode = 1;
    return;
  }

  const input: Buffer = readFileSync(path);
  if (input.length === 0) {
    return;
  }

  // Start offset of every line. A newline at the very end of the file
  // terminates the last line, so it does not add another start offset.
  const starts: number[] = [0];
  let searchFrom = 0;
  for (;;) {
    const at: number = input.indexOf(NEWLINE, searchFrom);
    if (at === -1) {
      break;
    }
    if (at + 1 < input.length) {
      starts.push(at + 1);
    }
    searchFrom = at + 1;
  }

  const endsWithNewline: boolean = input[input.length - 1] === NEWLINE;
  // Output holds every line plus one newline after each. That is the
  // input size when it already ends with a newline, one byte more when
  // the final line was unterminated.
  const output: Buffer = Buffer.allocUnsafe(
    endsWithNewline ? input.length : input.length + 1,
  );

  let writeAt = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start: number = starts[i];
    let end: number;
    if (i + 1 < starts.length) {
      end = starts[i + 1] - 1; // exclude this line's newline
    } else {
      end = endsWithNewline ? input.length - 1 : input.length;
    }
    input.copy(output, writeAt, start, end);
    writeAt += end - start;
    output[writeAt] = NEWLINE;
    writeAt += 1;
  }

  process.stdout.write(output);
}

main();
