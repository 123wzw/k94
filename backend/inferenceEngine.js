const fs = require('fs');
const path = require('path');
const { getSymptom, getDisease, getTest, symptomsData, diseasesData } = require('./data');

class InferenceEngine {
  constructor() {
    this.symptoms = new Set();
    this.diseases = new Set();
    this.hasSymptom = new Map();
    this.synonyms = new Map();
    this.broaderSymptoms = new Map();
    this.recommendedTests = new Map();
    this.loadKnowledgeBase();
  }

  loadKnowledgeBase() {
    const kbPath = path.join(__dirname, 'knowledge_base.pl');
    const content = fs.readFileSync(kbPath, 'utf8');
    
    const symptomRegex = /symptom\(([^)]+)\)\./g;
    let match;
    while ((match = symptomRegex.exec(content)) !== null) {
      this.symptoms.add(match[1]);
    }

    const diseaseRegex = /disease\(([^)]+)\)\./g;
    while ((match = diseaseRegex.exec(content)) !== null) {
      this.diseases.add(match[1]);
    }

    const hasSymptomRegex = /has_symptom\(([^,]+),\s*([^,]+),\s*([^)]+)\)\./g;
    while ((match = hasSymptomRegex.exec(content)) !== null) {
      const disease = match[1];
      const symptom = match[2];
      const weight = parseFloat(match[3]);
      if (!this.hasSymptom.has(disease)) {
        this.hasSymptom.set(disease, new Map());
      }
      this.hasSymptom.get(disease).set(symptom, weight);
    }

    const synonymRegex = /synonym\(([^,]+),\s*([^)]+)\)\./g;
    while ((match = synonymRegex.exec(content)) !== null) {
      const a = match[1];
      const b = match[2];
      if (!this.synonyms.has(a)) this.synonyms.set(a, new Set());
      if (!this.synonyms.has(b)) this.synonyms.set(b, new Set());
      this.synonyms.get(a).add(b);
      this.synonyms.get(b).add(a);
    }

    const broaderRegex = /broader_symptom\(([^,]+),\s*([^)]+)\)\./g;
    while ((match = broaderRegex.exec(content)) !== null) {
      const broader = match[1];
      const narrower = match[2];
      if (!this.broaderSymptoms.has(broader)) {
        this.broaderSymptoms.set(broader, new Set());
      }
      this.broaderSymptoms.get(broader).add(narrower);
    }

    const testRegex = /recommended_test\(([^,]+),\s*([^)]+)\)\./g;
    while ((match = testRegex.exec(content)) !== null) {
      const disease = match[1];
      const test = match[2];
      if (!this.recommendedTests.has(disease)) {
        this.recommendedTests.set(disease, new Set());
      }
      this.recommendedTests.get(disease).add(test);
    }
  }

  symptomMatches(input, actual) {
    const inputLower = input.toLowerCase().trim();
    const actualLower = actual.toLowerCase();
    
    if (inputLower === actualLower) return true;
    if (actualLower.includes(inputLower)) return true;
    if (inputLower.includes(actualLower)) return true;
    
    const syns = this.synonyms.get(actual) || new Set();
    for (const syn of syns) {
      const synLower = syn.toLowerCase();
      if (inputLower === synLower) return true;
      if (synLower.includes(inputLower)) return true;
      if (inputLower.includes(synLower)) return true;
    }
    
    const broaders = this.broaderSymptoms.get(actual) || new Set();
    for (const broader of broaders) {
      const broaderLower = broader.toLowerCase();
      if (inputLower === broaderLower) return true;
      if (broaderLower.includes(inputLower)) return true;
      if (inputLower.includes(broaderLower)) return true;
    }
    
    for (const [broader, narrowers] of this.broaderSymptoms.entries()) {
      if (narrowers.has(actual)) {
        const broaderLower = broader.toLowerCase();
        if (inputLower === broaderLower) return true;
        if (broaderLower.includes(inputLower)) return true;
        if (inputLower.includes(broaderLower)) return true;
      }
    }
    
    return false;
  }

  matchSymptoms(inputSymptoms) {
    const result = this.matchSymptomsWithSteps(inputSymptoms);
    return result.matched;
  }

  matchSymptomsWithSteps(inputSymptoms) {
    const matched = new Set();
    const steps = [];
    
    for (const input of inputSymptoms) {
      const inputLower = input.toLowerCase().trim();
      const inputMatched = new Set();
      const matchDetails = [];
      
      for (const symptom of this.symptoms) {
        if (this.symptomMatches(inputLower, symptom)) {
          inputMatched.add(symptom);
          matchDetails.push({
            symptom,
            matchType: this.getMatchType(inputLower, symptom),
            confidence: this.getMatchConfidence(inputLower, symptom)
          });
        }
      }
      
      for (const [symptom, data] of Object.entries(symptomsData)) {
        if (data.nameZh && data.nameZh.includes(input)) {
          if (!inputMatched.has(symptom)) {
            inputMatched.add(symptom);
            matchDetails.push({
              symptom,
              matchType: 'chinese_name',
              confidence: 0.9
            });
          }
        }
      }
      
      const deduplicated = this.deduplicateSynonyms(Array.from(inputMatched));
      deduplicated.forEach(s => matched.add(s));
      
      steps.push({
        order: steps.length + 1,
        type: 'symptom_matching',
        inputData: { input },
        outputData: { matched: deduplicated, details: matchDetails.filter(d => deduplicated.includes(d.symptom)) },
        rule: 'symptom_matches/2',
        description: `输入"${input}"匹配到${deduplicated.length}个症状`,
        confidence: matchDetails.length > 0 ? Math.max(...matchDetails.map(d => d.confidence)) : 0
      });
    }
    
    return { matched: Array.from(matched), steps };
  }

  getMatchType(input, actual) {
    const inputLower = input.toLowerCase();
    const actualLower = actual.toLowerCase();
    
    if (inputLower === actualLower) return 'exact';
    
    const syns = this.synonyms.get(actual) || new Set();
    for (const syn of syns) {
      if (inputLower === syn.toLowerCase()) return 'synonym';
    }
    
    const broaders = this.broaderSymptoms.get(actual) || new Set();
    for (const broader of broaders) {
      if (inputLower === broader.toLowerCase()) return 'broader';
    }
    
    for (const [broader, narrowers] of this.broaderSymptoms.entries()) {
      if (narrowers.has(actual) && inputLower === broader.toLowerCase()) return 'narrower';
    }
    
    if (actualLower.includes(inputLower) || inputLower.includes(actualLower)) {
      return 'substring';
    }
    
    return 'fuzzy';
  }

  getMatchConfidence(input, actual) {
    const inputLower = input.toLowerCase();
    const actualLower = actual.toLowerCase();
    
    if (inputLower === actualLower) return 1.0;
    
    const syns = this.synonyms.get(actual) || new Set();
    for (const syn of syns) {
      if (inputLower === syn.toLowerCase()) return 0.95;
    }
    
    const broaders = this.broaderSymptoms.get(actual) || new Set();
    for (const broader of broaders) {
      if (inputLower === broader.toLowerCase()) return 0.85;
    }
    
    for (const [broader, narrowers] of this.broaderSymptoms.entries()) {
      if (narrowers.has(actual) && inputLower === broader.toLowerCase()) return 0.85;
    }
    
    return 0.7;
  }

  deduplicateSynonyms(symptoms) {
    const result = [];
    const seen = new Set();
    
    for (const symptom of symptoms) {
      if (seen.has(symptom)) continue;
      
      result.push(symptom);
      seen.add(symptom);
      
      const syns = this.synonyms.get(symptom) || new Set();
      syns.forEach(s => seen.add(s));
      
      for (const [other, otherSyns] of this.synonyms.entries()) {
        if (otherSyns.has(symptom)) {
          seen.add(other);
        }
      }
    }
    
    return result;
  }

  getSymptomWeight(diseaseSymptoms, symptom) {
    let weight = diseaseSymptoms.get(symptom);
    if (weight !== undefined) {
      return { weight, matchedSymptom: symptom };
    }
    
    const syns = this.synonyms.get(symptom) || new Set();
    for (const syn of syns) {
      weight = diseaseSymptoms.get(syn);
      if (weight !== undefined) {
        return { weight, matchedSymptom: syn };
      }
    }
    
    const broaders = this.broaderSymptoms.get(symptom) || new Set();
    for (const broader of broaders) {
      weight = diseaseSymptoms.get(broader);
      if (weight !== undefined) {
        return { weight, matchedSymptom: broader };
      }
    }
    
    for (const [broader, narrowers] of this.broaderSymptoms.entries()) {
      if (narrowers.has(symptom)) {
        weight = diseaseSymptoms.get(broader);
        if (weight !== undefined) {
          return { weight, matchedSymptom: broader };
        }
      }
    }
    
    return null;
  }

  calculateDiseaseProbability(disease, symptoms, originalInputCount) {
    const diseaseSymptoms = this.hasSymptom.get(disease);
    if (!diseaseSymptoms) {
      return { probability: 0, matchedWeight: 0, totalWeight: 0, matchedSymptoms: [] };
    }

    let totalWeight = 0;
    for (const weight of diseaseSymptoms.values()) {
      totalWeight += weight;
    }

    let matchedWeight = 0;
    const matchedSymptoms = [];
    const usedSymptoms = new Set();
    
    for (const symptom of symptoms) {
      const result = this.getSymptomWeight(diseaseSymptoms, symptom);
      if (result && !usedSymptoms.has(result.matchedSymptom)) {
        matchedWeight += result.weight;
        matchedSymptoms.push(result.matchedSymptom);
        usedSymptoms.add(result.matchedSymptom);
      }
    }

    let probability = 0;
    if (totalWeight > 0) {
      const rawProbability = matchedWeight / totalWeight;
      const matchCount = matchedSymptoms.length;
      const totalSymptoms = originalInputCount > 0 ? originalInputCount : symptoms.length;
      const coverageBonus = totalSymptoms > 0 ? (matchCount / totalSymptoms) * 0.2 : 0;
      probability = Math.min(rawProbability + coverageBonus, 1.0);
    }

    return {
      probability,
      matchedWeight,
      totalWeight,
      matchedSymptoms
    };
  }

  diagnose(inputSymptoms) {
    const { matched: matchedSymptoms, steps: matchSteps } = this.matchSymptomsWithSteps(inputSymptoms);
    const originalInputCount = inputSymptoms.length;
    const allSteps = [...matchSteps];
    let stepOrder = matchSteps.length + 1;
    
    const diagnoses = [];
    for (const disease of this.diseases) {
      const result = this.calculateDiseaseProbability(disease, matchedSymptoms, originalInputCount);
      if (result.probability > 0.1) {
        diagnoses.push({
          disease,
          diseaseName: diseasesData[disease]?.nameZh || disease,
          ...result
        });

        allSteps.push({
          order: stepOrder++,
          type: 'disease_evaluation',
          inputData: { disease, symptoms: matchedSymptoms },
          outputData: { 
            probability: result.probability,
            matchedWeight: result.matchedWeight,
            totalWeight: result.totalWeight,
            matchedSymptoms: result.matchedSymptoms
          },
          rule: 'has_symptom/3',
          description: `${diseasesData[disease]?.nameZh || disease}: 匹配${result.matchedSymptoms.length}个症状, 权重${result.matchedWeight.toFixed(2)}/${result.totalWeight.toFixed(2)}`,
          confidence: result.probability
        });
      }
    }

    diagnoses.sort((a, b) => b.probability - a.probability);

    allSteps.push({
      order: stepOrder++,
      type: 'ranking',
      inputData: { diagnosisCount: diagnoses.length },
      outputData: { topDiseases: diagnoses.slice(0, 5).map(d => ({ disease: d.disease, probability: d.probability })) },
      rule: 'probability_sorting',
      description: `按概率排序，共${diagnoses.length}种疾病`,
      confidence: 1.0
    });

    const reasoningPaths = diagnoses.map(d => this.getReasoningPath(d.disease, inputSymptoms));

    return {
      diagnoses,
      reasoningPaths,
      matchedSymptoms,
      inferenceSteps: allSteps,
      timestamp: Date.now(),
      fromCache: false
    };
  }

  getReasoningPath(disease, inputSymptoms) {
    const matchedSymptoms = this.matchSymptoms(inputSymptoms);
    const diseaseSymptoms = this.hasSymptom.get(disease) || new Map();
    
    const evidence = [];
    const usedSymptoms = new Set();
    
    for (const symptom of matchedSymptoms) {
      const result = this.getSymptomWeight(diseaseSymptoms, symptom);
      if (result && !usedSymptoms.has(result.matchedSymptom)) {
        evidence.push({
          symptom: result.matchedSymptom,
          weight: result.weight
        });
        usedSymptoms.add(result.matchedSymptom);
      }
    }

    const tests = Array.from(this.recommendedTests.get(disease) || []);

    return {
      disease,
      evidence,
      recommendedTests: tests
    };
  }

  getDiseaseSymptoms(disease) {
    const symptomMap = this.hasSymptom.get(disease);
    if (!symptomMap) return [];
    
    const symptoms = [];
    for (const [symptom, weight] of symptomMap.entries()) {
      symptoms.push({ symptom, weight });
    }
    return symptoms;
  }

  getAllSymptoms() {
    return Array.from(this.symptoms);
  }

  getAllDiseases() {
    return Array.from(this.diseases);
  }

  getDiseaseTests(disease) {
    return Array.from(this.recommendedTests.get(disease) || []);
  }

  getAllSymptoms() {
    return Array.from(this.symptoms);
  }

  getAllDiseases() {
    return Array.from(this.diseases);
  }
}

module.exports = new InferenceEngine();
