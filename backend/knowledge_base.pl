:- dynamic symptom/1.
:- dynamic disease/1.
:- dynamic has_symptom/3.
:- dynamic synonym/2.
:- dynamic broader_symptom/2.
:- dynamic recommended_test/2.

symptom(headache).
symptom(migraine).
symptom(tension_headache).
symptom(fever).
symptom(cough).
symptom(sore_throat).
symptom(runny_nose).
symptom(fatigue).
symptom(nausea).
symptom(vomiting).
symptom(chest_pain).
symptom(shortness_of_breath).
symptom(dizziness).
symptom(abdominal_pain).
symptom(diarrhea).
symptom(constipation).
symptom(joint_pain).
symptom(muscle_pain).
symptom(skin_rash).
symptom(itching).
symptom(back_pain).
symptom(neck_pain).
symptom(eye_pain).
symptom(sensitivity_to_light).
symptom(sensitivity_to_sound).
symptom(nasal_congestion).
symptom(sneezing).
symptom(watery_eyes).
symptom(dry_cough).
symptom(wet_cough).
symptom(high_fever).
symptom(low_fever).
symptom(chills).
symptom(body_aches).
symptom(loss_of_taste).
symptom(loss_of_smell).
symptom(heartburn).
symptom(bloating).
symptom(loss_of_appetite).
symptom(weight_loss).
symptom(night_sweats).
symptom(throat_irritation).
symptom(throbbing_pain).
symptom(pressure_pain).

disease(common_cold).
disease(influenza).
disease(migraine).
disease(tension_headache).
disease(gastroenteritis).
disease(pneumonia).
disease(bronchitis).
disease(sinusitis).
disease(allergic_rhinitis).
disease(hypertension).
disease(diabetes_type2).
disease(arthritis).
disease(gastroesophageal_reflux).
disease(anxiety_disorder).
disease(depression).
disease(coronary_artery_disease).
disease(asthma).
disease(eczema).
disease(psoriasis).
disease(lower_back_pain).

has_symptom(common_cold, runny_nose, 0.9).
has_symptom(common_cold, cough, 0.8).
has_symptom(common_cold, sore_throat, 0.7).
has_symptom(common_cold, sneezing, 0.85).
has_symptom(common_cold, nasal_congestion, 0.75).
has_symptom(common_cold, watery_eyes, 0.6).
has_symptom(common_cold, low_fever, 0.4).
has_symptom(common_cold, fatigue, 0.6).
has_symptom(common_cold, headache, 0.5).

has_symptom(influenza, fever, 0.95).
has_symptom(influenza, high_fever, 0.9).
has_symptom(influenza, cough, 0.85).
has_symptom(influenza, body_aches, 0.9).
has_symptom(influenza, muscle_pain, 0.85).
has_symptom(influenza, fatigue, 0.9).
has_symptom(influenza, headache, 0.8).
has_symptom(influenza, chills, 0.85).
has_symptom(influenza, sore_throat, 0.6).
has_symptom(influenza, runny_nose, 0.5).
has_symptom(influenza, loss_of_taste, 0.3).
has_symptom(influenza, loss_of_smell, 0.3).

has_symptom(migraine, headache, 1.0).
has_symptom(migraine, throbbing_pain, 0.9).
has_symptom(migraine, nausea, 0.8).
has_symptom(migraine, vomiting, 0.6).
has_symptom(migraine, sensitivity_to_light, 0.85).
has_symptom(migraine, sensitivity_to_sound, 0.8).
has_symptom(migraine, dizziness, 0.5).
has_symptom(migraine, eye_pain, 0.6).
has_symptom(migraine, neck_pain, 0.4).

has_symptom(tension_headache, headache, 0.95).
has_symptom(tension_headache, pressure_pain, 0.9).
has_symptom(tension_headache, neck_pain, 0.7).
has_symptom(tension_headache, shoulder_pain, 0.6).
has_symptom(tension_headache, muscle_pain, 0.7).
has_symptom(tension_headache, fatigue, 0.6).
has_symptom(tension_headache, difficulty_sleeping, 0.5).
has_symptom(tension_headache, irritability, 0.5).

has_symptom(gastroenteritis, abdominal_pain, 0.9).
has_symptom(gastroenteritis, diarrhea, 0.95).
has_symptom(gastroenteritis, nausea, 0.85).
has_symptom(gastroenteritis, vomiting, 0.8).
has_symptom(gastroenteritis, fever, 0.6).
has_symptom(gastroenteritis, bloating, 0.7).
has_symptom(gastroenteritis, loss_of_appetite, 0.7).
has_symptom(gastroenteritis, fatigue, 0.6).

has_symptom(pneumonia, cough, 0.95).
has_symptom(pneumonia, wet_cough, 0.9).
has_symptom(pneumonia, fever, 0.9).
has_symptom(pneumonia, high_fever, 0.85).
has_symptom(pneumonia, chest_pain, 0.8).
has_symptom(pneumonia, shortness_of_breath, 0.9).
has_symptom(pneumonia, fatigue, 0.8).
has_symptom(pneumonia, chills, 0.75).

has_symptom(bronchitis, cough, 0.95).
has_symptom(bronchitis, dry_cough, 0.8).
has_symptom(bronchitis, wet_cough, 0.7).
has_symptom(bronchitis, sore_throat, 0.6).
has_symptom(bronchitis, chest_pain, 0.5).
has_symptom(bronchitis, fatigue, 0.7).
has_symptom(bronchitis, low_fever, 0.5).

has_symptom(sinusitis, headache, 0.8).
has_symptom(sinusitis, facial_pain, 0.85).
has_symptom(sinusitis, nasal_congestion, 0.95).
has_symptom(sinusitis, runny_nose, 0.8).
has_symptom(sinusitis, tooth_pain, 0.5).
has_symptom(sinusitis, cough, 0.6).
has_symptom(sinusitis, sore_throat, 0.4).
has_symptom(sinusitis, fever, 0.5).

has_symptom(allergic_rhinitis, runny_nose, 0.95).
has_symptom(allergic_rhinitis, sneezing, 0.9).
has_symptom(allergic_rhinitis, nasal_congestion, 0.85).
has_symptom(allergic_rhinitis, watery_eyes, 0.8).
has_symptom(allergic_rhinitis, itching, 0.75).
has_symptom(allergic_rhinitis, eye_itching, 0.7).
has_symptom(allergic_rhinitis, throat_irritation, 0.6).

has_symptom(hypertension, headache, 0.6).
has_symptom(hypertension, dizziness, 0.5).
has_symptom(hypertension, chest_pain, 0.4).
has_symptom(hypertension, shortness_of_breath, 0.4).
has_symptom(hypertension, nosebleeds, 0.3).
has_symptom(hypertension, fatigue, 0.5).
has_symptom(hypertension, vision_changes, 0.3).

has_symptom(diabetes_type2, fatigue, 0.8).
has_symptom(diabetes_type2, frequent_urination, 0.9).
has_symptom(diabetes_type2, excessive_thirst, 0.85).
has_symptom(diabetes_type2, weight_loss, 0.7).
has_symptom(diabetes_type2, blurred_vision, 0.6).
has_symptom(diabetes_type2, slow_healing, 0.6).
has_symptom(diabetes_type2, numbness, 0.5).
has_symptom(diabetes_type2, itching, 0.4).

has_symptom(arthritis, joint_pain, 0.95).
has_symptom(arthritis, joint_stiffness, 0.9).
has_symptom(arthritis, swelling, 0.8).
has_symptom(arthritis, redness, 0.6).
has_symptom(arthritis, decreased_range_of_motion, 0.75).
has_symptom(arthritis, muscle_pain, 0.6).
has_symptom(arthritis, fatigue, 0.7).

has_symptom(gastroesophageal_reflux, heartburn, 0.95).
has_symptom(gastroesophageal_reflux, chest_pain, 0.6).
has_symptom(gastroesophageal_reflux, regurgitation, 0.9).
has_symptom(gastroesophageal_reflux, sore_throat, 0.5).
has_symptom(gastroesophageal_reflux, cough, 0.4).
has_symptom(gastroesophageal_reflux, nausea, 0.5).
has_symptom(gastroesophageal_reflux, bloating, 0.6).

has_symptom(anxiety_disorder, fatigue, 0.8).
has_symptom(anxiety_disorder, restlessness, 0.85).
has_symptom(anxiety_disorder, difficulty_concentrating, 0.8).
has_symptom(anxiety_disorder, irritability, 0.75).
has_symptom(anxiety_disorder, muscle_tension, 0.7).
has_symptom(anxiety_disorder, sleep_disturbance, 0.85).
has_symptom(anxiety_disorder, rapid_heartbeat, 0.6).
has_symptom(anxiety_disorder, shortness_of_breath, 0.5).
has_symptom(anxiety_disorder, dizziness, 0.6).

has_symptom(depression, fatigue, 0.9).
has_symptom(depression, sadness, 0.95).
has_symptom(depression, loss_of_interest, 0.9).
has_symptom(depression, sleep_disturbance, 0.8).
has_symptom(depression, appetite_changes, 0.8).
has_symptom(depression, weight_changes, 0.7).
has_symptom(depression, difficulty_concentrating, 0.75).
has_symptom(depression, feelings_of_worthlessness, 0.85).

has_symptom(coronary_artery_disease, chest_pain, 0.95).
has_symptom(coronary_artery_disease, angina, 0.9).
has_symptom(coronary_artery_disease, shortness_of_breath, 0.8).
has_symptom(coronary_artery_disease, fatigue, 0.7).
has_symptom(coronary_artery_disease, nausea, 0.5).
has_symptom(coronary_artery_disease, dizziness, 0.6).
has_symptom(coronary_artery_disease, sweating, 0.7).

has_symptom(asthma, shortness_of_breath, 0.95).
has_symptom(asthma, wheezing, 0.9).
has_symptom(asthma, cough, 0.85).
has_symptom(asthma, chest_tightness, 0.9).
has_symptom(asthma, difficulty_sleeping, 0.7).
has_symptom(asthma, fatigue, 0.6).

has_symptom(eczema, skin_rash, 0.95).
has_symptom(eczema, itching, 0.9).
has_symptom(eczema, redness, 0.85).
has_symptom(eczema, dry_skin, 0.9).
has_symptom(eczema, swelling, 0.6).
has_symptom(eczema, crusting, 0.5).

has_symptom(psoriasis, skin_rash, 0.95).
has_symptom(psoriasis, scaling, 0.9).
has_symptom(psoriasis, red_patches, 0.9).
has_symptom(psoriasis, itching, 0.7).
has_symptom(psoriasis, joint_pain, 0.4).
has_symptom(psoriasis, nail_changes, 0.5).

has_symptom(lower_back_pain, back_pain, 1.0).
has_symptom(lower_back_pain, muscle_pain, 0.85).
has_symptom(lower_back_pain, stiffness, 0.8).
has_symptom(lower_back_pain, difficulty_moving, 0.75).
has_symptom(lower_back_pain, numbness, 0.5).
has_symptom(lower_back_pain, tingling, 0.5).
has_symptom(lower_back_pain, leg_pain, 0.6).

synonym(headache, cephalalgia).
synonym(headache, head_pain).
synonym(fever, pyrexia).
synonym(fever, high_temperature).
synonym(cough, tussis).
synonym(nausea, queasiness).
synonym(vomiting, emesis).
synonym(abdominal_pain, stomach_ache).
synonym(abdominal_pain, belly_pain).
synonym(diarrhea, loose_stools).
synonym(runny_nose, rhinorrhea).
synonym(fatigue, tiredness).
synonym(fatigue, exhaustion).
synonym(chest_pain, thoracalgia).
synonym(shortness_of_breath, dyspnea).
synonym(dizziness, vertigo).
synonym(skin_rash, exanthem).
synonym(itching, pruritus).
synonym(joint_pain, arthralgia).
synonym(muscle_pain, myalgia).
synonym(sore_throat, pharyngitis).
synonym(sore_throat, throat_pain).

broader_symptom(headache, migraine).
broader_symptom(headache, tension_headache).
broader_symptom(headache, cluster_headache).
broader_symptom(headache, sinus_headache).
broader_symptom(fever, high_fever).
broader_symptom(fever, low_fever).
broader_symptom(cough, dry_cough).
broader_symptom(cough, wet_cough).
broader_symptom(cough, productive_cough).
broader_symptom(skin_rash, eczema).
broader_symptom(skin_rash, psoriasis).
broader_symptom(skin_rash, hives).
broader_symptom(abdominal_pain, stomach_ache).
broader_symptom(joint_pain, arthritis_pain).

recommended_test(common_cold, physical_examination).
recommended_test(common_cold, complete_blood_count).
recommended_test(influenza, rapid_influenza_test).
recommended_test(influenza, viral_pcr).
recommended_test(migraine, neurological_examination).
recommended_test(migraine, brain_mri).
recommended_test(migraine, ct_scan).
recommended_test(tension_headache, physical_examination).
recommended_test(tension_headache, blood_pressure_check).
recommended_test(gastroenteritis, stool_test).
recommended_test(gastroenteritis, blood_test).
recommended_test(pneumonia, chest_xray).
recommended_test(pneumonia, sputum_culture).
recommended_test(pneumonia, blood_gas_analysis).
recommended_test(bronchitis, chest_xray).
recommended_test(bronchitis, pulmonary_function_test).
recommended_test(sinusitis, sinus_ct).
recommended_test(sinusitis, nasal_endoscopy).
recommended_test(allergic_rhinitis, allergy_skin_test).
recommended_test(allergic_rhinitis, specific_ige_test).
recommended_test(hypertension, blood_pressure_monitoring).
recommended_test(hypertension, blood_chemistry).
recommended_test(hypertension, ecg).
recommended_test(diabetes_type2, fasting_blood_glucose).
recommended_test(diabetes_type2, hba1c_test).
recommended_test(diabetes_type2, glucose_tolerance_test).
recommended_test(arthritis, xray).
recommended_test(arthritis, mri).
recommended_test(arthritis, rheumatoid_factor_test).
recommended_test(gastroesophageal_reflux, endoscopy).
recommended_test(gastroesophageal_reflux, ph_monitoring).
recommended_test(anxiety_disorder, psychological_assessment).
recommended_test(anxiety_disorder, blood_test).
recommended_test(depression, psychiatric_evaluation).
recommended_test(depression, blood_test).
recommended_test(coronary_artery_disease, ecg).
recommended_test(coronary_artery_disease, stress_test).
recommended_test(coronary_artery_disease, coronary_angiography).
recommended_test(asthma, pulmonary_function_test).
recommended_test(asthma, peak_flow_test).
recommended_test(eczema, skin_biopsy).
recommended_test(eczema, allergy_test).
recommended_test(psoriasis, skin_biopsy).
recommended_test(psoriasis, blood_test).
recommended_test(lower_back_pain, xray).
recommended_test(lower_back_pain, mri).
recommended_test(lower_back_pain, ct_scan).

symptom_matches(Input, Actual) :-
    atom_string(InputAtom, Input),
    downcase_atom(InputAtom, InputLower),
    (
        symptom(Actual),
        atom_string(Actual, ActualStr),
        downcase_atom(Actual, ActualLower),
        (
            InputLower = ActualLower;
            sub_atom(ActualLower, _, _, _, InputLower);
            sub_atom(InputLower, _, _, _, ActualLower)
        )
    );
    (
        synonym(Synonym, Actual),
        atom_string(Synonym, SynStr),
        downcase_atom(Synonym, SynLower),
        (
            InputLower = SynLower;
            sub_atom(SynLower, _, _, _, InputLower);
            sub_atom(InputLower, _, _, _, SynLower)
        )
    );
    (
        broader_symptom(Broader, Actual),
        atom_string(Broader, BroaderStr),
        downcase_atom(Broader, BroaderLower),
        (
            InputLower = BroaderLower;
            sub_atom(BroaderLower, _, _, _, InputLower);
            sub_atom(InputLower, _, _, _, BroaderLower)
        )
    );
    (
        broader_symptom(Actual, Narrower),
        atom_string(Narrower, NarrowerStr),
        downcase_atom(Narrower, NarrowerLower),
        (
            InputLower = NarrowerLower;
            sub_atom(NarrowerLower, _, _, _, InputLower);
            sub_atom(InputLower, _, _, _, NarrowerLower)
        )
    ).

match_symptoms(InputSymptoms, MatchedSymptoms) :-
    findall(
        Matched,
        (
            member(Input, InputSymptoms),
            symptom_matches(Input, Matched)
        ),
        AllMatched
    ),
    sort(AllMatched, MatchedSymptoms).

calculate_disease_probability(Disease, Symptoms, Probability, MatchedWeight, TotalWeight, MatchedSymptoms) :-
    disease(Disease),
    findall(Weight, has_symptom(Disease, _, Weight), AllWeights),
    sum_list(AllWeights, TotalWeight),
    findall(
        Weight,
        (
            member(Symptom, Symptoms),
            has_symptom(Disease, Symptom, Weight)
        ),
        MatchedWeights
    ),
    sum_list(MatchedWeights, MatchedWeight),
    findall(
        Symptom,
        (
            member(Symptom, Symptoms),
            has_symptom(Disease, Symptom, _)
        ),
        MatchedSymptoms
    ),
    (TotalWeight > 0 ->
        RawProbability is MatchedWeight / TotalWeight,
        length(MatchedWeights, MatchCount),
        length(Symptoms, TotalSymptoms),
        CoverageBonus is (MatchCount / TotalSymptoms) * 0.2,
        Probability is min(RawProbability + CoverageBonus, 1.0)
    ;
        Probability = 0
    ).

diagnose(Symptoms, Diagnoses) :-
    match_symptoms(Symptoms, MatchedSymptoms),
    findall(
        json([
            disease=Disease,
            probability=Probability,
            matched_symptoms=MatchedSymptoms,
            matched_weight=MatchedWeight,
            total_weight=TotalWeight
        ]),
        (
            calculate_disease_probability(Disease, MatchedSymptoms, Probability, MatchedWeight, TotalWeight, MatchedSymptoms),
            Probability > 0.1
        ),
        TempDiagnoses
    ),
    sort(2, @>=, TempDiagnoses, Diagnoses).

get_disease_tests(Disease, Tests) :-
    findall(Test, recommended_test(Disease, Test), Tests).

get_reasoning_path(Disease, Symptoms, Path) :-
    match_symptoms(Symptoms, MatchedSymptoms),
    findall(
        json([
            symptom=Symptom,
            weight=Weight
        ]),
        (
            member(Symptom, MatchedSymptoms),
            has_symptom(Disease, Symptom, Weight)
        ),
        Evidence
    ),
    get_disease_tests(Disease, Tests),
    Path = json([
        disease=Disease,
        evidence=Evidence,
        recommended_tests=Tests
    ]).
