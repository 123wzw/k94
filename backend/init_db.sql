-- 医疗诊断专家系统数据库初始化脚本

CREATE TABLE IF NOT EXISTS inference_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    input_symptoms TEXT[] NOT NULL,
    matched_symptoms TEXT[] NOT NULL,
    total_diagnoses INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ip_address TEXT,
    user_agent TEXT
);

CREATE TABLE IF NOT EXISTS inference_steps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES inference_sessions(id) ON DELETE CASCADE,
    step_order INTEGER NOT NULL,
    step_type TEXT NOT NULL,
    input_data JSONB,
    output_data JSONB,
    rule_applied TEXT,
    description TEXT,
    confidence FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS diagnosis_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES inference_sessions(id) ON DELETE CASCADE,
    disease_id TEXT NOT NULL,
    disease_name TEXT NOT NULL,
    probability FLOAT NOT NULL,
    matched_weight FLOAT NOT NULL,
    total_weight FLOAT NOT NULL,
    matched_symptoms TEXT[] NOT NULL,
    rank INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_inference_sessions_created_at ON inference_sessions(created_at);
CREATE INDEX idx_inference_steps_session_id ON inference_steps(session_id);
CREATE INDEX idx_diagnosis_results_session_id ON diagnosis_results(session_id);
CREATE INDEX idx_diagnosis_results_disease_id ON diagnosis_results(disease_id);
