import assert from 'node:assert';
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

function* calculation(arg1, arg2) {
  yield arg1 * arg2;
}

function* main() {
  yield 'hello'
  yield '-'
  yield* calculation(20, 10)
}

const generator = main();
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());

assert.deepStrictEqual(generator.next(), { value: 'hello', done: false });
assert.deepStrictEqual(generator.next(), { value: '-', done: false });
assert.deepStrictEqual(generator.next(), { value: 200, done: false });
assert.deepStrictEqual(generator.next(), { value: undefined, done: true });

assert.deepStrictEqual(Array.from(main()), [ 'hello', '-', 200])
assert.deepStrictEqual([...main()], ['hello', '-', 200]);

// -------------------

// ----- async iteartors

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

function* promisefied(){
    yield readFile(__filename, 'utf-8')
    yield Promise.resolve('Hey Dude')
}


// Promise.all([...promisefied()]).then((result) => console.log('promisified', result))

async function* systemInfo() {
    const file = await readFile(__filename)
    yield { file: file.toString() }

    const { size } = await stat(__filename)
    yield { size }

    const dir = await readdir(__dirname)
    yield { dir }
}

;(async () => {
    for await (const item of systemInfo()) {
      console.log('systemInfo', item);
    }
})()
