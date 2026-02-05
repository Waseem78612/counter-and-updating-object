// processQueue.js
export function getFinalState(baseState, queue) {
  let finalState = baseState;

  // Process each item in the queue
  for (let item of queue) {
    if (typeof item === "function") {
      // If it's an updater function, call it with current state
      finalState = item(finalState);
    } else {
      // If it's a value, replace the state with it
      finalState = item;
    }
  }

  return finalState;
}
