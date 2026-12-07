# CHAPTER ~ 1
## 1. Task Chaining Disabled

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
import time

start = time.time()
env = SEE.get_execution_environment()
env.disable_operator_chaining()

data_stream = env.from_collection([1, 2, 3, 4, 5])

chained_stream = data_stream.map(lambda x: x * 2).filter(lambda x: x > 5)
chained_stream.print()

env.execute("Task Chaining Example - Disabled")
end = time.time()
print(f'Time taken: {end - start}')
```

## 2. Task Chaining Enabled

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
import time

start = time.time()
env = SEE.get_execution_environment()
data_stream = env.from_collection([1, 2, 3, 4, 5])

chained_stream = data_stream.map(lambda x: x * 2).filter(lambda x: x > 5)
chained_stream.print()

env.execute("Task Chaining Example - Enabled")
end = time.time()
print(f'Time taken: {end - start}')
```

## 3. Keyed State Example

```python
from pyflink.datastream import StreamExecutionEnvironment, KeyedProcessFunction
from pyflink.datastream.state import ValueStateDescriptor
from pyflink.common.typeinfo import Types

env = StreamExecutionEnvironment.get_execution_environment()
data_stream = env.from_collection([("user1", 1), ("user2", 2), ("user1", 3)])

class CountPerKey(KeyedProcessFunction):
    def open(self, runtime_context):
        self.count_state = runtime_context.get_state(ValueStateDescriptor("count", Types.INT()))

    def process_element(self, value, ctx):
        current_count = self.count_state.value() or 0
        current_count += 1
        self.count_state.update(current_count)
        print(f"Key: {value[0]}, Count: {current_count}")

data_stream.key_by(lambda x: x[0]).process(CountPerKey())
env.execute("Keyed State -- User Count")
```

## 4. Using Collections

``` python
from pyflink.datastream import StreamExecutionEnvironment as SEE
env = SEE.get_execution_environment()

data = env.from_collection(range(1, 6))
data.print()
env.execute()
```

## 5. Using Text File

``` python
from pyflink.datastream import StreamExecutionEnvironment as SEE
env = SEE.get_execution_environment()

data = env.read_text_file('./a.txt')
data.print()
env.execute()
```

## 6. Creation of KeyedStream Object

``` python
from pyflink.datastream import StreamExecutionEnvironment as SEE
env = SEE.get_execution_environment()

data = env.from_collection([('a', 1), ('b', 2), ('a', 2)])
keyed_data = data.key_by(lambda item: item[0])

print(type(keyed_data))
keyed_data.print()
env.execute()
```

## 7. KeyedStream.reduce()

``` python
from pyflink.datastream import StreamExecutionEnvironment as SEE
env = SEE. get_execution_environment()

data stream = env.from_collection([("apple", 1), ("banana", 2), ("apple", 3),
("cherry", 1), ("banana", 4)])

keyed_stream = data_stream.key_by(lambda x: x[0])

reduced_stream = keyed_stream.reduce(lambda x, y: (x[0], x[1] + y[1]))
reduced_stream.print("Sum Values per key: ")

env.execute ()
```

## 8. max() and min() - Example

``` python
from pyflink.datastream import StreamExecutionEnvironment

env = StreamExecutionEnvironment.get_execution_environment()
env.set_parallelism(1)

data_stream = env. from_collection([("product1", 100), ("product2", 200),
("product1", 300), ("product2", 150)])

max_stream = data_stream. key_by(lambda x: x[0]) .max(1)
max_stream.print("Max Stream")

min_stream = data_stream.key_by(lambda x: x[0]) min(1)
min_stream.print("Min Stream")

env. execute()
```

## 9. max_by() and min_by() - Example

``` python
from pyflink.datastream import StreamExecutionEnvironment

env = StreamExecutionEnvironment.get_execution_environment()
env.set_parallelism(1)

data_stream = env. from_collection([("product1", 100), ("product2", 200),
("product1", 300), ("product2", 150)])

max_stream = data_stream. key_by(lambda x: x[0]) .max_by(1)
max_stream.print("Max by Stream")

min_stream = data_stream.key_by(lambda x: x[0]) min_by(1)
min_stream.print("Min by Stream")

env. execute()
```

## 10. Tuple Datatype

``` python
from pyflink.common.typeinfo import Types 
from pyflink.datastream import StreamExecutionEnvironment as SEE

env = SEE.get_execution_environment()

data_stream = env. from_collection ([("ABC", 30), ("DEF", 25)],
type_info=Types.TUPLE([Types.STRING(), Types.INT()]))
data_stream.print()
env. execute()
```

---

---

# CHAPTER ~ 2

## 1. Setting Event Time

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream import TimeCharacteristic as TC

env = SEE.get_execution_environment()

env.set_stream_time_characteristic(TC.EventTime)
env.get_stream_time_characteristic()
```

## 2. Assigning Timestamps and Watermarks

```python
from pyflink.datastream import StreamExecutionEnvironment
from pyflink.common import WatermarkStrategy
from datetime import datetime

env = StreamExecutionEnvironment.get_execution_environment()

data = [
    ("event1", datetime(2024, 12, 1, 12, 0, 0)),
    ("event2", datetime(2024, 12, 1, 12, 0, 5)),
    ("event3", datetime(2024, 12, 1, 12, 0, 10)),
    ("event4", datetime(2024, 12, 1, 12, 0, 15))
]

watermark_strategy = WatermarkStrategy.for_monotonous_timestamps()

data_stream = env.from_collection(data)
data_stream = data_stream.assign_timestamps_and_watermarks(watermark_strategy)
```

## 3. ProcessFunction Example

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream import ProcessFunction as PF
from pyflink.common.typeinfo import Types

class MultiplyByTwo(PF):
    def process_element(self, value, ctx):
        result = (value[0], value[1] * 2)
        print(f'Old: {value}')
        print(f'New: {result}')

env = SEE.get_execution_environment()
data_stream = env.from_collection([("item1", 5), ("item2", 10), ("item3", 15)])
processed_stream = data_stream.process(MultiplyByTwo())

env.execute("ProcessFunction Example")
```

## 4. KeyedProcessFunction Example

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream import KeyedProcessFunction as KPF
from pyflink.datastream.state import ValueStateDescriptor
from pyflink.common.typeinfo import Types

class EventCounter(KPF):
    def open(self, runtime_context):
        self.count_state = runtime_context.get_state(
            ValueStateDescriptor("count", Types.INT()))
    
    def process_element(self, value, ctx):
        current_count = self.count_state.value() or 0
        self.count_state.update(current_count + 1)
        print(f"Key: {value[0]}, Count: {current_count + 1}")

env = SEE.get_execution_environment()
data_stream = env.from_collection([("user1", 1), ("user2", 2), ("user1", 3)])
data_stream.key_by(lambda x: x[0]).process(EventCounter())

env.execute("KeyedProcessFunction Example")
```

## 5. Tumbling Windows - Example

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream.window import CountTumblingWindowAssigner as CT
from pyflink.datastream.functions import WindowFunction as WF
from pyflink.common.typeinfo import Types

class SumFunction(WF):
    def apply(self, key, window, input_data):
        print(f'Data processed: {input_data}')
        
        if not input_data:
            print(f'Empty window for key {key}')
            return []
        total = sum(value[1] for value in input_data)
        return [total]

env = SEE.get_execution_environment()
data_stream = env.from_collection([("key1", 30), ("key1", 40), ("key1", 50)])
result_stream = data_stream.key_by(lambda x: x[0]) \
    .window(CT.of(2)) \
    .apply(SumFunction())
    
result_stream.print()
env.execute("Tumbling Windows Example")
```

## 6. Sliding Windows - Example

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream.functions import WindowFunction as WF
from pyflink.common.typeinfo import Types
from pyflink.datastream.window import CountSlidingWindowAssigner as CSWA

class SumFunction(WF):
    def apply(self, key, window, input_data):
        print(f'Data handled: {input_data}')
        if not input_data:
            print(f'Empty window for key {key}')
            return []
        total = sum(value[1] for value in input_data)
        return [total]

env = SEE.get_execution_environment()
data_stream = env.from_collection([
    ("key1", 10),
    ("key1", 20),
    ("key1", 30),
    ("key1", 40),
    ("key1", 50),
    ("key1", 60)
])

result_stream = data_stream.key_by(lambda x: x[0]) \
    .window(CSWA.of(3, 1)) \
    .apply(SumFunction())
    
result_stream.print()
env.execute("Sliding Windows Example")
```

## 7. Session Windows - Example

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream.window import EventTimeSessionWindows as SW
from pyflink.datastream.functions import WindowFunction as WF
from pyflink.common.typeinfo import Types
from pyflink.common import Time

class SumFunction(WF):
    def apply(self, key, window, input_data):
        print(f'Data: {input_data}')
        if not input_data:
            print(f'Empty window for key {key}')
            return []
        total = sum(value[1] for value in input_data)
        return [total]

env = SEE.get_execution_environment()
data_stream = env.from_collection([
    ('key1', 10, 1),   
    ('key1', 20, 3),    
    ('key1', 30, 10)    
])

result_stream = data_stream.key_by(lambda x: x[0]) \
    .window(SW.with_gap(Time.milliseconds(5))) \
    .apply(SumFunction())
    
result_stream.print()
env.execute("Session Windows Example")
```

## 8. Using Allowed Lateness - Example

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.common.watermark_strategy import WatermarkStrategy as WS
from pyflink.common.watermark_strategy import TimestampAssigner as TA
from pyflink.datastream.window import TumblingEventTimeWindows as TETW
from pyflink.datastream.functions import WindowFunction as WF
from pyflink.common import Time

class CustomTimestampAssigner(TA):
    def extract_timestamp(self, element, record_timestamp):
        if element:
            return element[2]

class SumWindowFunction(WF):
    def apply(self, key, window, input_data):
        if input_data:
            total = sum(event[1] for event in input_data)
            latest_timestamp = max(event[2] for event in input_data)
            return [(key, total, latest_timestamp)]
        else:
            return []

env = SEE.get_execution_environment()
data_stream = env.from_collection([
    ("key1", 10, 1000),
    ("key1", 20, 3000),
    ("key1", 30, 7000)
])

watermark_strategy = WS.for_monotonous_timestamps() \
    .with_timestamp_assigner(CustomTimestampAssigner())
data_stream = data_stream.assign_timestamps_and_watermarks(watermark_strategy)

result_stream = data_stream.key_by(lambda x: x[0]) \
    .window(TETW.of(Time.seconds(5))) \
    .allowed_lateness(1100) \
    .apply(SumWindowFunction())
result_stream.print()
env.execute("Allowed Lateness Example")
```

## 9. Keyed State - Example (ValueState)

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream import KeyedProcessFunction as KPF
from pyflink.datastream.state import ValueStateDescriptor
from pyflink.common.typeinfo import Types

env = SEE.get_execution_environment()
data_stream = env.from_collection([('user1', 1), ('user2', 2), ('user1', 3)])

class CountPerKey(KPF):
    def open(self, runtime_context):
        self.count_state = runtime_context.get_state(
            ValueStateDescriptor('count', Types.INT()))

    def process_element(self, value, ctx):
        current_count = self.count_state.value() or 0
        current_count += 1
        self.count_state.update(current_count)
        print(f'Key: {value[0]}, Count: {current_count}')

data_stream.key_by(lambda x: x[0]).process(CountPerKey())
env.execute("Keyed State Example")
```

## 10. Operator State - Example (ListState)

```python
from pyflink.datastream import StreamExecutionEnvironment as SEE
from pyflink.datastream import KeyedProcessFunction as KPF
from pyflink.datastream.state import ListStateDescriptor
from pyflink.common.typeinfo import Types

env = SEE.get_execution_environment()
data_stream = env.from_collection([1, 2, 3, 4, 5])

class GlobalSum(KPF):
    def open(self, runtime_context):
        self.global_state = runtime_context.get_list_state(
            ListStateDescriptor("global_state", Types.INT()))

    def process_element(self, value, ctx):
        self.global_state.add(value)
        global_sum = sum(self.global_state.get())
        print(f'Current Value: {value}, Global Sum: {global_sum}')

keyed_stream = data_stream.key_by(lambda x: 1)
keyed_stream.process(GlobalSum())
env.execute("Operator State Example")
```
