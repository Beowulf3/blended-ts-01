function reducer(state: number, action: Action) {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
}

type Action = {
    type: 'increment' | 'decrement';
}

console.log(reducer(1, { type: 'decrement' }));
console.log(reducer(1, {type: 'increment'}));
