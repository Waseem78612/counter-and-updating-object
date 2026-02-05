import { getFinalState } from "./GetFinalState";

function increment(n) {
  return n + 1;
}
increment.toString = () => "n => n+1";

export default function QueDetails() {
  return (
    <div
      style={{
        backgroundColor: "#1a1a1a",
        color: "#ffffff",
        width: "450px",
        borderRadius: "12px",
        padding: "25px",
        margin: "20px auto",
        border: "1px solid #333",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <h3
        style={{
          color: "#ffffff",
          textAlign: "center",
          margin: "0 0 20px 0",
          fontSize: "20px",
          fontWeight: "600",
          paddingBottom: "15px",
          borderBottom: "2px solid #2a2a2a",
        }}
      >
        React State Update Queue Test Runner
      </h3>

      <div
        style={{
          backgroundColor: "#2a2a2a",
          borderRadius: "8px",
          padding: "15px",
          marginBottom: "15px",
        }}
      >
        <TestCase baseState={0} queue={[1, 1, 1]} expected={1} />
      </div>

      <hr
        style={{
          border: "none",
          height: "1px",
          backgroundColor: "#333",
          margin: "20px 0",
        }}
      />

      <div
        style={{
          backgroundColor: "#2a2a2a",
          borderRadius: "8px",
          padding: "15px",
          marginBottom: "15px",
        }}
      >
        <TestCase
          baseState={0}
          queue={[increment, increment, increment]}
          expected={3}
        />
      </div>

      <hr
        style={{
          border: "none",
          height: "1px",
          backgroundColor: "#333",
          margin: "20px 0",
        }}
      />

      <div
        style={{
          backgroundColor: "#2a2a2a",
          borderRadius: "8px",
          padding: "15px",
          marginBottom: "15px",
        }}
      >
        <TestCase baseState={0} queue={[5, increment]} expected={6} />
      </div>

      <hr
        style={{
          border: "none",
          height: "1px",
          backgroundColor: "#333",
          margin: "20px 0",
        }}
      />

      <div
        style={{
          backgroundColor: "#2a2a2a",
          borderRadius: "8px",
          padding: "15px",
        }}
      >
        <TestCase baseState={0} queue={[5, increment, 42]} expected={42} />
      </div>
    </div>
  );
}

function TestCase({ baseState, queue, expected }) {
  const actual = getFinalState(baseState, queue);
  return (
    <>
      <p>
        Base state: <b>{baseState}</b>
      </p>
      <p>
        Queue: <b>[{queue.join(", ")}]</b>
      </p>
      <p>
        Expected result: <b>{expected}</b>
      </p>
      <p
        style={{
          color: actual === expected ? "green" : "red",
        }}
      >
        Your result: <b>{actual}</b> (
        {actual === expected ? "correct" : "wrong"})
      </p>
    </>
  );
}
