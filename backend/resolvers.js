const inferenceEngine = require('./inferenceEngine');
const cache = require('./cache');
const database = require('./database');
const dataModule = require('./data');
const getSymptom = dataModule.getSymptom;
const getAllSymptomsData = dataModule.getAllSymptoms;
const getDisease = dataModule.getDisease;
const getAllDiseasesData = dataModule.getAllDiseases;
const getTest = dataModule.getTest;
const searchSymptomsData = dataModule.searchSymptoms;

const resolvers = {
  JSON: {
    __parseValue: (value) => value,
    __serialize: (value) => value,
    __parseLiteral: (ast) => {
      if (ast.kind === 'Variable') {
        return null;
      }
      return JSON.parse(ast.value);
    }
  },

  Query: {
    getAllSymptoms: () => {
      return getAllSymptomsData();
    },

    getAllDiseases: () => {
      return getAllDiseasesData();
    },

    getDisease: (_, { id }) => {
      return getDisease(id);
    },

    getSymptom: (_, { id }) => {
      return getSymptom(id);
    },

    searchSymptoms: (_, { query }) => {
      return searchSymptomsData(query);
    },

    diagnose: async (_, { symptoms }, context) => {
      if (!symptoms || symptoms.length === 0) {
        return {
          diagnoses: [],
          reasoningPaths: [],
          matchedSymptoms: [],
          inferenceSteps: [],
          timestamp: Date.now(),
          fromCache: false
        };
      }

      const cachedResult = await cache.getDiagnosis(symptoms);
      if (cachedResult) {
        return cachedResult;
      }

      const result = inferenceEngine.diagnose(symptoms);

      const ipAddress = context.req?.ip || context.ip || 'unknown';
      const userAgent = context.req?.headers?.['user-agent'] || 'unknown';
      const sessionId = await database.saveInferenceSession(
        symptoms,
        result.matchedSymptoms,
        result.diagnoses.length,
        ipAddress,
        userAgent
      );
      
      if (sessionId) {
        result.sessionId = sessionId;
        await database.saveInferenceSteps(sessionId, result.inferenceSteps);
        await database.saveDiagnosisResults(sessionId, result.diagnoses);
      }

      await cache.setDiagnosis(symptoms, result);

      return result;
    },

    getReasoningPath: (_, { diseaseId, symptoms }) => {
      return inferenceEngine.getReasoningPath(diseaseId, symptoms);
    },

    getInferenceHistory: async (_, { limit = 20 }) => {
      return await database.getInferenceHistory(limit);
    },

    getInferenceSteps: async (_, { sessionId }) => {
      return await database.getInferenceSteps(sessionId);
    },

    getSystemStatus: () => {
      return {
        postgresConnected: database.isDatabaseConnected(),
        redisConnected: cache.isCacheConnected ? cache.isCacheConnected() : false,
        symptomsCount: inferenceEngine.getAllSymptoms ? inferenceEngine.getAllSymptoms().length : 0,
        diseasesCount: inferenceEngine.getAllDiseases ? inferenceEngine.getAllDiseases().length : 0
      };
    }
  },

  Mutation: {
    submitSymptoms: async (_, { symptoms, patientId }, context) => {
      if (!symptoms || symptoms.length === 0) {
        return {
          diagnoses: [],
          reasoningPaths: [],
          matchedSymptoms: [],
          inferenceSteps: [],
          timestamp: Date.now(),
          fromCache: false
        };
      }

      const cachedResult = await cache.getDiagnosis(symptoms);
      if (cachedResult) {
        return cachedResult;
      }

      const result = inferenceEngine.diagnose(symptoms);

      const ipAddress = context.req?.ip || context.ip || 'unknown';
      const userAgent = context.req?.headers?.['user-agent'] || 'unknown';
      const sessionId = await database.saveInferenceSession(
        symptoms,
        result.matchedSymptoms,
        result.diagnoses.length,
        ipAddress,
        userAgent
      );
      
      if (sessionId) {
        result.sessionId = sessionId;
        await database.saveInferenceSteps(sessionId, result.inferenceSteps);
        await database.saveDiagnosisResults(sessionId, result.diagnoses);
      }

      await cache.setDiagnosis(symptoms, result);

      return result;
    },

    clearCache: async () => {
      return await cache.clearAll();
    }
  },

  Disease: {
    symptoms: (parent) => {
      const diseaseSymptoms = inferenceEngine.getDiseaseSymptoms(parent.id);
      return diseaseSymptoms.map(ds => ({
        symptom: getSymptom(ds.symptom),
        weight: ds.weight
      }));
    },
    recommendedTests: (parent) => {
      const tests = inferenceEngine.getDiseaseTests(parent.id);
      return tests.map(t => getTest(t));
    }
  },

  DiagnosisResponse: {
    matchedSymptoms: (parent) => {
      return parent.matchedSymptoms.map(s => getSymptom(s));
    },
    inferenceSteps: (parent) => {
      return parent.inferenceSteps || [];
    }
  },

  DiagnosisResult: {
    disease: (parent) => {
      return getDisease(parent.disease);
    },
    matchedSymptoms: (parent) => {
      return parent.matchedSymptoms.map(s => getSymptom(s));
    }
  },

  ReasoningPath: {
    disease: (parent) => {
      return getDisease(parent.disease);
    },
    evidence: (parent) => {
      return parent.evidence.map(e => ({
        symptom: getSymptom(e.symptom),
        weight: e.weight
      }));
    },
    recommendedTests: (parent) => {
      return parent.recommendedTests.map(t => getTest(t));
    }
  },

  EvidenceItem: {
    symptom: (parent) => {
      return getSymptom(parent.symptom);
    }
  },

  SymptomWeight: {
    symptom: (parent) => {
      return getSymptom(parent.symptom);
    }
  }
};

module.exports = resolvers;
