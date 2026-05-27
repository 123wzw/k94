# 🏥 医疗诊断专家系统

基于Prolog知识推理的医疗诊断专家系统，通过GraphQL API暴露给前端，支持症状输入和智能疾病推断。

## ✨ 功能特性

### 🔮 知识推理
- **Prolog知识库**：包含50+症状、20种常见疾病、症状-疾病权重关系
- **模糊匹配**：支持同义词、上位词匹配（如"头痛"可匹配"偏头痛"、"紧张性头痛"）
- **概率计算**：基于权重算法计算疾病概率
- **推理路径**：展示每个诊断的推理依据和证据链

### 🎛️ GraphQL API
- 查询所有症状和疾病信息
- 提交症状数据进行诊断
- 获取推理路径和建议检查项目
- 支持缓存管理

### 💾 Redis缓存
- 10分钟TTL自动过期
- 提升重复查询性能
- 优雅降级（Redis未连接时直接推理）

### 🖥️ 前端界面
- **症状输入**：多选框 + 文本输入 + 搜索功能
- **实时推理**：选择症状后自动进行诊断
- **结果展示**：疾病概率、匹配症状、建议检查项目
- **详细信息**：点击查看推理路径和证据权重

## 🏗️ 技术架构

```
┌─────────────────────────────────────────────────────────┐
│                        Frontend                         │
│  React + Ant Design + Apollo Client                     │
└───────────────────────────┬─────────────────────────────┘
                            │
                            │ GraphQL
                            ▼
┌─────────────────────────────────────────────────────────┐
│                        Backend                          │
│  Express + Apollo Server + GraphQL                      │
└───────────┬───────────────────────────┬─────────────────┘
            │                           │
            ▼                           ▼
┌─────────────────────┐   ┌────────────────────────────┐
│  Prolog Inference   │   │         Redis Cache        │
│  Knowledge Base     │   │  10 minutes TTL           │
└─────────────────────┘   └────────────────────────────┘
```

## 📦 项目结构

```
k94/
├── backend/                    # 后端服务
│   ├── knowledge_base.pl       # Prolog知识库
│   ├── inferenceEngine.js      # 推理引擎
│   ├── schema.js               # GraphQL Schema
│   ├── resolvers.js            # GraphQL Resolvers
│   ├── cache.js                # Redis缓存层
│   ├── data.js                 # 数据映射（中文名称等）
│   ├── server.js               # 服务器入口
│   └── package.json
├── frontend/                   # 前端应用
│   ├── src/
│   │   ├── components/
│   │   │   ├── SymptomSelector.js      # 症状选择组件
│   │   │   └── DiagnosisResults.js     # 诊断结果组件
│   │   ├── graphql/
│   │   │   └── queries.js              # GraphQL查询定义
│   │   ├── apollo/
│   │   │   └── client.js               # Apollo客户端配置
│   │   ├── App.js                      # 主应用组件
│   │   ├── index.js                    # 入口文件
│   │   └── index.css                   # 样式文件
│   ├── public/
│   └── package.json
└── README.md
```

## 🚀 快速开始

### 环境要求
- Node.js >= 16.x
- Redis >= 5.x (可选，用于缓存)

### 1. 启动后端服务

```bash
cd backend
npm install
node server.js
```

后端服务将在 `http://localhost:4000` 启动

- GraphQL Playground: `http://localhost:4000/graphql`
- 健康检查: `http://localhost:4000/health`

### 2. 启动前端应用

```bash
cd frontend
npm install
npm start
```

前端应用将在 `http://localhost:3000` 启动

### 3. 启动Redis (可选)

```bash
# Windows (使用WSL或Docker)
docker run -p 6379:6379 redis

# 或者使用本地安装的Redis
redis-server
```

如果Redis未启动，系统会自动降级为直接推理模式，不影响使用。

## 📚 GraphQL API 文档

### 查询症状列表

```graphql
query {
  getAllSymptoms {
    id
    name
    nameZh
    category
  }
}
```

### 查询疾病列表

```graphql
query {
  getAllDiseases {
    id
    name
    nameZh
    description
    severity
  }
}
```

### 搜索症状

```graphql
query {
  searchSymptoms(query: "头痛") {
    id
    name
    nameZh
  }
}
```

### 进行诊断

```graphql
query {
  diagnose(symptoms: ["头痛", "恶心", "畏光"]) {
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
        nameZh
      }
    }
    reasoningPaths {
      disease {
        nameZh
      }
      evidence {
        symptom {
          nameZh
        }
        weight
      }
      recommendedTests {
        nameZh
        description
      }
    }
    matchedSymptoms {
      nameZh
    }
    fromCache
  }
}
```

### 提交症状（Mutation）

```graphql
mutation {
  submitSymptoms(symptoms: ["头痛", "发热"], patientId: "patient123") {
    diagnoses {
      disease {
        nameZh
      }
      probability
    }
  }
}
```

### 清空缓存

```graphql
mutation {
  clearCache
}
```

## 🧪 使用示例

### 示例1：感冒症状
输入症状：`["流鼻涕", "咳嗽", "咽痛"]`

可能的诊断结果：
1. **普通感冒** - 高概率
2. **过敏性鼻炎** - 中概率
3. **鼻窦炎** - 低概率

### 示例2：头痛症状
输入症状：`["头痛", "恶心", "畏光"]`

可能的诊断结果：
1. **偏头痛** - 高概率
2. **紧张性头痛** - 中概率
3. **流感** - 低概率

### 示例3：模糊匹配
输入症状：`["头疼"]` （中文同义词）

系统会自动匹配到 `headache` 相关的所有症状，包括：
- 偏头痛 (migraine)
- 紧张性头痛 (tension_headache)
- 窦性头痛 (sinus_headache)

## 📊 知识库内容

### 疾病列表 (20种)
| 疾病ID | 中文名称 | 严重程度 |
|--------|----------|----------|
| common_cold | 普通感冒 | 轻度 |
| influenza | 流行性感冒 | 中度 |
| migraine | 偏头痛 | 中度 |
| tension_headache | 紧张性头痛 | 轻度 |
| gastroenteritis | 胃肠炎 | 中度 |
| pneumonia | 肺炎 | 重度 |
| bronchitis | 支气管炎 | 中度 |
| sinusitis | 鼻窦炎 | 轻度 |
| allergic_rhinitis | 过敏性鼻炎 | 轻度 |
| hypertension | 高血压 | 重度 |
| diabetes_type2 | 2型糖尿病 | 重度 |
| arthritis | 关节炎 | 中度 |
| gastroesophageal_reflux | 胃食管反流病 | 中度 |
| anxiety_disorder | 焦虑症 | 中度 |
| depression | 抑郁症 | 重度 |
| coronary_artery_disease | 冠心病 | 重度 |
| asthma | 哮喘 | 中度 |
| eczema | 湿疹 | 轻度 |
| psoriasis | 银屑病 | 中度 |
| lower_back_pain | 下腰痛 | 中度 |

### 症状分类
- 头部症状：头痛、偏头痛、眼痛等
- 呼吸系统：咳嗽、呼吸困难、胸闷等
- 消化系统：腹痛、腹泻、恶心等
- 神经系统：头晕、麻木、抽搐等
- 心血管系统：胸痛、心悸、高血压等
- 肌肉骨骼：关节痛、肌肉痛、背痛等
- 皮肤症状：皮疹、瘙痒、红肿等
- 全身症状：发热、疲劳、体重下降等
- 心理症状：焦虑、抑郁、失眠等

## ⚠️ 免责声明

本系统仅供学习和参考使用，**不能替代专业医疗诊断**。如有健康问题，请务必咨询专业医生。

## 📝 License

MIT License
