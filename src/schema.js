const { buildSchema, graphql } = require('graphql');

const schema = buildSchema(`
  type Task {
    id: ID!
    title: String!
    status: String!
  }

  type Query {
    tasks: [Task!]!
    task(id: ID!): Task
  }

  type Mutation {
    completeTask(id: ID!): Task
  }
`);

function createTaskStore(initialTasks = [
  { id: '1', title: 'Review API contract', status: 'OPEN' },
  { id: '2', title: 'Run regression tests', status: 'OPEN' },
]) {
  const tasks = initialTasks.map((task) => ({ ...task }));

  return {
    tasks,
    rootValue: {
      tasks: () => tasks,
      task: ({ id }) => tasks.find((task) => task.id === id) || null,
      completeTask: ({ id }) => {
        const task = tasks.find((item) => item.id === id);
        if (!task) {
          return null;
        }
        task.status = 'COMPLETED';
        return task;
      },
    },
  };
}

async function execute(source, variables, taskStore = createTaskStore()) {
  return graphql({
    schema,
    source,
    variableValues: variables,
    rootValue: taskStore.rootValue,
  });
}

module.exports = { createTaskStore, execute, schema };
