const fs = require('node:fs');
const path = require('node:path');
const catalog = require('./catalog.json');
const { transaction, closePool } = require('./database');

async function setup() {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await transaction(async client => {
    await client.query(schema);
    for (const position of catalog) {
      await client.query(
        'INSERT INTO recruitment_positions (slug, name, department, kind, description, responsibilities, questions, availability) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (slug) DO NOTHING',
        [position.slug, position.name, position.dept, position.kind, position.desc, JSON.stringify(position.duties), JSON.stringify(position.questions), 'Closed']
      );
    }
  });
}

if (require.main === module) {
  setup().then(() => console.log('Recruitment tables are ready.')).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  }).finally(closePool);
}

module.exports = { setup };
