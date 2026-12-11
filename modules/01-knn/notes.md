## What I did

- Loaded the Breast Cancer Wisconsin data (569 tumours, 30 features).
- Compared KNN with and without feature scaling.
- Swept k from 1 to 31 and picked it with 5-fold cross-validation.
- Evaluated once on a held-out test set.

## What I learned

- Scaling is not optional for distance-based models. Without it, `mean area` (values in the hundreds and thousands) drowns out features like `smoothness` (around 0.1).
- k = 1 gets a perfect training score and a worse CV score. That gap is overfitting you can see.
- Accuracy hides the error that matters. The model missed 6 of 42 malignant tumours on the test set, so recall on the malignant class is the number to push up.

## Open questions

- Would lowering the decision threshold (predict malignant when 2 of 5 neighbours are malignant) trade a few false alarms for fewer misses?
- How does KNN slow down as the dataset grows?
