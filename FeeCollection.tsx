import React, { useState, useEffect } from 'react'
import { 
  Card, 
  Typography, 
  Row, 
  Col, 
  Statistic, 
  Progress, 
  Timeline, 
  Tag, 
  Button, 
  Space, 
  Empty, 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  message, 
  Table, 
  Popconfirm,
  Badge,
  Avatar,
  Divider
} from 'antd'
import { 
  MessageOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
  PlusOutlined,
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  SendOutlined,
  HistoryOutlined
} from '@ant-design/icons'
import dayjs from 'dayjs'

const { Title, Text } = Typography
const { Option } = Select
const { TextArea } = Input

// 催收任务接口
interface CollectionTask {
  id: string
  studentId: string
  studentName: string
  parentName: string
  phone: string
  amount: number
  method: 'whatsapp' | 'phone' | 'email' | 'sms'
  status: 'pending' | 'sent' | 'responded' | 'completed' | 'failed'
  message: string
  scheduledDate: string
  sentDate?: string
  responseDate?: string
  responseContent?: string
  reminderCount: number
  notes: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
}

// 催收记录接口
interface CollectionRecord {
  id: string
  taskId: string
  studentName: string
  method: string
  status: string
  date: string
  content: string
  response?: string
}

const FeeCollection: React.FC = () => {
  const [tasks, setTasks] = useState<CollectionTask[]>([])
  const [records, setRecords] = useState<CollectionRecord[]>([])
  const [isTaskModalVisible, setIsTaskModalVisible] = useState(false)
  const [isRecordModalVisible, setIsRecordModalVisible] = useState(false)
  const [editingTask, setEditingTask] = useState<CollectionTask | null>(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [form] = Form.useForm()

  // 从localStorage加载数据
  useEffect(() => {
    const savedTasks = localStorage.getItem('collectionTasks')
    const savedRecords = localStorage.getItem('collectionRecords')
    
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (error) {
        console.error('加载催收任务失败:', error)
      }
    }
    
    if (savedRecords) {
      try {
        setRecords(JSON.parse(savedRecords))
      } catch (error) {
        console.error('加载催收记录失败:', error)
      }
    }
  }, [])

  // 保存数据到localStorage
  const saveData = () => {
    localStorage.setItem('collectionTasks', JSON.stringify(tasks))
    localStorage.setItem('collectionRecords', JSON.stringify(records))
  }

  // 计算统计数据
  const todayTasks = tasks.filter(task => 
    dayjs(task.scheduledDate).isSame(dayjs(), 'day')
  ).length

  const successRate = tasks.length > 0 
    ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100)
    : 0

  const avgReminders = tasks.length > 0
    ? Math.round(tasks.reduce((sum, t) => sum + t.reminderCount, 0) / tasks.length)
    : 0

  const urgentTasks = tasks.filter(t => t.priority === 'urgent').length

  // 添加催收任务
  const handleAddTask = () => {
    setIsEditMode(false)
    setEditingTask(null)
    form.resetFields()
    setIsTaskModalVisible(true)
  }

  // 编辑催收任务
  const handleEditTask = (task: CollectionTask) => {
    setIsEditMode(true)
    setEditingTask(task)
    form.setFieldsValue({
      ...task,
      scheduledDate: dayjs(task.scheduledDate)
    })
    setIsTaskModalVisible(true)
  }

  // 删除催收任务
  const handleDeleteTask = (id: string) => {
    const updatedTasks = tasks.filter(task => task.id !== id)
    setTasks(updatedTasks)
    saveData()
    message.success('催收任务已删除')
  }

  // 提交催收任务
  const handleSubmitTask = async () => {
    try {
      const values = await form.validateFields()
      
      // 自动在催收消息末尾添加WhatsApp联系方式
      const whatsappContact = '\n\n如需联系，请WhatsApp至：011-25408176'
      const fullMessage = values.message + whatsappContact
      
      const taskData: CollectionTask = {
        id: isEditMode ? editingTask!.id : Date.now().toString(),
        studentId: values.studentId || '',
        studentName: values.studentName || '',
        parentName: values.parentName || '',
        phone: values.phone || '',
        amount: values.amount || 0,
        method: values.method || 'whatsapp',
        status: 'pending',
        message: fullMessage,
        scheduledDate: values.scheduledDate.format('YYYY-MM-DD'),
        reminderCount: values.reminderCount || 0,
        notes: values.notes || '',
        priority: values.priority || 'medium'
      }

      if (isEditMode) {
        const updatedTasks = tasks.map(task =>
          task.id === editingTask!.id ? taskData : task
        )
        setTasks(updatedTasks)
        message.success('催收任务已更新')
      } else {
        const updatedTasks = [...tasks, taskData]
        setTasks(updatedTasks)
        message.success('催收任务已添加')
      }

      saveData()
      setIsTaskModalVisible(false)
      form.resetFields()
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  // 发送催收消息
  const handleSendMessage = (task: CollectionTask) => {
    if (task.method === 'whatsapp') {
      // 构建WhatsApp消息
      const phoneNumber = task.phone.replace(/\D/g, '') // 只保留数字
      const formattedPhone = phoneNumber.startsWith('60') ? phoneNumber : `60${phoneNumber}`
      const whatsappMessage = encodeURIComponent(task.message)
      const whatsappUrl = `https://wa.me/${formattedPhone}?text=${whatsappMessage}`
      
      // 打开WhatsApp
      window.open(whatsappUrl, '_blank')
      
      message.success(`正在打开WhatsApp，准备发送给 ${task.studentName}`)
    } else if (task.method === 'phone') {
      // 电话催收
      const phoneNumber = task.phone.replace(/\D/g, '')
      window.open(`tel:${phoneNumber}`)
      message.success(`正在拨打电话给 ${task.studentName}`)
    } else if (task.method === 'email') {
      // 邮件催收
      const subject = encodeURIComponent(`催收通知 - ${task.studentName}的学费`)
      const body = encodeURIComponent(task.message)
      window.open(`mailto:?subject=${subject}&body=${body}`)
      message.success(`正在打开邮件客户端，准备发送给 ${task.studentName}`)
    } else {
      // SMS催收
      const smsMessage = encodeURIComponent(task.message)
      window.open(`sms:${task.phone}?body=${smsMessage}`)
      message.success(`正在打开短信应用，准备发送给 ${task.studentName}`)
    }
    
    // 更新任务状态为已发送
    const updatedTask: CollectionTask = { 
      ...task, 
      status: 'sent' as const, 
      sentDate: dayjs().format('YYYY-MM-DD') 
    }
    const updatedTasks = tasks.map(t => t.id === task.id ? updatedTask : t)
    setTasks(updatedTasks)
    
    // 添加催收记录
    const record: CollectionRecord = {
      id: Date.now().toString(),
      taskId: task.id,
      studentName: task.studentName,
      method: task.method,
      status: 'sent',
      date: dayjs().format('YYYY-MM-DD HH:mm'),
      content: task.message
    }
    
    const updatedRecords = [...records, record]
    setRecords(updatedRecords)
    saveData()
  }

  // 催收任务表格列
  const taskColumns = [
    {
      title: '学生姓名',
      dataIndex: 'studentName',
      key: 'studentName',
      render: (text: string) => <Text strong>{text}</Text>
    },
    {
      title: '家长姓名',
      dataIndex: 'parentName',
      key: 'parentName'
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone'
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (value: number) => <Text strong style={{ color: '#cf1322' }}>RM {value}</Text>
    },
    {
      title: '催收方式',
      dataIndex: 'method',
      key: 'method',
      render: (method: string) => {
        const methodConfig = {
          whatsapp: { color: '#25D366', icon: <WhatsAppOutlined />, text: 'WhatsApp' },
          phone: { color: '#1890ff', icon: <PhoneOutlined />, text: '电话' },
          email: { color: '#fa8c16', icon: <MessageOutlined />, text: '邮件' },
          sms: { color: '#722ed1', icon: <MessageOutlined />, text: '短信' }
        }
        const config = methodConfig[method as keyof typeof methodConfig]
        return (
          <Tag color={config.color} icon={config.icon}>
            {config.text}
          </Tag>
        )
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig = {
          pending: { color: 'orange', text: '待发送' },
          sent: { color: 'blue', text: '已发送' },
          responded: { color: 'cyan', text: '已回应' },
          completed: { color: 'green', text: '已完成' },
          failed: { color: 'red', text: '发送失败' }
        }
        const config = statusConfig[status as keyof typeof statusConfig]
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => {
        const priorityConfig = {
          low: { color: 'default', text: '低' },
          medium: { color: 'blue', text: '中' },
          high: { color: 'orange', text: '高' },
          urgent: { color: 'red', text: '紧急' }
        }
        const config = priorityConfig[priority as keyof typeof priorityConfig]
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '计划日期',
      dataIndex: 'scheduledDate',
      key: 'scheduledDate'
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: CollectionTask) => (
        <Space size="small">
          {record.status === 'pending' && (
            <Button
              type="primary"
              size="small"
              icon={<SendOutlined />}
              onClick={() => handleSendMessage(record)}
            >
              发送
            </Button>
          )}
          <Button
            size="small"
            icon={<MessageOutlined />}
            onClick={() => {
              Modal.info({
                title: `催收消息预览 - ${record.studentName}`,
                content: (
                  <div>
                    <div style={{ marginBottom: '16px' }}>
                      <strong>收件人：</strong> {record.parentName} ({record.phone})
                    </div>
                    <div style={{ 
                      padding: '16px', 
                      background: '#f5f5f5', 
                      borderRadius: '6px',
                      whiteSpace: 'pre-wrap',
                      fontFamily: 'monospace'
                    }}>
                      {record.message}
                    </div>
                    <div style={{ marginTop: '16px', fontSize: '12px', color: '#666' }}>
                      💡 点击"发送"按钮将自动打开WhatsApp并填入此消息内容
                    </div>
                  </div>
                ),
                width: 600,
                okText: '关闭'
              })
            }}
          >
            预览
          </Button>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditTask(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个催收任务吗？"
            onConfirm={() => handleDeleteTask(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 催收记录表格列
  const recordColumns = [
    {
      title: '学生姓名',
      dataIndex: 'studentName',
      key: 'studentName'
    },
    {
      title: '催收方式',
      dataIndex: 'method',
      key: 'method',
      render: (method: string) => {
        const methodConfig = {
          whatsapp: { color: '#25D366', text: 'WhatsApp' },
          phone: { color: '#1890ff', text: '电话' },
          email: { color: '#fa8c16', text: '邮件' },
          sms: { color: '#722ed1', text: '短信' }
        }
        const config = methodConfig[method as keyof typeof methodConfig]
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig = {
          sent: { color: 'blue', text: '已发送' },
          responded: { color: 'green', text: '已回应' },
          failed: { color: 'red', text: '失败' }
        }
        const config = statusConfig[status as keyof typeof statusConfig]
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date'
    },
    {
      title: '内容',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true
    },
    {
      title: '回应',
      dataIndex: 'response',
      key: 'response',
      ellipsis: true
    }
  ]

  // 清空所有催收任务
  const clearAllCollectionTasks = () => {
    Modal.confirm({
      title: '确认清空催收任务',
      content: '确定要清空所有催收任务和催收记录吗？此操作不可恢复！',
      okText: '确定',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        setTasks([])
        setRecords([])
        localStorage.removeItem('collectionTasks')
        localStorage.removeItem('collectionRecords')
        message.success('所有催收任务和记录已清空')
      }
    })
  }

  // 生成默认催款模板
  const generateDefaultMessage = () => {
    const studentName = form.getFieldValue('studentName') || '学生姓名';
    const amount = form.getFieldValue('amount') || '金额';
    const scheduledDate = form.getFieldValue('scheduledDate');
    const dateStr = scheduledDate ? dayjs(scheduledDate).format('YYYY年M月') : '8月';
    
    const defaultMessage = `For the following class ( start from ${dateStr} )

Timetable :



The payment is charged in advance before the class starts.😄

Kindly bank in to the account :

6336732206
HO YIP LER
Public bank
RM ${amount}

Or 

Touchngo

Use the link below to pay:

https://payment.tngdigital.com.my/sc/bDLnHl3xkh

Total: RM ${amount}

您好，所以以上为接下来${dateStr}需要缴付的学费呀。谢谢你`;
    
    form.setFieldsValue({ message: defaultMessage.trim() });
  };

  // 清空消息内容
  const clearMessage = () => {
    form.setFieldsValue({ message: '' });
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>催收管理</Title>
        <Text type="secondary">跟踪催收进度，管理催收策略</Text>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="今日催收任务"
              value={todayTasks}
              prefix={<MessageOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="催收成功率"
              value={successRate}
              suffix="%"
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="平均催收次数"
              value={avgReminders}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="紧急催收"
              value={urgentTasks}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="催收进度概览">
            <div style={{ marginBottom: '16px' }}>
              <Text>本月催收目标完成度</Text>
              <Progress percent={successRate} status="active" />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <Text>WhatsApp催收成功率</Text>
              <Progress 
                percent={tasks.filter(t => t.method === 'whatsapp' && t.status === 'completed').length / Math.max(tasks.filter(t => t.method === 'whatsapp').length, 1) * 100} 
                strokeColor="#52c41a" 
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <Text>电话催收成功率</Text>
              <Progress 
                percent={tasks.filter(t => t.method === 'phone' && t.status === 'completed').length / Math.max(tasks.filter(t => t.method === 'phone').length, 1) * 100} 
                strokeColor="#1890ff" 
              />
            </div>
            <div>
              <Text>邮件催收成功率</Text>
              <Progress 
                percent={tasks.filter(t => t.method === 'email' && t.status === 'completed').length / Math.max(tasks.filter(t => t.method === 'email').length, 1) * 100} 
                strokeColor="#fa8c16" 
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="催收策略建议">
            <div style={{ padding: '16px', background: '#f6ffed', borderRadius: '6px', marginBottom: '16px' }}>
              <Text strong>系统状态:</Text>
              <div style={{ marginTop: '8px' }}>
                <Text type="secondary">• 当前有 {tasks.length} 个催收任务</Text>
              </div>
              <div style={{ marginTop: '4px' }}>
                <Text type="secondary">• 今日需处理 {todayTasks} 个任务</Text>
              </div>
            </div>
            <div style={{ padding: '16px', background: '#fff7e6', borderRadius: '6px', marginBottom: '16px' }}>
              <Text strong>建议操作:</Text>
              <div style={{ marginTop: '8px' }}>
                <Text type="secondary">• 优先处理紧急催收任务</Text>
              </div>
              <div style={{ marginTop: '4px' }}>
                <Text type="secondary">• 使用多种催收方式提高成功率</Text>
              </div>
            </div>
            <Space>
              <Button type="primary" icon={<PlusOutlined />} onClick={handleAddTask}>
                添加催收任务
              </Button>
              <Button icon={<HistoryOutlined />} onClick={() => setIsRecordModalVisible(true)}>
                查看催收历史
              </Button>
              <Button 
                danger 
                icon={<DeleteOutlined />} 
                onClick={clearAllCollectionTasks}
                disabled={tasks.length === 0}
              >
                清空所有数据
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* 催收任务管理 */}
      <Card 
        title="催收任务管理" 
        extra={
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAddTask}>
              添加催收任务
            </Button>
            <Button 
              danger 
              icon={<DeleteOutlined />} 
              onClick={clearAllCollectionTasks}
              disabled={tasks.length === 0}
            >
              清空所有任务
            </Button>
          </Space>
        }
        style={{ marginTop: '24px' }}
      >
        <div style={{ 
          padding: '16px', 
          background: '#e6f7ff', 
          borderRadius: '6px', 
          marginBottom: '16px',
          border: '1px solid #91d5ff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <WhatsAppOutlined style={{ color: '#1890ff', marginRight: '8px' }} />
            <Text strong style={{ color: '#1890ff' }}>WhatsApp发送说明</Text>
          </div>
          <Text type="secondary" style={{ fontSize: '13px' }}>
            • 点击"发送"按钮将自动打开WhatsApp网页版或应用，并填入催收消息内容<br/>
            • 请确保家长电话号码格式正确（建议使用国际格式：60xxxxxxxxx）<br/>
            • 系统会自动在消息末尾添加您的联系方式：011-25408176<br/>
            • 支持电话、邮件、短信等其他催收方式
          </Text>
        </div>
        <Table
          columns={taskColumns}
          dataSource={tasks}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
          size="middle"
          locale={{
            emptyText: (
              <div style={{ padding: '40px 0', textAlign: 'center' }}>
                <MessageOutlined style={{ fontSize: '48px', color: '#d9d9d9', marginBottom: '16px' }} />
                <div style={{ color: '#999' }}>暂无催收任务</div>
                <div style={{ marginTop: '8px', color: '#ccc' }}>点击"添加催收任务"开始管理催收工作</div>
              </div>
            )
          }}
        />
      </Card>

      {/* 添加/编辑催收任务模态框 */}
      <Modal
        title={isEditMode ? '编辑催收任务' : '添加催收任务'}
        open={isTaskModalVisible}
        onOk={handleSubmitTask}
        onCancel={() => {
          setIsTaskModalVisible(false)
          form.resetFields()
        }}
        width={800}
        okText="保存"
        cancelText="取消"
        destroyOnClose={true}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            method: 'whatsapp',
            priority: 'medium',
            scheduledDate: dayjs(),
            reminderCount: 0
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="studentName"
                label="学生姓名"
                rules={[{ required: true, message: '请输入学生姓名' }]}
              >
                <Input placeholder="请输入学生姓名" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="parentName"
                label="家长姓名"
                rules={[{ required: true, message: '请输入家长姓名' }]}
              >
                <Input placeholder="请输入家长姓名" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
                         <Col span={12}>
               <Form.Item
                 name="phone"
                 label="联系电话"
                 rules={[
                   { required: true, message: '请输入联系电话' },
                   { 
                     pattern: /^(\+?60|0)?[1-9]\d{8,9}$/, 
                     message: '请输入正确的马来西亚手机号码格式' 
                   }
                 ]}
                 extra={
                   <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                     💡 建议格式：60xxxxxxxxx 或 0xxxxxxxxx（马来西亚手机号）
                   </div>
                 }
               >
                 <Input placeholder="例如：60123456789 或 0123456789" />
               </Form.Item>
             </Col>
            <Col span={12}>
              <Form.Item
                name="amount"
                label="催收金额 (RM)"
                rules={[{ required: true, message: '请输入催收金额' }]}
              >
                <Input type="number" placeholder="请输入催收金额" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="method"
                label="催收方式"
                rules={[{ required: true, message: '请选择催收方式' }]}
              >
                <Select placeholder="请选择催收方式">
                  <Option value="whatsapp">WhatsApp</Option>
                  <Option value="phone">电话</Option>
                  <Option value="email">邮件</Option>
                  <Option value="sms">短信</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="priority"
                label="优先级"
                rules={[{ required: true, message: '请选择优先级' }]}
              >
                <Select placeholder="请选择优先级">
                  <Option value="low">低</Option>
                  <Option value="medium">中</Option>
                  <Option value="high">高</Option>
                  <Option value="urgent">紧急</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="scheduledDate"
                label="计划日期"
                rules={[{ required: true, message: '请选择计划日期' }]}
              >
                <DatePicker style={{ width: '100%' }} placeholder="请选择计划日期" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="message"
            label="催收消息内容"
            rules={[{ required: true, message: '请输入催收消息内容' }]}
            extra={
              <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                💡 提示：系统会自动添加您的WhatsApp号码 (011-25408176) 到消息末尾
              </div>
            }
          >
            <div>
              <div style={{ marginBottom: '12px' }}>
                <Button 
                  type="primary" 
                  size="small" 
                  onClick={() => generateDefaultMessage()}
                  style={{ marginRight: '8px' }}
                >
                  📝 生成默认催款模板
                </Button>
                <Button 
                  size="small" 
                  onClick={() => clearMessage()}
                >
                  🗑️ 清空内容
                </Button>
              </div>
              <TextArea 
                rows={8} 
                placeholder="请输入催收消息内容，或点击上方按钮生成默认模板" 
              />
            </div>
          </Form.Item>

          <Form.Item
            name="notes"
            label="备注"
          >
            <TextArea rows={2} placeholder="请输入备注信息" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 催收记录模态框 */}
      <Modal
        title="催收历史记录"
        open={isRecordModalVisible}
        onCancel={() => setIsRecordModalVisible(false)}
        footer={null}
        width={1000}
      >
        <Table
          columns={recordColumns}
          dataSource={records}
          rowKey="id"
          pagination={{ pageSize: 15 }}
          scroll={{ x: 800 }}
          size="small"
          locale={{
            emptyText: (
              <div style={{ padding: '40px 0', textAlign: 'center' }}>
                <HistoryOutlined style={{ fontSize: '48px', color: '#d9d9d9', marginBottom: '16px' }} />
                <div style={{ color: '#999' }}>暂无催收记录</div>
                <div style={{ marginTop: '8px', color: '#ccc' }}>发送催收任务后会在这里显示记录</div>
              </div>
            )
          }}
        />
      </Modal>
    </div>
  )
}

export default FeeCollection


