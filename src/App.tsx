import React from "react";

type Person = {
  name: string;
  age?: number;
};

let person: Person = {
  name: "Alice",
};

function App() {
  return (
    <h1>
      {person.name} {person.age ?? "Age not specified"}
    </h1>
  );
}

export default App;
