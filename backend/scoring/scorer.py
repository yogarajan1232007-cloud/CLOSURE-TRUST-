import sqlite3

import numpy as np
import pandas as pd

# --------------------------------------------------
# Configuration
# --------------------------------------------------

DATABASE_PATH = "data/grievances.db"

VERY_SUSPICIOUS = 45
SUSPICIOUS = 70

# Score tuning constants
BASE_SCORE = 80
NEGATIVE_Z_FACTOR = 30
POSITIVE_Z_FACTOR = 8


# --------------------------------------------------
# Compute ward baselines
# --------------------------------------------------

def compute_ward_baselines(df: pd.DataFrame):
    overall_mean = df["resolution_time_days"].mean()
    overall_std = df["resolution_time_days"].std()

    baselines = {}

    for ward, group in df.groupby("ward"):
        if len(group) < 5:
            baselines[ward] = {
                "mean": overall_mean,
                "std": overall_std,
            }
        else:
            std = group["resolution_time_days"].std()

            if std == 0 or np.isnan(std):
                std = overall_std

            baselines[ward] = {
                "mean": group["resolution_time_days"].mean(),
                "std": std,
            }

    return baselines


# --------------------------------------------------
# Compute Trust Score
# --------------------------------------------------

def compute_trust_score(days, ward_mean, ward_std):

    z = (days - ward_mean) / ward_std

    if z <= 0:
        score = BASE_SCORE + (z * NEGATIVE_Z_FACTOR)
    else:
        score = BASE_SCORE + (min(z, 2) * POSITIVE_Z_FACTOR)

    score = max(0, min(100, round(score)))

    return score


# --------------------------------------------------
# Score Label
# --------------------------------------------------

def get_score_label(score):

    if score < VERY_SUSPICIOUS:
        return "Very Suspicious"

    if score < SUSPICIOUS:
        return "Suspicious"

    return "Genuine"


# --------------------------------------------------
# Reason
# --------------------------------------------------

def get_score_reason(days, ward_mean, score):

    if score < 70:
        return (
            f"Resolved in {days} days — "
            f"department average is {ward_mean:.0f} days. "
            "This is a significant statistical outlier."
        )

    return "Resolution time within normal range for this ward."


# --------------------------------------------------
# Score All Complaints
# --------------------------------------------------

def score_all_complaints(df):

    baselines = compute_ward_baselines(df)

    scores = []
    labels = []
    reasons = []
    averages = []

    for _, row in df.iterrows():

        baseline = baselines[row["ward"]]

        score = compute_trust_score(
            row["resolution_time_days"],
            baseline["mean"],
            baseline["std"],
        )

        scores.append(score)

        labels.append(
            get_score_label(score)
        )

        reasons.append(
            get_score_reason(
                row["resolution_time_days"],
                baseline["mean"],
                score,
            )
        )

        averages.append(
            round(baseline["mean"], 1)
        )

    df["trust_score"] = scores
    df["score_label"] = labels
    df["reason"] = reasons
    df["ward_avg_days"] = averages

    return df


# --------------------------------------------------
# Leaderboard
# --------------------------------------------------

def get_leaderboard(df):

    department_average = df["trust_score"].mean()

    leaderboard = (
        df.groupby("ward")
        .agg(
            complaints_count=("complaint_id", "count"),
            flagged_count=(
                "trust_score",
                lambda x: (x < 70).sum(),
            ),
            avg_score=("trust_score", "mean"),
        )
        .reset_index()
    )

    trends = []

    for _, row in leaderboard.iterrows():

        if row["avg_score"] > department_average + 5:
            trends.append("improving")

        elif row["avg_score"] < department_average - 5:
            trends.append("worsening")

        else:
            trends.append("stable")

    leaderboard["trend"] = trends

    leaderboard["avg_score"] = (
        leaderboard["avg_score"]
        .round(1)
    )

    leaderboard = leaderboard.sort_values(
        "avg_score"
    )

    return leaderboard


# --------------------------------------------------
# Main
# --------------------------------------------------

if __name__ == "__main__":

    connection = sqlite3.connect(DATABASE_PATH)

    df = pd.read_sql(
        "SELECT * FROM grievances",
        connection,
    )

    df = score_all_complaints(df)

    df.to_sql(
        "grievances",
        connection,
        if_exists="replace",
        index=False,
    )

    leaderboard = get_leaderboard(df)

    connection.close()

    print("=" * 70)
    print("Trust Scores Generated Successfully")
    print("=" * 70)

    print()

    print(
        df[
            [
                "complaint_id",
                "ward",
                "resolution_time_days",
                "trust_score",
                "score_label",
            ]
        ].head(10)
    )

    print()

    print("=" * 70)
    print("Ward Leaderboard")
    print("=" * 70)

    print(leaderboard)