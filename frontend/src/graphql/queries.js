import { gql } from '@apollo/client';

export const GET_ALL_SYMPTOMS = gql`
  query GetAllSymptoms {
    getAllSymptoms {
      id
      name
      nameZh
      category
    }
  }
`;

export const GET_ALL_DISEASES = gql`
  query GetAllDiseases {
    getAllDiseases {
      id
      name
      nameZh
      description
      severity
    }
  }
`;

export const GET_DISEASE = gql`
  query GetDisease($id: String!) {
    getDisease(id: $id) {
      id
      name
      nameZh
      description
      severity
      symptoms {
        symptom {
          id
          name
          nameZh
        }
        weight
      }
      recommendedTests {
        id
        name
        nameZh
        description
      }
    }
  }
`;

export const SEARCH_SYMPTOMS = gql`
  query SearchSymptoms($query: String!) {
    searchSymptoms(query: $query) {
      id
      name
      nameZh
      category
    }
  }
`;

export const DIAGNOSE = gql`
  query Diagnose($symptoms: [String!]!) {
    diagnose(symptoms: $symptoms) {
      diagnoses {
        disease {
          id
          name
          nameZh
          description
          severity
        }
        probability
        matchedSymptoms {
          id
          name
          nameZh
        }
        matchedWeight
        totalWeight
      }
      reasoningPaths {
        disease {
          id
          name
          nameZh
        }
        evidence {
          symptom {
            id
            name
            nameZh
          }
          weight
        }
        recommendedTests {
          id
          name
          nameZh
          description
        }
      }
      matchedSymptoms {
        id
        name
        nameZh
      }
      inferenceSteps {
        order
        type
        inputData
        outputData
        rule
        description
        confidence
      }
      sessionId
      timestamp
      fromCache
    }
  }
`;

export const SUBMIT_SYMPTOMS = gql`
  mutation SubmitSymptoms($symptoms: [String!]!, $patientId: String) {
    submitSymptoms(symptoms: $symptoms, patientId: $patientId) {
      diagnoses {
        disease {
          id
          name
          nameZh
          description
          severity
        }
        probability
        matchedSymptoms {
          id
          name
          nameZh
        }
        matchedWeight
        totalWeight
      }
      reasoningPaths {
        disease {
          id
          name
          nameZh
        }
        evidence {
          symptom {
            id
            name
            nameZh
          }
          weight
        }
        recommendedTests {
          id
          name
          nameZh
          description
        }
      }
      matchedSymptoms {
        id
        name
        nameZh
      }
      timestamp
      fromCache
    }
  }
`;

export const GET_REASONING_PATH = gql`
  query GetReasoningPath($diseaseId: String!, $symptoms: [String!]!) {
    getReasoningPath(diseaseId: $diseaseId, symptoms: $symptoms) {
      disease {
        id
        name
        nameZh
      }
      evidence {
        symptom {
          id
          name
          nameZh
        }
        weight
      }
      recommendedTests {
        id
        name
        nameZh
        description
      }
    }
  }
`;

export const CLEAR_CACHE = gql`
  mutation ClearCache {
    clearCache
  }
`;
