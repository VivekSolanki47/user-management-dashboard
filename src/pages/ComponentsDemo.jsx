import { useState } from "react";
import Button from "../Components/Button";
import Input from "../Components/Input";
import Card from "../Components/Card";

function ComponentsDemo() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Reusable Components Demo</h2>

      <Card title="Button Examples">
        <Button text="Primary" color="blue" size="medium" />
        <Button text="Sumbit" color="red" size="medium" />
        <Button text="Success" color="green" size="medium" />
      </Card>

      <Card title="Input Example">
        <Input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p>Typed Name: {name}</p>
      </Card>
    </div>
  );
}

export default ComponentsDemo;
