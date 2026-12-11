# ML Practice Journal

A hands-on journal of learning classic machine learning, one algorithm per module, from K-Nearest Neighbors to PCA. Each module is a starter notebook that I work through in Google Colab. When I save it back to GitHub, the dashboard picks up my results and notes from the notebook automatically.

## Modules

| # | Topic | Dataset | Status |
|---|-------|---------|--------|
| 1 | [K-Nearest Neighbors](modules/01-knn) [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/01-knn/knn.ipynb) | Breast Cancer Wisconsin | In progress |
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

## Workflow

1. Click **Open in Colab** for the module (here, on the dashboard, or at the top of the notebook). The first time, Colab asks to connect to GitHub because the repo is private.
2. Work through the **TODO** cells. Keep the variable names they ask for.
3. Write your takeaways in the **My notes** cell.
4. Run the last cell (**Export for the dashboard**). It prints a `DASHBOARD_RESULTS:` line.
5. **File → Save a copy in GitHub** → repo `surprised-potato/ml-practice-journal`, branch `main`, same file path. Tick "Include private repos" if the repo isn't listed.
6. Vercel redeploys on the push, and the module page shows your charts and notes.

## Repo layout

```
curriculum.json          module list, datasets, status
modules/<id>/<topic>.ipynb   starter notebook; once saved from Colab, also your results + notes
dashboard/               Next.js static site, deployed on Vercel
vercel.json              tells Vercel to build dashboard/
```

The dashboard reads two things from each saved notebook: the `DASHBOARD_RESULTS:` line printed by the last cell, and the markdown cell headed `## My notes`.

## Running locally (optional)

```bash
pip install -r requirements.txt && jupyter lab        # notebooks
cd dashboard && npm install && npm run dev            # dashboard at http://localhost:3000
```

## Adding a new module

1. Create `modules/<id>/<topic>.ipynb` as a starter: data loading, TODO cells, a `## My notes` cell, and a final cell that prints `DASHBOARD_RESULTS:` + JSON.
2. Set the module's `status` in `curriculum.json` to `in-progress`.
3. Add a results view in `dashboard/components/` and register it in `RESULT_VIEWS` in `dashboard/app/modules/[id]/page.js`.
