const { randomUUID } = require('node:crypto');
const { getPool, transaction } = require('./database');
const catalog = require('./catalog.json');

const positionSlugs = new Set(catalog.map(position => position.slug));
const availabilityValues = new Set(['Open', 'Paused', 'Closed']);
const statusValues = new Set(['Submitted', 'Under Review', 'Shortlisted', 'Interview / Discussion', 'Accepted', 'Rejected', 'Withdrawn']);

function requirePosition(slug) {
  if (!positionSlugs.has(slug)) throw new Error('Unknown position');
  return slug;
}

function requireText(value, maximum, label) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > maximum) {
    throw new Error(label + ' is required and must be within ' + maximum + ' characters');
  }
  return value.trim();
}

function optionalText(value, maximum, label) {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value !== 'string' || value.trim().length > maximum) {
    throw new Error(label + ' must be within ' + maximum + ' characters');
  }
  return value.trim();
}

function prepareAnswers(slug, questions, answers) {
  requirePosition(slug);
  if (!Array.isArray(questions) || !Array.isArray(answers) || answers.length !== questions.length) {
    throw new Error('Answers must match the current questions');
  }
  return answers.map((answer, index) => {
    const optional = (index === 4 && ['content-creator', 'artist'].includes(slug)) || (slug === 'partner' && index === 9);
    return optional ? optionalText(answer, 1500, 'Answer') : requireText(answer, index < 2 ? 80 : 1500, 'Answer');
  });
}

async function listPositions() {
  const result = await getPool().query('SELECT * FROM recruitment_positions ORDER BY name');
  return result.rows;
}

async function submitApplication(slug, answers) {
  requirePosition(slug);
  return transaction(async client => {
    const positionResult = await client.query('SELECT * FROM recruitment_positions WHERE slug = $1 FOR UPDATE', [slug]);
    const position = positionResult.rows[0];
    if (!position || position.availability !== 'Open') throw new Error('Applications are not open for this position');
    const prepared = prepareAnswers(slug, position.questions, answers);
    const duplicate = await client.query(
      'SELECT reference FROM recruitment_applications WHERE position_slug = $1 AND lower(discord_username) = lower($2) AND archived = false AND status <> $3 LIMIT 1',
      [slug, prepared[0], 'Withdrawn']
    );
    if (duplicate.rowCount) throw new Error('An active application already exists for this position');
    const reference = 'WW-' + randomUUID();
    await client.query(
      'INSERT INTO recruitment_applications (reference, position_slug, application_type, discord_username, roblox_username, questions, answers) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [reference, slug, position.kind, prepared[0], prepared[1], JSON.stringify(position.questions), JSON.stringify(prepared)]
    );
    if (position.kind === 'partnership') {
      await client.query(
        'INSERT INTO partnership_details (application_reference, community_name, community_link, representative_role, community_size, community_focus, partnership_reason, mutual_benefits, additional_information) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        [reference, ...prepared.slice(2, 10)]
      );
    }
    await client.query(
      'INSERT INTO application_status_history (application_reference, next_status) VALUES ($1, $2)',
      [reference, 'Submitted']
    );
    return { reference, status: 'Submitted', position: slug };
  });
}

async function listApplications({ position, status, search = '', archived = false } = {}) {
  if (position) requirePosition(position);
  if (status && !statusValues.has(status)) throw new Error('Unknown status');
  const result = await getPool().query(
    'SELECT reference, position_slug, application_type, discord_username, roblox_username, status, submitted_at, archived FROM recruitment_applications WHERE ($1::text IS NULL OR position_slug = $1) AND ($2::text IS NULL OR status = $2) AND ($3 = true OR archived = false) AND (reference ILIKE $4 OR discord_username ILIKE $4 OR roblox_username ILIKE $4) ORDER BY submitted_at DESC',
    [position || null, status || null, archived, '%' + String(search).trim() + '%']
  );
  return result.rows;
}

async function getApplication(reference) {
  const result = await getPool().query('SELECT * FROM recruitment_applications WHERE reference = $1', [reference]);
  const application = result.rows[0];
  if (!application) return null;
  const [partnership, notes, history] = await Promise.all([
    getPool().query('SELECT * FROM partnership_details WHERE application_reference = $1', [reference]),
    getPool().query('SELECT * FROM application_notes WHERE application_reference = $1 ORDER BY created_at', [reference]),
    getPool().query('SELECT * FROM application_status_history WHERE application_reference = $1 ORDER BY changed_at, id', [reference])
  ]);
  return { ...application, partnership: partnership.rows[0] || null, notes: notes.rows, history: history.rows };
}

async function updateStatus(reference, status, actorId) {
  if (!statusValues.has(status)) throw new Error('Unknown status');
  const actor = requireText(actorId, 200, 'Staff identifier');
  return transaction(async client => {
    const result = await client.query('SELECT status FROM recruitment_applications WHERE reference = $1 FOR UPDATE', [reference]);
    if (!result.rows[0]) throw new Error('Application not found');
    const previous = result.rows[0].status;
    if (previous === status) return { reference, status };
    await client.query('UPDATE recruitment_applications SET status = $2 WHERE reference = $1', [reference, status]);
    await client.query(
      'INSERT INTO application_status_history (application_reference, previous_status, next_status, changed_by) VALUES ($1, $2, $3, $4)',
      [reference, previous, status, actor]
    );
    return { reference, status };
  });
}

async function addNote(reference, actorId, note) {
  const author = requireText(actorId, 200, 'Staff identifier');
  const content = requireText(note, 5000, 'Note');
  const result = await getPool().query(
    'INSERT INTO application_notes (application_reference, author_id, note) VALUES ($1, $2, $3) RETURNING id, created_at',
    [reference, author, content]
  );
  return result.rows[0];
}

async function archiveApplication(reference, archived) {
  if (typeof archived !== 'boolean') throw new Error('Archived must be a boolean');
  const result = await getPool().query('UPDATE recruitment_applications SET archived = $2 WHERE reference = $1 RETURNING reference, archived', [reference, archived]);
  if (!result.rows[0]) throw new Error('Application not found');
  return result.rows[0];
}

async function updatePosition(slug, changes) {
  requirePosition(slug);
  const fields = [];
  const values = [slug];
  function setField(name, value) {
    values.push(value);
    fields.push(name + ' = $' + values.length);
  }
  if (changes.availability !== undefined) {
    if (!availabilityValues.has(changes.availability)) throw new Error('Unknown availability');
    setField('availability', changes.availability);
  }
  if (changes.description !== undefined) setField('description', requireText(changes.description, 5000, 'Description'));
  if (changes.questions !== undefined) {
    const expectedCount = catalog.find(position => position.slug === slug).questions.length;
    if (!Array.isArray(changes.questions) || changes.questions.length !== expectedCount) throw new Error('Keep the original number of questions for this position');
    setField('questions', JSON.stringify(changes.questions.map(question => requireText(question, 500, 'Question'))));
  }
  if (!fields.length) throw new Error('No position changes provided');
  const result = await getPool().query('UPDATE recruitment_positions SET ' + fields.join(', ') + ' WHERE slug = $1 RETURNING *', values);
  if (!result.rows[0]) throw new Error('Position not found');
  return result.rows[0];
}

async function getTrackingSummary(reference) {
  const result = await getPool().query(
    'SELECT a.reference, p.name AS position, a.submitted_at, a.status FROM recruitment_applications a JOIN recruitment_positions p ON p.slug = a.position_slug WHERE a.reference = $1',
    [reference]
  );
  return result.rows[0] || null;
}

module.exports = {
  prepareAnswers,
  listPositions,
  submitApplication,
  listApplications,
  getApplication,
  updateStatus,
  addNote,
  archiveApplication,
  updatePosition,
  getTrackingSummary
};
