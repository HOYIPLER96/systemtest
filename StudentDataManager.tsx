import React, { useState, useEffect } from 'react'
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  DatePicker,
  Tag,
  Typography,
  Row,
  Col,
  message,
  Switch,
  Space,
  Popconfirm,
  Checkbox
} from 'antd'
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  CalendarOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons'
import dayjs from 'dayjs'
import './StudentDataManager.css'

const { Text } = Typography
const { Option } = Select

export interface StudentData {
  id: string
  name: string
  parentName: string
  phone: string
  courseType: '一对一' | '小班制'
  subject: string
  lessons: number
  rate: number
  totalAmount: number
  paidAmount: number
  balance: number
  status: 'overdue' | 'partial' | 'completed' | 'first-reminder' | 'pending'
  reminderCount: number
  packageInfo?: {
    type: 'new' | 'old' | 'none'
    usedLessons: number
    totalLessons: number
    expiryDate: string
  }
  specialNotes: string[]
  lastReminderDate?: string
  email?: string
  address?: string
  emergencyContact?: string
  emergencyPhone?: string
  startDate: string
  paymentDueDate: string
}

interface StudentDataManagerProps {
  students: StudentData[]
  onStudentsChange: (students: StudentData[]) => void
}

const StudentDataManager: React.FC<StudentDataManagerProps> = ({
  students,
  onStudentsChange
}) => {
  const [form] = Form.useForm()
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingStudent, setEditingStudent] = useState<StudentData | null>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const courseTypes = ['一对一', '小班制']
  const subjects = ['数学', '英语', '华文', '科学', '物理', '化学', '生物', '历史', '地理', '其他']
  const statusOptions = [
    { value: 'pending', label: '待缴费', color: 'orange' },
    { value: 'first-reminder', label: '首次提醒', color: 'yellow' },
    { value: 'partial', label: '部分收款', color: 'blue' },
    { value: 'overdue', label: '逾期未缴', color: 'red' },
    { value: 'completed', label: '已收完', color: 'green' }
  ]

  const packageTypes = [
    { value: 'new', label: '新配套' },
    { value: 'old', label: '旧配套' },
    { value: 'none', label: '无配套' }
  ]

  const handleAddStudent = () => {
    setIsEditMode(false)
    setEditingStudent(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  const handleEditStudent = (student: StudentData) => {
    setIsEditMode(true)
    setEditingStudent(student)
    
    // 设置表单初始值，确保所有字段都有正确的值
    const formValues = {
      name: student.name || '',
      parentName: student.parentName || '',
      phone: student.phone || '',
      email: student.email || '',
      courseType: student.courseType || '一对一',
      subject: student.subject || '',
      lessons: student.lessons || 0,
      rate: student.rate || 0,
      paidAmount: student.paidAmount || 0,
      status: student.status || 'pending',
      reminderCount: student.reminderCount || 0,
      startDate: student.startDate ? dayjs(student.startDate) : dayjs(),
      paymentDueDate: student.paymentDueDate ? dayjs(student.paymentDueDate) : dayjs().add(30, 'day'),
      address: student.address || '',
      emergencyContact: student.emergencyContact || '',
      emergencyPhone: student.emergencyPhone || '',
      hasPackage: !!student.packageInfo,
      packageType: student.packageInfo?.type || 'none',
      usedLessons: student.packageInfo?.usedLessons || 0,
      totalLessons: student.packageInfo?.totalLessons || 0,
      packageExpiryDate: student.packageInfo?.expiryDate ? dayjs(student.packageInfo.expiryDate) : undefined,
      specialNotes: student.specialNotes?.join(', ') || '',
      lastReminderDate: student.lastReminderDate ? dayjs(student.lastReminderDate) : undefined
    }
    
    console.log('设置表单值:', formValues)
    form.setFieldsValue(formValues)
    setIsModalVisible(true)
  }

  const handleDeleteStudent = (id: string) => {
    const updatedStudents = students.filter(student => student.id !== id)
    onStudentsChange(updatedStudents)
    message.success('学生资料已删除')
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      console.log('表单提交的值:', values)
      
      const studentData: StudentData = {
        id: isEditMode ? editingStudent!.id : Date.now().toString(),
        name: values.name,
        parentName: values.parentName,
        phone: values.phone,
        courseType: values.courseType,
        subject: values.subject,
        lessons: values.lessons,
        rate: values.rate,
        totalAmount: values.lessons * values.rate,
        paidAmount: values.paidAmount || 0,
        balance: (values.lessons * values.rate) - (values.paidAmount || 0),
        status: values.status,
        reminderCount: values.reminderCount || 0,
                 packageInfo: values.hasPackage ? {
           type: values.packageType || 'none',
           usedLessons: values.usedLessons || 0,
           totalLessons: values.totalLessons || 0,
           expiryDate: values.packageExpiryDate ? values.packageExpiryDate.format('YYYY-MM-DD') : ''
         } : undefined,
        specialNotes: values.specialNotes ? [values.specialNotes] : [],
        lastReminderDate: values.lastReminderDate ? values.lastReminderDate.format('YYYY-MM-DD') : undefined,
        email: values.email,
        address: values.address,
        emergencyContact: values.emergencyContact,
        emergencyPhone: values.emergencyPhone,
        startDate: values.startDate ? values.startDate.format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
        paymentDueDate: values.paymentDueDate ? values.paymentDueDate.format('YYYY-MM-DD') : dayjs().add(30, 'day').format('YYYY-MM-DD')
      }

      if (isEditMode) {
        const updatedStudents = students.map(student =>
          student.id === editingStudent!.id ? studentData : student
        )
        onStudentsChange(updatedStudents)
        message.success('学生资料已更新')
      } else {
        const updatedStudents = [...students, studentData]
        onStudentsChange(updatedStudents)
        message.success('学生资料已添加')
      }

      setIsModalVisible(false)
      form.resetFields()
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  const columns = [
    {
      title: '学生姓名',
      dataIndex: 'name',
      key: 'name',
      width: 120,
      fixed: 'left' as const,
      render: (text: string) => <Text strong>{text}</Text>
    },
    {
      title: '家长姓名',
      dataIndex: 'parentName',
      key: 'parentName',
      width: 100
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone',
      width: 120
    },
    {
      title: '课程类型',
      dataIndex: 'courseType',
      key: 'courseType',
      render: (text: string) => (
        <Tag color={text === '一对一' ? 'blue' : 'green'}>{text}</Tag>
      )
    },
    {
      title: '科目',
      dataIndex: 'subject',
      key: 'subject'
    },
    {
      title: '课时',
      dataIndex: 'lessons',
      key: 'lessons'
    },
    {
      title: '单价',
      dataIndex: 'rate',
      key: 'rate',
      render: (value: number) => `RM ${value}`
    },
    {
      title: '应收总额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 100,
      render: (value: number) => <Text strong style={{ color: '#cf1322' }}>RM {value}</Text>
    },
    {
      title: '已收金额',
      dataIndex: 'paidAmount',
      key: 'paidAmount',
      width: 100,
      render: (value: number) => <Text style={{ color: '#3f8600' }}>RM {value}</Text>
    },
    {
      title: '余额',
      dataIndex: 'balance',
      key: 'balance',
      width: 100,
      render: (value: number) => <Text style={{ color: '#fa8c16' }}>RM {value}</Text>
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusOption = statusOptions.find(option => option.value === status)
        return statusOption ? (
          <Tag color={statusOption.color}>{statusOption.label}</Tag>
        ) : null
      }
    },
    {
      title: '催收次数',
      dataIndex: 'reminderCount',
      key: 'reminderCount'
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      fixed: 'right' as const,
      render: (_: any, record: StudentData) => (
        <div className="action-buttons">
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation()
              handleEditStudent(record)
            }}
            size="small"
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个学生吗？"
            description="删除后无法恢复，请谨慎操作！"
            onConfirm={(e) => {
              e?.stopPropagation()
              handleDeleteStudent(record.id)
            }}
            okText="确定删除"
            cancelText="取消"
            okType="danger"
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              size="small"
            >
              删除
            </Button>
          </Popconfirm>
        </div>
      )
    }
  ]

  return (
    <Card title="学生资料管理" extra={
      <Button type="primary" icon={<PlusOutlined />} onClick={handleAddStudent}>
        添加学生
      </Button>
    }>
      <Table
        columns={columns}
        dataSource={students}
        rowKey="id"
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1200, y: 500 }}
        size="middle"
        bordered
        rowClassName={(_record, index) => index % 2 === 0 ? 'table-row-light' : 'table-row-dark'}
        locale={{
          emptyText: (
            <div style={{ padding: '40px 0', textAlign: 'center' }}>
              <UserOutlined style={{ fontSize: '48px', color: '#d9d9d9', marginBottom: '16px' }} />
              <div style={{ color: '#999' }}>暂无学生数据</div>
              <div style={{ marginTop: '8px', color: '#ccc' }}>点击"添加学生"按钮开始添加学生资料</div>
            </div>
          )
        }}
      />

             <Modal
         title={isEditMode ? '编辑学生资料' : '添加学生资料'}
         open={isModalVisible}
         onOk={handleSubmit}
         onCancel={() => {
           setIsModalVisible(false)
           form.resetFields()
         }}
         width={800}
         okText="保存"
         cancelText="取消"
         destroyOnClose={true}
         maskClosable={false}
       >
                 <Form
           form={form}
           layout="vertical"
           initialValues={{
             name: '',
             parentName: '',
             phone: '',
             email: '',
             courseType: '一对一',
             subject: '数学',
             lessons: 1,
             rate: 80,
             paidAmount: 0,
             status: 'pending',
             reminderCount: 0,
             startDate: dayjs(),
             paymentDueDate: dayjs().add(30, 'day'),
             address: '',
             emergencyContact: '',
             emergencyPhone: '',
             hasPackage: false,
             packageType: 'none',
             usedLessons: 0,
             totalLessons: 0,
             packageExpiryDate: undefined,
             specialNotes: '',
             lastReminderDate: undefined
           }}
         >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="学生姓名"
                rules={[{ required: true, message: '请输入学生姓名' }]}
              >
                <Input prefix={<UserOutlined />} placeholder="请输入学生姓名" />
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
                rules={[{ required: true, message: '请输入联系电话' }]}
              >
                <Input prefix={<PhoneOutlined />} placeholder="请输入联系电话" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="email"
                label="邮箱地址"
              >
                <Input placeholder="请输入邮箱地址" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="courseType"
                label="课程类型"
                rules={[{ required: true, message: '请选择课程类型' }]}
              >
                <Select placeholder="请选择课程类型">
                  {courseTypes.map(type => (
                    <Option key={type} value={type}>{type}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="subject"
                label="科目"
                rules={[{ required: true, message: '请选择科目' }]}
              >
                <Select placeholder="请选择科目">
                  {subjects.map(subject => (
                    <Option key={subject} value={subject}>{subject}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="lessons"
                label="课时数量"
                rules={[{ required: true, message: '请输入课时数量' }]}
              >
                <InputNumber
                  min={1}
                  style={{ width: '100%' }}
                  placeholder="请输入课时数量"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="rate"
                label="单节课费用 (RM)"
                rules={[{ required: true, message: '请输入单节课费用' }]}
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  placeholder="请输入单节课费用"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="paidAmount"
                label="已收金额 (RM)"
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  placeholder="请输入已收金额"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="status"
                label="缴费状态"
                rules={[{ required: true, message: '请选择缴费状态' }]}
              >
                <Select placeholder="请选择缴费状态">
                  {statusOptions.map(option => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="startDate"
                label="开始日期"
                rules={[{ required: true, message: '请选择开始日期' }]}
              >
                <DatePicker style={{ width: '100%' }} placeholder="请选择开始日期" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="paymentDueDate"
                label="缴费截止日期"
                rules={[{ required: true, message: '请选择缴费截止日期' }]}
              >
                <DatePicker style={{ width: '100%' }} placeholder="请选择缴费截止日期" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="reminderCount"
                label="催收次数"
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  placeholder="请输入催收次数"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="emergencyContact"
                label="紧急联系人"
              >
                <Input placeholder="请输入紧急联系人姓名" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="emergencyPhone"
                label="紧急联系电话"
              >
                <Input placeholder="请输入紧急联系电话" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="address"
            label="地址"
          >
            <Input.TextArea rows={2} placeholder="请输入地址" />
          </Form.Item>

          <Form.Item
            name="hasPackage"
            label="是否有配套"
            valuePropName="checked"
          >
            <Checkbox>有配套</Checkbox>
          </Form.Item>

          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) => prevValues.hasPackage !== currentValues.hasPackage}
          >
            {({ getFieldValue }) => {
              const hasPackage = getFieldValue('hasPackage')
              return hasPackage ? (
                <Row gutter={16}>
                  <Col span={8}>
                    <Form.Item
                      name="packageType"
                      label="配套类型"
                      rules={[{ required: true, message: '请选择配套类型' }]}
                    >
                      <Select placeholder="请选择配套类型">
                        {packageTypes.map(type => (
                          <Option key={type.value} value={type.value}>
                            {type.label}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      name="usedLessons"
                      label="已使用课时"
                    >
                      <InputNumber
                        min={0}
                        style={{ width: '100%' }}
                        placeholder="已使用课时"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      name="totalLessons"
                      label="总课时"
                    >
                      <InputNumber
                        min={0}
                        style={{ width: '100%' }}
                        placeholder="总课时"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="packageExpiryDate"
                      label="配套到期日期"
                    >
                      <DatePicker style={{ width: '100%' }} placeholder="请选择到期日期" />
                    </Form.Item>
                  </Col>
                </Row>
              ) : null
            }}
          </Form.Item>

          <Form.Item
            name="specialNotes"
            label="特殊备注"
          >
            <Input.TextArea rows={3} placeholder="请输入特殊备注信息" />
          </Form.Item>

          <Form.Item
            name="lastReminderDate"
            label="最后催收日期"
          >
            <DatePicker style={{ width: '100%' }} placeholder="请选择最后催收日期" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  )
}

export default StudentDataManager

