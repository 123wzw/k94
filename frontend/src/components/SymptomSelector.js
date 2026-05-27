import React, { useState, useEffect, useMemo } from 'react';
import { useLazyQuery } from '@apollo/client';
import {
  Card,
  Checkbox,
  Input,
  Tag,
  Space,
  Typography,
  Divider,
  Button,
  Empty,
  Spin,
  Row,
  Col,
  Select,
} from 'antd';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';
import { GET_ALL_SYMPTOMS, SEARCH_SYMPTOMS } from '../graphql/queries';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const categoryNames = {
  head: '头部症状',
  respiratory: '呼吸系统',
  digestive: '消化系统',
  neurological: '神经系统',
  cardiovascular: '心血管系统',
  musculoskeletal: '肌肉骨骼',
  skin: '皮肤症状',
  general: '全身症状',
  psychological: '心理症状',
};

const SymptomSelector = ({ selectedSymptoms, onSymptomsChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [customSymptom, setCustomSymptom] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedCategories, setExpandedCategories] = useState(new Set(['head', 'respiratory', 'general']));

  const [getAllSymptoms, { loading: loadingAll, data: allData }] = useLazyQuery(GET_ALL_SYMPTOMS, {
    fetchPolicy: 'cache-first',
  });

  const [searchSymptoms, { loading: loadingSearch, data: searchData }] = useLazyQuery(SEARCH_SYMPTOMS, {
    fetchPolicy: 'no-cache',
  });

  useEffect(() => {
    getAllSymptoms();
  }, [getAllSymptoms]);

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const timer = setTimeout(() => {
        searchSymptoms({ variables: { query: searchQuery } });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [searchQuery, searchSymptoms]);

  const allSymptoms = useMemo(() => {
    return allData?.getAllSymptoms || [];
  }, [allData]);

  const displaySymptoms = useMemo(() => {
    if (searchQuery.trim().length > 0) {
      return searchData?.searchSymptoms || [];
    }
    if (selectedCategory === 'all') {
      return allSymptoms;
    }
    return allSymptoms.filter(s => s.category === selectedCategory);
  }, [searchQuery, searchData, selectedCategory, allSymptoms]);

  const groupedSymptoms = useMemo(() => {
    const groups = {};
    displaySymptoms.forEach(symptom => {
      if (!groups[symptom.category]) {
        groups[symptom.category] = [];
      }
      groups[symptom.category].push(symptom);
    });
    return groups;
  }, [displaySymptoms]);

  const categories = useMemo(() => {
    return ['all', ...new Set(allSymptoms.map(s => s.category))];
  }, [allSymptoms]);

  const handleSymptomToggle = (symptomId) => {
    const newSelected = selectedSymptoms.includes(symptomId)
      ? selectedSymptoms.filter(s => s !== symptomId)
      : [...selectedSymptoms, symptomId];
    onSymptomsChange(newSelected);
  };

  const handleAddCustomSymptom = () => {
    const trimmed = customSymptom.trim();
    if (trimmed && !selectedSymptoms.includes(trimmed)) {
      onSymptomsChange([...selectedSymptoms, trimmed]);
      setCustomSymptom('');
    }
  };

  const handleRemoveSymptom = (symptomId) => {
    onSymptomsChange(selectedSymptoms.filter(s => s !== symptomId));
  };

  const toggleCategory = (category) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const getSymptomName = (symptomId) => {
    const symptom = allSymptoms.find(s => s.id === symptomId || s.name === symptomId || s.nameZh === symptomId);
    return symptom ? symptom.nameZh : symptomId;
  };

  const isSymptomSelected = (symptomId) => {
    return selectedSymptoms.some(s => 
      s === symptomId || 
      s.toLowerCase() === symptomId.toLowerCase() ||
      allSymptoms.some(a => 
        (a.id === s || a.name === s || a.nameZh === s) && 
        (a.id === symptomId || a.name === symptomId || a.nameZh === symptomId)
      )
    );
  };

  if (loadingAll) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <Spin size="large" />
        <p style={{ marginTop: 16 }}>加载症状列表...</p>
      </div>
    );
  }

  return (
    <Card
      title={
        <Space>
          <Title level={4} style={{ margin: 0 }}>症状选择</Title>
          <Tag color="blue">已选 {selectedSymptoms.length} 个</Tag>
        </Space>
      }
      extra={
        <Button 
          type="text" 
          danger 
          onClick={() => onSymptomsChange([])}
          disabled={selectedSymptoms.length === 0}
        >
          清空选择
        </Button>
      }
    >
      {selectedSymptoms.length > 0 && (
        <div style={{ marginBottom: 16, padding: 12, background: '#f5f5f5', borderRadius: 8 }}>
          <Text strong style={{ marginRight: 8 }}>已选症状：</Text>
          <Space wrap>
            {selectedSymptoms.map(symptomId => (
              <Tag
                key={symptomId}
                color="blue"
                closable
                onClose={() => handleRemoveSymptom(symptomId)}
                style={{ fontSize: 14, padding: '4px 8px' }}
              >
                {getSymptomName(symptomId)}
              </Tag>
            ))}
          </Space>
        </div>
      )}

      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Search
              placeholder="搜索症状（支持中英文）"
              allowClear
              enterButton={<SearchOutlined />}
              size="large"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              loading={loadingSearch}
            />
          </Col>
          <Col xs={24} sm={12}>
            <Select
              style={{ width: '100%' }}
              size="large"
              value={selectedCategory}
              onChange={setSelectedCategory}
              placeholder="选择症状分类"
              disabled={searchQuery.trim().length > 0}
            >
              {categories.map(cat => (
                <Option key={cat} value={cat}>
                  {cat === 'all' ? '全部分类' : categoryNames[cat] || cat}
                </Option>
              ))}
            </Select>
          </Col>
        </Row>

        <div style={{ display: 'flex', gap: 8 }}>
          <Input
            placeholder="自定义症状描述（如：头痛、恶心等）"
            size="large"
            value={customSymptom}
            onChange={(e) => setCustomSymptom(e.target.value)}
            onPressEnter={handleAddCustomSymptom}
          />
          <Button
            type="primary"
            size="large"
            icon={<PlusOutlined />}
            onClick={handleAddCustomSymptom}
            disabled={!customSymptom.trim()}
          >
            添加
          </Button>
        </div>

        <Divider style={{ margin: '16px 0' }} />

        {searchQuery.trim().length > 0 ? (
          <div>
            <Title level={5} style={{ marginBottom: 12 }}>
              搜索结果 {displaySymptoms.length > 0 && `(${displaySymptoms.length}个)`}
            </Title>
            {displaySymptoms.length === 0 ? (
              <Empty description="未找到相关症状，您可以使用自定义输入添加" />
            ) : (
              <Checkbox.Group
                style={{ width: '100%' }}
                value={selectedSymptoms.filter(s => displaySymptoms.some(d => d.id === s || d.name === s || d.nameZh === s))}
              >
                <Row gutter={[8, 8]}>
                  {displaySymptoms.map(symptom => (
                    <Col xs={12} sm={8} md={6} key={symptom.id}>
                      <Checkbox
                        value={symptom.id}
                        checked={isSymptomSelected(symptom.id)}
                        onChange={() => handleSymptomToggle(symptom.id)}
                      >
                        <span title={symptom.name}>
                          {symptom.nameZh}
                          <Text type="secondary" style={{ fontSize: 12, marginLeft: 4 }}>
                            ({symptom.name})
                          </Text>
                        </span>
                      </Checkbox>
                    </Col>
                  ))}
                </Row>
              </Checkbox.Group>
            )}
          </div>
        ) : (
          Object.keys(groupedSymptoms).map(category => (
            <div key={category} style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  padding: '8px 12px',
                  background: '#e6f7ff',
                  borderRadius: 6,
                  marginBottom: 8,
                }}
                onClick={() => toggleCategory(category)}
              >
                <Text strong style={{ flex: 1 }}>
                  {categoryNames[category] || category}
                  <Tag color="default" style={{ marginLeft: 8 }}>
                    {groupedSymptoms[category].length}个症状
                  </Tag>
                </Text>
                <Text type="secondary">
                  {expandedCategories.has(category) ? '收起' : '展开'}
                </Text>
              </div>
              {expandedCategories.has(category) && (
                <div style={{ padding: '8px 12px' }}>
                  <Checkbox.Group style={{ width: '100%' }}>
                    <Row gutter={[8, 8]}>
                      {groupedSymptoms[category].map(symptom => (
                        <Col xs={12} sm={8} md={6} key={symptom.id}>
                          <Checkbox
                            value={symptom.id}
                            checked={isSymptomSelected(symptom.id)}
                            onChange={() => handleSymptomToggle(symptom.id)}
                          >
                            <span title={symptom.name}>
                              {symptom.nameZh}
                              <Text type="secondary" style={{ fontSize: 12, marginLeft: 4 }}>
                                ({symptom.name})
                              </Text>
                            </span>
                          </Checkbox>
                        </Col>
                      ))}
                    </Row>
                  </Checkbox.Group>
                </div>
              )}
            </div>
          ))
        )}
      </Space>
    </Card>
  );
};

export default SymptomSelector;
