import "./App.css";
import CounterTracker from "./Components/CounterTracker";
import QueDetails from "./Components/QueDetails";
import ObjectValuesChangeInState from "./Components/ObjectValuesChangeInState";
import NestedObjectChangeInState from "./Components/NestedObjectChangeInState";
import UseImmerToReduceRepetativeCopyingCode from "./Components/UseImmerToReduceRepetativeCopyingCode";
import MovingBox from "./Components/MovingBox";
function App() {
  return (
    <>
      <CounterTracker />
      <QueDetails />
      <ObjectValuesChangeInState />
      <NestedObjectChangeInState />
      <UseImmerToReduceRepetativeCopyingCode />
      <MovingBox />
    </>
  );
}

export default App;
