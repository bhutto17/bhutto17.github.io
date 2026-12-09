// Projects and their receipts. Every number in a summary written as {{id}}
// becomes a dotted, clickable number that opens the matching receipt.
// Facts come only from job-search/facts-bank.md and background/github.md.

export type Receipt = {
  id: string;
  label: string; // the number as shown on the page
  rows: [string, string][]; // [what, detail]
};

export type Project = {
  title: string;
  year: string;
  tags: string[];
  summary: string;
  repo: string;
  featured: boolean;
  receipts: Receipt[];
};

const gh = 'https://github.com/bhutto17/';

export const projects: Project[] = [
  {
    title: 'Sorting bank complaints by topic',
    year: '2024',
    tags: ['NLP', 'topic modeling', 'classification'],
    summary:
      'Grouped {{cfpb-rows}} public CFPB complaints into 6 topics, then trained classifiers to route new ones. Logistic regression reached {{cfpb-acc}} accuracy.',
    repo: gh + 'Automated-Customer-Complaints-Classification-Leveraging-NLP-and-Machine-Learning',
    featured: true,
    receipts: [
      {
        id: 'cfpb-rows',
        label: '78,313',
        rows: [
          ['counts', '78,313 complaints × 22 columns; 21,072 have a written narrative (Mar 2015 to Mar 2021)'],
          ['source', 'CFPB Consumer Complaint Database (public), complaints about JPMorgan Chase'],
          ['where', 'Notebook cells 11, 17 and 19'],
        ],
      },
      {
        id: 'cfpb-acc',
        label: '0.92',
        rows: [
          ['counts', '4,215 held-out complaints'],
          ['result', 'Accuracy 0.92, macro F1 0.91'],
          ['where', 'Notebook cell 76'],
          ['caveat', 'The labels are the 6 topics the NMF model found (cell 57), not human tags'],
        ],
      },
    ],
  },
  {
    title: "Where a telecom's revenue walks out the door",
    year: '2024',
    tags: ['churn analysis', 'hypothesis tests', 'classification'],
    summary:
      '{{tel-churned}} customers churned and took {{tel-revenue}} with them, 17.2% of all revenue.',
    repo: gh + 'Telecom-Churn-Analysis',
    featured: true,
    receipts: [
      {
        id: 'tel-churned',
        label: '1,869',
        rows: [
          ['counts', '1,869 of 7,043 customers churned, a 26.5% churn rate'],
          ['source', 'Maven Analytics sample dataset (a fictional telecom)'],
          ['where', 'Notebook cells 23 and 24'],
        ],
      },
      {
        id: 'tel-revenue',
        label: '$3.68M',
        rows: [
          ['math', '$3,684,459.82 lost ÷ $21,371,131.69 total revenue = 17.2%'],
          ['where', 'Notebook cells 23 and 24'],
        ],
      },
    ],
  },
  {
    title: 'Predicting hospital charges in New York',
    year: '2025',
    tags: ['regression', 'XGBoost', 'Shiny app'],
    summary:
      'A team of 4 predicting inpatient charges from {{ny-rows}} New York hospital records, with 5 regression models and a Shiny app. My part: data cleaning, modeling and the app.',
    repo: gh + 'Healthcare-Cost-Prediction-ML',
    featured: true,
    receipts: [
      {
        id: 'ny-rows',
        label: '2.34M',
        rows: [
          ['counts', '2,343,569 records × 34 columns'],
          ['source', 'New York SPARCS 2017 inpatient discharges (public)'],
          ['where', 'ExploratoryDataAnalysis notebook, cell 9'],
          ['note', 'Team project; I did the cleaning, modeling and the Shiny app'],
        ],
      },
    ],
  },
  {
    title: 'Spotting which gym members will leave',
    year: '2024',
    tags: ['churn prediction', 'clustering'],
    summary:
      'Predicted churn for {{gym-rows}} members with 4 classifiers. Gradient boosting reached {{gym-acc}} accuracy.',
    repo: gh + 'Fitness-Center-Retention-Analysis',
    featured: true,
    receipts: [
      {
        id: 'gym-rows',
        label: '4,000',
        rows: [
          ['counts', '4,000 members × 14 columns'],
          ['source', 'A widely shared practice dataset (gym_churn_us.csv); no original source is cited'],
          ['where', 'Notebook cell 3'],
        ],
      },
      {
        id: 'gym-acc',
        label: '0.925',
        rows: [
          ['counts', '800 held-out members'],
          ['result', 'Accuracy 0.925, ROC AUC 0.9725'],
          ['where', 'Notebook cell 48'],
        ],
      },
    ],
  },
];

const byId = new Map(projects.flatMap((p) => p.receipts.map((r) => [r.id, r] as const)));

export function receiptLabel(id: string): string {
  const r = byId.get(id);
  if (!r) throw new Error(`No receipt with id "${id}" in src/data/projects.ts`);
  return r.label;
}
