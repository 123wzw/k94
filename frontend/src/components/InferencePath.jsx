import React, { useState } from 'react';
import { Card, Collapse, Tag, Timeline, Space, Tooltip, Typography, Divider, Row, Col, Progress } from 'antd';
import {
  SearchOutlined,
  ApiOutlined,
  SortAscendingOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
  ArrowRightOutlined
} from '@ant-design/icons';

const { Panel } = Collapse;
const { Text, Title, Paragraph } = Typography;

const stepTypeConfig = {
  symptom_matching: {
    icon: <SearchOutlined />,
    color: 'blue',
    label: '症状匹配',
    description: '将用户输入的症状与知识库中的症状进行模糊匹配'
  },
  disease_evaluation: {
    icon: <ApiOutlined />,
    color: 'purple',
    label: '疾病评估',
    description: '根据匹配的症状计算每种疾病的概率'
  },
  ranking: {
    icon: <SortAscendingOutlined />,
    color: 'green',
    label: '结果排序',
    description: '按概率高低对诊断结果进行排序'
  }
};

const matchTypeLabels = {
  exact: { label: '精确匹配', color: 'success' },
  synonym: { label: '同义词', color: 'processing' },
  broader: { label: '上位词', color: 'warning' },
  narrower: { label: '下位词', color: 'warning' },
  substring: { label: '子串匹配', color: 'default' },
  fuzzy: { label: '模糊匹配', color: 'default' },
  chinese_name: { label: '中文名称', color: 'blue' }
};

function InferencePath({ inferenceSteps, sessionId }) {
  const [expandedKeys, setExpandedKeys] = useState([]);

  const symptomSteps = inferenceSteps.filter(s => s.type === 'symptom_matching');
  const diseaseSteps = inferenceSteps.filter(s => s.type === 'disease_evaluation');
  const rankingSteps = inferenceSteps.filter(s => s.type === 'ranking');

  const renderMatchDetails = (details) => {
    if (!details || details.length === 0) return null;
    
    return (
      <Space direction="vertical" size="small" style={{ width: '100%', marginTop: 8 }}>
        {details.map((d, i) => {
          const matchType = matchTypeLabels[d.matchType] || { label: d.matchType, color: 'default' };
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Space>
                <Tag color={matchType.color}>{matchType.label}</Tag>
                <Text code>{d.symptom}</Text>
              </Space>
              <Text type="secondary" style={{ fontSize: 12 }}>
                置信度: {(d.confidence * 100).toFixed(0)}%
              </Text>
            </div>
          );
        })}
      </Space>
    );
  };

  const renderSymptomStep = (step) => {
    const config = stepTypeConfig[step.type] || stepTypeConfig.symptom_matching;
    const output = step.outputData || {};
    const details = output.details || [];

    return (
      <Card 
        size="small" 
        style={{ marginBottom: 12, borderLeft: `4px solid ${config.color}` }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Space>
            <span style={{ color: config.color }}>{config.icon}</span>
            <Text strong>{config.label}</Text>
            <Tag>{step.description}</Tag>
          </Space>
          <Tag color={config.color}>
            置信度: {((step.confidence || 0) * 100).toFixed(0)}%
          </Tag>
        </div>
        
        {renderMatchDetails(details)}
        
        <div style={{ marginTop: 8 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            规则: {step.rule}
          </Text>
        </div>
      </Card>
    );
  };

  const renderDiseaseStep = (step) => {
    const input = step.inputData || {};
    const output = step.outputData || {};
    const matchedSymptoms = output.matchedSymptoms || [];

    return (
      <div style={{ marginBottom: 8, padding: 8, background: '#f9f0ff', borderRadius: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Space>
            <Text strong>{input.disease}</Text>
            <Text type="secondary">→</Text>
            <Text>{output.probability ? (output.probability * 100).toFixed(1) : 0}%</Text>
          </Space>
          <Progress 
            percent={output.probability ? (output.probability * 100) : 0} 
            size="small" 
            style={{ width: 100 }}
          />
        </div>
        <div style={{ marginTop: 4 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            匹配症状: {matchedSymptoms.join(', ') || '无'} | 
            权重: {output.matchedWeight?.toFixed(2) || 0} / {output.totalWeight?.toFixed(2) || 0}
          </Text>
        </div>
      </div>
    );
  };

  const renderRankingStep = (step) => {
    const config = stepTypeConfig[step.type] || stepTypeConfig.ranking;
    const output = step.outputData || {};
    const topDiseases = output.topDiseases || [];

    return (
      <Card 
        size="small" 
        style={{ marginBottom: 12, borderLeft: `4px solid ${config.color}` }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Space>
            <span style={{ color: config.color }}>{config.icon}</span>
            <Text strong>{config.label}</Text>
            <Tag>{step.description}</Tag>
          </Space>
        </div>
        
        <div style={{ marginTop: 12 }}>
          <Text type="secondary" strong>Top 5 诊断结果:</Text>
          <Timeline size="small" style={{ marginTop: 8 }}>
            {topDiseases.map((d, i) => (
              <Timeline.Item key={i} color={i === 0 ? 'green' : 'blue'}>
                <Space>
                  <Text strong>{d.disease}</Text>
                  <Tag color={i === 0 ? 'success' : 'processing'}>
                    {(d.probability * 100).toFixed(1)}%
                  </Tag>
                </Space>
              </Timeline.Item>
            ))}
          </Timeline>
        </div>
      </Card>
    );
  };

  const renderFlowChart = () => {
    return (
      <div style={{ padding: 16, background: '#f5f5f5', borderRadius: 8, marginBottom: 16 }}>
        <Title level={5} style={{ marginBottom: 16, textAlign: 'center' }}>
          <ApiOutlined /> 推理流程
        </Title>
        
        <Row gutter={16} align="middle" justify="center">
          <Col flex="none">
            <Card 
              size="small" 
              style={{ 
                textAlign: 'center', 
                background: '#e6f7ff',
                borderColor: '#91d5ff',
                minWidth: 120
              }}
            >
              <SearchOutlined style={{ fontSize: 24, color: '#1890ff' }} />
              <div style={{ marginTop: 4 }}>
                <Text strong>输入症状</Text>
              </div>
            </Card>
          </Col>
          
          <Col flex="none">
            <ArrowRightOutlined style={{ fontSize: 20, color: '#999' }} />
          </Col>
          
          <Col flex="none">
            <Card 
              size="small" 
              style={{ 
                textAlign: 'center', 
                background: '#f0f5ff',
                borderColor: '#adc6ff',
                minWidth: 120
              }}
            >
              <SearchOutlined style={{ fontSize: 24, color: '#597ef7' }} />
              <div style={{ marginTop: 4 }}>
                <Text strong>症状匹配</Text>
              </div>
              <Text type="secondary" style={{ fontSize: 11 }}>
                {symptomSteps.length} 步
              </Text>
            </Card>
          </Col>
          
          <Col flex="none">
            <ArrowRightOutlined style={{ fontSize: 20, color: '#999' }} />
          </Col>
          
          <Col flex="none">
            <Card 
              size="small" 
              style={{ 
                textAlign: 'center', 
                background: '#f9f0ff',
                borderColor: '#d3adf7',
                minWidth: 120
              }}
            >
              <ApiOutlined style={{ fontSize: 24, color: '#722ed1' }} />
              <div style={{ marginTop: 4 }}>
                <Text strong>疾病评估</Text>
              </div>
              <Text type="secondary" style={{ fontSize: 11 }}>
                {diseaseSteps.length} 种疾病
              </Text>
            </Card>
          </Col>
          
          <Col flex="none">
            <ArrowRightOutlined style={{ fontSize: 20, color: '#999' }} />
          </Col>
          
          <Col flex="none">
            <Card 
              size="small" 
              style={{ 
                textAlign: 'center', 
                background: '#f6ffed',
                borderColor: '#b7eb8f',
                minWidth: 120
              }}
            >
              <CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />
              <div style={{ marginTop: 4 }}>
                <Text strong>输出结果</Text>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    );
  };

  if (!inferenceSteps || inferenceSteps.length === 0) {
    return (
      <Card size="small">
        <div style={{ textAlign: 'center', padding: 24 }}>
          <InfoCircleOutlined style={{ fontSize: 48, color: '#999', marginBottom: 12 }} />
          <Paragraph type="secondary">暂无推理步骤</Paragraph>
        </div>
      </Card>
    );
  }

  return (
    <div>
      {sessionId && (
        <div style={{ marginBottom: 12, textAlign: 'right' }}>
          <Tag color="blue">
            会话ID: {sessionId.substring(0, 8)}...
          </Tag>
        </div>
      )}

      {renderFlowChart()}

      <Divider orientation="left">详细步骤</Divider>

      <Collapse 
        activeKey={expandedKeys}
        onChange={setExpandedKeys}
        expandIconPosition="right"
      >
        <Panel 
          header={
            <Space>
              <SearchOutlined style={{ color: '#1890ff' }} />
              <span>症状匹配阶段</span>
              <Tag color="blue">{symptomSteps.length} 步</Tag>
            </Space>
          } 
          key="1"
        >
          {symptomSteps.map((step, i) => (
            <div key={i}>{renderSymptomStep(step)}</div>
          ))}
        </Panel>

        <Panel 
          header={
            <Space>
              <ApiOutlined style={{ color: '#722ed1' }} />
              <span>疾病评估阶段</span>
              <Tag color="purple">{diseaseSteps.length} 种疾病</Tag>
            </Space>
          } 
          key="2"
        >
          <Collapse 
            defaultActiveKey={[]}
            size="small"
            ghost
          >
            <Panel header="点击展开所有疾病评估详情" key="all">
              {diseaseSteps.map((step, i) => (
                <div key={i}>{renderDiseaseStep(step)}</div>
              ))}
            </Panel>
          </Collapse>
        </Panel>

        <Panel 
          header={
            <Space>
              <SortAscendingOutlined style={{ color: '#52c41a' }} />
              <span>结果排序阶段</span>
              <Tag color="green">{rankingSteps.length} 步</Tag>
            </Space>
          } 
          key="3"
        >
          {rankingSteps.map((step, i) => (
            <div key={i}>{renderRankingStep(step)}</div>
          ))}
        </Panel>
      </Collapse>

      <Divider />

      <div style={{ textAlign: 'center' }}>
        <Tooltip title="推理步骤实时生成，包含症状模糊匹配、疾病概率计算和结果排序的完整过程">
          <Tag icon={<InfoCircleOutlined />}>
            推理引擎基于Prolog知识库，支持同义词、上位词/下位词模糊匹配
          </Tag>
        </Tooltip>
      </div>
    </div>
  );
}

export default InferencePath;
