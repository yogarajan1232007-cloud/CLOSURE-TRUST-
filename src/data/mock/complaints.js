export const complaints = [
  {
    id: "WS-2024-1042",
    ward: "Ukkadam",
    department: "Water Supply",
    officer: "Officer Karthik",
    date: "2024-11-28",
    resolutionDays: 0,
    averageDays: 9,
    trust: 18,
    label: "Very Suspicious",
    color: "red",
    reInspect: true,

    assessment:
      "This complaint was resolved in 0 days, which is a significant statistical outlier compared to the department average of 9 days. This raises concerns about the authenticity of the closure.",

    whyTitle: "Resolution Speed Anomaly",

    whyText:
      "Resolved in 0 days — department average is 9 days. This is a significant statistical outlier.",

    resolutionNote:
      "Issue resolved. No further action required."
  },

  {
    id: "WS-2024-1278",
    ward: "Vadavalli",
    department: "Water Supply",
    officer: "Officer Raj",
    date: "2024-11-21",
    resolutionDays: 0,
    averageDays: 9,
    trust: 22,
    label: "Very Suspicious",
    color: "red",
    reInspect: true,

    assessment:
      "This complaint was resolved in 0 days, which is a significant statistical outlier compared to the department average of 9 days. This raises concerns about the authenticity of the closure.",

    whyTitle: "Resolution Speed Anomaly",

    whyText:
      "Resolved in 0 days — department average is 9 days. This is a significant statistical outlier.",

    resolutionNote:
      "Issue resolved. No further action required."
  },

  {
    id: "WS-2024-1187",
    ward: "Gandhipuram",
    department: "Water Supply",
    officer: "Officer Meena",
    date: "2024-11-27",
    resolutionDays: 1,
    averageDays: 9,
    trust: 34,
    label: "Very Suspicious",
    color: "red",
    reInspect: true,

    assessment:
      "This complaint was resolved in 1 day, which is a significant statistical outlier compared to the department average of 9 days. This raises concerns about the authenticity of the closure.",

    whyTitle: "Resolution Speed Anomaly",

    whyText:
      "Resolved in 1 day — department average is 9 days. This is a significant statistical outlier.",

    resolutionNote:
      "Pipeline blockage cleared by field team."
  },

  {
    id: "WS-2024-1251",
    ward: "Singanallur",
    department: "Water Supply",
    officer: "Officer Anand",
    date: "2024-11-23",
    resolutionDays: 2,
    averageDays: 9,
    trust: 55,
    label: "Suspicious",
    color: "orange",
    reInspect: true,

    assessment:
      "This complaint was resolved in 2 days, which is below the department average of 9 days. The resolution speed is faster than typical cases and warrants review.",

    whyTitle: "Resolution Speed Anomaly",

    whyText:
      "Resolved in 2 days — department average is 9 days. This is notably faster than the typical resolution window.",

    resolutionNote:
      "Leak in main line patched temporarily."
  },

  {
    id: "WS-2024-1289",
    ward: "Ganapathy",
    department: "Water Supply",
    officer: "Officer Karthik",
    date: "2024-11-20",
    resolutionDays: 6,
    averageDays: 9,
    trust: 71,
    label: "Genuine",
    color: "green",
    reInspect: false,

    assessment:
      "This complaint was resolved in 6 days, which is consistent with the department average. The closure appears genuine and no anomaly was detected.",

    whyTitle: "Resolution Within Expected Range",

    whyText:
      "Resolved in 6 days — department average is 9 days. Resolution time is within an acceptable range.",

    resolutionNote:
      "Distribution line flushed and supply restored."
  },

  {
    id: "WS-2024-1205",
    ward: "Peelamedu",
    department: "Water Supply",
    officer: "Officer Raj",
    date: "2024-11-26",
    resolutionDays: 7,
    averageDays: 9,
    trust: 74,
    label: "Genuine",
    color: "green",
    reInspect: false,

    assessment:
      "This complaint was resolved in 7 days, which is consistent with the department average. The closure appears genuine and no anomaly was detected.",

    whyTitle: "Resolution Within Expected Range",

    whyText:
      "Resolved in 7 days — department average is 9 days. Resolution time is within an acceptable range.",

    resolutionNote:
      "New pipe segment installed. Supply normalised."
  },

  {
    id: "WS-2024-1301",
    ward: "Kuniyamuthur",
    department: "Water Supply",
    officer: "Officer Priya",
    date: "2024-11-19",
    resolutionDays: 18,
    averageDays: 9,
    trust: 77,
    label: "Genuine",
    color: "green",
    reInspect: false,

    assessment:
      "This complaint was resolved in 18 days, which is consistent with the department average. The closure appears genuine and no anomaly was detected.",

    whyTitle: "Resolution Within Expected Range",

    whyText:
      "Resolved in 18 days — department average is 9 days. Resolution time is within an acceptable range.",

    resolutionNote:
      "Full pipeline replacement in street section completed."
  },

  {
    id: "WS-2024-1263",
    ward: "Kovaipudur",
    department: "Water Supply",
    officer: "Officer Meena",
    date: "2024-11-22",
    resolutionDays: 14,
    averageDays: 9,
    trust: 82,
    label: "Genuine",
    color: "green",
    reInspect: false,

    assessment:
      "This complaint was resolved in 14 days, which is consistent with the department average. The closure appears genuine and no anomaly was detected.",

    whyTitle: "Resolution Within Expected Range",

    whyText:
      "Resolved in 14 days — department average is 9 days. Resolution time is within an acceptable range.",

    resolutionNote:
      "Booster pump replaced and tested."
  },

  {
    id: "WS-2024-1219",
    ward: "RS Puram",
    department: "Water Supply",
    officer: "Officer Priya",
    date: "2024-11-25",
    resolutionDays: 11,
    averageDays: 9,
    trust: 88,
    label: "Genuine",
    color: "green",
    reInspect: false,

    assessment:
      "This complaint was resolved in 11 days, which is consistent with the department average. The closure appears genuine and no anomaly was detected.",

    whyTitle: "Resolution Within Expected Range",

    whyText:
      "Resolved in 11 days — department average is 9 days. Resolution time is within an acceptable range.",

    resolutionNote:
      "Overhead tank cleaning completed and refilled."
  },

  {
    id: "WS-2024-1234",
    ward: "Saibaba Colony",
    department: "Water Supply",
    officer: "Officer Karthik",
    date: "2024-11-24",
    resolutionDays: 9,
    averageDays: 9,
    trust: 91,
    label: "Genuine",
    color: "green",
    reInspect: false,

    assessment:
      "This complaint was resolved in 9 days, which is consistent with the department average. The closure appears genuine and no anomaly was detected.",

    whyTitle: "Resolution Within Expected Range",

    whyText:
      "Resolved in 9 days — department average is 9 days. Resolution time is within an acceptable range.",

    resolutionNote:
      "Meter replacement done. Billing corrected."
  }
];