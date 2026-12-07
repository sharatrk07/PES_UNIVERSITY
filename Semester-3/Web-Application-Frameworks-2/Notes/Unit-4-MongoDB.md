# 1. MongoDB Basics

### MongoDB Document Example

```json
{
  "invoiceNumber": 1234,
  "invoiceDate": ISODate("2018-10-12T05:17:15.737Z"),
  "billingAddress": {
    "name": "Acme Inc.",
    "line1": "106 High Street",
    "city": "New York City",
    "zip": "110001-1234"
  },
  
  "items": [
    {
      "description": "Compact Fluorescent Lamp",
      "quantity": 4,
      "price": 12.48
    },
    {
      "description": "Whiteboard",
      "quantity": 1,
      "price": 5.44
    }
  ]
}
````

# 2. CRUD Operations

### Drop Collection

```js
> db.employees.drop()
```

### Insert Documents

```js
> db.employees.insertOne({
  id: 1,
  name: { first: 'John', last: 'Doe' },
  age: 48
})
```

### Insert Multiple Documents

```js
> db.employees.insertMany([
  { id: 3, name: { first: 'Alice', last: 'A' }, age: 32 },
  { id: 4, name: { first: 'Bob', last: 'B' }, age: 64 }
])
```

### Query Documents

```js
> db.employees.find()
> db.employees.findOne({ id: 1 })
```

### Create Index

```js
> db.employees.createIndex({ age: 1 })
```

### Projection

```js
> db.employees.find({}, { name: 1, age: 1, _id: 0 })
```

### Update Documents

```js
> db.employees.updateOne({ id: 2 }, { $set: { age: 23 } })
> db.employees.updateMany({ age: { $gte: 30 } }, { $set: { status: 'Senior' } })
> db.employees.replaceOne({ id: 4 }, { id: 4, name: { first: "Bobby" }, age: 66 })
```

### Delete Documents

```js
> db.employees.deleteOne({ id: 4 })
> db.employees.deleteMany({ age: { $lt: 25 } })
```

### Aggregate Operations

```js
> db.employees.aggregate([
  { $group: { _id: '$organization', total_age: { $sum: '$age' } } }
])

> db.employees.aggregate([
  { $group: { _id: '$organization', average_age: { $avg: '$age' } } }
])
```

# 3. MongoDB and Node.js Driver

### trymongo.js

```javascript
const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'mydb';

function testWithCallback(callback) {
  MongoClient.connect(url, function(err, client) {
    if (err) {
      callback(err);
      return;
    }
    console.log('Connected successfully to MongoDB');
    const db = client.db(dbName);
    const collection = db.collection('employees');

    collection.insertOne({ name: 'Callback Example', role: 'Developer' }, function(err, result) {
      if (err) {
        callback(err);
        return;
      }
      console.log('Result of insert:', result.insertedId);

      collection.find({}).toArray(function(err, docs) {
        if (err) {
          callback(err);
          return;
        }
        console.log('Found docs:', docs);
        client.close();
        callback(null, docs);
      });
    });
  });
}

testWithCallback(function(err, docs) {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Docs from callback:', docs);
  }
});
````


# 4. MongoDB Schema Initialisation

## init.mongo.js

```javascript
use issuesDB;

db.issues.drop();

db.issues.insertMany([
  {
    id: 1,
    status: 'New',
    owner: 'Ravan',
    effort: 5,
    created: new Date('2019-01-15'),
    due: undefined,
    title: 'Error in console when clicking Add'
  },
  {
    id: 2,
    status: 'Assigned',
    owner: 'Eddie',
    effort: 14,
    created: new Date('2019-02-01'),
    due: undefined,
    title: 'Missing bottom border on panel'
  }
]);

const count = db.issues.count();
print('Inserted', count, 'issues');

db.issues.createIndex({ id: 1 }, { unique: true });
````
# 5. Promises and Callbacks

## mongoOps.js

```javascript
const fs = require('fs');
const path = require('path');

fs.readFile(path.join(__dirname, 'sample.txt'), 'utf8', (err, data) => {
  if (err) {
    console.error(err);
  } else {
    console.log(data);
  }
});

fs.promises.readFile(path.join(__dirname, 'sample.txt'), 'utf8')
  .then(data => {
    console.log(data);
    return "Done";
  })
  .then(result => {
    console.log(result);
  })
  .catch(err => {
    console.error(err);
  });

async function run() {
  try {
    const data = await fs.promises.readFile(path.join(__dirname, 'sample.txt'), 'utf8');
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}

run();
```
