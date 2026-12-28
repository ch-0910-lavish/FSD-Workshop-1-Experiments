# Experiment 1: Node.js Event-Driven Programming and Event Loop

- **Course Outcome:** CO1 (KL: K2)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Create a custom `EventEmitter` that triggers `"greet"` and `"exit"`, simulate DOM-like event handling in Node.js using the built-in `events` module, and visualize the event loop execution order using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Files
- `event-demo.js` — Custom `EventEmitter`, simulated DOM button click with two listeners, and event loop phase demonstration.
- `package.json` — Project metadata and start script.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
node event-demo.js
```

*(You can run `node event-demo.js` multiple times to compare callback order.)*

## Result
The program successfully emitted custom `greet` and `exit` events, invoked both simulated DOM `click` listeners in registration order, and demonstrated Node.js event loop priority: synchronous logs execute first, followed immediately by `process.nextTick()`, and then `setTimeout(0)` / `setImmediate()`. As noted in the lab manual, the relative order of `setTimeout(0)` and `setImmediate()` when scheduled from the main module is not guaranteed.

Output screenshot: [`../output/Experiment-01.png`](../output/Experiment-01.png)
