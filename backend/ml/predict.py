import pickle, sys

model_data = pickle.load(open("model.pkl", "rb"))
model = model_data["model"]

# Example: predict revenue for quantity=5000, rate=200, plain weave, day=15, month=4
le_quality = model_data["le_quality"]
le_weave = model_data["le_weave"]

quality_enc = le_quality.transform(["other"])[0]
weave_enc = le_weave.transform(["plain"])[0]

# [quantity, rate, quality_enc, weave_enc, day, month]
features = [[5000, 200, quality_enc, weave_enc, 15, 4]]
prediction = model.predict(features)
print(f"Predicted revenue: ₹{round(prediction[0]):,}")
