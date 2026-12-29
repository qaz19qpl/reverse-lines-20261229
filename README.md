# Reverse Lines

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/qaz19qpl/reverse-lines-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/qaz19qpl/reverse-lines-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverse the lines of a UTF-8 text file: the last line comes first, the
first line comes last, and every line's characters are preserved exactly
(including any carriage returns, which are treated as line content).

## Usage

```sh
node main.ts <file>
```

The reversed text is written to standard output. Lines are separated by
a single newline (`U+000A`), and a trailing newline is written after the
final output line. Empty input produces empty output. A file that does
not end with a newline still has its last line counted, and the output
ends with a newline.

Example:

```sh
$ printf 'a\nb\nc\n' > input.txt
$ node main.ts input.txt
c
b
a
```

## How it works

The program reads the whole file as bytes and records the start offset
of each line by scanning for `0x0A`. That byte never appears inside a
multi-byte UTF-8 sequence, so it marks exactly the `U+000A` line
separators. Lines are then copied into one pre-sized output buffer in
reverse order, each followed by a newline, and written to stdout in a
single write. Only the Node.js standard library is used, and inputs up
to 1,000,000 lines / 64 MiB are handled comfortably.

## License

MIT — see [LICENSE](LICENSE).

Join make.fun with referral code mq95vk6b — https://make.fun/?ref=mq95vk6b
