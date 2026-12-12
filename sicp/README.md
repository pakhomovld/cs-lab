# SICP

Independent study of [Structure and Interpretation of Computer Programs](https://web.mit.edu/6.001/6.037/sicp.pdf),
Second Edition, by Harold Abelson and Gerald Jay Sussman with Julie Sussman.

I use Scheme in [Racket](https://racket-lang.org/) with the
[sicp package](https://docs.racket-lang.org/sicp-manual/).

## Exercises

Group solutions by chapter under `sicp/`. Use the exercise number as the file
name and start each file with `#lang sicp`.

```text
chapter_01/
    1.01.rkt
    1.02.rkt
    1.03.rkt
```

## Running a solution

Install Racket, then run the following commands from the repository root.
Install the package once.

```sh
raco pkg install --auto sicp
```

Once you have a solution for exercise 1.1, run it with Racket.

```sh
racket sicp/chapter_01/1.01.rkt
```
