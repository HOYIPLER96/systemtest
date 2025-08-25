import React, { useState } from 'react'
import { Card, Avatar, Tag, Button, Space, Progress, Typography, Collapse, Row, Col, Divider } from 'antd'
import { 
  MessageOutlined, 
  CheckCircleOutlined, 
  EditOutlined, 
  PhoneOutlined,
  UserOutlined,
  BookOutlined,
  ClockCircleOutlined,
  DollarOutlined
} from '@ant-design/icons'

const { Text, Title } = Typography
const { Panel } = Collapse

interface StudentCardProps {
  student: {
    id: string
    name: string
    parentName: string
    phone: string
    courseType: string
    subject: string
    lessons: number
    rate: number
    totalAmount: number
    paidAmount: number
    balance: number
    status: string
    reminderCount: number
    packageInfo?: {
      type: string
      usedLessons: number
      totalLessons: number
      expiryDate: string
    }
    specialNotes?: string[]
    lastReminderDate?: string
  }
}

const StudentCard: React.FC<StudentCardProps> = ({ student }) => {
  const [expanded, setExpanded] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'red'
      case 'pending': return 'orange'
      case 'first-reminder': return 'yellow'
      case 'completed': return 'green'
      case 'partial': return 'blue'
      case 'paused': return 'default'
      default: return 'default'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'overdue': return '逾期未缴'
      case 'pending': return '待缴费'
      case 'first-reminder': return '首次提醒'
      case 'completed': return '已收完'
      case 'partial': return '部分收款'
      case 'paused': return '暂停催收'
      default: return '未知状态'
    }
  }

  const getBorderColor = (status: string, reminderCount: number) => {
    if (reminderCount >= 3) return '#ff4d4f'
    if (reminderCount >= 1) return '#fa8c16'
    return '#faad14'
  }

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getExpiryColor = (days: number) => {
    if (days <= 0) return '#ff4d4f'
    if (days <= 3) return '#fa8c16'
    if (days <= 7) return '#faad14'
    return '#52c41a'
  }

  return (
    <Card
      hoverable
      style={{
        marginBottom: '16px',
        border: `2px solid ${getBorderColor(student.status, student.reminderCount)}`,
        borderRadius: '12px',
        transition: 'all 0.3s ease',
      }}
      bodyStyle={{ padding: '16px' }}
    >
      {/* 卡片头部 */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <Avatar 
          size={48} 
          style={{ 
            backgroundColor: '#1890ff',
            marginRight: '12px'
          }}
        >
          {student.name.charAt(0)}
        </Avatar>
        <div style={{ flex: 1 }}>
          <Title level={4} style={{ margin: 0, marginBottom: '4px' }}>
            {student.name}
          </Title>
          <Tag color={getStatusColor(student.status)}>
            {getStatusText(student.status)}
          </Tag>
        </div>
        <Space direction="vertical" size="small">
          <Text type="secondary">催收次数: {student.reminderCount}</Text>
          {student.lastReminderDate && (
            <Text type="secondary" style={{ fontSize: '12px' }}>
              上次: {student.lastReminderDate}
            </Text>
          )}
        </Space>
      </div>

      {/* 基本信息 */}
      <Row gutter={[16, 12]} style={{ marginBottom: '16px' }}>
        <Col span={12}>
          <Space>
            <UserOutlined />
            <Text>家长: {student.parentName}</Text>
          </Space>
        </Col>
        <Col span={12}>
          <Space>
            <PhoneOutlined />
            <Text copyable>{student.phone}</Text>
          </Space>
        </Col>
        <Col span={12}>
          <Space>
            <BookOutlined />
            <Text>{student.courseType} - {student.subject}</Text>
          </Space>
        </Col>
        <Col span={12}>
          <Space>
            <ClockCircleOutlined />
            <Text>{student.lessons} 节 × RM {student.rate}</Text>
          </Space>
        </Col>
      </Row>

      {/* 配套信息 */}
      {student.packageInfo && (
        <div style={{ marginBottom: '16px', padding: '12px', background: '#f6ffed', borderRadius: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <Text strong>配套信息</Text>
            <Tag color={student.packageInfo.type === 'new' ? 'green' : 'blue'}>
              {student.packageInfo.type === 'new' ? '新配套' : '旧配套'}
            </Tag>
          </div>
          <Progress
            percent={Math.round((student.packageInfo.usedLessons / student.packageInfo.totalLessons) * 100)}
            size="small"
            strokeColor="#52c41a"
            trailColor="#d9d9d9"
            format={() => `${student.packageInfo.usedLessons}/${student.packageInfo.totalLessons} 节`}
          />
          <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <Text type="secondary">已用/总共</Text>
            <Text 
              type="danger" 
              style={{ 
                color: getExpiryColor(getDaysUntilExpiry(student.packageInfo.expiryDate))
              }}
            >
              到期: {student.packageInfo.expiryDate}
              {getDaysUntilExpiry(student.packageInfo.expiryDate) > 0 && 
                ` (还有${getDaysUntilExpiry(student.packageInfo.expiryDate)}天)`}
            </Text>
          </div>
        </div>
      )}

      {/* 特殊提醒 */}
      {student.specialNotes && student.specialNotes.length > 0 && (
        <div style={{ marginBottom: '16px', padding: '12px', background: '#fffbe6', borderRadius: '6px' }}>
          <Text strong style={{ color: '#faad14' }}>特殊提醒:</Text>
          {student.specialNotes.map((note, index) => (
            <div key={index} style={{ marginTop: '4px' }}>
              <Text type="secondary">• {note}</Text>
            </div>
          ))}
        </div>
      )}

      {/* 金额信息 */}
      <div style={{ 
        padding: '16px', 
        background: '#f0f2f5', 
        borderRadius: '8px',
        marginBottom: '16px'
      }}>
        <Row gutter={16}>
          <Col span={8}>
            <div style={{ textAlign: 'center' }}>
              <Text type="danger" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                RM {student.totalAmount}
              </Text>
              <div style={{ fontSize: '12px', color: '#666' }}>应收金额</div>
            </div>
          </Col>
          <Col span={8}>
            <div style={{ textAlign: 'center' }}>
              <Text type="success" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                RM {student.paidAmount}
              </Text>
              <div style={{ fontSize: '12px', color: '#666' }}>已收金额</div>
            </div>
          </Col>
          <Col span={8}>
            <div style={{ textAlign: 'center' }}>
              <Text type="warning" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                RM {student.balance}
              </Text>
              <div style={{ fontSize: '12px', color: '#666' }}>余额</div>
            </div>
          </Col>
        </Row>
      </div>

      {/* 操作按钮 */}
      <Space style={{ width: '100%', justifyContent: 'space-between' }}>
        <Space>
          <Button 
            type="primary" 
            icon={<MessageOutlined />}
            onClick={() => console.log('发送催收信息', student.id)}
          >
            发送催收信息
          </Button>
          <Button 
            icon={<CheckCircleOutlined />}
            onClick={() => console.log('标记已收款', student.id)}
          >
            标记已收款
          </Button>
        </Space>
        <Space>
          <Button 
            icon={<EditOutlined />}
            onClick={() => console.log('添加备注', student.id)}
          >
            添加备注
          </Button>
          <Button 
            icon={<PhoneOutlined />}
            onClick={() => console.log('电话催收', student.id)}
          >
            电话催收
          </Button>
        </Space>
      </Space>

      {/* 展开详细信息 */}
      <div style={{ marginTop: '16px' }}>
        <Button 
          type="link" 
          onClick={() => setExpanded(!expanded)}
          style={{ padding: 0 }}
        >
          {expanded ? '收起详细信息' : '展开详细信息'}
        </Button>
      </div>

      {expanded && (
        <Collapse 
          defaultActiveKey={['1']} 
          style={{ marginTop: '16px' }}
          ghost
        >
          <Panel header="收费计算详情" key="1">
            <Row gutter={[16, 12]}>
              <Col span={12}>
                <Text strong>基础收费计算:</Text>
                <div>总上课节数: {student.lessons} 节</div>
                <div>单节课费用: RM {student.rate}</div>
                <div>小计: RM {student.lessons * student.rate}</div>
              </Col>
              <Col span={12}>
                <Text strong>配套抵扣计算:</Text>
                {student.packageInfo ? (
                  <>
                    <div>使用配套节数: {student.packageInfo.totalLessons - student.packageInfo.usedLessons} 节</div>
                    <div>配套抵扣金额: RM {(student.packageInfo.totalLessons - student.packageInfo.usedLessons) * student.rate}</div>
                    <div>需另付节数: {student.lessons - (student.packageInfo.totalLessons - student.packageInfo.usedLessons)} 节</div>
                  </>
                ) : (
                  <div>无配套</div>
                )}
              </Col>
            </Row>
            <Divider />
            <div style={{ textAlign: 'center' }}>
              <Text strong style={{ fontSize: '16px' }}>
                最终应收金额: RM {student.totalAmount}
              </Text>
            </div>
          </Panel>
        </Collapse>
      )}
    </Card>
  )
}

export default StudentCard

