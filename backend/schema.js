const { gql } = require('apollo-server-express');

const typeDefs = gql`
  scalar JSON

  type Symptom {
    id: String!
    name: String!
    nameZh: String!
    category: String!
  }

  type Disease {
    id: String!
    name: String!
    nameZh: String!
    description: String
    severity: String
    symptoms: [SymptomWeight!]!
    recommendedTests: [RecommendedTest!]!
  }

  type SymptomWeight {
    symptom: Symptom!
    weight: Float!
  }

  type RecommendedTest {
    id: String!
    name: String!
    nameZh: String!
    description: String
  }

  type DiagnosisResult {
    disease: Disease!
    probability: Float!
    matchedSymptoms: [Symptom!]!
    matchedWeight: Float!
    totalWeight: Float!
  }

  type EvidenceItem {
    symptom: Symptom!
    weight: Float!
  }

  type ReasoningPath {
    disease: Disease!
    evidence: [EvidenceItem!]!
    recommendedTests: [RecommendedTest!]!
  }

  type InferenceStep {
    order: Int!
    type: String!
    inputData: JSON
    outputData: JSON
    rule: String
    description: String
    confidence: Float
  }

  type DiagnosisResponse {
    diagnoses: [DiagnosisResult!]!
    reasoningPaths: [ReasoningPath!]!
    matchedSymptoms: [Symptom!]!
    inferenceSteps: [InferenceStep!]!
    sessionId: String
    timestamp: Float!
    fromCache: Boolean!
  }

  type DiagnosisHistoryItem {
    id: String!
    inputSymptoms: [String!]!
    matchedSymptoms: [String!]!
    totalDiagnoses: Int!
    createdAt: String!
    diagnoses: JSON
  }

  type SystemStatus {
    postgresConnected: Boolean!
    redisConnected: Boolean!
    symptomsCount: Int!
    diseasesCount: Int!
  }

  type Query {
    getAllSymptoms: [Symptom!]!
    getAllDiseases: [Disease!]!
    getDisease(id: String!): Disease
    getSymptom(id: String!): Symptom
    searchSymptoms(query: String!): [Symptom!]!
    diagnose(symptoms: [String!]!): DiagnosisResponse!
    getReasoningPath(diseaseId: String!, symptoms: [String!]!): ReasoningPath
    getInferenceHistory(limit: Int): [DiagnosisHistoryItem!]!
    getInferenceSteps(sessionId: String!): [InferenceStep!]!
    getSystemStatus: SystemStatus!
  }

  type Mutation {
    submitSymptoms(symptoms: [String!]!, patientId: String): DiagnosisResponse!
    clearCache: Boolean!
  }
`;

module.exports = typeDefs;
