# Datasets

Copies of the Kaggle datasets used by the modules, so the notebooks load with one line in Colab without a Kaggle login. They're loaded from `https://raw.githubusercontent.com/surprised-potato/ml-practice-journal/main/datasets/<file>`.

| File | Module | Original (Kaggle) | Notes |
|------|--------|-------------------|-------|
| `insurance.csv` | 2 | mirichoi0218/insurance | full |
| `titanic.csv` | 3 | competitions/titanic (train.csv) | full training file |
| `sms_spam.tsv` | 4 | uciml/sms-spam-collection-dataset | tab-separated, no header |
| `mushrooms.csv` | 5 | uciml/mushroom-classification | all rows, `gill-spacing` column missing |
| `telco_churn.csv` | 6 | blastchar/telco-customer-churn | full |
| `mall_customers.csv` | 8 | vjchoudhary7/customer-segmentation-tutorial-in-python | full |
| `country_data.csv` | 9 | rohan0301/unsupervised-learning-on-country-data | full |
| `cc_general.csv` | 10 | arjunbhasin2013/ccdata | 8,636 rows × 5 columns (subset of the 17 original) |
| `marketing_campaign.tsv` | 12 | imakash3011/customer-personality-analysis | tab-separated, full |

Module 1 uses `sklearn.datasets.load_breast_cancer`. Modules 7 and 11 download MNIST and Fashion-MNIST from `storage.googleapis.com/tensorflow/tf-keras-datasets`.
