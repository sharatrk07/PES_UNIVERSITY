SHARAT 
PES1PG23CA296


1.
(Level Easy (Banana)) Explain the classes of PyFlink API used to connect to the following sources and sinks: 

a. Apache Kafka

``` Python
from pyflink.datastream.connectors.kafka import KafkaSource, KafkaSink

# Kafka Source Example
kafka_source = KafkaSource.builder() \
    .set_bootstrap_servers("localhost:9092") \
    .set_topics("input_topic") \
    .set_group_id("flink_group") \
    .set_value_only_deserializer(SimpleStringSchema()) \
    .build()

# Kafka Sink Example
kafka_sink = KafkaSink.builder() \
    .set_bootstrap_servers("localhost:9092") \
    .set_topic("output_topic") \
    .set_value_only_serializer(SimpleStringSchema()) \
    .build()

```

b. Apache Cassandra DB

```Python
from pyflink.datastream.connectors.cassandra import CassandraSink

CassandraSink.add_sink(data_stream) \
    .set_host("127.0.0.1") \
    .set_query("INSERT INTO my_keyspace.my_table (id, name) VALUES (?, ?)") \
    .build()

```

c. File System (File as a Source and Sink)

```Python
from pyflink.common.serialization import SimpleStringEncoder
from pyflink.datastream.connectors.file_system import FileSource, FileSink

# File Source
file_source = FileSource.for_record_stream_format(SimpleStringEncoder(), "file:///path/to/input") \
    .build()

# File Sink
file_sink = FileSink.for_row_format("c://Desktop/SEM~3/Stream Analytics", SimpleStringEncoder()) \
    .build()

```

2.
(Level Medium (Orange)) Using Flink-Kafka Connection classes, perform the following tasks: 

(a) Create a Kafka Topic called test1 and start a producer sending data through the console to the topic 
(b) Consume the data sent to the topic in the Flink environment into a DataStream object 
(c) Among the stream, pick only the words with 5 characters or above and send it to a different Kafka Topic called test1out

```Python
from pyflink.datastream import StreamExecutionEnvironment
from pyflink.datastream.connectors.kafka import KafkaSource, KafkaSink
from pyflink.common.serialization import SimpleStringSchema

env = StreamExecutionEnvironment.get_execution_environment()

# Kafka Source
kafka_source = KafkaSource.builder() \
    .set_bootstrap_servers("localhost:9092") \
    .set_topics("test1") \
    .set_group_id("flink_group") \
    .set_value_only_deserializer(SimpleStringSchema()) \
    .build()

# Kafka Sink
kafka_sink = KafkaSink.builder() \
    .set_bootstrap_servers("localhost:9092") \
    .set_topic("test1out") \
    .set_value_only_serializer(SimpleStringSchema()) \
    .build()

# DataStream Pipeline
data_stream = env.from_source(kafka_source, watermark_strategy=None, source_name="KafkaSource")
filtered_stream = data_stream.filter(lambda word: len(word) >= 5)
filtered_stream.sink_to(kafka_sink)

env.execute("Flink Kafka Integration")
```

3.
(Level Medium (Orange)) Using Flink-Cassandra Connection classes perform the following tasks: 
(a) Create a table called SampleCassandraTable with the fields id (UUID), brand (text), model (text), year (int), fuel (text) and insert a few records 
(b) Read the data into a DataStream object in PyFlink. The DataStream object must have tuples, one for each row 
(c) Segregate the vehicles with Petrol/Diesel/CNG as fuel and send to a Cassandra Table, CarsRunningOnFossils with the same fields 
(d) Sink the vehicles running on Hydrogen or Electricity as fuel into a different table with same fields, CarsNotRunningOnFossils

```Python
from pyflink.datastream.connectors.cassandra import CassandraSink

# Example DataStream
data_stream = env.from_collection([
    (1, "Toyota", "Camry", 2020, "Petrol"),
    (2, "Tesla", "Model S", 2021, "Electric"),
    (3, "Ford", "Focus", 2019, "Diesel")
])

# Segregate by fuel type
fossil_fuels = data_stream.filter(lambda car: car[4] in ["Petrol", "Diesel", "CNG"])
non_fossil_fuels = data_stream.filter(lambda car: car[4] in ["Electric", "Hydrogen"])

# Sink to Cassandra
CassandraSink.add_sink(fossil_fuels) \
    .set_host("127.0.0.1") \
    .set_query("INSERT INTO CarsRunningOnFossils (id, brand, model, year, fuel) VALUES (?, ?, ?, ?, ?)") \
    .build()

CassandraSink.add_sink(non_fossil_fuels) \
    .set_host("127.0.0.1") \
    .set_query("INSERT INTO CarsNotRunningOnFossils (id, brand, model, year, fuel) VALUES (?, ?, ?, ?, ?)") \
    .build()

env.execute("Flink Cassandra Integration")

```

4.
(Level Difficult (Jackfruit)) Using various connectors, perform the following tasks: 
(a) Create a Kafka Topic, test2 
(b) Start a Kafka Console Producer and start sending data 
(c) Read the data into PyFlink as a DataStream 
(d) Create a new DataStream with (word, vowelCount, consonantCount) as items for each word sent down from Kafka 
(e) Sink down the created DataStream to a Cassandra table, WordsFromKafka with fields word (text), vowelCount (int), consonantCount (int)

```Python
# Kafka Source
kafka_source = KafkaSource.builder() \
    .set_bootstrap_servers("localhost:9092") \
    .set_topics("test2") \
    .set_group_id("flink_group") \
    .set_value_only_deserializer(SimpleStringSchema()) \
    .build()

data_stream = env.from_source(kafka_source, watermark_strategy=None, source_name="KafkaSource")

# Create new DataStream
processed_stream = data_stream.map(lambda word: (
    word,
    sum(1 for c in word if c.lower() in "aeiou"),  # Vowel count
    sum(1 for c in word if c.lower() not in "aeiou")  # Consonant count
))

# Sink to Cassandra
CassandraSink.add_sink(processed_stream) \
    .set_host("127.0.0.1") \
    .set_query("INSERT INTO WordsFromKafka (word, vowelCount, consonantCount) VALUES (?, ?, ?)") \
    .build()

env.execute("Flink Kafka and Cassandra Integration")

```

5.
(Level Medium (Orange)) Read the contents of a text file and send the same down through a Kafka Topic, test3

```Python
file_source = FileSource.for_record_stream_format(SimpleStringSchema(), "file:///path/to/input.txt") \
    .build()

data_stream = env.from_source(file_source, watermark_strategy=None, source_name="FileSource")

# Kafka Sink
kafka_sink = KafkaSink.builder() \
    .set_bootstrap_servers("localhost:9092") \
    .set_topic("test3") \
    .set_value_only_serializer(SimpleStringSchema()) \
    .build()

data_stream.sink_to(kafka_sink)

env.execute("Text File to Kafka")

```

6.
(Level Difficult (Jackfruit)) Using Kafka as the sink to PyFlink, perform the below tasks: 
(a) Assume an API sends the below data:
(b) Read the data into PyFlink as a DataStream with each JSON object converted into a Dictionary with nested lists if needed 
(c) Generate an alert (String) and send it down to Kafka (Sink) when: i. Any batter scores a boundary ii. Any batter scores a 50 or 100 iii. Any bowler gets a wicket

```Python
import json

# API-like input
data = env.from_collection([{
    "match_id": "12345",
    "match_details": {"series_name": "India vs Australia Test Series", "status": "Day 1, Session 2"},
    "batsmen": [{"name": "Virat Kohli", "runs": 65, "balls": 78, "fours": 4, "sixes": 1}],
    "bowlers": [{"name": "Pat Cummins", "wickets": 1}]
}])

def generate_alert(record):
    alerts = []
    for batter in record["batsmen"]:
        if batter["fours"] > 0 or batter["sixes"] > 0:
            alerts.append(f"{batter['name']} scored a boundary!")
        if batter["runs"] >= 50:
            alerts.append(f"{batter['name']} scored {batter['runs']} runs!")
    for bowler in record["bowlers"]:
        if bowler["wickets"] > 0:
            alerts.append(f"{bowler['name']} took a wicket!")
    return alerts

alert_stream = data.flat_map(lambda record: generate_alert(json.loads(record)))

# Kafka Sink
alert_sink = KafkaSink.builder() \
    .set_bootstrap_servers("localhost:9092") \
    .set_topic("alerts") \
    .set_value_only_serializer(SimpleStringSchema()) \
    .build()

alert_stream.sink_to(alert_sink)

env.execute("Complex PyFlink-Kafka Integration")
```
