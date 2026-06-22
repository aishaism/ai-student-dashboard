import { useState } from "react";

function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([
    "📚 DBMS Assignment",
    "📝 AI Exam",
    "💼 Internship Application",
  ]);

  const [result, setResult] = useState("");

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const generatePlan = () => {
    if (tasks.length === 0) {
      setResult("Please add some tasks first.");
      return;
    }

    const suggestions = `
🔥 Highest Priority: ${tasks[0]}

📚 Study Recommendation:
Focus on assignments before exams.

⏰ Time Management:
Spend 2-3 focused hours daily on academic work.

💡 Productivity Tip:
Break large tasks into smaller milestones.

✅ Suggested Order:
${tasks.map((task, index) => `${index + 1}. ${task}`).join("\n")}
    `;

    setResult(suggestions);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
        }}
      >
        <h1>🎓 AI-Powered Student Dashboard</h1>

        <p style={{ color: "#666" }}>
          📚 Assignments • 📝 Exams • 💼 Internships • 🎯 Goals
        </p>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "20px",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              flex: 1,
              background: "#eef2ff",
              padding: "20px",
              borderRadius: "15px",
              textAlign: "center",
            }}
          >
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div
            style={{
              flex: 1,
              background: "#dcfce7",
              padding: "20px",
              borderRadius: "15px",
              textAlign: "center",
            }}
          >
            <h2>🤖 AI</h2>
            <p>Smart Planner</p>
          </div>
        </div>

        {/* Input */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter assignment, exam, internship..."
            style={{
              width: "60%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              marginRight: "10px",
            }}
          />

          <button
            onClick={addTask}
            style={{
              padding: "12px 20px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              background: "#667eea",
              color: "white",
              marginRight: "10px",
            }}
          >
            Add Task
          </button>

          <button
            onClick={generatePlan}
            style={{
              padding: "12px 20px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              background: "#22c55e",
              color: "white",
            }}
          >
            🤖 Generate AI Plan
          </button>
        </div>

        {/* Tasks */}
        <h2>📋 Task List</h2>

        {tasks.map((t, index) => (
          <div
            key={index}
            style={{
              background: "#f8fafc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "10px",
              borderLeft: "5px solid #667eea",
            }}
          >
            {t}
          </div>
        ))}

        {/* AI Suggestions */}
        <h2 style={{ marginTop: "25px" }}>🤖 AI Suggestions</h2>

        <div
          style={{
            background: "#ede9fe",
            padding: "20px",
            borderRadius: "15px",
            minHeight: "120px",
            whiteSpace: "pre-wrap",
          }}
        >
          {result ||
            "Click 'Generate AI Plan' to receive intelligent study recommendations."}
        </div>

        <hr style={{ marginTop: "30px" }} />

        <p
          style={{
            textAlign: "center",
            color: "#666",
          }}
        >
          Built for Hackathon 🚀 | AI-Powered Student Dashboard
        </p>
      </div>
    </div>
  );
}

export default App;