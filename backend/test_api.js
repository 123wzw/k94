const fetch = require('node-fetch');

async function testGraphQL() {
  console.log('=== GraphQL API 测试 ===\n');
  
  const query = `
    query {
      diagnose(symptoms: ["发热", "咳嗽"]) {
        diagnoses {
          disease {
            id
            nameZh
          }
          probability
          matchedSymptoms {
            id
            nameZh
          }
        }
        matchedSymptoms {
          id
          nameZh
        }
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
    
    console.log('匹配到的症状:');
    result.matchedSymptoms.forEach(s => {
      console.log(`  - ${s.nameZh} (${s.id})`);
    });
    
    console.log('\n诊断结果 (前5名):');
    result.diagnoses.slice(0, 5).forEach((d, i) => {
      const isPneumonia = d.disease.id === 'pneumonia';
      const prefix = isPneumonia ? '👉 ' : '   ';
      const symptoms = d.matchedSymptoms.map(s => s.nameZh).join(', ');
      console.log(`${prefix}${i + 1}. ${d.disease.nameZh}: ${(d.probability * 100).toFixed(1)}%`);
      console.log(`     匹配: ${symptoms}`);
    });
    
    const pneumonia = result.diagnoses.find(d => d.disease.id === 'pneumonia');
    if (pneumonia) {
      const rank = result.diagnoses.findIndex(d => d.disease.id === 'pneumonia') + 1;
      console.log(`\n✅ 肺炎排名: 第${rank}位, 概率: ${(pneumonia.probability * 100).toFixed(1)}%`);
    } else {
      console.log('\n❌ 错误: 肺炎未出现在结果中!');
    }
    
    console.log(`\n缓存状态: ${result.fromCache ? '✅ 来自缓存' : '⚠️  实时计算'}`);
    
  } catch (error) {
    console.error('❌ 请求失败:', error.message);
  }
}

async function testHighFever() {
  console.log('\n\n=== 测试: 高热+咳嗽+咳痰 ===\n');
  
  const query = `
    query {
      diagnose(symptoms: ["高热", "咳嗽", "咳痰"]) {
        diagnoses {
          disease {
            id
            nameZh
          }
          probability
          matchedSymptoms {
            id
            nameZh
          }
        }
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
    const result = data.data.diagnose;
    
    console.log('诊断结果 (前5名):');
    result.diagnoses.slice(0, 5).forEach((d, i) => {
      const isPneumonia = d.disease.id === 'pneumonia';
      const prefix = isPneumonia ? '👉 ' : '   ';
      const symptoms = d.matchedSymptoms.map(s => s.nameZh).join(', ');
      console.log(`${prefix}${i + 1}. ${d.disease.nameZh}: ${(d.probability * 100).toFixed(1)}%`);
      console.log(`     匹配: ${symptoms}`);
    });
    
    const pneumonia = result.diagnoses.find(d => d.disease.id === 'pneumonia');
    if (pneumonia) {
      const rank = result.diagnoses.findIndex(d => d.disease.id === 'pneumonia') + 1;
      console.log(`\n✅ 肺炎排名: 第${rank}位, 概率: ${(pneumonia.probability * 100).toFixed(1)}%`);
    } else {
      console.log('\n❌ 错误: 肺炎未出现在结果中!');
    }
    
  } catch (error) {
    console.error('❌ 请求失败:', error.message);
  }
}

async function main() {
  await testGraphQL();
  await testHighFever();
  console.log('\n=== 测试完成 ===');
}

main();
