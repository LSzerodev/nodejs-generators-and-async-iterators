# Estudo de Generators e Async Iterators no Node.js

Este repositório contém exemplos e experimentos utilizando conceitos avançados do JavaScript como **Generators**, **Async Generators** e **Iterators** no Node.js.

O objetivo deste projeto é entender melhor como funciona o processo de **iteração no JavaScript** e como podemos trabalhar com **operações assíncronas utilizando iteradores assíncronos** de forma organizada e eficiente.

---

## 🚀 Conceitos abordados

* Generator Functions (`function*`)
* `yield`
* `yield*`
* Iterators
* Async Generators (`async function*`)
* `for await...of`
* Uso de Promises dentro de generators
* API `fs/promises` do Node.js
* Testes simples utilizando `assert`

---

## 📂 Exemplos do projeto

### Generator Functions

Exemplo de um generator simples:

```javascript
function* main() {
  yield 'hello'
  yield '-'
  yield* calculation(20, 10)
}
```

Este exemplo demonstra:

* Criação de generators
* Delegação entre generators utilizando `yield*`
* Iteração manual utilizando `.next()`

---

### Async Iterators

Exemplo utilizando **generators assíncronos** e `for await...of`:

```javascript
async function* systemInfo() {
  const file = await readFile(__filename)
  yield { file: file.toString() }

  const { size } = await stat(__filename)
  yield { size }

  const dir = await readdir(__dirname)
  yield { dir }
}
```

Consumindo o iterador assíncrono:

```javascript
for await (const item of systemInfo()) {
  console.log(item)
}
```

---

## 🧪 Testes

O projeto também utiliza o módulo `assert` do Node.js para validar os resultados:

```javascript
assert.deepStrictEqual(generator.next(), { value: 'hello', done: false })
```

---

## 🛠 Tecnologias utilizadas

* JavaScript (ES Modules)
* Node.js
* `fs/promises`
* `assert`

---

## 🎯 Objetivo

Este projeto faz parte dos meus estudos para compreender **conceitos mais avançados do JavaScript** e aprimorar habilidades no desenvolvimento backend com **Node.js**.

---

## 📚 Referências

* Documentação oficial do JavaScript
* Documentação do Node.js
* Conceitos de Iterators e Generators
