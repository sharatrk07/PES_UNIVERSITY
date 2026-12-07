from pyflink.datastream import StreamExecutionEnvironment as SEE
from cassandra.cluster import Cluster 

env = SEE.get_execution_environment()

def query_cassandra():
    cluster = Cluster(['127.0.0.1'])
    session = cluster.connect()
    session.set_keyspace('flink_keyspace')
    q = 'SELECT user_id,name age FROM USER_DATA'
    rows= session.execute(q)
    result = [{'user_id':str(row , user_id),'name':row.name,'age':row.age}
              for row in rows]
    cluster.shutdown()
    return result

data = query_cassandra()
data_stream = env.from_collection(data)
data_stream.map(
    lambda row: f'USER ID:{row['user_id']},NAME:{row['name']},AGE:{row['age']}'
).print()

env.execute('Cassandra Query Example')
