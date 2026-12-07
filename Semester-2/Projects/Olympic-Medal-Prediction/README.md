# Olympic Medal Prediction (Khelo India)

A Streamlit app that predicts an athlete's podium **position (1st/2nd/3rd)** from sport, event, state and category,
trained on Khelo India Games merit-list data (`OLYMP-FINAL.csv`).

- **Model:** scikit-learn `Pipeline` (One-Hot encoding, then `RandomForestClassifier`, 100 trees)
- **UI:** Streamlit; look up an athlete by name and event
- **Notebooks:** `Olymp-Prediction.ipynb` (EDA and model) and `Other-Files/Olymp_etc.ipynb`

## Run
```bash
pip install -r requirements.txt
streamlit run app.py
```
Original repository: [sharatrk07/KIYG-PP](https://github.com/sharatrk07/KIYG-PP)
