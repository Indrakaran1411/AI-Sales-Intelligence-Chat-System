const express = require("express");
const cors = require("cors");
const { getRawData } = require("./db/queries");
const { cleanData } = require("./utils/cleanData");
const { topAgent, compareAgents, getTrend, highValueOrders, getRevenueSummary, getQualityBreakdown, getCustomerSummary } = require("./utils/insights");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("✅ KKP Chatbot Backend running"));

app.post("/api/ask", async (req, res) => {
  const q = req.body.question.toLowerCase();
  try {
    const raw = await getRawData();
    const data = cleanData(raw);

    if (q.includes("top") || q.includes("best agent")) {
      const [agent, revenue] = topAgent(data);
      return res.send({ answer: `🏆 ${agent} is the top agent with revenue ₹${revenue.toLocaleString("en-IN")}` });
    }
    if (q.includes("compare")) {
      const result = compareAgents(data);
      const text = result.map(([a, r]) => `${a} (₹${r.toLocaleString("en-IN")})`).join(", ");
      return res.send({ answer: `📊 Top agents: ${text}` });
    }
    if (q.includes("trend") || q.includes("growth")) {
      const trend = getTrend(data);
      return res.send({ answer: `📈 Sales trend is ${trend}` });
    }
    if (q.includes("high") || q.includes("large")) {
      const count = highValueOrders(data);
      return res.send({ answer: `💰 There are ${count} high-value orders (>₹5,00,000)` });
    }
    if (q.includes("summary") || q.includes("revenue")) {
      const summary = getRevenueSummary(data);
      return res.send({ answer: `📋 Total revenue: ₹${summary.total.toLocaleString("en-IN")} | Orders: ${summary.count} | Avg: ₹${Math.round(summary.avg).toLocaleString("en-IN")}` });
    }
    if (q.includes("quality") || q.includes("fabric")) {
      const breakdown = getQualityBreakdown(data);
      const text = Object.entries(breakdown).map(([k,v]) => `${k}: ${v}`).join(", ");
      return res.send({ answer: `🧵 Quality breakdown — ${text}` });
    }
    if (q.includes("customer")) {
      const top = getCustomerSummary(data);
      return res.send({ answer: `👤 Top customer: ${top[0][0]} with ₹${top[0][1].toLocaleString("en-IN")}` });
    }

    res.send({ answer: "❓ Ask about: top agent, compare agents, trend, high value orders, revenue summary, quality, or customers" });
  } catch (err) {
    console.error(err);
    res.send({ answer: "⚠️ Error processing data" });
  }
});

// Changed from 5000 to 5001
app.listen(5001, () => console.log("🚀 Server running on http://localhost:5001"));