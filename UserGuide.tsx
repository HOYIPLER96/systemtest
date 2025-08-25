import React from 'react'
import { Card, Typography, Row, Col, Collapse, Steps, Alert, Space, Button } from 'antd'
import { 
  BookOutlined, 
  VideoCameraOutlined, 
  QuestionCircleOutlined,
  DownloadOutlined,
  PlayCircleOutlined
} from '@ant-design/icons'

const { Title, Text, Paragraph } = Typography
const { Panel } = Collapse

const UserGuide: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>用户指南</Title>
        <Text type="secondary">了解系统功能，快速上手使用</Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="快速入门指南" style={{ marginBottom: '16px' }}>
            <Steps
              direction="vertical"
              current={0}
              items={[
                {
                  title: '数据导入',
                  description: '上传Excel文件，系统自动识别学生信息和课程数据',
                  subTitle: '5分钟'
                },
                {
                  title: '智能筛选',
                  description: '使用多维度筛选器快速找到需要催收的学生',
                  subTitle: '2分钟'
                },
                {
                  title: '批量操作',
                  description: '一键发送催收信息，批量标记收款状态',
                  subTitle: '3分钟'
                },
                {
                  title: '进度跟踪',
                  description: '实时查看催收进度，生成各类报表',
                  subTitle: '2分钟'
                }
              ]}
            />
          </Card>

          <Card title="功能详解" style={{ marginBottom: '16px' }}>
            <Collapse defaultActiveKey={['1']} ghost>
              <Panel header="数据导入功能" key="1">
                <div style={{ padding: '16px', background: '#f6ffed', borderRadius: '6px', marginBottom: '16px' }}>
                  <Text strong>支持格式：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• Excel文件 (.xlsx, .xls)</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 文件大小不超过10MB</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 自动识别列头和数据格式</Text>
                  </div>
                </div>
                <div style={{ padding: '16px', background: '#fff7e6', borderRadius: '6px' }}>
                  <Text strong>注意事项：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• 确保Excel文件包含必要的列：学生姓名、家长姓名、联系电话、课程类型、科目、课时、单价</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 系统会自动计算小计金额和总金额</Text>
                  </div>
                </div>
              </Panel>

              <Panel header="智能筛选功能" key="2">
                <div style={{ padding: '16px', background: '#f6ffed', borderRadius: '6px', marginBottom: '16px' }}>
                  <Text strong>筛选维度：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• 缴费状态：未缴费、部分缴费、已完成</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 课程类型：一对一、小班制</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 金额范围：自定义金额区间</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 催收次数：未催收、1次、2次、3次以上</Text>
                  </div>
                </div>
                <div style={{ padding: '16px', background: '#fff7e6', borderRadius: '6px' }}>
                  <Text strong>高级搜索：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• 支持学生姓名、家长姓名、电话号码模糊搜索</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 智能提示和历史记录功能</Text>
                  </div>
                </div>
              </Panel>

              <Panel header="批量操作功能" key="3">
                <div style={{ padding: '16px', background: '#f6ffed', borderRadius: '6px', marginBottom: '16px' }}>
                  <Text strong>操作类型：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• 批量发送催收信息（WhatsApp、邮件、电话）</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 批量标记收款状态</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 生成催收报告</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 导出未收款名单</Text>
                  </div>
                </div>
                <div style={{ padding: '16px', background: '#fff7e6', borderRadius: '6px' }}>
                  <Text strong>安全提醒：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• 批量操作前建议先导出数据作为备份</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 系统会显示操作预览，确认无误后再执行</Text>
                  </div>
                </div>
              </Panel>

              <Panel header="催收管理功能" key="4">
                <div style={{ padding: '16px', background: '#f6ffed', borderRadius: '6px', marginBottom: '16px' }}>
                  <Text strong>催收方式：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• WhatsApp：推荐方式，回复率高，支持模板消息</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 邮件：备用方式，适合正式通知</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 电话：紧急方式，适合重要客户</Text>
                  </div>
                </div>
                <div style={{ padding: '16px', background: '#fff7e6', borderRadius: '6px' }}>
                  <Text strong>智能提醒：</Text>
                  <div style={{ marginTop: '8px' }}>
                    <Text type="secondary">• 系统自动推荐最佳催收时间</Text>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <Text type="secondary">• 根据历史数据选择最有效的催收方式</Text>
                  </div>
                </div>
              </Panel>
            </Collapse>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="视频教程" style={{ marginBottom: '16px' }}>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ fontSize: '48px', color: '#1890ff', marginBottom: '8px' }}>
                <VideoCameraOutlined />
              </div>
              <Text strong>观看视频教程</Text>
            </div>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button icon={<PlayCircleOutlined />} block>
                系统介绍视频
              </Button>
              <Button icon={<PlayCircleOutlined />} block>
                数据导入教程
              </Button>
              <Button icon={<PlayCircleOutlined />} block>
                催收操作指南
              </Button>
              <Button icon={<PlayCircleOutlined />} block>
                报表生成教程
              </Button>
            </Space>
          </Card>

          <Card title="常见问题" style={{ marginBottom: '16px' }}>
            <Collapse size="small" ghost>
              <Panel header="如何导入学生数据？" key="1">
                <Text type="secondary">
                  在"数据导入"页面，拖拽Excel文件到上传区域，系统会自动处理并显示预览数据，确认无误后点击"确认导入"即可。
                </Text>
              </Panel>
              <Panel header="催收信息如何发送？" key="2">
                <Text type="secondary">
                  选择需要催收的学生，点击"发送催收信息"按钮，选择催收方式（WhatsApp、邮件、电话），系统会自动生成个性化消息内容。
                </Text>
              </Panel>
              <Panel header="如何查看催收进度？" key="3">
                <Text type="secondary">
                  在"催收管理"页面可以查看催收时间线，包括催收历史、成功率统计、最佳催收时间等详细信息。
                </Text>
              </Panel>
              <Panel header="系统支持哪些文件格式？" key="4">
                <Text type="secondary">
                  目前支持Excel格式（.xlsx, .xls），文件大小不超过10MB。建议使用.xlsx格式以获得最佳兼容性。
                </Text>
              </Panel>
            </Collapse>
          </Card>

          <Card title="下载资源">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button icon={<DownloadOutlined />} block>
                系统使用手册 (PDF)
              </Button>
              <Button icon={<DownloadOutlined />} block>
                Excel模板文件
              </Button>
              <Button icon={<DownloadOutlined />} block>
                催收消息模板
              </Button>
              <Button icon={<DownloadOutlined />} block>
                操作流程图
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      <Alert
        message="需要帮助？"
        description="如果您在使用过程中遇到问题，请联系技术支持团队或查看在线帮助文档。"
        type="info"
        showIcon
        style={{ marginTop: '24px' }}
        action={
          <Space>
            <Button size="small" type="primary">
              联系支持
            </Button>
            <Button size="small">
              在线帮助
            </Button>
          </Space>
        }
      />
    </div>
  )
}

export default UserGuide


