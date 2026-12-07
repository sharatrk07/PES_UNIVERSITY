
# CHAPTER ~ 1

## 1. Syntax & Semantics

``` python
sentence = "The quick brown fox is jumping over a lazy dog"
words = sentence.split()
print("Words:", words)
import random
random.shuffle(words)
print("Shuffled Words:", words)

doc = ("India has given to the world many a great cricketer but perhaps none as ambitious as Virat Kohli. "
       "To meet his ambition, Kohli employed the technical assiduousness of Sachin Tendulkar and fitness that was in "
       "the league of top athletes in the world, not just cricketers. As a result, Kohli became the most consistent "
       "all-format accumulator of his time, making jaw-dropping chases look easy, and finding, in his own words, "
       "the safest possible way to score runs. Plenty of them.")
for sent in doc.split("."):
    if sent.strip():
        print("Sentence:", sent.strip())

import spacy
from spacy import displacy
import pathlib

nlp = spacy.load("en_core_web_sm")
doc_text = "The brown fox is quick and he is jumping over a lazy dog!!!"
doc_spacy = nlp(doc_text)
for token in doc_spacy:
    print("Token:", token.text)
print("Number of sentences:", len(list(doc_spacy.sents)))
displacy.render(doc_spacy, style="dep")

filename = "mytext.txt"
doc_file = nlp(pathlib.Path(filename).read_text())
tokens = [token.text for token in doc_file]
sents = list(doc_file.sents)
print("Tokens:", len(tokens), tokens)
print("Sentences:", len(sents), [sent.text for sent in sents])

nlp_md = spacy.load("en_core_web_md")
s1 = nlp_md("He gave her a hand")
s2 = nlp_md("He helped her")
print("Similarity:", s1.similarity(s2))
```

## 2. Builtin Corpus, Nltk & Spacy

``` python
import nltk
from nltk.tokenize import word_tokenize, sent_tokenize
from nltk.corpus import brown
import spacy.cli

nltk.download('punkt')
nltk.download('brown')

sentence = "Sachin Tendulkar is a legendary cricket player. He is an outstanding batsman"
print("Tokens:", word_tokenize(sentence))
print("Sentences:", sent_tokenize(sentence))

print("Categories:", brown.categories())
print("First 10 words:", list(brown.words())[:10])
print("First sentence:", ' '.join(brown.sents()[0]))
print("News - First 10 words:", list(brown.words(categories='news'))[:10])
print("News - First sentence:", ' '.join(brown.sents(categories='news')[0]))

for corpus in ['gutenberg', 'genesis', 'inaugural', 'movie_reviews', 'reuters', 'webtext', 'nps_chat', 'state_union', 'twitter_samples', 'shakespeare']:
    nltk.download(corpus)

for model in ['en_core_web_sm', 'de_core_news_sm', 'es_core_news_sm']:
    spacy.cli.download(model)
    print("Downloaded", model)
```

## 3. Custom Corpus

``` python
import pandas as pd
df = pd.read_excel("reviews.xlsx", header=2)

pos = df[df['category'] == 'positive']['review'].tolist()
neg = df[df['category'] == 'negative']['review'].tolist()
print("Positive Reviews:", len(pos))
print("Negative Reviews:", len(neg))

pos_wc = [len(review.split()) for review in pos]
neg_wc = [len(review.split()) for review in neg]
print("Total/Avg Positive Word Count:", sum(pos_wc), sum(pos_wc)/len(pos_wc))
print("Total/Avg Negative Word Count:", sum(neg_wc), sum(neg_wc)/len(neg_wc))

sports = [(w, 'sports') for w in ["cricket", "football", "basketball"]]
juice = [(w, 'juice') for w in ["orange juice", "apple juice", "grape juice"]]
corpus = sports + juice

def classify(sentence, corpus):
    words = sentence.lower().split()
    sports_terms = [term for term, label in corpus if label == 'sports']
    juice_terms = [term for term, label in corpus if label == 'juice']
    s_score = sum(word in sports_terms for word in words)
    j_score = sum(word in juice_terms for word in words)
    return "sports" if s_score > j_score else "juice" if j_score > s_score else "ambiguous"

print(classify("I love orange juice and cricket", corpus))

import spacy
from spacy.tokens import DocBin
nlp = spacy.blank("en")
doc_bin = DocBin()

for text, label in corpus:
    doc = nlp(text)
    doc.cats = {label: 1.0}
    doc_bin.add(doc)

doc_bin.to_disk("custom_corpus.spacy")
doc_bin = DocBin().from_disk("custom_corpus.spacy")

for doc in doc_bin.get_docs(nlp.vocab):
    print(doc.text, doc.cats)
```

## 4. Web Scraping

``` python
import requests
from bs4 import BeautifulSoup
import pandas as pd

# 1st method: Scrape Wikipedia Main Page
url = 'https://en.wikipedia.org/wiki/Main_Page'
response = requests.get(url)
soup = BeautifulSoup(response.text, 'html.parser')
text = "\n".join(p.get_text() for p in soup.find_all('p'))
print(text)

# 2nd method: Scrape quotes from quotes.toscrape.com
url = 'http://quotes.toscrape.com'
response = requests.get(url)
soup = BeautifulSoup(response.content, 'html.parser')

quotes = [q.get_text() for q in soup.find_all('span', class_="text")]
authors = [a.get_text() for a in soup.find_all('small', class_="author")]
tags = [[tag.get_text() for tag in t.find_all('a', class_="tag")]
        for t in soup.find_all('div', class_="tags")]
        
df = pd.DataFrame({'Quotes': quotes, 'Author': authors, 'Tags': tags})
df.to_csv('quotes.csv', index=False)
print("quotes.csv successfully created")

# 3rd method: Scrape trending news from The Hindu
html = requests.get("https://www.thehindu.com/")
soup = BeautifulSoup(html.content, 'lxml')
trending = soup.find_all('ul', class_='timeline')
trending_news = [news.get_text(strip=True) for item in trending for news in item.find_all('a')]
timestamp, latestnews = [], []

for news in trending_news:
    parts = news.split('\n', 1)
    if len(parts) == 2:
        time, content = parts
        timestamp.append(time)
        latestnews.append(content.strip())
        
print(timestamp)
print(latestnews)
```

## 5.  API: Youtube Scraping

``` python
import requests
import json
from pytrends.request import TrendReq
from matplotlib import pyplot as plt

# YouTube Comments via YouTube API
api_key = 'YOUR_API_KEY'
video_id = 'fLvJ8VdHLA0'
url = f"https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId={video_id}&key={api_key}"
response = requests.get(url)

if response.status_code == 200:
    comments = response.json()
    for comment in comments.get('items', []):
        snippet = comment['snippet']['topLevelComment']['snippet']
        print("Author:", snippet['authorDisplayName'])
        print("Comment:", snippet['textDisplay'])
else:
    print("Failed to fetch comments")

# Amazon Scraping via RapidAPI
url = "https://real-time-amazon-data.p.rapidapi.com/influencer-posts"
querystring = {"influencer_name": "tastemade", "country": "US", "scope": "ALL", "limit": "20"}
headers = {
    "x-rapidapi-key": "YOUR_RAPIDAPI_KEY",
    "x-rapidapi-host": "real-time-amazon-data.p.rapidapi.com"
}

response = requests.get(url, headers=headers, params=querystring)
print(json.dumps(response.json(), indent=4))

# Google Trends using pytrends
pytrend = TrendReq(hl='en-US', tz=360)
keywords = ['Trump', 'Kamala Harris']
pytrend.build_payload(kw_list=keywords, cat=0, timeframe='2024-10-01 2024-11-17', geo='US', gprop='')

data = pytrend.interest_over_time()
print(data)
data1 = pytrend.trending_searches()
print(data1)
```

## 6.  All in one BBC

``` python
import requests
import pandas as pd
import spacy
from bs4 import BeautifulSoup
from sklearn.pipeline import make_pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

response = requests.get("https://inshorts.com/en/read")
soup = BeautifulSoup(response.content, 'html.parser')
headlines = [item.text for item in soup.find_all('span', attrs={'itemprop':'description'})]
df = pd.DataFrame({'headlines': headlines})

corpus = {
    'world': ['Asia', 'Israel', 'Russia', 'America', 'UK', 'Lebanon', 'Australia', 'China', 'Bangladesh', 'Pakistan'],
    'sports': ['cricket', 'football', 'basketball', 'tennis', 'chess', 'soccer', 'wrestler', 'game'],
    'business': ['stocks', 'market', 'finance', 'balancesheet', 'investment', 'capital', 'revenue'],
    'technology': ['tech', 'AI', 'gadgets', 'software', 'hardware', 'science', 'technology', 'satellite'],
    'health': ['health', 'medicine', 'wellness', 'fitness', 'doctor', 'operation', 'disease', 'pandemic', 'epidemic', 'WHO']
}

def categorize_news(headline):
    for cat, keywords in corpus.items():
        if any(keyword.lower() in headline.lower() for keyword in keywords):
            return cat
    return 'uncategorized'

df['category'] = df['headlines'].apply(categorize_news)

nlp = spacy.load("en_core_web_sm")

def preprocess_text(text):
    doc = nlp(text)
    return ' '.join([token.lemma_ for token in doc if not token.is_stop and not token.is_punct and token.is_alpha])

df['tokens'] = df['headlines'].apply(preprocess_text)

nb = make_pipeline(TfidfVectorizer(ngram_range=(1,2)), MultinomialNB())
nb.fit(df['tokens'], df['category'])
print("Accuracy Score:", nb.score(df['tokens'], df['category']))

news = "Ukraine on high alert after Putin's threat"
doc_text = preprocess_text(news)
print(nb.predict([doc_text]))
```

## 7. All in one Inshorts

``` python
import requests, spacy
import pandas as pd
from bs4 import BeautifulSoup
from sklearn.pipeline import make_pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

response = requests.get("https://inshorts.com/en/read")
soup = BeautifulSoup(response.content, 'html.parser')
headlines = [item.text for item in soup.find_all('span', attrs={'itemprop':'description'})]
df = pd.DataFrame({'headlines': headlines})

corpus = {
    'world': ['Asia', 'Israel', 'Russia', 'America', 'UK', 'Lebanon', 'Australia', 'China', 'Bangladesh', 'Pakistan'],
    'sports': ['cricket', 'football', 'basketball', 'tennis', 'chess', 'soccer', 'wrestler', 'game'],
    'business': ['stocks', 'market', 'finance', 'balancesheet', 'investment', 'capital', 'revenue'],
    'technology': ['tech', 'AI', 'gadgets', 'software', 'hardware', 'science', 'technology', 'satellite'],
    'health': ['health', 'medicine', 'wellness', 'fitness', 'doctor', 'operation', 'disease', 'pandemic', 'epidemic', 'WHO']
}

def categorize_news(headline):
    for cat, keywords in corpus.items():
        if any(keyword.lower() in headline.lower() for keyword in keywords):
            return cat
    return 'uncategorized'

df['category'] = df['headlines'].apply(categorize_news)

nlp = spacy.load("en_core_web_sm")
def preprocess_text(text):
    doc = nlp(text)
    return ' '.join([token.lemma_ for token in doc if not token.is_stop and not token.is_punct and token.is_alpha])

df['tokens'] = df['headlines'].apply(preprocess_text)

nb = make_pipeline(TfidfVectorizer(ngram_range=(1,2)), MultinomialNB())
nb.fit(df['tokens'], df['category'])
print("Accuracy Score:", nb.score(df['tokens'], df['category']))

news = "Ukraine on high alert after Putin's threat"
doc_text = preprocess_text(news)
print(nb.predict([doc_text]))
```

---

---
# CHAPTER ~ 2

## 1. Text Classification Spam

``` python
import warnings
warnings.filterwarnings("ignore")

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

df = pd.DataFrame({
    'text': [
        'buy discount offer',
        'free offer win',
        'buy win discount',
        'offer discount',
        'free win',
        'discount free'
    ],
    'label': ['spam', 'spam', 'spam', 'ham', 'ham', 'ham']
})

pipe = make_pipeline(TfidfVectorizer(), MultinomialNB())
pipe.fit(df['text'], df['label'])

print("NB Accuracy:", pipe.score(df['text'], df['label']))

new = "buy free discount"
print("NB Prediction:", pipe.predict([new]))
print("NB Prediction Prob:", pipe.predict_proba([new]))
```

## 2. Text Classification Email

``` python
import pandas as pd
import spacy
from sklearn.preprocessing import FunctionTransformer
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, classification_report
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.svm import SVC

nlp = spacy.load('en_core_web_sm')
def process_text(sentence):
    doc = nlp(sentence)
    tokens = [token.lemma_ for token in doc if not token.is_stop and not token.is_punct and token.is_alpha]
    return ' '.join(tokens)

text_processor = FunctionTransformer(lambda x: [process_text(text) for text in x], validate=False)

df_email = pd.read_csv('email.csv')
df_email['email'] = df_email['email'].fillna('').astype(str)
xtrain, xtest, ytrain, ytest = train_test_split(df_email['email'], df_email['label'], random_state=1, shuffle=True)

pipe_email = Pipeline([
    ('preprocessing', text_processor),
    ('vectorizing', TfidfVectorizer()),
    ('model', MultinomialNB())
])

pipe_email.fit(xtrain, ytrain)
ypred = pipe_email.predict(xtest)

print("Email NB Accuracy =", accuracy_score(ytest, ypred))
print(classification_report(ytest, ypred))
print("Email NB Train Acc =", pipe_email.score(xtrain, ytrain))
print("Email NB Test Acc =", pipe_email.score(xtest, ytest))

newdata = "Exam happening tomorrow"
print("Email NB Prediction:", pipe_email.predict([newdata]))

pipe_svm_linear = Pipeline([
    ('preprocessing', text_processor),
    ('vectorizing', TfidfVectorizer()),
    ('model', SVC(kernel='linear'))
])

pipe_svm_linear.fit(xtrain, ytrain)
print("SVM Linear Train Acc =", pipe_svm_linear.score(xtrain, ytrain))
print("SVM Linear Test Acc =", pipe_svm_linear.score(xtest, ytest))

pipe_svm_poly = Pipeline([
    ('preprocessing', text_processor),
    ('vectorizing', TfidfVectorizer()),
    ('model', SVC(kernel='poly', degree=3))
])

pipe_svm_poly.fit(xtrain, ytrain)
print("SVM Poly Test Acc =", pipe_svm_poly.score(xtest, ytest))
print("Email SVM Linear Prediction:", pipe_svm_linear.predict([newdata]))
print("Email SVM Poly Prediction:", pipe_svm_poly.predict([newdata]))
```

## 3. K Means Clustering

``` python
import pandas as pd
import spacy
from sklearn.cluster import KMeans
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
import numpy as np

df = pd.read_csv('email.csv')
df['email'] = df['email'].fillna('').astype(str)

nlp = spacy.load('en_core_web_sm')
def process_text(sentence):
    doc = nlp(sentence)
    tokens = [token.lemma_ for token in doc if not token.is_stop and not token.is_punct and token.is_alpha]
    return ' '.join(tokens)
df['tokens'] = df['email'].apply(process_text)

pipe = Pipeline([
    ('vectorizing', TfidfVectorizer()),
    ('model', KMeans(n_clusters=2, random_state=42))
])

pipe.fit(df['tokens'])
df['cluster'] = pipe.predict(df['tokens'])

mismatches = np.where(df['label'] != df['cluster'])[0]
print("Number of mismatches:", len(mismatches))
```

