from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session

from api.database import get_db
from api.schemas import ActionRequest

router = APIRouter(
    prefix="/api",
    tags=["Closure Trust Score"],
)


# ==========================================================
# Dashboard Statistics
# ==========================================================

@router.get("/dashboard/stats")
def dashboard_stats(
    db: Session = Depends(get_db),
):

    total_reviewed = db.execute(
        text("SELECT COUNT(*) FROM grievances")
    ).scalar()

    flagged_for_review = db.execute(
        text(
            """
            SELECT COUNT(*)
            FROM grievances
            WHERE trust_score < 70
            """
        )
    ).scalar()

    avg_trust_score = db.execute(
        text(
            """
            SELECT AVG(trust_score)
            FROM grievances
            """
        )
    ).scalar()

    return {
        "total_reviewed": total_reviewed,
        "flagged_for_review": flagged_for_review,
        "avg_trust_score": round(avg_trust_score, 1),
        "department_rank": 7,
        "total_departments": 18,
    }


# ==========================================================
# Complaint List
# ==========================================================

@router.get("/complaints")
def get_complaints(
    min_score: int = 0,
    max_score: int = 100,
    ward: str | None = None,
    search: str | None = None,
    sort_by: str = "trust_score",
    order: str = "asc",
    db: Session = Depends(get_db),
):
    query = """
        SELECT
            complaint_id,
            ward,
            date_closed,
            resolution_time_days,
            trust_score,
            score_label,
            status

        FROM grievances

        WHERE trust_score
        BETWEEN :min_score
        AND :max_score
    """

    params = {
        "min_score": min_score,
        "max_score": max_score,
    }

    if ward:
        query += " AND ward = :ward"
        params["ward"] = ward
    if search:
        query += """
           AND (
                complaint_id LIKE :search
                OR ward LIKE :search
           )
        """

    params["search"] = f"%{search}%"
       
    allowed_columns = {
    "complaint_id": "complaint_id",
    "date_closed": "date_closed",
    "resolution_time_days": "resolution_time_days",
    "trust_score": "trust_score",
}

    column = allowed_columns.get(sort_by, "trust_score")

    direction = "ASC" if order.lower() == "asc" else "DESC"

    query += f" ORDER BY {column} {direction}"

    complaints = db.execute(
        text(query),
        params,
    ).mappings().all()

    return complaints


# ==========================================================
# Complaint Details
# ==========================================================

@router.get("/complaints/{complaint_id}")
def complaint_details(
    complaint_id: str,
    db: Session = Depends(get_db),
):

    complaint = db.execute(
        text(
            """
            SELECT *
            FROM grievances
            WHERE complaint_id = :id
            """
        ),
        {
            "id": complaint_id,
        },
    ).mappings().first()

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    score = complaint["trust_score"]

    if score < 45:
        color = "red"
        label = "Very Suspicious"

    elif score < 70:
        color = "orange"
        label = "Suspicious"

    else:
        color = "green"
        label = "Genuine"

    assessment = (
        f"This complaint was resolved in "
        f"{complaint['resolution_time_days']} days. "
        f"The ward average is {complaint['ward_avg_days']} days."
    )

    return {
        "id": complaint["complaint_id"],
        "complaint_id": complaint["complaint_id"],
        "district": complaint["district"],
        "ward": complaint["ward"],
        "department": "Water Supply",
        "officer": "Department Officer",
        "date": complaint["date_closed"],
        "date_closed": complaint["date_closed"],
        "resolutionDays": complaint["resolution_time_days"],
        "averageDays": complaint["ward_avg_days"],
        "trust": complaint["trust_score"],
        "trust_score": complaint["trust_score"],
        "label": label,
        "score_label": complaint["score_label"],
        "color": color,
        "assessment": assessment,
        "whyTitle": "Resolution Speed Analysis",
        "whyText": complaint["reason"],
        "resolutionNote": complaint["resolution_text"],
        "status": complaint["status"],
    }
    # ==========================================================
# Officer Action
# ==========================================================

@router.post("/complaints/{complaint_id}/action")
def complaint_action(
    complaint_id: str,
    request: ActionRequest,
    db: Session = Depends(get_db),
):

    complaint = db.execute(
        text(
            """
            SELECT *
            FROM grievances
            WHERE complaint_id = :id
            """
        ),
        {"id": complaint_id},
    ).mappings().first()

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    if request.action == "reinspection":
        new_status = "reinspection_flagged"

    elif request.action == "confirmed":
        new_status = "confirmed_resolved"

    else:
        raise HTTPException(
            status_code=400,
            detail="Invalid action",
        )

    db.execute(
        text(
            """
            UPDATE grievances
            SET status = :status
            WHERE complaint_id = :id
            """
        ),
        {
            "status": new_status,
            "id": complaint_id,
        },
    )

    db.commit()

    updated = db.execute(
        text(
            """
            SELECT *
            FROM grievances
            WHERE complaint_id = :id
            """
        ),
        {
            "id": complaint_id,
        },
    ).mappings().first()

    return {
        "message": "Status updated successfully.",
        "complaint": updated,
    }


# ==========================================================
# Ward Leaderboard
# ==========================================================

@router.get("/leaderboard")
def leaderboard(
    db: Session = Depends(get_db),
):

    leaderboard = db.execute(
        text(
            """
            SELECT
                ward,

                COUNT(*) AS complaints_count,

                SUM(
                    CASE
                        WHEN trust_score < 70
                        THEN 1
                        ELSE 0
                    END
                ) AS flagged_count,

                ROUND(
                    AVG(trust_score),
                    1
                ) AS avg_score

            FROM grievances

            GROUP BY ward

            ORDER BY avg_score ASC
            """
        )
    ).mappings().all()

    if not leaderboard:
        return []

    department_average = (
        sum(item["avg_score"] for item in leaderboard)
        / len(leaderboard)
    )

    results = []

    for item in leaderboard:

        if item["avg_score"] > department_average + 5:
            trend = "improving"

        elif item["avg_score"] < department_average - 5:
            trend = "worsening"

        else:
            trend = "stable"

        results.append(
            {
                "ward": item["ward"],
                "complaints_count": item["complaints_count"],
                "flagged_count": item["flagged_count"],
                "avg_score": item["avg_score"],
                "trend": trend,
            }
        )

    return results
    # ==========================================================
# Citizen Verify
# ==========================================================

@router.get("/citizen/verify/{complaint_id}")
def citizen_verify(
    complaint_id: str,
    db: Session = Depends(get_db),
):

    complaint = db.execute(
        text(
            """
            SELECT
                complaint_id,
                district,
                ward,
                date_filed,
                date_closed,
                resolution_time_days,
                resolution_text,
                status,
                trust_score,
                score_label,
                reason,
                ward_avg_days

            FROM grievances

            WHERE complaint_id = :id
            """
        ),
        {
            "id": complaint_id,
        },
    ).mappings().first()

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    score = complaint["trust_score"]

    if score < 45:
        color = "red"
        label = "Very Suspicious"

    elif score < 70:
        color = "orange"
        label = "Suspicious"

    else:
        color = "green"
        label = "Genuine"

    return {
        "complaint_id": complaint["complaint_id"],
        "district": complaint["district"],
        "ward": complaint["ward"],
        "date_filed": complaint["date_filed"],
        "date_closed": complaint["date_closed"],
        "resolution_time_days": complaint["resolution_time_days"],
        "resolution_text": complaint["resolution_text"],
        "status": complaint["status"],
        "trust_score": complaint["trust_score"],
        "score_label": label,
        "color": color,
        "reason": complaint["reason"],
        "ward_avg_days": complaint["ward_avg_days"],
    }


# ==========================================================
# Citizen Reopen
# ==========================================================

@router.post("/citizen/verify/{complaint_id}/reopen")
def reopen_complaint(
    complaint_id: str,
    db: Session = Depends(get_db),
):

    complaint = db.execute(
        text(
            """
            SELECT *
            FROM grievances
            WHERE complaint_id = :id
            """
        ),
        {
            "id": complaint_id,
        },
    ).mappings().first()

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    db.execute(
        text(
            """
            UPDATE grievances
            SET status = 'reopened'
            WHERE complaint_id = :id
            """
        ),
        {
            "id": complaint_id,
        },
    )

    db.commit()

    updated = db.execute(
        text(
            """
            SELECT
                complaint_id,
                status
            FROM grievances
            WHERE complaint_id = :id
            """
        ),
        {
            "id": complaint_id,
        },
    ).mappings().first()

    return {
        "message": "Complaint reopened successfully.",
        "complaint": updated,
    }
@router.get("/analytics")
def get_analytics(db: Session = Depends(get_db)):
    trust_distribution = db.execute(
        text("""
            SELECT
                score_label,
                COUNT(*) AS total
            FROM grievances
            GROUP BY score_label
            ORDER BY total DESC
        """)
    ).mappings().all()

    ward_distribution = db.execute(
        text("""
            SELECT
                ward,
                COUNT(*) AS total
            FROM grievances
            GROUP BY ward
            ORDER BY total DESC
            LIMIT 10
        """)
    ).mappings().all()

    monthly_trend = db.execute(
        text("""
            SELECT
                substr(date_closed,1,7) AS month,
                COUNT(*) AS total
            FROM grievances
            GROUP BY month
            ORDER BY month
        """)
    ).mappings().all()

    return {
        "trust_distribution": trust_distribution,
        "ward_distribution": ward_distribution,
        "monthly_trend": monthly_trend,
    }