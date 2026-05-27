import React, { useState } from 'react';
import {
  Card,
  Progress,
  Tag,
  Space,
  Typography,
  List,
  Collapse,
  Empty,
  Spin,
  Divider,
  Row,
  Col,
  Badge,
  Tooltip,
  Descriptions,
  Alert,
} from 'antd';
import {
  WarningOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
  ClockCircleOutlined,
  ExperimentOutlined,
  DatabaseOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

const severityColors = {
  mild: 'green',
  moderate: 'orange',
  severe: 'red',
};

const severityNames = {
  mild: '轻度',
  moderate: '中度',
  severe: '重度',
};

const getProbabilityColor = (probability) => {
  if (probability >= 0.7) return '#ff4d4f';
  if (probability >= 0.5) return '#fa8c16';
  if (probability >= 0.3) return '#faad14';
  return '#52c41a';
};

const getProbabilityStatus = (probability) => {
  if (probability >= 0.7) return 'exception';
  if (probability >= 0.5) return 'active';
  if (probability >= 0.3) return 'normal';
  return 'success';
};

const DiagnosisResults = ({ diagnosisData, loading }) => {
  const [expandedDisease, setExpandedDisease] = useState(null);

  if (loading) {
    return (
      <Card title={<Title level={4} style={{ margin: 0 }}>诊断结果</Title>}>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Spin size="large" />
          <p style={{ marginTop: 16 }}>正在分析症状，请稍候...</p>
        </div>
      </Card>
    );
  }

  if (!diagnosisData || !diagnosisData.diagnose) {
    return (
      <Card title={<Title level={4} style={{ margin: 0 }}>诊断结果</Title>}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <div style={{ textAlign: 'center' }}>
              <Paragraph type="secondary">
                请在左侧选择您的症状
              </Paragraph>
              <Paragraph type="secondary" style={{ fontSize: 12 }}>
                系统将根据您选择的症状进行智能推理分析
              </Paragraph>
            </div>
          }
        />
      </Card>
    );
  }

  const { diagnoses, reasoningPaths, matchedSymptoms, timestamp, fromCache } = diagnosisData.diagnose;

  if (diagnoses.length === 0) {
    return (
      <Card title={<Title level={4} style={{ margin: 0 }}>诊断结果</Title>}>
        <Alert
          message="未找到匹配的疾病"
          description="您选择的症状组合未匹配到常见疾病。建议您咨询专业医生，或尝试添加更多症状。"
          type="info"
          showIcon
        />
        {matchedSymptoms && matchedSymptoms.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <Text strong>已识别的症状：</Text>
            <Space wrap style={{ marginTop: 8 }}>
              {matchedSymptoms.map(s => (
                <Tag key={s.id} color="blue">{s.nameZh}</Tag>
              ))}
            </Space>
          </div>
        )}
      </Card>
    );
  }

  const formatTime = (ts) => {
    return new Date(ts).toLocaleString('zh-CN');
  };

  return (
    <Card
      title={
        <Space>
          <Title level={4} style={{ margin: 0 }}>诊断结果</Title>
          <Tag color={diagnoses.length >= 3 ? 'red' : diagnoses.length >= 2 ? 'orange' : 'green'}>
            找到 {diagnoses.length} 种可能
          </Tag>
          {fromCache && (
            <Tooltip title="结果来自缓存，10分钟内自动失效">
              <Tag icon={<DatabaseOutlined />} color="purple">
                缓存
              </Tag>
            </Tooltip>
          )}
        </Space>
      }
      extra={
        <Space>
          <Text type="secondary" style={{ fontSize: 12 }}>
            <ClockCircleOutlined style={{ marginRight: 4 }} />
            {formatTime(timestamp)}
          </Text>
        </Space>
      }
    >
      <Alert
        message="诊断说明"
        description={
          <span>
            本系统基于知识推理提供辅助诊断建议，仅供参考。<Text type="danger">请务必咨询专业医生进行确诊。</Text>
          </span>
        }
        type="warning"
        showIcon
        style={{ marginBottom: 16 }}
      />

      {matchedSymptoms && matchedSymptoms.length > 0 && (
        <div style={{ marginBottom: 16, padding: 12, background: '#f0f5ff', borderRadius: 8 }}>
          <Text strong>系统识别的症状（含模糊匹配）：</Text>
          <Space wrap style={{ marginTop: 8 }}>
            {matchedSymptoms.map(s => (
              <Tag key={s.id} color="blue" style={{ fontSize: 13 }}>
                {s.nameZh}
              </Tag>
            ))}
          </Space>
        </div>
      )}

      <Divider style={{ margin: '16px 0' }} />

      <List
        itemLayout="vertical"
        dataSource={diagnoses}
        renderItem={(diagnosis, index) => {
          const reasoningPath = reasoningPaths?.find(
            p => p.disease.id === diagnosis.disease.id
          );
          const isExpanded = expandedDisease === diagnosis.disease.id;

          return (
            <List.Item
              key={diagnosis.disease.id}
              style={{
                marginBottom: 16,
                padding: 16,
                background: index === 0 ? '#fff7e6' : '#ffffff',
                border: index === 0 ? '2px solid #fa8c16' : '1px solid #e8e8e8',
                borderRadius: 8,
                cursor: 'pointer',
              }}
              onClick={() => setExpandedDisease(isExpanded ? null : diagnosis.disease.id)}
            >
              <Row gutter={16} align="middle">
                <Col xs={24} sm={18}>
                  <Space direction="vertical" style={{ width: '100%' }} size="small">
                    <Space wrap>
                      {index === 0 && (
                        <Badge.Ribbon text="最可能" color="red">
                          <div />
                        </Badge.Ribbon>
                      )}
                      <Title level={4} style={{ margin: 0 }}>
                        {diagnosis.disease.nameZh}
                      </Title>
                      <Tag color={severityColors[diagnosis.disease.severity]}>
                        {severityNames[diagnosis.disease.severity] || diagnosis.disease.severity}
                      </Tag>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        ({diagnosis.disease.name})
                      </Text>
                    </Space>

                    {diagnosis.disease.description && (
                      <Paragraph type="secondary" style={{ margin: 0 }}>
                        {diagnosis.disease.description}
                      </Paragraph>
                    )}

                    <Space wrap>
                      <Text strong style={{ marginRight: 8 }}>匹配症状：</Text>
                      {diagnosis.matchedSymptoms.map(s => (
                        <Tag key={s.id} color="blue">
                          {s.nameZh}
                        </Tag>
                      ))}
                    </Space>
                  </Space>
                </Col>

                <Col xs={24} sm={6} style={{ textAlign: 'center' }}>
                  <div style={{ marginBottom: 8 }}>
                    <Text strong style={{ fontSize: 16, color: getProbabilityColor(diagnosis.probability) }}>
                      概率
                    </Text>
                  </div>
                  <Progress
                    type="dashboard"
                    percent={Math.round(diagnosis.probability * 100)}
                    width={100}
                    strokeColor={getProbabilityColor(diagnosis.probability)}
                    status={getProbabilityStatus(diagnosis.probability)}
                    format={(percent) => `${percent}%`}
                  />
                  <div style={{ marginTop: 8, fontSize: 12 }}>
                    <Text type="secondary">
                      {diagnosis.matchedWeight.toFixed(1)} / {diagnosis.totalWeight.toFixed(1)}
                    </Text>
                  </div>
                </Col>
              </Row>

              {isExpanded && reasoningPath && (
                <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px dashed #d9d9d9' }}>
                  <Collapse 
                    defaultActiveKey={['1', '2']} 
                    ghost
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Panel
                      header={
                        <Space>
                          <InfoCircleOutlined style={{ color: '#1890ff' }} />
                          <Text strong>推理路径</Text>
                        </Space>
                      }
                      key="1"
                    >
                      <Descriptions column={1} size="small" bordered>
                        <Descriptions.Item label="症状证据">
                          <List
                            size="small"
                            dataSource={reasoningPath.evidence}
                            renderItem={(item) => (
                              <List.Item>
                                <Space style={{ width: '100%' }}>
                                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                                  <Text>{item.symptom.nameZh}</Text>
                                  <Tag color="blue" style={{ marginLeft: 'auto' }}>
                                    权重: {item.weight.toFixed(2)}
                                  </Tag>
                                </Space>
                              </List.Item>
                            )}
                          />
                        </Descriptions.Item>
                      </Descriptions>
                    </Panel>

                    <Panel
                      header={
                        <Space>
                          <ExperimentOutlined style={{ color: '#722ed1' }} />
                          <Text strong>建议检查项目</Text>
                        </Space>
                      }
                      key="2"
                    >
                      {reasoningPath.recommendedTests && reasoningPath.recommendedTests.length > 0 ? (
                        <List
                          size="small"
                          dataSource={reasoningPath.recommendedTests}
                          renderItem={(test) => (
                            <List.Item>
                              <Space direction="vertical" style={{ width: '100%' }}>
                                <Space>
                                  <ExperimentOutlined style={{ color: '#722ed1' }} />
                                  <Text strong>{test.nameZh}</Text>
                                  <Text type="secondary" style={{ fontSize: 12 }}>
                                    ({test.name})
                                  </Text>
                                </Space>
                                {test.description && (
                                  <Text type="secondary" style={{ fontSize: 12, paddingLeft: 20 }}>
                                    {test.description}
                                  </Text>
                                )}
                              </Space>
                            </List.Item>
                          )}
                        />
                      ) : (
                        <Text type="secondary">暂无建议检查项目</Text>
                      )}
                    </Panel>
                  </Collapse>
                </div>
              )}

              {!isExpanded && (
                <div style={{ textAlign: 'center', marginTop: 8, color: '#1890ff', fontSize: 12 }}>
                  点击展开查看推理路径和建议检查项目
                </div>
              )}
            </List.Item>
          );
        }}
      />

      <Divider style={{ margin: '16px 0' }} />

      <div style={{ textAlign: 'center' }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          <WarningOutlined style={{ marginRight: 4 }} />
          以上结果仅为基于知识库的智能推理，不能替代专业医疗诊断
        </Text>
      </div>
    </Card>
  );
};

export default DiagnosisResults;
