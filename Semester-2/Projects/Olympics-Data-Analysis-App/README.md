# Olympics Data Analysis App

A Streamlit web app for exploring **120 years of Olympic history**: medal tally by year and country, overall analysis,
country-wise and athlete-wise analysis, built with Plotly, Seaborn and Matplotlib.

Built while following the CampusX tutorial *Olympics Data Analysis Web App*.

## Dataset
`athlete_events.csv` (about 41 MB) is **not committed**. Download it from Kaggle:
[120 years of Olympic history: athletes and results](https://www.kaggle.com/heesoo37/120-years-of-olympic-history-athletes-and-results)
and place it next to `app.py` (`noc_regions.csv` is included).

## Run
```bash
pip install -r requirements.txt
streamlit run app.py
```
`Procfile` and `setup.sh` are for Heroku deployment.
