# Web Typewriter

A minimal typewriter effect that types and deletes a list of phrases in a loop.

## Features

- Types characters one by one.
- Pauses at the end of each phrase.
- Deletes characters before moving to the next phrase.
- Simple, dependency‑free JavaScript.

## Customization

Edit phrases in `app.js`:

```js
const phrases = [
  "Hello, my name is Guillermo.",
  "Coding is fun.",
  "Enjoy your life.",
];
```

Adjust typing / deleting speed by changing delay values inside `loop()`.
