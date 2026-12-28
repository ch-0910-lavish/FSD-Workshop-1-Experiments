import express from "express";
import { buildSchema } from "graphql";
import { graphqlHTTP } from "express-graphql";

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

const studentsData = [
  { id: "1", name: "Aarav", age: 20, branch: "CSE" },
  { id: "2", name: "Diya", age: 21, branch: "IT" }
];

const root = {
  students: () => studentsData,
  student: ({ id }) => studentsData.find((s) => s.id === id) || null
};

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
  })
);

app.get("/", (req, res) => {
  res.send("GraphQL API running. Visit /graphql to open GraphiQL.");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
