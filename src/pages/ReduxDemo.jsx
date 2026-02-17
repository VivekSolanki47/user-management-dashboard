import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../redux/counterSlice";
import Button from "../components/Button";

function ReduxDemo() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Redux Counter</h2>
      <h1>{count}</h1>

      <Button
        text="Increment"
        color="green"
        onClick={() => dispatch(increment())}
      />

      <Button
        text="Decrement"
        color="red"
        onClick={() => dispatch(decrement())}
      />

      <Button
        text="Reset"
        color="gray"
        onClick={() => dispatch(reset())}
      />
    </div>
  );
}

export default ReduxDemo;
