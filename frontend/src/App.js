import React, { useState, useEffect, useCallback } from 'react';
import { useLazyQuery, useMutation } from '@apollo/client';
import {
  Layout,
  Typography,
  Row,
  Col,
  Space,
  Button,
  Tag,
  FloatButton,
  Tooltip,
  Modal,
  Divider,
  Alert,
  Tabs,
} from 'antd';
import {
  MedicineBoxOutlined,
  InfoCircleOutlined,
  ReloadOutlined,
  DashboardOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  ApiOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import SymptomSelector from './components/SymptomSelector';
import DiagnosisResults from './components/DiagnosisResults';
import InferencePath from './components/InferencePath';
import { DIAGNOSE, CLEAR_CACHE } from './graphql/queries';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

function App() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [autoDiagnose, setAutoDiagnose] = useState(true);
  const [infoModalVisible, setInfoModalVisible] = useState(false);
  const [statsModalVisible, setStatsModalVisible] = useState(false);
  const [serverStats, setServerStats] = useState(null);

  const [diagnose, { data: diagnosisData, loading: diagnosisLoading }] = useLazyQuery(DIAGNOSE, {
    fetchPolicy: 'no-cache',
  });

  const [clearCache] = useMutation(CLEAR_CACHE);

  const performDiagnosis = useCallback(() => {
    if (selectedSymptoms.length > 0) {
      diagnose({ variables: { symptoms: selectedSymptoms } });
    }
  }, [selectedSymptoms, diagnose]);

  useEffect(() => {
    if (autoDiagnose && selectedSymptoms.length > 0) {
      const timer = setTimeout(() => {
        performDiagnosis();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [selectedSymptoms, autoDiagnose, performDiagnosis]);

  const handleSymptomsChange = (symptoms) => {
    setSelectedSymptoms(symptoms);
  };

  const handleManualDiagnose = () => {
    performDiagnosis();
  };

  const handleClearCache = async () => {
    await clearCache();
    setSelectedSymptoms([]);
  };

  const fetchServerStats = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/stats');
      const data = await response.json();
      setServerStats(data);
      setStatsModalVisible(true);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        }}
      >
        <Space>
          <MedicineBoxOutlined style={{ fontSize: 32, color: 'white' }} />
          <div>
            <Title level={3} style={{ color: 'white', margin: 0, lineHeight: 1.2 }}>
              医疗诊断专家系统
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12 }}>
              基于Prolog知识推理的智能辅助诊断系统
            </Text>
          </div>
        </Space>

        <Space>
          <Tooltip title="关于系统">
            <Button
              type="text"
              icon={<InfoCircleOutlined />}
              onClick={() => setInfoModalVisible(true)}
              style={{ color: 'white' }}
            >
              关于
            </Button>
          </Tooltip>
          <Tooltip title="系统状态">
            <Button
              type="text"
              icon={<DashboardOutlined />}
              onClick={fetchServerStats}
              style={{ color: 'white' }}
            >
              状态
            </Button>
          </Tooltip>
          <Tooltip title="清空缓存">
            <Button
              type="text"
              icon={<ReloadOutlined />}
              onClick={handleClearCache}
              style={{ color: 'white' }}
            >
              重置
            </Button>
          </Tooltip>
        </Space>
      </Header>

      <Content style={{ padding: '24px', background: '#f0f2f5' }}>
        <Alert
          message="使用说明"
          description={
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <Text>
                1. 在左侧选择或输入您的症状（支持中英文模糊匹配，如输入"头痛"可匹配"偏头痛"、"紧张性头痛"等）
              </Text>
              <Text>
                2. 系统会自动进行实时推理分析，右侧显示可能的疾病及概率
              </Text>
              <Text>
                3. 点击诊断结果卡片可查看详细推理路径和建议检查项目
              </Text>
              <Text type="danger">
                ⚠️ 本系统仅供参考，不能替代专业医疗诊断，请务必咨询医生
              </Text>
            </Space>
          }
          type="info"
          showIcon
          style={{ marginBottom: 24 }}
        />

        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12} xl={13}>
            <SymptomSelector
              selectedSymptoms={selectedSymptoms}
              onSymptomsChange={handleSymptomsChange}
            />
          </Col>

          <Col xs={24} lg={12} xl={11}>
            <div style={{ marginBottom: 16 }}>
              <Space>
                <Button
                  type="primary"
                  size="large"
                  icon={autoDiagnose ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                  onClick={() => setAutoDiagnose(!autoDiagnose)}
                >
                  {autoDiagnose ? '关闭实时推理' : '开启实时推理'}
                </Button>
                {!autoDiagnose && (
                  <Button
                    size="large"
                    icon={<MedicineBoxOutlined />}
                    onClick={handleManualDiagnose}
                    disabled={selectedSymptoms.length === 0}
                  >
                    开始诊断
                  </Button>
                )}
                <Tag color={autoDiagnose ? 'green' : 'orange'}>
                  {autoDiagnose ? '实时推理已开启' : '实时推理已关闭'}
                </Tag>
                {diagnosisData?.diagnose?.fromCache && (
                  <Tag color="purple">来自缓存</Tag>
                )}
              </Space>
            </div>

            <Tabs
              defaultActiveKey="results"
              items={[
                {
                  key: 'results',
                  label: (
                    <Space>
                      <FileTextOutlined />
                      诊断结果
                    </Space>
                  ),
                  children: (
                    <DiagnosisResults
                      diagnosisData={diagnosisData}
                      loading={diagnosisLoading}
                    />
                  ),
                },
                {
                  key: 'inference',
                  label: (
                    <Space>
                      <ApiOutlined />
                      推理路径
                      {diagnosisData?.diagnose?.inferenceSteps?.length > 0 && (
                        <Tag color="blue" size="small">
                          {diagnosisData.diagnose.inferenceSteps.length}步
                        </Tag>
                      )}
                    </Space>
                  ),
                  children: (
                    <InferencePath
                      inferenceSteps={diagnosisData?.diagnose?.inferenceSteps || []}
                      sessionId={diagnosisData?.diagnose?.sessionId}
                    />
                  ),
                },
              ]}
            />
          </Col>
        </Row>
      </Content>

      <Footer style={{ textAlign: 'center', background: '#001529', color: 'rgba(255,255,255,0.65)' }}>
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
            医疗诊断专家系统 ©2024 - 基于Prolog知识推理与GraphQL API
          </Text>
          <Space>
            <Tag color="blue">Prolog</Tag>
            <Tag color="cyan">知识推理</Tag>
            <Tag color="purple">GraphQL</Tag>
            <Tag color="red">Redis缓存</Tag>
            <Tag color="orange">PostgreSQL</Tag>
            <Tag color="green">React</Tag>
          </Space>
        </Space>
      </Footer>

      <FloatButton
        icon={<InfoCircleOutlined />}
        type="primary"
        style={{ right: 24, bottom: 24 }}
        onClick={() => setInfoModalVisible(true)}
        tooltip="关于系统"
      />

      <Modal
        title={
          <Space>
            <MedicineBoxOutlined style={{ fontSize: 24, color: '#1890ff' }} />
            <Title level={4} style={{ margin: 0 }}>关于医疗诊断专家系统</Title>
          </Space>
        }
        open={infoModalVisible}
        onCancel={() => setInfoModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setInfoModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={700}
      >
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <Alert
            message="系统概述"
            description="本系统是一个基于Prolog知识推理的医疗诊断专家系统，通过分析用户输入的症状，智能推断可能的疾病并给出建议的检查项目。"
            type="info"
            showIcon
          />

          <Divider orientation="left">技术架构</Divider>

          <Row gutter={[16, 16]}>
            <Col xs={12} sm={8}>
              <div style={{ padding: 16, background: '#f0f5ff', borderRadius: 8, textAlign: 'center' }}>
                <Tag color="blue" style={{ fontSize: 14, marginBottom: 8 }}>Prolog</Tag>
                <Paragraph style={{ margin: 0, fontSize: 12 }}>
                  知识表示与逻辑推理
                </Paragraph>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ padding: 16, background: '#f6ffed', borderRadius: 8, textAlign: 'center' }}>
                <Tag color="green" style={{ fontSize: 14, marginBottom: 8 }}>GraphQL</Tag>
                <Paragraph style={{ margin: 0, fontSize: 12 }}>
                  API接口层
                </Paragraph>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ padding: 16, background: '#fff7e6', borderRadius: 8, textAlign: 'center' }}>
                <Tag color="orange" style={{ fontSize: 14, marginBottom: 8 }}>Redis</Tag>
                <Paragraph style={{ margin: 0, fontSize: 12 }}>
                  10分钟TTL缓存
                </Paragraph>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ padding: 16, background: '#f9f0ff', borderRadius: 8, textAlign: 'center' }}>
                <Tag color="purple" style={{ fontSize: 14, marginBottom: 8 }}>React</Tag>
                <Paragraph style={{ margin: 0, fontSize: 12 }}>
                  前端界面
                </Paragraph>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ padding: 16, background: '#e6fffb', borderRadius: 8, textAlign: 'center' }}>
                <Tag color="cyan" style={{ fontSize: 14, marginBottom: 8 }}>Node.js</Tag>
                <Paragraph style={{ margin: 0, fontSize: 12 }}>
                  后端服务
                </Paragraph>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ padding: 16, background: '#fff1f0', borderRadius: 8, textAlign: 'center' }}>
                <Tag color="red" style={{ fontSize: 14, marginBottom: 8 }}>Ant Design</Tag>
                <Paragraph style={{ margin: 0, fontSize: 12 }}>
                  UI组件库
                </Paragraph>
              </div>
            </Col>
          </Row>

          <Divider orientation="left">知识库内容</Divider>

          <Row gutter={[16, 16]}>
            <Col xs={12} sm={8}>
              <div style={{ padding: 12, background: '#fafafa', borderRadius: 8 }}>
                <Text strong style={{ display: 'block', marginBottom: 4 }}>212+</Text>
                <Text type="secondary">症状条目</Text>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ padding: 12, background: '#fafafa', borderRadius: 8 }}>
                <Text strong style={{ display: 'block', marginBottom: 4 }}>20</Text>
                <Text type="secondary">常见疾病</Text>
              </div>
            </Col>
            <Col xs={12} sm={8}>
              <div style={{ padding: 12, background: '#fafafa', borderRadius: 8 }}>
                <Text strong style={{ display: 'block', marginBottom: 4 }}>30+</Text>
                <Text type="secondary">检查项目</Text>
              </div>
            </Col>
          </Row>

          <Divider orientation="left">核心功能</Divider>

          <ul style={{ paddingLeft: 20 }}>
            <li><Text strong>模糊匹配</Text>：支持中英文模糊搜索，如同义词、上位词匹配</li>
            <li><Text strong>实时推理</Text>：选择症状后自动进行推理分析</li>
            <li><Text strong>概率计算</Text>：基于权重计算疾病概率</li>
            <li><Text strong>推理路径</Text>：展示每个诊断的推理依据</li>
            <li><Text strong>建议检查</Text>：为每个疾病提供建议的检查项目</li>
            <li><Text strong>结果缓存</Text>：Redis缓存推理结果，10分钟自动过期</li>
          </ul>

          <Alert
            message="免责声明"
            description="本系统仅提供辅助诊断建议，不能替代专业医疗诊断。如有健康问题，请务必咨询专业医生。"
            type="warning"
            showIcon
          />
        </Space>
      </Modal>

      <Modal
        title={
          <Space>
            <DashboardOutlined style={{ fontSize: 24, color: '#1890ff' }} />
            <Title level={4} style={{ margin: 0 }}>系统状态</Title>
          </Space>
        }
        open={statsModalVisible}
        onCancel={() => setStatsModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setStatsModalVisible(false)}>
            关闭
          </Button>
        ]}
      >
        {serverStats ? (
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            <Alert
              message={serverStats.connected ? 'Redis已连接' : 'Redis未连接'}
              description={serverStats.connected ? `当前缓存数量：${serverStats.cacheCount || 0}` : '系统将使用直接推理模式，性能可能较低'}
              type={serverStats.connected ? 'success' : 'warning'}
              showIcon
            />
            {serverStats.connected && serverStats.cacheCount > 0 && (
              <div>
                <Text strong>缓存键数量：</Text>
                <Tag color="purple">{serverStats.cacheCount}</Tag>
              </div>
            )}
          </Space>
        ) : (
          <div style={{ textAlign: 'center', padding: 20 }}>
            <Text type="secondary">加载中...</Text>
          </div>
        )}
      </Modal>
    </Layout>
  );
}

export default App;
