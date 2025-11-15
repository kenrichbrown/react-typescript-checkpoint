import React from "react";

/**
 * Define the props shape using a Type.
 * - name: required string
 */
type GreetingProps = {
  name: string;
};

/**
 * Greeting component
 * - Stateless (no local state), so it can be a server component in Next.js app-router.
 * - We use React.FC<GreetingProps> to type props clearly.
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
