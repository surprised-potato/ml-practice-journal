# ML Practice Journal

A hands-on journal of learning classic machine learning, one algorithm per module, from K-Nearest Neighbors to PCA. Every module has a starter notebook that I work through in Google Colab. When I save it back to GitHub, the dashboard picks up my results and notes from the notebook automatically.

## Modules

| # | Topic | Open | Dataset | Status |
|---|-------|------|---------|--------|
| 1 | [K-Nearest Neighbors](modules/01-knn) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/01-knn/knn.ipynb) | Breast Cancer Wisconsin (Diagnostic) | In progress |
| 2 | [Linear Regression](modules/02-linear-regression) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/02-linear-regression/linear_regression.ipynb) | Medical Cost Personal (insurance) | Not started |
| 3 | [Logistic Regression](modules/03-logistic-regression) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/03-logistic-regression/logistic_regression.ipynb) | Titanic | Not started |
| 4 | [Naive Bayes](modules/04-naive-bayes) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/04-naive-bayes/naive_bayes.ipynb) | SMS Spam Collection | Not started |
| 5 | [Decision Trees](modules/05-decision-trees) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/05-decision-trees/decision_trees.ipynb) | Mushroom Classification | Not started |
| 6 | [Random Forests and Boosting](modules/06-ensembles) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/06-ensembles/ensembles.ipynb) | Telco Customer Churn | Not started |
| 7 | [Support Vector Machines](modules/07-svm) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/07-svm/svm.ipynb) | Digit Recognizer (MNIST) | Not started |
| 8 | [K-Means Clustering](modules/08-kmeans) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/08-kmeans/kmeans.ipynb) | Mall Customer Segmentation | Not started |
| 9 | [Hierarchical Clustering](modules/09-hierarchical) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/09-hierarchical/hierarchical.ipynb) | Unsupervised Learning on Country Data | Not started |
| 10 | [DBSCAN](modules/10-dbscan) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/10-dbscan/dbscan.ipynb) | Credit Card Dataset for Clustering | Not started |
| 11 | [Principal Component Analysis](modules/11-pca) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/11-pca/pca.ipynb) | Fashion-MNIST | Not started |
| 12 | [Capstone: Customer Personality](modules/12-capstone) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/surprised-potato/ml-practice-journal/blob/main/modules/12-capstone/capstone.ipynb) | Customer Personality Analysis | Not started |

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
curriculum.json
datasets/                small CSVs the notebooks load (MNIST and Fashion-MNIST come from the Keras mirror)          module list, datasets, status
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
