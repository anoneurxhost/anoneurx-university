/**
 * The Blood course at /courses/blood-language.
 *
 * All Blood code comes from the project in content/blood, so it can be tested: run `blood test` there
 * after a change. `code("lessons/values", "strings")` shows the part between `//#strings` and `//#end`.
 */
const files = import.meta.glob<string>("/content/blood/**/*.blood", { query: "?raw", import: "default", eager: true });

const file = (name: string): string => {
  const text = files[`/content/blood/${name}.blood`];
  if (text === undefined) throw new Error(`content/blood/${name}.blood is missing`);
  return text.trim();
};

const code = (name: string, part: string): string => {
  const found = file(name).match(new RegExp(`^//#${part}\\n([\\s\\S]*?)\\n//#end$`, "m"));
  if (!found) throw new Error(`content/blood/${name}.blood has no part "${part}"`);
  return found[1];
};

/** Text may contain `code` in backticks. */
export type Block =
  | { kind: "text"; text: string }
  | { kind: "note"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "code"; title: string; code: string; lang: "blood" | "sh" | "text" }
  | { kind: "table"; title: string; head: string[]; rows: string[][] };

export interface Chapter {
  id: string;
  title: string;
  summary: string;
  blocks: Block[];
}

export interface Problem {
  id: string;
  title: string;
  level: "Easy" | "Medium" | "Hard";
  task: string;
  hint: string;
  tests: string;
  solution: string;
}

/** The exercise at the end of a chapter. */
export interface Turn {
  task: string;
  hint: string;
  start: { title: string; code: string };
  solution: string;
}

const text = (value: string): Block => ({ kind: "text", text: value });
const note = (value: string): Block => ({ kind: "note", text: value });
const list = (...items: string[]): Block => ({ kind: "list", items });
const table = (title: string, head: string[], ...rows: string[][]): Block => ({ kind: "table", title, head, rows });
const blood = (title: string, name: string, part: string): Block => ({ kind: "code", title, code: code(name, part), lang: "blood" });
const shell = (title: string, value: string): Block => ({ kind: "code", title, code: value, lang: "sh" });
const plain = (title: string, value: string): Block => ({ kind: "code", title, code: value, lang: "text" });

export const BLOOD_VERSION = "0.0.28";
export const BLOOD_REPO = "https://github.com/anomalyco/blood";

/** The first program, complete with the namespace that `blood new hello` uses. */
const helloProgram = `namespace hello\n\n${code("lessons/structure", "structure")}`;

export const chapters: Chapter[] = [
  {
    id: "start",
    title: "Install and first run",
    summary: "Set up Blood and run your first program.",
    blocks: [
      text("Blood is a general-purpose language that compiles to native code and WebAssembly. It checks memory safety when you compile, without a garbage collector."),
      note(`Blood is early pre-alpha: the syntax still changes between versions, and its memory safety check still misses some mistakes. Don't use its own cryptography and TLS code in production, because nobody has audited it. This course was tested with version ${BLOOD_VERSION}.`),
      text("You need Linux (x86-64 or arm64) with glibc 2.27 and Clang 16 or newer, or macOS 15 or newer on Apple Silicon with the Xcode Command Line Tools. On a PC, the processor must be an Intel Haswell, an AMD Zen or newer. Windows support is experimental."),
      shell("Install", `curl -fsSL https://blood-lang.org/install.sh | sh
export PATH="$HOME/.blood/bin:$PATH"
blood --version`),
      shell("Make a project and run it", `blood new hello
cd hello
blood test
blood run`),
      text("`blood new` writes `package.blood`, which describes the project, and `main.blood`, which holds your code. To try an example from this course, paste it at the end of `main.blood` and run `blood test`."),
    ],
  },
  {
    id: "structure",
    title: "Structure of a program",
    summary: "What goes in a file, and where a program begins.",
    blocks: [
      text("A file starts with a `namespace`, followed by constants, types, functions and tests in any order. The program starts at `main`."),
      { kind: "code", title: "main.blood", code: helloProgram, lang: "blood" },
      list(
        "`pub` lets other code use an item, and `priv` keeps it inside its own namespace. If you write neither, the item is public for now, so it is better to choose.",
        "`needs` lists the outside services a function uses, here standard output.",
        "`fails` lists the errors a function can raise, and `?` passes an error on to the caller.",
        "Tests sit next to the code. A test can't have the same name as a function in its namespace.",
        "There are no imports: write the full name, such as `std.text.join`. Common types such as `Vec`, `Map` and `Option` need no prefix.",
        "Comments start with `//`. Blood has no `/* */`. A new line ends a statement, so you only need `;` between two statements on one line.",
      ),
    ],
  },
  {
    id: "values",
    title: "Variables, types and text",
    summary: "Numbers, text, constants and tuples.",
    blocks: [
      text("`let` makes a variable. You can write its type or let Blood work it out."),
      blood("Variables", "lessons/values", "variables"),
      text("These are the types you will use most."),
      table("Types", ["Type", "Holds"],
        ["`u8` `u16` `u32` `u64`", "Whole numbers from 0 up"],
        ["`i8` `i16` `i32` `i64`", "Whole numbers, negative too"],
        ["`f32` `f64`", "Decimal numbers"],
        ["`bool`", "`true` or `false`"],
        ["`str`", "UTF-8 text"],
        ["`(A, B)`", "A tuple: a few values together"],
        ["`[T; N]`", "Exactly N values of type T"],
        ["`Vec<T>`", "A list that can grow"],
        ["`Option<T>`", "A value or nothing"]),
      text("A constant always has a written type. By custom, its name is in UPPER_CASE."),
      blood("Constants", "lessons/values", "constants"),
      text("Blood doesn't mix number types in arithmetic. Convert them with methods such as `to_u64()`. A sum that doesn't fit its type stops the program instead of giving a wrong answer. A conversion doesn't check: turning 300 into a `u8` gives 44, so test the size first."),
      blood("Converting numbers", "lessons/values", "convert"),
      text("In text, `$name` inserts a variable and `${...}` inserts any expression. `len()` counts bytes, so a letter such as é counts as 2."),
      blood("Text", "lessons/values", "strings"),
      text("A tuple returns several values at once. Unpack it with `let (a, b)`, or read one part with `.0`."),
      blood("Tuples", "lessons/values", "tuples"),
    ],
  },
  {
    id: "control",
    title: "Conditions and loops",
    summary: "Choose with if and repeat with for, while and loop.",
    blocks: [
      text("`if` gives back a value, so you can use it as the result of a function."),
      blood("if: choose", "lessons/control", "if"),
      text("`for` walks a range or a list. `continue` skips to the next item and `break` leaves the loop."),
      blood("for: go through items", "lessons/control", "for"),
      text("`while` repeats as long as its condition is true."),
      blood("while: repeat until", "lessons/control", "while"),
      text("`loop` can carry values from one round to the next. `continue(...)` passes the new values and `break` gives the result."),
      blood("loop: carry values", "lessons/control", "loop"),
    ],
  },
  {
    id: "functions",
    title: "Functions and closures",
    summary: "Name your code, pass functions around and state rules.",
    blocks: [
      text("Write each input with its type, and the result type after `->`. The last expression is the result, and `return` leaves early."),
      blood("Functions", "lessons/functions", "functions"),
      text("A closure is a small function without a name, written `{ input => result }`. If it is the last argument, it goes after the call."),
      blood("Closures", "lessons/functions", "closures"),
      text("The type `T -> T` means a function from T to T. `<T>` makes the function work for any type."),
      blood("Functions as arguments", "lessons/functions", "higher"),
      text("`requires` states what must be true when a function is called. Blood checks it while the program runs, and stops the program if it isn't true."),
      blood("Contracts", "lessons/functions", "contracts"),
    ],
  },
  {
    id: "types",
    title: "Structs, enums and matching",
    summary: "Model your data and handle every case.",
    blocks: [
      text("A struct groups fields. `@derive` writes common code for you: `Eq` adds `==`, and `Show` lets you print the value in text."),
      blood("Structs and methods", "lessons/types", "structs"),
      text("An enum is one of several cases. `match` must handle all of them, so the compiler tells you when you forget one."),
      blood("Enums", "lessons/types", "enums"),
      text("Blood has no null. A value that may be missing is an `Option`: `.Some(value)` or `.None`."),
      blood("Option and patterns", "lessons/types", "patterns"),
    ],
  },
  {
    id: "collections",
    title: "Lists, maps and sets",
    summary: "Store many values and find them again.",
    blocks: [
      text("A `Vec` keeps items in order and grows as you `push`. Positions start at 0."),
      blood("Vec", "lessons/collections", "vec"),
      text("A `Map` finds a value by its key. `lookup` gives an `Option`, because the key may be missing."),
      blood("Map", "lessons/collections", "map"),
      text("A `Set` keeps each value once. `insert` tells you whether the value was new."),
      blood("Set", "lessons/collections", "set"),
      note("`xs[i]` stops the program when `i` is out of range. Use `get_cloned(i)`, which gives an `Option`, when you aren't sure."),
    ],
  },
  {
    id: "errors",
    title: "Handling errors",
    summary: "Raise errors, handle them and clean up.",
    blocks: [
      text("A function lists its errors after `fails`, and `fail` raises one. The compiler makes sure every error is handled or passed on."),
      blood("Raising errors", "lessons/errors", "errors"),
      text("Handle errors with `try` and `catch`, or replace them with a default using `??`. This code uses the functions above, so paste it below them."),
      blood("Handling errors", "lessons/errors", "handling"),
      text("`defer` runs a clean-up step when the function ends, even after a failure."),
      blood("defer", "lessons/errors", "defer"),
    ],
  },
  {
    id: "ownership",
    title: "Ownership",
    summary: "Who may read, change and keep a value.",
    blocks: [
      text("Every value has one owner, and its memory is freed when the owner is done. A function says how it uses each argument:"),
      table("Three ways to pass a value", ["Parameter", "Call", "Meaning"],
        ["`x: T`", "`f(x)`", "Borrow: may only read it"],
        ["`mut x: T`", "`f(mut x)`", "Borrow: may change it"],
        ["`move x: T`", "`f(move x)`", "Take it: the caller can't use it any more"]),
      text("Here is each one in use."),
      blood("Borrow, mut and move", "lessons/ownership", "ownership"),
      text("To keep a value and also give one away, make a second one with `clone()`."),
      blood("Copies", "lessons/ownership", "clone"),
      text("A `view` lends part of a value without copying it. The compiler refuses code that would use a view after its owner is gone."),
      blood("Views", "lessons/ownership", "views"),
    ],
  },
  {
    id: "generics",
    title: "Generics and traits",
    summary: "Write code once for many types.",
    blocks: [
      text("Generic code works with many types. `T: Ord + Copy` means T can be compared and copied."),
      blood("Generics", "lessons/generics", "generics"),
      text("A trait names functions that several types provide, each in its own way."),
      blood("Traits", "lessons/generics", "traits"),
    ],
  },
  {
    id: "services",
    title: "Files and services",
    summary: "Use files and services that tests can replace.",
    blocks: [
      text("Files, the clock and the network are services. Because a function lists them in `needs`, a test can `provide` a replacement, such as a file system in memory."),
      blood("Reading a file", "lessons/services", "files"),
      text("You can define services too. A `layer` is one implementation of a service."),
      blood("Your own service", "lessons/services", "service"),
    ],
  },
  {
    id: "testing",
    title: "Testing",
    summary: "Check your code with fixed and random inputs.",
    blocks: [
      text("`blood test` runs every `test` block. A test that takes a `std.Tape` runs with several random inputs, and Blood looks for a small input that makes it fail."),
      blood("Normal and random tests", "lessons/testing", "property"),
      text("`Stdio.Capture` collects what a function prints, so a test can check it."),
      blood("Testing printed output", "lessons/testing", "capture"),
    ],
  },
  {
    id: "concurrency",
    title: "Doing work at the same time",
    summary: "Run tasks together and use all processor cores.",
    blocks: [
      text("`all` waits for every task. `race` keeps the first result and cancels the rest. No task outlives the block that started it."),
      blood("all and race", "lessons/concurrency", "tasks"),
      text("`par_map` spreads work over the processor's cores and keeps the results in order."),
      blood("par_map", "lessons/concurrency", "parmap"),
    ],
  },
  {
    id: "project",
    title: "Main project: expense report",
    summary: "Build a complete command-line program.",
    blocks: [
      text("This complete program uses most of the course: structs, enums, maps, sorting, errors, services and tests. It reads a file of expenses and prints the total of each category."),
      text("Make the project with `blood new expenses`, then replace everything in `main.blood` with this code."),
      { kind: "code", title: "main.blood", lang: "blood", code: file("expenses").replace("namespace course.expenses", "namespace expenses") },
      text("Save this next to `main.blood`."),
      plain("expenses.csv", "food,120\nbooks,300\ntravel,90\nfood,80"),
      text("Run the tests first, then the program. Everything after `--` goes to your program."),
      shell("Run it", "blood test\nblood run -- expenses.csv"),
      text("You should see the largest category first."),
      plain("Output", "books: 300\nfood: 200\ntravel: 90\ntotal: 590"),
      text("How the parts work together:"),
      list(
        "`parse` turns text into a list of `Expense` values and remembers the line number for errors.",
        "`totals` adds up each category in a `Map`, then sorts the result.",
        "`report` builds the text without printing it, which makes it easy to test.",
        "`main` does the reading and printing, and turns each error into a clear message.",
      ),
      text("To take it further, add a date to each line, print each category's share of the total, or accept more than one file."),
    ],
  },
  {
    id: "reference",
    title: "Quick reference",
    summary: "Syntax, commands and common errors to look up.",
    blocks: [
      text("The forms you will write every day."),
      table("Syntax", ["To do this", "Write"],
        ["Make a variable", "`let n: u64 = 5`"],
        ["Change it", "`n += 1`"],
        ["Insert values in text", "`\"$name is ${age + 1}\"`"],
        ["Loop over 0 to 9", "`for i in 0..10 { }`"],
        ["Loop over 1 to 10", "`for i in 1..=10 { }`"],
        ["Change each item", "`for x in mut xs { x += 1 }`"],
        ["Make a list", "`let xs: Vec<u64> = [1, 2]`"],
        ["Make a map", "`let m: Map<str, u64> = Map.new()`"],
        ["Test for a value", "`if x is .Some(v) { }`"],
        ["Leave early if missing", "`let .Some(v) = x else { return }`"],
        ["Use a default", "`x ?? 0`"],
        ["Pass an error on", "`read()?`"],
        ["Turn an error into a Result", "`try read()`"],
        ["Copy a value", "`x.clone()`"],
        ["Convert a number", "`x.to_u64()`"]),
      text("Run these inside your project folder."),
      table("Commands", ["Command", "What it does"],
        ["`blood new NAME`", "Makes a project"],
        ["`blood check`", "Checks types and ownership"],
        ["`blood test`", "Runs the tests; `-k TEXT` picks some by name"],
        ["`blood run -- ARGS`", "Builds and runs the program"],
        ["`blood build -o NAME`", "Builds a program file"],
        ["`blood lint --fix`", "Finds and fixes style problems"],
        ["`blood guide`", "Shows the built-in manual"]),
      text("The compiler names each error. Here is what the usual ones mean."),
      table("Common errors", ["Error", "What to do"],
        ["`untyped_literal`", "Give the number a type: `let x: u64 = 5`"],
        ["`unbound_name`", "Check the spelling, and write `.Some(x)`, not `Some(x)`"],
        ["`use_after_move`", "Use the value before you `move` it, or `move` a `.clone()`"],
        ["`cannot_mutate_immutable_borrow`", "Mark the parameter `mut`"],
        ["`unhandled_failure`", "Add a `catch`, or list the error after `fails`"],
        ["`service_wiring`", "List the service after `needs`"],
        ["`duplicate_definition`", "Rename one of the two items"],
        ["`integer_overflow`", "The result doesn't fit its type: use a larger one or check first"],
        ["`non_exhaustive_match`", "Add the missing case to the `match`, or a `_ =>` arm"],
        ["`bounds_check`", "The index is too large: check `len()` or use `get_cloned`"]),
    ],
  },
];

const problem = (id: string, title: string, level: Problem["level"], task: string, hint: string): Problem => ({
  id, title, level, task, hint,
  tests: code(`practice/${id}`, "tests"),
  solution: code(`practice/${id}`, "solution"),
});

export const problems: Problem[] = [
  problem("fizzbuzz", "FizzBuzz", "Easy",
    "Write `fizzbuzz(n: u64) -> str`. Return \"Fizz\" for multiples of 3, \"Buzz\" for multiples of 5, \"FizzBuzz\" for multiples of both, and otherwise the number as text.",
    "Test for multiples of 15 first."),
  problem("reverse", "Reverse a word", "Easy",
    "Write `reverse(text: str) -> str`. The text has only plain English (ASCII) characters.",
    "Count down from `text.len()` and push one-character slices, `text[i..i + 1]`."),
  problem("primes", "Prime numbers", "Easy",
    "Write `is_prime(n: u64) -> bool` and `primes(limit: u64) -> Vec<u64>`, which lists all primes up to and including `limit`.",
    "To test n, you only need divisors d where `d * d <= n`."),
  problem("words", "Count words", "Easy",
    "Write `count_words(text: str) -> Map<str, u64>`, which counts how often each word appears. Words are separated by one or more spaces.",
    "Splitting at spaces can give empty pieces. Skip them."),
  problem("search", "Binary search", "Medium",
    "Write `search(xs: Vec<i64>, want: i64) -> Option<u64>`. The list is sorted. Return the position of `want`, or `.None`.",
    "Use `loop` with two values, `low` and `high`, and halve the distance each round."),
  problem("stack", "A generic stack", "Medium",
    "Build `Stack<T>` with `Stack.new`, `push`, `pop` and `len`. `pop` returns an `Option<T>`.",
    "Keep the items in a `Vec<T>`. `Vec.pop` fails when it is empty, so turn that failure into `.None`."),
  problem("brackets", "Balanced brackets", "Medium",
    "Write `balanced(text: str) -> bool`, which checks that every `(`, `[` and `{` is closed by the right bracket in the right order.",
    "Push opening brackets on a list. A closing bracket must match the last one you pushed."),
  problem("grades", "Top students", "Medium",
    "Given `struct Entry { name: str, score: u64 }`, write `top(move entries: Vec<Entry>, n: u64) -> Vec<str>`. Return the names of the best `n` students. Put equal scores in name order.",
    "Compare the scores in `sort_by`. If they are `.Equal`, compare the names."),
  problem("config", "Read a setting", "Medium",
    "Write `read_port(path: str) -> u64 needs { std.sys.Fs }`. Find the line `port=NUMBER` in the file. Return 8080 if the file, the line or a valid number is missing.",
    "`??` handles both a missing file and a bad number."),
  problem("calculator", "Calculator with errors", "Hard",
    "Write `calculate(text: str) -> i64 fails { CalcError }` for text such as \"6 * 7\". Support `+ - * /` and define the errors `DivideByZero`, `BadNumber` and `BadOperator`.",
    "Split at spaces, turn a failed `parse_i64` into your own error, then `match` on the operator."),
  problem("encode", "Compress repeated letters", "Hard",
    "Write `encode`, which turns \"aaab\" into \"a3b1\", and `decode`, which turns it back. No letter repeats more than 9 times in a row. Then write a random test that decoding always undoes encoding.",
    "Use one loop for the position and a second one for the length of the run."),
];

const turn = (id: string, task: string, hint: string, start = { title: "Tests", code: code(`turns/${id}`, "tests") }): Turn => ({
  task, hint, start, solution: code(`turns/${id}`, "solution"),
});

/** One exercise for each chapter, by chapter id. */
export const turns: Record<string, Turn> = {
  start: turn("start",
    "Paste this test at the end of `main.blood` and run `blood test`. It fails, because the expected number is wrong. Read the message, correct the number and run it again.",
    "The message names the test that failed. What is 2 + 3?",
    { title: "Starting code", code: `test "my first sum" {\n    let sum: u64 = 2 + 3\n    assert sum == 6\n}` }),
  structure: turn("structure",
    "Add a public function `farewell(name: str) -> str` to the program in this chapter. Then change `main` so it prints the greeting first and the farewell on the next line.",
    "Copy `greet` and change its text. In `main`, each line needs its own `write_out`."),
  values: turn("values",
    "Write `receipt(item: str, price: u64, count: u64) -> str`. For 3 pens that cost 2 each, it returns \"3 x pen = 6\".",
    "Put the sum inside the text with `${price * count}`."),
  control: turn("control",
    "Write `digit_sum(n: u64) -> u64`, which adds the digits of a number. For 4096 the answer is 4 + 0 + 9 + 6 = 19.",
    "`n % 10` is the last digit, and `n / 10` removes it. Repeat while something is left."),
  functions: turn("functions",
    "Write `count_passed(scores: Vec<u64>, mark: u64) -> u64`, which counts the scores of at least `mark`. Use a closure, and a contract that says `mark` is at most 100.",
    "`filter` keeps the right scores and `len()` counts them. Put `requires` between the result type and the body."),
  types: turn("types",
    "Make an enum `Light` with the cases `Red`, `Green` and `Amber`. Add a method `next` that goes from red to green, green to amber and amber to red.",
    "Name the method `Light.next` and `match` on the light. The tests use `==`, so derive `Eq`."),
  collections: turn("collections",
    "Write `first_repeat(xs: Vec<u64>) -> Option<u64>`. It returns the first number that already appeared earlier in the list, or `.None`.",
    "Keep the numbers you have seen in a `Set`. `insert` returns `false` when the number is already there."),
  errors: turn("errors",
    "Write `parse_age(text: str) -> u64 fails { AgeError }`. Define the errors `NotANumber` and `TooHigh { max: u64 }`. An age above 130 is too high.",
    "`std.num.parse_u64(text) catch { _ => fail AgeError.NotANumber }` swaps one error for another."),
  ownership: turn("ownership",
    "Write three functions and choose how each one takes its list: `biggest` only reads it, `double_all` changes it in place, and `sorted` takes it and returns it in order.",
    "One parameter is plain, one is `mut` and one is `move`. To change each item, loop with `for x in mut xs`."),
  generics: turn("generics",
    "Make a trait `Area` with a function `area`, and provide it for `Square { side }` and `Rect { width, height }`. Then write `fits(small, large) -> bool`, which is true when the first area is not larger than the second.",
    "The two shapes can have different types, so `fits` needs two type names: `<A: Area, B: Area>`."),
  services: turn("services",
    "Write `count_matches(path: str, word: str) -> u64`, which counts the lines of a file that contain `word`. List the service it needs and the errors it can raise.",
    "Start from `count_lines` in this chapter, and loop over the lines with `line.contains(word)`."),
  testing: turn("testing",
    "This function keeps a number between two limits. Write a random test for it: the result must always be from 100 to 200, and a number already in that range must not change.",
    "Take `(seed: u64, mut random: std.Tape)` and get a number with `random.pick(1000)`.",
    { title: "Starting code", code: code("turns/testing", "start") }),
  concurrency: turn("concurrency",
    "Write `sum_of_squares(xs: Vec<u64>) -> u64`, which squares the numbers with `par_map` and then adds the results.",
    "The function needs `std.tasks.Tasks`. `par_map` gives back a list, so add it up with an ordinary loop."),
  project: turn("project",
    "Write `percent(part: u64, total: u64) -> u64` for the expense report, with a contract that `total` is more than 0. When the tests pass, use it in `report` to show each category's share, and update the report's own test to match.",
    "Whole numbers drop the fraction, so multiply by 100 before you divide. In `report`, add up the total before you print the first line."),
  reference: turn("reference",
    "This code has three mistakes. Run `blood check`: it shows one error at a time. Find each one in the table above and fix it.",
    "Look at the parameter of `add_one`, at what happens to `xs` after `move`, and at how `Some` is written.",
    { title: "Starting code", code: `fn add_one(xs: Vec<u64>) {
    xs.push(1)
}

fn count(move xs: Vec<u64>) -> u64 { xs.len() }

test "three mistakes" {
    let xs: Vec<u64> = [3, 2]
    add_one(xs)
    let size = count(move xs)
    let first: Option<u64> = Some(xs[0])
    assert size == 3 && first == .Some(3)
}` }),
};

export const bloodCourse = {
  id: "blood-language",
  title: "Blood Programming Language",
  category: "Programming",
  duration: "Self-paced",
  level: "Beginner",
  /** Shown on the course's front page. */
  sample: helloProgram,
  description: "A complete guide to Blood: syntax, program structure, tested examples, a full project, an exercise in every chapter and practice problems with solutions.",
};
