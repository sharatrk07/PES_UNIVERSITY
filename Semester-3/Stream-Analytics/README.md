# Stream Analytics (Apache Flink · Kafka · Cassandra)

## [Experiential-Learning](Experiential-Learning)
| Folder | Topics |
|---|---|
| `Chapter-1/` | PyFlink starter and job anatomy, input streams, data types, basic and keyed transformations, data transfer, state management |
| `Chapter-2/` | Time characteristics, event time and watermarks, window operators, process functions, stateful functions, handling late data |
| `Chapter-3/` | Cassandra cluster connection (`cassandra_cluster.py`) and Flink → sink practice |
| `ALL_IN_ONE_*.ipynb` | Combined notebooks per chapter and for assignments |

## [Notes](Notes)
Kafka (full notes), PyFlink Unit 3 code (transactional Kafka writes), stream-code collection, and PyFlink Q&A.

## Setup
```bash
python -m venv beam_env && source beam_env/bin/activate
pip install apache-flink apache-beam kafka-python cassandra-driver jupyter
```
Apache Cassandra itself (about 580 MB) is **not committed**. Download
[Cassandra 4.1.x](https://cassandra.apache.org/_/download.html) and run `bin/cassandra -f`.
