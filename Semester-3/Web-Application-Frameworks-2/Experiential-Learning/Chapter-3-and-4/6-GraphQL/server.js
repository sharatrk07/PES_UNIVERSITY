const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
//const mongoose = require('mongoose'); //MongoDB Package
//const Joi = require('joi'); //Validation Package

// Define a schema

const schema = buildSchema(`
  type Query {
    hello: String
    getUser(id: Int!): User
  }

  type User {
    id: Int
    name: String
    age: Int
  }
`);

/*
const schema = buildSchema(`
  type Query {
    hello: String
    getUser(id: Int!): User
    listUsers: [User]
  }

  type Mutation {
    addUser(name: String!, age: Int!): User
  }

  type User {
    id: Int
    name: String
    age: Int
    email: String
  }
`);
*/

// Define the root resolver

const root = {
  hello: () => 'Hello, to GraphQL',
  getUser: ({ id }) => {
    const users = [
      { id: 1, name: 'Prakuthi', age: 27 },
      { id: 2, name: 'Rakshith', age: 25 },
    ];
    return users.find(user => user.id === id);
  },
};

// Define the root resolver with mutation
/*
const users = [
  { id: 1, name: 'Vaibhav', age: 30, 
  email: 'vaibhav@example.com' },
  { id: 2, name: 'Lakshmi', age: 25,
   email: 'lakshmi@example.com' },
];

const root = {
  hello: () => 'Hello to GraphQL',
  getUser: ({ id }) => users.find(user => user.id === id),
  listUsers: () => users,
  addUser: ({ name, age }) => {
    const newUser = { id: users.length + 1, name, age, email: `${name.toLowerCase()}@example.com` };
    users.push(newUser);
    return newUser;
  },
};
*/
// Connect to MongoDB
/*
mongoose.connect('mongodb://localhost:27017/graphql-demo', 
{
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console,'connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

db.on('error', (error) => {
  logger.error('MongoDB connection error:', error);
});
// Define User schema using Mongoose
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

const User = mongoose.model('User', userSchema);

// Define GraphQL schema
const schema = buildSchema(`
  type Query {
    hello: String
    getUser(id: ID!): User
    listUsers: [User]
  }

  type Mutation {
    addUser(name: String!, age: Int!): User
  }

  type User {
    id: ID
    name: String
    age: Int
    email: String
  }
`);

// Define resolvers for mongoose
/*
const root = {
  hello: () => 'Hello from GraphQL',
  
  getUser: async ({ id }) => {
    return await User.findById(id);
  },

  listUsers: async () => {
    return await User.find({});
  },

  addUser: async ({ name, age }) => {
    const newUser = new User({ name, age,
      email: `${name.toLowerCase()}@example.com` });
    return await newUser.save();
  },
};
*/
/*
// ReWrite resolvers for Error Handeling and Validation
const root = {
  getUser: async ({ id }) => {
    try {
      const user = await User.findById(id);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    } catch (error) {
      console.error(`Error fetching user with ID ${id}:`, error);
      throw new Error('An error occurred while fetching the user');
    }
  },

  listUsers: async () => {
    try {
      return await User.find({});
    } catch (error) {
      console.error('Error listing users:', error);
      throw new Error('An error occurred while listing users');
    }
  },
addUser: async ({ name, age }) => {
    try {
      const newUser = new User({ name, age, email: `${name.toLowerCase()}@example.com` });
      return await newUser.save();
    } catch (error) {
      console.error('Error adding user:', error);
      throw new Error('An error occurred while adding the user');
    }
  },
};

/*Input Validation (library like Joi) or custom validation 
before proceeding with database operations.*/
/*
const userSchemaJoi = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  age: Joi.number().integer().min(0).max(100).required(),
  email: Joi.string().email()
});

const addUser = async ({ name, age }) => {
  const { error } = userSchemaJoi.validate({ name, age, email: `${name.toLowerCase()}@example.com` });
  if (error) {
    throw new Error(error.details[0].message);
  }

  const newUser = new User({ name, age, email: `${name.toLowerCase()}@example.com` });
  return await newUser.save();
};
*/

// Create an Express server and GraphQL endpoint
const app = express();
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true, // Enable GraphiQL UI
}));
app.listen(4000, () => console.log('Running a GraphQL API server at http://localhost:4000/graphql'));



