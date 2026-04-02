import sqlite3, json, pickle, datetime
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import r2_score, mean_absolute_error

# Load from JSON (also works with SQLite when seeded)
with open("../data/data.json") as f:
    raw = json.load(f)

records = raw["formData"]

def clean_quality(q):
    if not q: return "other"
    q = q.lower()
    if "premium" in q: return "premium"
    if "standard" in q: return "standard"
    if "good" in q: return "good"
    if "cotton" in q: return "cotton_blend"
    if "viscose" in q: return "viscose_blend"
    return "other"

rows = []
for r in records:
    if r.get("rate") is None or not r.get("quantity"):
        continue
    d = datetime.datetime.fromisoformat(r["date"].replace("Z", ""))
    rows.append({
        "day": d.day, "month": d.month,
        "agent": (r.get("agentName") or "Unknown").strip(),
        "quality": clean_quality(r.get("quality")),
        "weave": (r.get("weave") or "unknown").lower(),
        "quantity": float(r["quantity"]),
        "rate": float(r["rate"]),
        "revenue": float(r["quantity"]) * float(r["rate"]),
    })

df = pd.DataFrame(rows)
print(f"Training on {len(df)} clean records")

le_quality = LabelEncoder()
le_weave = LabelEncoder()
le_agent = LabelEncoder()

df["quality_enc"] = le_quality.fit_transform(df["quality"])
df["weave_enc"] = le_weave.fit_transform(df["weave"])
df["agent_enc"] = le_agent.fit_transform(df["agent"])

features = ["quantity", "rate", "quality_enc", "weave_enc", "day", "month"]
X, y = df[features], df["revenue"]

model = LinearRegression()
model.fit(X, y)
pred = model.predict(X)
print(f"R²: {r2_score(y, pred):.4f}  |  MAE: ₹{mean_absolute_error(y, pred):,.0f}")

pickle.dump({"model": model, "features": features, "le_quality": le_quality, "le_weave": le_weave, "le_agent": le_agent}, open("model.pkl", "wb"))

# Trend model
df_trend = df.groupby("day")["revenue"].sum().reset_index()
trend_model = LinearRegression()
trend_model.fit(df_trend[["day"]], df_trend["revenue"])
pickle.dump(trend_model, open("model_trend.pkl", "wb"))

print("✅ Models saved: model.pkl, model_trend.pkl")
