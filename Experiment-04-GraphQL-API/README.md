# Experiment 4: Building a Basic GraphQL API

- **Course Outcome:** CO3 (KL: K3)
- **Course:** FSD Workshop-I (`25VA351`)

## Aim
Set up a basic GraphQL API using `graphql` and `express-graphql` integrated with Express.js, define a `Student` type and queries, and execute GraphQL queries to inspect JSON responses containing only requested fields.

## Files
- `server.js` — Express server mounting `graphqlHTTP` middleware at `/graphql` with `graphiql: true`.
- `package.json` — ES module configuration and dependencies (`express@4`, `graphql`, `express-graphql`).

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser and execute:
```graphql
query {
  students { id name age branch }
}
```
```graphql
query {
  student(id: "1") { name branch }
}
```

## Result
The GraphQL API responded accurately at `/graphql`, returning all student records for `students` and only the requested fields (`name`, `branch`) for `student(id: "1")`. The GraphiQL interactive explorer also loaded properly in the browser.

Output screenshots:
- [`../output/Experiment-04.png`](../output/Experiment-04.png) (API query & JSON responses)
- [`../output/Experiment-04-GraphiQL.png`](../output/Experiment-04-GraphiQL.png) (Browser GraphiQL interface)
