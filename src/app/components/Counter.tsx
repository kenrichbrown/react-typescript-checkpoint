"use client"; // IMPORTANT for Next.js app-router: marks this as a client component

import React, { Component } from "react";

/**
 * Props: none for this example
 */
type CounterProps = {};

/**
 * State: counter value (number)
 */
type CounterState = {
  count: number;
};

/**
 * Class-based Counter component (TypeScript)
 * - We type the component as Component<CounterProps, CounterState>
 * - state is initialized with `count: 0`
 * - increment is typed to return void and uses setState safely
 */
class Counter extends Component<CounterProps, CounterState> {
  state: CounterState = {
    count: 0,
  };

  // Arrow function binds `this` automatically. Return type void (no return value).
  increment = (): void => {
    // Use functional setState to avoid stale state issues
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
