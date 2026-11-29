const { execute } = require('./schema');

execute('{ tasks { id title status } }')
  .then((result) => {
    if (result.errors) {
      throw new Error(result.errors.map((error) => error.message).join('; '));
    }
    console.log(JSON.stringify(result.data, null, 2));
  })
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
