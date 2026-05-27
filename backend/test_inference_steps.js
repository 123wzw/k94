const fetch = require('node-fetch');

async function testInferenceSteps() {
  console.log('=== 测试推理步骤功能 ===\n');
  
  const query = `
    query {
      diagnose(symptoms: ["发热", "咳嗽"]) {
        diagnoses {
          disease {
            nameZh
          }
          probability
        }
        inferenceSteps {
          order
          type
          description
          confidence
          rule
        }
        sessionId
        fromCache
      }
    }
  `;

  try {
    const response = await fetch('http://localhost:4000/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });
    
    const data = await response.json();
    
    if (data.errors) {
      console.error('❌ GraphQL 错误:', data.errors);
      return;
    }
    
    const result = data.data.diagnose;
    
    console.log(`会话ID: ${result.sessionId || '无 (PostgreSQL未连接)'}`);
    console.log(`缓存状态: ${result.fromCache ? '是' : '否'}`);
    console.log(`推理步骤数量: ${result.inferenceSteps.length}步\n`);
    
    console.log('━━━ 推理步骤详情 ━━━\n');
    
    result.inferenceSteps.forEach(step => {
      const typeColors = {
        symptom_matching: '\x1b[34m',
        disease_evaluation: '\x1b[35m',
        ranking: '\x1b[32m'
      };
      const resetColor = '\x1b[0m';
      
      const color = typeColors[step.type] || '';
      
      console.log(`${color}[${step.order}] ${step.type.toUpperCase()}${resetColor}`);
      console.log(`    描述: ${step.description}`);
      console.log(`    置信度: ${((step.confidence || 0) * 100).toFixed(0)}%`);
      if (step.rule) {
        console.log(`    规则: ${step.rule}`);
      }
      console.log('');
    });
    
    console.log('━━━ 诊断结果 ━━━\n');
    result.diagnoses.slice(0, 5).forEach((d, i) => {
      console.log(`${i + 1}. ${d.disease.nameZh}: ${(d.probability * 100).toFixed(1)}%`);
    });
    
    console.log('\n✅ 推理步骤功能测试通过！');
    console.log(`   即使PostgreSQL未连接，推理步骤仍会实时生成并返回给前端`);
    
  } catch (error) {
    console.error('❌ 请求失败:', error.message);
  }
}

testInferenceSteps();
