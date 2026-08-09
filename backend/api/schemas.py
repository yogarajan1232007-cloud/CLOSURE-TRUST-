from pydantic import BaseModel


class ComplaintSummary(BaseModel):
    complaint_id: str
    ward: str
    date_closed: str
    resolution_time_days: int
    trust_score: int
    score_label: str

    class Config:
        from_attributes = True


class ComplaintDetail(BaseModel):
    complaint_id: str
    district: str
    ward: str

    officer_name: str

    date_filed: str
    date_closed: str

    resolution_time_days: int

    resolution_text: str

    status: str

    trust_score: int

    score_label: str

    reason: str

    ward_avg_days: float

    class Config:
        from_attributes = True


class DashboardStats(BaseModel):
    total_reviewed: int
    flagged_for_review: int
    avg_trust_score: float
    department_rank: int
    total_departments: int


class LeaderboardItem(BaseModel):
    ward: str
    complaints_count: int
    flagged_count: int
    trend: str
    avg_score: float


class ActionRequest(BaseModel):
    action: str