# Programming

Lessons with my mentor, small projects, and experiments in Python, Go, C, and
JavaScript. I often implement the same exercise in several languages. Some files
are unfinished drafts. Most examples define their inputs in the source.

## Quick start

Run all commands from the repository root. Use Python 3, Go 1.25.2 or newer
(see [go.mod](../go.mod)), a C11 compiler, or Node.js for the example you choose.
Python and Go examples use only the standard library. Snake also needs ncurses.

```sh
python3 programming/sorting/python/selection_sort.py
go run ./programming/sorting/go/selection_sort
go run ./programming/joy programming/joy/main.joy
```

Exercises are grouped by topic and then language. Each Go program has its own
directory. [Game of Life](game_of_life/main.go), [Joy](#joy), and the
[CPU emulator](#cpu-emulator) have separate project directories.

## Exercise index

### Arrays

| Exercise | Implementations |
| --- | --- |
| Check whether an array is sorted | [C](arrays/c/check_sorted.c) |
| Dynamic array | [Python](arrays/python/dynamic_array.py) |
| Longest monotonic subarray | [Python](arrays/python/longest_monotonic_subarray.py) |
| Remove an element in place | [Python](arrays/python/remove_element.py) |
| Summary ranges | [Python](arrays/python/summary_ranges.py) |

### Linked lists

| Exercise | Implementations |
| --- | --- |
| Linked list operations and quicksort | [C](linked_lists/c/linked_list.c), [Go](linked_lists/go/main.go) |
| Recursive list length, concatenation, deletion, search, and deduplication | [Go](linked_lists/go/main.go) |

### Recursion

| Exercise | Implementations |
| --- | --- |
| Addition, multiplication, and array maximum | [Python](recursion/python/addition_of_two.py) |
| Factorial | [Python](recursion/python/factorial.py), [Go](recursion/go/factorial/main.go) |
| Iterative and recursive factorial / Fibonacci, including memoization | [Go](recursion/go/fibonacci/main.go) |
| Tower of Hanoi | [Python](recursion/python/hanoi.py) |
| Recursive filtering and string partitions | [Python](recursion/python/less_recursive.py) |
| Array multiplication exercise | [Python](recursion/python/multiplication_array.py) |
| Permutations | [Python](recursion/python/permutations.py), [Go](recursion/go/permutations/main.go) |
| String unpacking | [Python](recursion/python/unpack_string.py) |

### Sorting

| Exercise | Implementations |
| --- | --- |
| Bubble sort and gnome sort | [Python](sorting/python/bubble_sort.py), [Go](sorting/go/bubble_sort/main.go) |
| Merge sort | [Go](sorting/go/merge_sort/main.go) |
| Quicksort | [Python](sorting/python/quick_sort.py), [Joy](joy/main.joy) |
| Selection sort | [Python](sorting/python/selection_sort.py), [Go](sorting/go/selection_sort/main.go) |

### Strings

| Exercise | Implementations |
| --- | --- |
| String length, concatenation, case conversion, padding, and more | [C](strings/c/string_utils.c) |
| String compression III | [Python](strings/python/string_compression_3.py) |
| Palindrome validation | [Python](strings/python/valid_palindrome.py) |
| Palindrome validation with one deletion | [Python](strings/python/valid_palindrome_2.py) |
| Parentheses validation | [Python](strings/python/valid_parentheses.py) |

### Games

| Exercise | Implementations |
| --- | --- |
| Snake in the terminal | [C](games/c/snake.c) |
| Tic-tac-toe, game states, and minimax | [Python](games/python/tic_tac_toe.py) |
| Conway's Game of Life | [Go](game_of_life/main.go) |

### Joy

The [Joy evaluator](joy/main.go) reads a source file in reverse Polish notation
and stores the program as a linked list. The project's final exercise is
[quicksort written in Joy](joy/main.joy). Run it from the repository root.

```sh
go run ./programming/joy programming/joy/main.joy
```

Before executing each item, the evaluator prints the item, the current stack
(top on the right), and the rest of the program. The last line shows the final
stack.

Integers, the booleans `true` and `false`, and lists go onto the stack as
values. Square brackets group a list, which can contain other lists.
`[3 2 +] first` leaves `3` because the items inside the brackets remain
unevaluated.

| Operation | Example input | Final stack |
| --- | --- | --- |
| Integer arithmetic (`+`, `-`, `*`, `/`) | `3 2 + 4 *` | `20` |
| Change sign | `5 neg` | `-5` |
| Duplicate the top value | `2 dup` | `2 2` |
| Swap the top two values | `1 2 swap` | `2 1` |
| Rotate the top three values | `1 2 3 rot` | `2 3 1` |
| Take the first item | `[[1 2] 3] first` | `[1 2]` |
| Take the rest of a list | `[1 2 3] rest` | `[2 3]` |
| Prepend a value to a list | `1 [2 3] cons` | `[1 2 3]` |
| Test whether a list is empty | `[] empty [1] empty` | `true false` |
| Choose a branch | `true [1 2 +] [3 4 *] if 2 *` | `6` |

`if` consumes a condition and two lists. It executes the first list for `true`
or the second for `false`, using the remaining stack, then resumes the program.
For example, `[3 5] dup empty [] [rest] if` leaves `[5]`. The `dup` keeps
the original list on the stack for `rest` while `empty` consumes the copy.

Joy reports unbalanced brackets, unknown commands, stack underflow, division
by zero, and type errors in arithmetic and list operations. `first` and `rest`
also report an error on `[]`. If the condition is non-boolean, `if` consumes
all three operands and skips both branches. Selecting a branch that is not a
list causes a Go panic.

### CPU Emulator

Work has started on a [JavaScript CPU emulator](cpu_emulator/cpu.js) to explore
how instructions use registers and memory. The current draft includes factorial,
an array order check, and an unfinished binary addition routine.

```sh
node programming/cpu_emulator/cpu.js
```

## Run an example

### Python

```sh
python3 programming/sorting/python/selection_sort.py
```

### Go

```sh
go run ./programming/sorting/go/selection_sort
go run ./programming/recursion/go/factorial
go run ./programming/recursion/go/fibonacci
go run ./programming/linked_lists/go
go run ./programming/joy programming/joy/main.joy
go run ./programming/game_of_life
```

Game of Life prints 60 generations of a glider on a 15×15 board, with a 200 ms
delay between generations. It finishes after about 12 seconds. Use `Ctrl+C` to
stop early. To change the starting pattern, edit `main` in
[game_of_life/main.go](game_of_life/main.go).

Build all Go examples and run static checks without writing binaries to the
source directories.

```sh
go build ./...
go vet ./...
```

To keep a runnable binary, put it in `build/` at the repository root.

```sh
mkdir -p build
go build -o build/joy ./programming/joy
./build/joy programming/joy/main.joy
```

### C

Compile each program separately. Git ignores the root `build/` directory.

```sh
mkdir -p build
cc -std=c11 -Wall -Wextra programming/linked_lists/c/linked_list.c -o build/linked_list
./build/linked_list
```

Snake requires the ncurses headers and library. Run it in an interactive
terminal. Use `w`, `a`, `s`, and `d` to move and `Ctrl+C` to stop.

```sh
mkdir -p build
cc -std=c11 -Wall -Wextra programming/games/c/snake.c -o build/snake -lncurses
./build/snake
```

## Adding exercises

- Put Python and C files in `programming/<topic>/python/` and `programming/<topic>/c/`.
- Put each Go program in `programming/<topic>/go/<exercise>/main.go`.
- Keep related exercises in an existing lesson project when they share a program.
- Use descriptive `snake_case` names and link each exercise in the index.
- Keep lesson notes with the exercise and compiled output in `build/`.

## License

[MIT](../LICENSE).
