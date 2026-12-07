
### **Transactional Writes - Kafka (PyFlink)**

```python
from pyflink.datastream.connectors.kafka import FlinkKafkaProducer
producer = FlinkKafkaProducer(
    topic='transactions',
    serialization_schema=SimpleStringSchema(),
    properties={'bootstrap.servers': 'localhost:9092'},
    semantic=FlinkKafkaProducer.Semantic.EXACTLY_ONCE)
data_stream.add_sink(producer)
```

---

### **Kafka Consumer - PyFlink**

```python
from pyflink.datastream.connectors.kafka import FlinkKafkaConsumer
consumer = FlinkKafkaConsumer(
    topics='weather_data',
    deserialization_schema=SimpleStringSchema(),
    properties={'bootstrap.servers': 'localhost:9092'})
consumer.set_start_from_earliest()
data_stream = env.add_source(consumer)
```

---

### **Cassandra Connection - Python**

```python
from cassandra.cluster import Cluster
cluster = Cluster(['127.0.0.1'])
session = cluster.connect()
session.set_keyspace('flink_keyspace')
session.execute("""CREATE TABLE IF NOT EXISTS user_data (
    user_id UUID PRIMARY KEY,
    name TEXT,
    age INT)
""")
```

---

### **File Sink - PyFlink**

```python
from pyflink.datastream.connectors.filesystem import FileSink
sink = FileSink.for_row_format("output.txt", SimpleStringEncoder()).build()
data_stream.sink_to(sink)
```

---

### **Socket Source - PyFlink**

```python
data_stream = env.socket_text_stream("localhost", 9999)
```

---

### **Socket Sink - PyFlink (Java API Required)**

```java
dataStream.writeToSocket("localhost", 9999, new SimpleStringSchema());
```

---

### **API to Kafka - Python**

```python
import requests
from kafka import KafkaProducer
producer = KafkaProducer(bootstrap_servers='localhost:9092')
def fetch_weather():
    response = requests.get('https://api.weatherapi.com/v1/current.json?key=API_KEY&q=London')
    producer.send('weather_data', response.text.encode('utf-8'))
```

---

### **Cassandra Sink - PyFlink**

```python
from pyflink.datastream.connectors.cassandra import CassandraSink
CassandraSink.add_sink(data_stream)\
    .set_host("127.0.0.1")\
    .set_query("INSERT INTO processed_data (user_id, name, age) VALUES (?, ?, ?)")\
    .build()
```
