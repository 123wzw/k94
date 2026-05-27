const symptomCategories = {
  head: '头部症状',
  respiratory: '呼吸系统',
  digestive: '消化系统',
  neurological: '神经系统',
  cardiovascular: '心血管系统',
  musculoskeletal: '肌肉骨骼',
  skin: '皮肤症状',
  general: '全身症状',
  psychological: '心理症状'
};

const symptomsData = {
  headache: { nameZh: '头痛', category: 'head' },
  migraine: { nameZh: '偏头痛', category: 'head' },
  tension_headache: { nameZh: '紧张性头痛', category: 'head' },
  fever: { nameZh: '发热', category: 'general' },
  cough: { nameZh: '咳嗽', category: 'respiratory' },
  sore_throat: { nameZh: '咽痛', category: 'respiratory' },
  runny_nose: { nameZh: '流鼻涕', category: 'respiratory' },
  fatigue: { nameZh: '疲劳', category: 'general' },
  nausea: { nameZh: '恶心', category: 'digestive' },
  vomiting: { nameZh: '呕吐', category: 'digestive' },
  chest_pain: { nameZh: '胸痛', category: 'cardiovascular' },
  shortness_of_breath: { nameZh: '呼吸困难', category: 'respiratory' },
  dizziness: { nameZh: '头晕', category: 'neurological' },
  abdominal_pain: { nameZh: '腹痛', category: 'digestive' },
  diarrhea: { nameZh: '腹泻', category: 'digestive' },
  constipation: { nameZh: '便秘', category: 'digestive' },
  joint_pain: { nameZh: '关节痛', category: 'musculoskeletal' },
  muscle_pain: { nameZh: '肌肉痛', category: 'musculoskeletal' },
  skin_rash: { nameZh: '皮疹', category: 'skin' },
  itching: { nameZh: '瘙痒', category: 'skin' },
  back_pain: { nameZh: '背痛', category: 'musculoskeletal' },
  neck_pain: { nameZh: '颈痛', category: 'musculoskeletal' },
  eye_pain: { nameZh: '眼痛', category: 'head' },
  sensitivity_to_light: { nameZh: '畏光', category: 'neurological' },
  sensitivity_to_sound: { nameZh: '畏声', category: 'neurological' },
  nasal_congestion: { nameZh: '鼻塞', category: 'respiratory' },
  sneezing: { nameZh: '打喷嚏', category: 'respiratory' },
  watery_eyes: { nameZh: '流泪', category: 'head' },
  dry_cough: { nameZh: '干咳', category: 'respiratory' },
  wet_cough: { nameZh: '湿咳', category: 'respiratory' },
  high_fever: { nameZh: '高烧', category: 'general' },
  low_fever: { nameZh: '低烧', category: 'general' },
  chills: { nameZh: '寒战', category: 'general' },
  body_aches: { nameZh: '全身酸痛', category: 'musculoskeletal' },
  loss_of_taste: { nameZh: '味觉丧失', category: 'neurological' },
  loss_of_smell: { nameZh: '嗅觉丧失', category: 'neurological' },
  heartburn: { nameZh: '烧心', category: 'digestive' },
  bloating: { nameZh: '腹胀', category: 'digestive' },
  loss_of_appetite: { nameZh: '食欲减退', category: 'digestive' },
  weight_loss: { nameZh: '体重下降', category: 'general' },
  night_sweats: { nameZh: '盗汗', category: 'general' },
  throat_irritation: { nameZh: '喉咙刺激', category: 'respiratory' },
  throbbing_pain: { nameZh: '搏动性疼痛', category: 'head' },
  pressure_pain: { nameZh: '压迫性疼痛', category: 'head' },
  cephalalgia: { nameZh: '头痛', category: 'head' },
  head_pain: { nameZh: '头痛', category: 'head' },
  pyrexia: { nameZh: '发热', category: 'general' },
  high_temperature: { nameZh: '高热', category: 'general' },
  tussis: { nameZh: '咳嗽', category: 'respiratory' },
  queasiness: { nameZh: '恶心', category: 'digestive' },
  emesis: { nameZh: '呕吐', category: 'digestive' },
  stomach_ache: { nameZh: '胃痛', category: 'digestive' },
  belly_pain: { nameZh: '腹痛', category: 'digestive' },
  loose_stools: { nameZh: '稀便', category: 'digestive' },
  rhinorrhea: { nameZh: '鼻溢', category: 'respiratory' },
  tiredness: { nameZh: '疲倦', category: 'general' },
  exhaustion: { nameZh: '疲惫', category: 'general' },
  thoracalgia: { nameZh: '胸痛', category: 'cardiovascular' },
  dyspnea: { nameZh: '呼吸困难', category: 'respiratory' },
  vertigo: { nameZh: '眩晕', category: 'neurological' },
  exanthem: { nameZh: '皮疹', category: 'skin' },
  pruritus: { nameZh: '瘙痒', category: 'skin' },
  arthralgia: { nameZh: '关节痛', category: 'musculoskeletal' },
  myalgia: { nameZh: '肌痛', category: 'musculoskeletal' },
  pharyngitis: { nameZh: '咽炎', category: 'respiratory' },
  throat_pain: { nameZh: '喉咙痛', category: 'respiratory' },
  cluster_headache: { nameZh: '丛集性头痛', category: 'head' },
  sinus_headache: { nameZh: '窦性头痛', category: 'head' },
  productive_cough: { nameZh: '有痰咳嗽', category: 'respiratory' },
  hives: { nameZh: '荨麻疹', category: 'skin' },
  arthritis_pain: { nameZh: '关节炎疼痛', category: 'musculoskeletal' },
  shoulder_pain: { nameZh: '肩痛', category: 'musculoskeletal' },
  difficulty_sleeping: { nameZh: '入睡困难', category: 'psychological' },
  irritability: { nameZh: '易怒', category: 'psychological' },
  facial_pain: { nameZh: '面部疼痛', category: 'head' },
  tooth_pain: { nameZh: '牙痛', category: 'head' },
  eye_itching: { nameZh: '眼痒', category: 'head' },
  nosebleeds: { nameZh: '鼻出血', category: 'head' },
  vision_changes: { nameZh: '视力变化', category: 'neurological' },
  frequent_urination: { nameZh: '尿频', category: 'digestive' },
  excessive_thirst: { nameZh: '过度口渴', category: 'general' },
  blurred_vision: { nameZh: '视力模糊', category: 'neurological' },
  slow_healing: { nameZh: '愈合缓慢', category: 'general' },
  numbness: { nameZh: '麻木', category: 'neurological' },
  joint_stiffness: { nameZh: '关节僵硬', category: 'musculoskeletal' },
  swelling: { nameZh: '肿胀', category: 'general' },
  redness: { nameZh: '发红', category: 'skin' },
  decreased_range_of_motion: { nameZh: '活动范围减小', category: 'musculoskeletal' },
  regurgitation: { nameZh: '反流', category: 'digestive' },
  restlessness: { nameZh: '坐立不安', category: 'psychological' },
  difficulty_concentrating: { nameZh: '注意力不集中', category: 'psychological' },
  muscle_tension: { nameZh: '肌肉紧张', category: 'musculoskeletal' },
  sleep_disturbance: { nameZh: '睡眠障碍', category: 'psychological' },
  rapid_heartbeat: { nameZh: '心跳加快', category: 'cardiovascular' },
  sadness: { nameZh: '情绪低落', category: 'psychological' },
  loss_of_interest: { nameZh: '兴趣丧失', category: 'psychological' },
  appetite_changes: { nameZh: '食欲改变', category: 'psychological' },
  weight_changes: { nameZh: '体重变化', category: 'general' },
  feelings_of_worthlessness: { nameZh: '无用感', category: 'psychological' },
  angina: { nameZh: '心绞痛', category: 'cardiovascular' },
  sweating: { nameZh: '出汗', category: 'general' },
  wheezing: { nameZh: '喘息', category: 'respiratory' },
  chest_tightness: { nameZh: '胸闷', category: 'respiratory' },
  dry_skin: { nameZh: '皮肤干燥', category: 'skin' },
  crusting: { nameZh: '结痂', category: 'skin' },
  scaling: { nameZh: '脱屑', category: 'skin' },
  red_patches: { nameZh: '红色斑块', category: 'skin' },
  nail_changes: { nameZh: '指甲改变', category: 'skin' },
  stiffness: { nameZh: '僵硬', category: 'musculoskeletal' },
  difficulty_moving: { nameZh: '活动困难', category: 'musculoskeletal' },
  tingling: { nameZh: '刺痛', category: 'neurological' },
  leg_pain: { nameZh: '腿痛', category: 'musculoskeletal' }
};

const diseasesData = {
  common_cold: { 
    nameZh: '普通感冒', 
    description: '由病毒引起的上呼吸道感染，通常症状较轻，具有自限性',
    severity: 'mild'
  },
  influenza: { 
    nameZh: '流行性感冒', 
    description: '由流感病毒引起的急性呼吸道传染病，症状较普通感冒严重',
    severity: 'moderate'
  },
  migraine: { 
    nameZh: '偏头痛', 
    description: '一种常见的原发性头痛，常伴有恶心、呕吐和对声光敏感',
    severity: 'moderate'
  },
  tension_headache: { 
    nameZh: '紧张性头痛', 
    description: '最常见的头痛类型，通常与压力、焦虑或肌肉紧张有关',
    severity: 'mild'
  },
  gastroenteritis: { 
    nameZh: '胃肠炎', 
    description: '胃肠道的炎症，通常由病毒或细菌感染引起，主要症状为腹泻和呕吐',
    severity: 'moderate'
  },
  pneumonia: { 
    nameZh: '肺炎', 
    description: '肺部的感染性疾病，可由细菌、病毒或真菌引起',
    severity: 'severe'
  },
  bronchitis: { 
    nameZh: '支气管炎', 
    description: '支气管黏膜的炎症，主要症状为咳嗽',
    severity: 'moderate'
  },
  sinusitis: { 
    nameZh: '鼻窦炎', 
    description: '鼻窦黏膜的炎症，常导致面部疼痛和鼻塞',
    severity: 'mild'
  },
  allergic_rhinitis: { 
    nameZh: '过敏性鼻炎', 
    description: '由过敏原引起的鼻腔黏膜炎症，主要症状为打喷嚏、流鼻涕和鼻塞',
    severity: 'mild'
  },
  hypertension: { 
    nameZh: '高血压', 
    description: '持续的血压升高，是心血管疾病的主要危险因素',
    severity: 'severe'
  },
  diabetes_type2: { 
    nameZh: '2型糖尿病', 
    description: '一种慢性代谢性疾病，特征为高血糖和胰岛素抵抗',
    severity: 'severe'
  },
  arthritis: { 
    nameZh: '关节炎', 
    description: '关节的炎症性疾病，可导致关节疼痛、肿胀和功能障碍',
    severity: 'moderate'
  },
  gastroesophageal_reflux: { 
    nameZh: '胃食管反流病', 
    description: '胃内容物反流至食管引起的疾病，主要症状为烧心',
    severity: 'moderate'
  },
  anxiety_disorder: { 
    nameZh: '焦虑症', 
    description: '一种常见的精神障碍，特征为过度的担忧和恐惧',
    severity: 'moderate'
  },
  depression: { 
    nameZh: '抑郁症', 
    description: '一种常见的精神障碍，特征为持续的低落情绪和兴趣丧失',
    severity: 'severe'
  },
  coronary_artery_disease: { 
    nameZh: '冠状动脉粥样硬化性心脏病', 
    description: '冠状动脉狭窄或阻塞导致的心脏疾病，可引起心绞痛和心肌梗死',
    severity: 'severe'
  },
  asthma: { 
    nameZh: '哮喘', 
    description: '一种慢性气道炎症性疾病，特征为可逆的气道阻塞和喘息',
    severity: 'moderate'
  },
  eczema: { 
    nameZh: '湿疹', 
    description: '一种常见的皮肤炎症性疾病，特征为皮肤瘙痒、红斑和丘疹',
    severity: 'mild'
  },
  psoriasis: { 
    nameZh: '银屑病', 
    description: '一种慢性自身免疫性皮肤疾病，特征为红色斑块和银白色鳞屑',
    severity: 'moderate'
  },
  lower_back_pain: { 
    nameZh: '下腰痛', 
    description: '腰部区域的疼痛，可由多种原因引起，包括肌肉劳损和椎间盘问题',
    severity: 'moderate'
  }
};

const testsData = {
  physical_examination: { nameZh: '体格检查', description: '医生对患者进行的全面身体检查' },
  complete_blood_count: { nameZh: '血常规', description: '检测血液中各种细胞成分的数量和状态' },
  rapid_influenza_test: { nameZh: '流感快速检测', description: '快速检测流感病毒抗原的检测方法' },
  viral_pcr: { nameZh: '病毒PCR检测', description: '聚合酶链反应检测病毒核酸' },
  neurological_examination: { nameZh: '神经系统检查', description: '评估神经系统功能的检查' },
  brain_mri: { nameZh: '脑部核磁共振', description: '使用磁共振成像技术检查脑部结构' },
  ct_scan: { nameZh: 'CT扫描', description: '计算机断层扫描，生成身体内部的详细图像' },
  blood_pressure_check: { nameZh: '血压测量', description: '测量动脉血压的检查' },
  stool_test: { nameZh: '粪便检查', description: '检测粪便样本中的病原体或异常成分' },
  blood_test: { nameZh: '血液检查', description: '采集血液样本进行的各种实验室检查' },
  chest_xray: { nameZh: '胸部X光', description: '使用X射线检查胸部器官' },
  sputum_culture: { nameZh: '痰培养', description: '培养痰液样本以鉴定病原体' },
  blood_gas_analysis: { nameZh: '血气分析', description: '检测血液中氧气、二氧化碳和酸碱平衡' },
  pulmonary_function_test: { nameZh: '肺功能检查', description: '评估肺部功能的一系列检查' },
  sinus_ct: { nameZh: '鼻窦CT', description: '使用CT扫描检查鼻窦' },
  nasal_endoscopy: { nameZh: '鼻内镜检查', description: '使用内镜检查鼻腔内部' },
  allergy_skin_test: { nameZh: '皮肤过敏原检测', description: '通过皮肤试验检测过敏原' },
  specific_ige_test: { nameZh: '特异性IgE检测', description: '检测血液中针对特定过敏原的IgE抗体' },
  blood_pressure_monitoring: { nameZh: '血压监测', description: '连续或定期监测血压' },
  blood_chemistry: { nameZh: '血液生化检查', description: '检测血液中的化学物质和电解质' },
  ecg: { nameZh: '心电图', description: '记录心脏电活动的检查' },
  fasting_blood_glucose: { nameZh: '空腹血糖', description: '空腹状态下检测血糖水平' },
  hba1c_test: { nameZh: '糖化血红蛋白检测', description: '检测近2-3个月的平均血糖水平' },
  glucose_tolerance_test: { nameZh: '糖耐量试验', description: '检测身体对葡萄糖的处理能力' },
  xray: { nameZh: 'X光检查', description: '使用X射线成像技术检查身体内部结构' },
  mri: { nameZh: '核磁共振成像', description: '使用磁共振技术生成详细的身体内部图像' },
  rheumatoid_factor_test: { nameZh: '类风湿因子检测', description: '检测血液中的类风湿因子抗体' },
  endoscopy: { nameZh: '内镜检查', description: '使用内镜观察消化道内部' },
  ph_monitoring: { nameZh: 'pH监测', description: '监测消化道内的酸碱度' },
  psychological_assessment: { nameZh: '心理评估', description: '通过问卷和访谈评估心理状态' },
  psychiatric_evaluation: { nameZh: '精神科评估', description: '由精神科医生进行的全面评估' },
  stress_test: { nameZh: '负荷试验', description: '在运动或药物负荷下检查心脏功能' },
  coronary_angiography: { nameZh: '冠状动脉造影', description: '使用造影剂检查冠状动脉的狭窄情况' },
  peak_flow_test: { nameZh: '峰流速测定', description: '检测最大呼气流量' },
  skin_biopsy: { nameZh: '皮肤活检', description: '取皮肤组织样本进行病理学检查' },
  allergy_test: { nameZh: '过敏原检测', description: '检测过敏原的各种检查方法' }
};

function getSymptom(id) {
  const data = symptomsData[id] || { nameZh: id, category: 'general' };
  return {
    id,
    name: id,
    nameZh: data.nameZh,
    category: data.category
  };
}

function getAllSymptoms() {
  return Object.keys(symptomsData).map(id => getSymptom(id));
}

function getDisease(id) {
  const data = diseasesData[id] || { nameZh: id, description: '', severity: 'moderate' };
  return {
    id,
    name: id,
    nameZh: data.nameZh,
    description: data.description,
    severity: data.severity
  };
}

function getAllDiseases() {
  return Object.keys(diseasesData).map(id => getDisease(id));
}

function getTest(id) {
  const data = testsData[id] || { nameZh: id, description: '' };
  return {
    id,
    name: id,
    nameZh: data.nameZh,
    description: data.description
  };
}

function searchSymptoms(query) {
  const lowerQuery = query.toLowerCase();
  return getAllSymptoms().filter(s => 
    s.name.toLowerCase().includes(lowerQuery) ||
    s.nameZh.includes(query)
  );
}

module.exports = {
  symptomCategories,
  symptomsData,
  diseasesData,
  testsData,
  getSymptom,
  getAllSymptoms,
  getDisease,
  getAllDiseases,
  getTest,
  searchSymptoms
};
