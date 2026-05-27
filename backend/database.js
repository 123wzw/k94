const { Pool } = require('pg');

let pool = null;
let isConnected = false;

async function initDatabase() {
  try {
    pool = new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || 'medical_diagnosis',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000
    });

    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();
    isConnected = true;
    console.log('✅ PostgreSQL connected successfully');
    return true;
  } catch (error) {
    console.log('⚠️  PostgreSQL not available. Inference steps will not be persisted.');
    console.log('   Install PostgreSQL or set DB_* environment variables to enable persistence.');
    isConnected = false;
    return false;
  }
}

async function saveInferenceSession(inputSymptoms, matchedSymptoms, totalDiagnoses, ipAddress, userAgent) {
  if (!isConnected) return null;

  try {
    const result = await pool.query(
      `INSERT INTO inference_sessions 
       (input_symptoms, matched_symptoms, total_diagnoses, ip_address, user_agent)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [inputSymptoms, matchedSymptoms, totalDiagnoses, ipAddress, userAgent]
    );
    return result.rows[0].id;
  } catch (error) {
    console.error('Error saving inference session:', error.message);
    return null;
  }
}

async function saveInferenceSteps(sessionId, steps) {
  if (!isConnected || !sessionId || !steps || steps.length === 0) return;

  try {
    for (const step of steps) {
      await pool.query(
        `INSERT INTO inference_steps 
         (session_id, step_order, step_type, input_data, output_data, rule_applied, description, confidence)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          sessionId,
          step.order,
          step.type,
          step.inputData ? JSON.stringify(step.inputData) : null,
          step.outputData ? JSON.stringify(step.outputData) : null,
          step.rule || null,
          step.description || null,
          step.confidence || null
        ]
      );
    }
  } catch (error) {
    console.error('Error saving inference steps:', error.message);
  }
}

async function saveDiagnosisResults(sessionId, diagnoses) {
  if (!isConnected || !sessionId || !diagnoses || diagnoses.length === 0) return;

  try {
    for (let i = 0; i < diagnoses.length; i++) {
      const d = diagnoses[i];
      await pool.query(
        `INSERT INTO diagnosis_results 
         (session_id, disease_id, disease_name, probability, matched_weight, total_weight, matched_symptoms, rank)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          sessionId,
          d.disease,
          d.diseaseName || d.disease,
          d.probability,
          d.matchedWeight,
          d.totalWeight,
          d.matchedSymptoms,
          i + 1
        ]
      );
    }
  } catch (error) {
    console.error('Error saving diagnosis results:', error.message);
  }
}

async function getInferenceHistory(limit = 20) {
  if (!isConnected) return [];

  try {
    const result = await pool.query(
      `SELECT s.*, 
        (SELECT json_agg(json_build_object('disease', disease_id, 'probability', probability, 'rank', rank))
         FROM diagnosis_results r WHERE r.session_id = s.id) as diagnoses
       FROM inference_sessions s
       ORDER BY s.created_at DESC
       LIMIT $1`,
      [limit]
    );
    return result.rows;
  } catch (error) {
    console.error('Error getting inference history:', error.message);
    return [];
  }
}

async function getInferenceSteps(sessionId) {
  if (!isConnected) return [];

  try {
    const result = await pool.query(
      `SELECT * FROM inference_steps 
       WHERE session_id = $1 
       ORDER BY step_order ASC`,
      [sessionId]
    );
    return result.rows;
  } catch (error) {
    console.error('Error getting inference steps:', error.message);
    return [];
  }
}

async function closeDatabase() {
  if (pool) {
    await pool.end();
    isConnected = false;
  }
}

function isDatabaseConnected() {
  return isConnected;
}

module.exports = {
  initDatabase,
  saveInferenceSession,
  saveInferenceSteps,
  saveDiagnosisResults,
  getInferenceHistory,
  getInferenceSteps,
  closeDatabase,
  isDatabaseConnected
};
