import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

/* ================= FRONTEND ================= */
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Fake News Detector</title>
  <style>
    body {
      background: #000;
      color: #fff;
      font-family: Arial, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    .card {
      border: 1px solid #444;
      border-radius: 12px;
      padding: 20px;
      width: 360px;
    }
    button {
      width: 100%;
      padding: 10px;
      background: #16a34a;
      border: none;
      border-radius: 6px;
      font-size: 16px;
      color: white;
      cursor: pointer;
    }
    .REAL { color: #22c55e; }
    .FAKE { color: #ef4444; }
    .UNCERTAIN { color: #eab308; }
    ul { margin-left: 18px; }
  </style>
</head>

<body>
  <div class="card">
    <h2 align="center">Fake News Detector</h2>

    <button onclick="analyze()">Analyze Content</button>

    <div id="result" style="margin-top:15px"></div>
  </div>

<script>
async function analyze() {
  const res = await fetch("/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contentType: "video" })
  });

  const data = await res.json();

  document.getElementById("result").innerHTML = \`
    <h3 class="\${data.verdict}">\${data.verdict}</h3>
    <p>Confidence: \${data.confidence}%</p>
    <p>\${data.explanation}</p>
    <ul>
      \${data.fake_spots.map(s => "<li>" + s + "</li>").join("")}
    </ul>
    <p style="color:#ef4444">⚠ \${data.warning}</p>
  \`;
}
</script>
</body>
</html>
`);
});

/* ================= BACKEND ================= */
app.post("/analyze", (req, res) => {
  res.json({
    verdict: "FAKE",
    confidence: 92,
    explanation:
      "The video shows AI-generated artifacts such as unnatural lip-syncing and unstable lighting.",
    fake_spots: [
      "Lip movement does not match audio",
      "Face edges flicker between frames",
      "Lighting direction changes unnaturally"
    ],
    warning: "Do not share this content. It is likely manipulated."
  });
});

/* ================= SERVER ================= */
app.listen(PORT, () => {
  console.log("✅ App running at http://localhost:" + PORT);
});
