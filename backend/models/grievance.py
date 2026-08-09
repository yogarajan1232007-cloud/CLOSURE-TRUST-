from sqlalchemy import Column, Float, Integer, String

from api.database import Base


class Grievance(Base):
    __tablename__ = "grievances"

    complaint_id = Column(String, primary_key=True, index=True)

    district = Column(String)
    ward = Column(String)

    officer_name = Column(String)

    date_filed = Column(String)
    date_closed = Column(String)

    resolution_time_days = Column(Integer)

    resolution_text = Column(String)

    status = Column(String)

    trust_score = Column(Integer)

    score_label = Column(String)

    reason = Column(String)

    ward_avg_days = Column(Float)