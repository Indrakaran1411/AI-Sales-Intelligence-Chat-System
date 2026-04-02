function topAgent(data) {
  const map = {};
  data.forEach(d => { map[d.agent] = (map[d.agent] || 0) + d.revenue; });
  return Object.entries(map).sort((a, b) => b[1] - a[1])[0];
}

function compareAgents(data) {
  const map = {};
  data.forEach(d => { map[d.agent] = (map[d.agent] || 0) + d.revenue; });
  return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 3);
}

function getTrend(data) {
  const sorted = [...data].sort((a, b) => a.day - b.day);
  const first = sorted[0].revenue;
  const last = sorted[sorted.length - 1].revenue;
  if (last > first) return "📈 increasing";
  if (last < first) return "📉 decreasing";
  return "stable";
}

function highValueOrders(data) {
  return data.filter(d => d.revenue > 500000).length;
}

function getRevenueSummary(data) {
  const total = data.reduce((s, d) => s + d.revenue, 0);
  return { total, count: data.length, avg: total / data.length, max: Math.max(...data.map(d => d.revenue)) };
}

function getQualityBreakdown(data) {
  return data.reduce((acc, d) => { acc[d.quality] = (acc[d.quality] || 0) + 1; return acc; }, {});
}

function getCustomerSummary(data) {
  const map = {};
  data.forEach(d => { map[d.customer] = (map[d.customer] || 0) + d.revenue; });
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

module.exports = { topAgent, compareAgents, getTrend, highValueOrders, getRevenueSummary, getQualityBreakdown, getCustomerSummary };
