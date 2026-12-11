# ML Practice Journal

A hands-on journal of learning classic machine learning, one algorithm per module, from K-Nearest Neighbors to PCA. Each module has a Jupyter notebook, my notes, and a `results.json` that feeds the dashboard.

## Modules

| # | Topic | Dataset | Status |
|---|-------|---------|--------|
| 1 | [K-Nearest Neighbors](modules/01-knn) | Breast Cancer Wisconsin | In progress |
| 2 | Linear Regression | Medical Cost (insurance) | Planned |
| 3 | Logistic Regression | Titanic | Planned |
| 4 | Naive Bayes | SMS Spam Collection | Planned |
| 5 | Decision Trees | Mushroom Classification | Planned |
| 6 | Random Forests and Boosting | Telco Customer Churn | Planned |
| 7 | Support Vector Machines | Digit Recognizer (MNIST) | Planned |
| 8 | K-Means Clustering | Mall Customer Segmentation | Planned |
| 9 | Hierarchical Clustering | Country Data | Planned |
| 10 | DBSCAN | Credit Card Clustering | Planned |
| 11 | PCA | Fashion-MNIST | Planned |
| 12 | Capstone | Customer Personality Analysis | Planned |

The source of truth for the module list is [`curriculum.json`](curriculum.json). Change a module's `status` there (`planned`, `in-progress`, `done`) and the dashboard updates on the next deploy.

## Repo layout

```
curriculum.json          module list, datasets, status
modules/<id>/            one folder per topic
  <topic>.ipynb          the notebook
  notes.md               what I learned (shown on the dashboard)
  results.json           metrics exported by the notebook (charted on the dashboard)
dashboard/               Next.js static site, deployed on Vercel
vercel.json              tells Vercel to build dashboard/
```

## Running the notebooks

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
jupyter lab
```

## Running the dashboard locally

```bash
cd dashboard
npm install
npm run dev      # http://localhost:3000
```

## Adding a new module

1. Create `modules/<id>/` with the notebook, `notes.md`, and have the notebook write `results.json`.
2. Set the module's `status` in `curriculum.json` to `in-progress`.
3. Add a results view for it in `dashboard/app/modules/[id]/` (each algorithm gets charts that suit it).
4. Push. Vercel redeploys automatically.
