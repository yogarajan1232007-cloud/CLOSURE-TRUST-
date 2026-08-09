import random
import sqlite3
from datetime import datetime, timedelta

import pandas as pd
from faker import Faker

fake = Faker("en_IN")

# -----------------------------
# Configuration
# -----------------------------

TOTAL_RECORDS = 8000

DISTRICT = "Coimbatore"

WARDS = [
    "Ukkadam",
    "Vadavalli",
    "Gandhipuram",
    "Singanallur",
    "Ganapathy",
    "Peelamedu",
    "Kuniyamuthur",
    "RS Puram",
    "Saibaba Colony",
    "Kovaipudur",
]

OFFICERS = [
    "Officer Karthik",
    "Officer Aravind",
    "Officer Prakash",
    "Officer Dinesh",
    "Officer Senthil",
    "Officer Ravi",
    "Officer Saravanan",
    "Officer Balaji",
    "Officer Manoj",
    "Officer Naveen",
]

RESOLUTION_NOTES = [
    "Complaint resolved. Water supply restored after valve repair.",
    "Leakage repaired successfully.",
    "Main pipeline repaired.",
    "Broken valve replaced.",
    "Distribution pipeline repaired.",
    "Water supply restored after maintenance.",
    "Motor repaired and supply resumed.",
    "Valve blockage cleared.",
    "Damaged pipeline replaced.",
    "Pressure restored after repair work.",
]

# Average resolution days by ward
WARD_MEAN = {
    "Ukkadam": 8,
    "Vadavalli": 10,
    "Gandhipuram": 9,
    "Singanallur": 8,
    "Ganapathy": 11,
    "Peelamedu": 10,
    "Kuniyamuthur": 9,
    "RS Puram": 12,
    "Saibaba Colony": 11,
    "Kovaipudur": 8,
}


# -----------------------------
# Generate one complaint
# -----------------------------
def generate_record(index: int):
    ward = random.choice(WARDS)

    filed_date = fake.date_between(
        start_date="-365d",
        end_date="-5d",
    )

    suspicious = random.random() < 0.15

    if suspicious:
        resolution_days = random.choice([0, 1])
    else:
        mean = WARD_MEAN[ward]
        resolution_days = max(
            2,
            int(random.gauss(mean, 2)),
        )

    closed_date = filed_date + timedelta(days=resolution_days)

    return {
        "complaint_id": f"WS-2024-{1000 + index}",
        "district": DISTRICT,
        "ward": ward,
        "officer_name": random.choice(OFFICERS),
        "date_filed": filed_date.strftime("%Y-%m-%d"),
        "date_closed": closed_date.strftime("%Y-%m-%d"),
        "resolution_time_days": resolution_days,
        "resolution_text": random.choice(RESOLUTION_NOTES),
        "status": "open",
    }


# -----------------------------
# Generate Dataset
# -----------------------------
records = [
    generate_record(i)
    for i in range(TOTAL_RECORDS)
]

df = pd.DataFrame(records)

# -----------------------------
# Save to SQLite
# -----------------------------
connection = sqlite3.connect("data/grievances.db")

df.to_sql(
    "grievances",
    connection,
    if_exists="replace",
    index=False,
)

connection.close()

print("=" * 60)
print("Dataset Generated Successfully")
print("=" * 60)
print(f"Total Records : {len(df)}")
print("Database      : data/grievances.db")
print("Table         : grievances")
print("=" * 60)

print()
print(df.head())