import React, { useState } from 'react'
import { Card, Button, Space, Modal, message, Progress, Tag, Typography, Row, Col } from 'antd'
import { 
  MessageOutlined, 
  CheckCircleOutlined, 
  BarChartOutlined, 
  ExportOutlined, 
  BellOutlined,
  WhatsAppOutlined,
  MailOutlined,
  PhoneOutlined
} from '@ant-design/icons'

const { Text, Title } = Typography

interface BatchOperationsProps {
  selectedStudents: string[]
  totalStudents: number
}

const BatchOperations: React.FC<BatchOperationsProps> = ({ selectedStudents, totalStudents }) => {
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [operationType, setOperationType] = useState<string>('')
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleBatchOperation = (type: string) => {
    if (selectedStudents.length === 0) {
      message.warning('请先选择学生！')
      return
    }
    setOperationType(type)
    setIsModalVisible(true)
  }

  const handleConfirmOperation = async () => {
    setProcessing(true)
    setProgress(0)

    try {
      // 模拟批量操作进度
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 10
        })
      }, 200)

      // 模拟操作完成
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      message.success(`${operationType}操作完成！`)
      setIsModalVisible(false)
      setProcessing(false)
      setProgress(0)
    } catch (error) {
      message.error('操作失败！')
      setProcessing(false)
    }
  }

  const getOperationTitle = (type: string) => {
    switch (type) {
      case 'reminder': return '批量发送催收信息'
      case 'payment': return '批量标记收款'
      case 'report': return '生成催收报告'
      case 'export': return '导出未收款名单'
      case 'notification': return '设置提醒通知'
      default: return '批量操作'
    }
  }

  const getOperationDescription = (type: string) => {
    switch (type) {
      case 'reminder':
        return `将为 ${selectedStudents.length} 名学生发送催收信息，请选择催收方式：`
      case 'payment':
        return `将为 ${selectedStudents.length} 名学生标记收款状态，请确认操作：`
      case 'report':
        return `将生成包含 ${selectedStudents.length} 名学生的催收进度报告`
      case 'export':
        return `将导出 ${selectedStudents.length} 名未收款学生的详细信息`
      case 'notification':
        return `将为 ${selectedStudents.length} 名学生设置催收提醒通知`
      default:
        return '请确认操作详情'
    }
  }

  const renderOperationContent = (type: string) => {
    switch (type) {
      case 'reminder':
        return (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <Text strong>选择催收方式：</Text>
            </div>
            <Row gutter={[16, 16]}>
              <Col span={8}>
                <Button 
                  block 
                  icon={<WhatsAppOutlined />} 
                  style={{ height: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                >
                  <div>WhatsApp</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>推荐</div>
                </Button>
              </Col>
              <Col span={8}>
                <Button 
                  block 
                  icon={<MailOutlined />} 
                  style={{ height: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                >
                  <div>邮件</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>备用</div>
                </Button>
              </Col>
              <Col span={8}>
                <Button 
                  block 
                  icon={<PhoneOutlined />} 
                  style={{ height: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                >
                  <div>电话</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>紧急</div>
                </Button>
              </Col>
            </Row>
            <div style={{ marginTop: '16px', padding: '12px', background: '#f6ffed', borderRadius: '6px' }}>
              <Text type="secondary">
                系统将自动选择最适合的催收模板，并根据学生情况个性化内容
              </Text>
            </div>
          </div>
        )
      case 'payment':
        return (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <Text strong>收款确认：</Text>
            </div>
            <div style={{ padding: '16px', background: '#fff7e6', borderRadius: '6px', marginBottom: '16px' }}>
              <Text type="warning">
                此操作将批量更新 {selectedStudents.length} 名学生的收款状态，请确认所有收款信息已正确记录
              </Text>
            </div>
            <div style={{ padding: '12px', background: '#f0f2f5', borderRadius: '6px' }}>
              <Text type="secondary">
                建议在操作前先导出当前数据作为备份
              </Text>
            </div>
          </div>
        )
      default:
        return (
          <div style={{ padding: '16px', background: '#f0f2f5', borderRadius: '6px' }}>
            <Text type="secondary">
              即将执行 {getOperationTitle(type)} 操作，涉及 {selectedStudents.length} 名学生
            </Text>
          </div>
        )
    }
  }

  return (
    <Card title="批量操作面板" style={{ marginBottom: '24px' }}>
      <div style={{ marginBottom: '16px' }}>
        <Space>
          <Text>已选择: </Text>
          <Tag color="blue">{selectedStudents.length}</Tag>
          <Text>名学生</Text>
          <Text type="secondary">(共 {totalStudents} 名)</Text>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Button 
            type="primary" 
            icon={<MessageOutlined />}
            block
            onClick={() => handleBatchOperation('reminder')}
            disabled={selectedStudents.length === 0}
          >
            批量发送催收信息
          </Button>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Button 
            icon={<CheckCircleOutlined />}
            block
            onClick={() => handleBatchOperation('payment')}
            disabled={selectedStudents.length === 0}
          >
            批量标记收款
          </Button>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Button 
            icon={<BarChartOutlined />}
            block
            onClick={() => handleBatchOperation('report')}
            disabled={selectedStudents.length === 0}
          >
            生成催收报告
          </Button>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Button 
            icon={<ExportOutlined />}
            block
            onClick={() => handleBatchOperation('export')}
            disabled={selectedStudents.length === 0}
          >
            导出未收款名单
          </Button>
        </Col>
      </Row>

      <div style={{ marginTop: '16px' }}>
        <Button 
          icon={<BellOutlined />}
          onClick={() => handleBatchOperation('notification')}
          disabled={selectedStudents.length === 0}
        >
          设置提醒通知
        </Button>
      </div>

      {/* 批量操作确认模态框 */}
      <Modal
        title={getOperationTitle(operationType)}
        open={isModalVisible}
        onOk={handleConfirmOperation}
        onCancel={() => setIsModalVisible(false)}
        confirmLoading={processing}
        width={600}
        okText="确认执行"
        cancelText="取消"
      >
        <div style={{ marginBottom: '16px' }}>
          {getOperationDescription(operationType)}
        </div>

        {renderOperationContent(operationType)}

        {processing && (
          <div style={{ marginTop: '16px' }}>
            <Progress percent={progress} status="active" />
            <div style={{ marginTop: '8px', textAlign: 'center', color: '#1890ff' }}>
              正在处理中，请稍候...
            </div>
          </div>
        )}
      </Modal>
    </Card>
  )
}

export default BatchOperations

