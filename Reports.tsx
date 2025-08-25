import React from 'react'
import { Card, Typography, Row, Col, Button, Space, DatePicker, Select } from 'antd'
import { DownloadOutlined, PrinterOutlined, ShareAltOutlined } from '@ant-design/icons'

const { Title, Text } = Typography
const { RangePicker } = DatePicker
const { Option } = Select

const Reports: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>报表分析</Title>
        <Text type="secondary">生成各类催收和财务报表</Text>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', color: '#1890ff', marginBottom: '8px' }}>📊</div>
              <Title level={4}>催收进度报告</Title>
              <Text type="secondary">显示催收成功率、进度统计</Text>
              <div style={{ marginTop: '16px' }}>
                <Button type="primary" icon={<DownloadOutlined />} block>
                  生成报告
                </Button>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', color: '#52c41a', marginBottom: '8px' }}>💰</div>
              <Title level={4}>收款统计报告</Title>
              <Text type="secondary">月度收款情况、趋势分析</Text>
              <div style={{ marginTop: '16px' }}>
                <Button type="primary" icon={<DownloadOutlined />} block>
                  生成报告
                </Button>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', color: '#fa8c16', marginBottom: '8px' }}>📋</div>
              <Title level={4}>未收款名单</Title>
              <Text type="secondary">导出待催收学生详细清单</Text>
              <div style={{ marginTop: '16px' }}>
                <Button type="primary" icon={<DownloadOutlined />} block>
                  导出名单
                </Button>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', color: '#722ed1', marginBottom: '8px' }}>📈</div>
              <Title level={4}>配套使用分析</Title>
              <Text type="secondary">配套消耗情况、到期提醒</Text>
              <div style={{ marginTop: '16px' }}>
                <Button type="primary" icon={<DownloadOutlined />} block>
                  生成分析
                </Button>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="自定义报表生成">
            <div style={{ marginBottom: '16px' }}>
              <Text strong>选择报表类型：</Text>
              <Select style={{ width: '100%', marginTop: '8px' }} placeholder="选择报表类型">
                <Option value="daily">日报</Option>
                <Option value="weekly">周报</Option>
                <Option value="monthly">月报</Option>
                <Option value="quarterly">季报</Option>
                <Option value="yearly">年报</Option>
              </Select>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <Text strong>选择时间范围：</Text>
              <RangePicker style={{ width: '100%', marginTop: '8px' }} />
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <Text strong>选择课程类型：</Text>
              <Select style={{ width: '100%', marginTop: '8px' }} mode="multiple" placeholder="选择课程类型">
                <Option value="one-on-one">一对一</Option>
                <Option value="small-group">小班制</Option>
                <Option value="online">在线课程</Option>
              </Select>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <Text strong>选择科目：</Text>
              <Select style={{ width: '100%', marginTop: '8px' }} mode="multiple" placeholder="选择科目">
                <Option value="math">数学</Option>
                <Option value="english">英语</Option>
                <Option value="chinese">华文</Option>
                <Option value="science">科学</Option>
              </Select>
            </div>
            
            <Space>
              <Button type="primary" icon={<DownloadOutlined />}>
                生成报表
              </Button>
              <Button icon={<PrinterOutlined />}>
                打印预览
              </Button>
              <Button icon={<ShareAltOutlined />}>
                分享报表
              </Button>
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="报表模板管理">
            <div style={{ padding: '16px', background: '#f6ffed', borderRadius: '6px', marginBottom: '16px' }}>
              <Text strong>预设模板：</Text>
              <div style={{ marginTop: '8px' }}>
                <div style={{ marginBottom: '8px' }}>
                  <Text type="secondary">• 校长汇报模板 - 包含关键指标和趋势分析</Text>
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <Text type="secondary">• 财务对账模板 - 详细的收款和支出明细</Text>
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <Text type="secondary">• 教师工作模板 - 课程完成情况和学生进度</Text>
                </div>
              </div>
            </div>
            
            <div style={{ padding: '16px', background: '#fff7e6', borderRadius: '6px', marginBottom: '16px' }}>
              <Text strong>自定义模板：</Text>
              <div style={{ marginTop: '8px' }}>
                <Text type="secondary">您可以创建和保存自定义报表模板，包含特定的数据字段和格式要求</Text>
              </div>
            </div>
            
            <Space>
              <Button type="primary">
                创建新模板
              </Button>
              <Button>
                管理模板
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card title="报表历史记录" style={{ marginTop: '24px' }}>
        <div style={{ padding: '16px', background: '#fafafa', borderRadius: '8px', textAlign: 'center' }}>
          <Text type="secondary">报表历史记录功能开发中，敬请期待...</Text>
        </div>
      </Card>
    </div>
  )
}

export default Reports


