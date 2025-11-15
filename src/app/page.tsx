import Counter from "./components/Counter";
import Greeting from "./components/Greeting";

export default function Page() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <Greeting name="Kenneth"></Greeting>
      <hr />
      <Counter></Counter>
    </main>
  );
}
