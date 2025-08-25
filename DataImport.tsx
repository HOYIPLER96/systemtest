import React, { useState } from 'react'
import { Card, Typography, Upload, Button, Space, message, Table, Tag, Alert, Divider } from 'antd'
import { 
  UploadOutlined, 
  DownloadOutlined, 
  FileExcelOutlined,
  UserOutlined,
  DollarOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons'
import * as XLSX from 'xlsx'
import { StudentData } from './StudentDataManager'

const { Title, Text } = Typography

const DataImport: React.FC = () => {
  const [importedData, setImportedData] = useState<StudentData[]>([])
  const [isDataLoaded, setIsDataLoaded] = useState(false)

  // 示例学生数据 - 业乐教育中心
  const sampleStudents: StudentData[] = [
    {
      id: '1',
      name: '张小明',
      parentName: '张先生',
      phone: '012-3456789',
      email: 'zhang@email.com',
      courseType: '一对一',
      subject: '数学',
      lessons: 12,
      rate: 80,
      totalAmount: 960,
      paidAmount: 0,
      balance: 960,
      status: 'pending',
      reminderCount: 0,
      startDate: '2024-01-01',
      paymentDueDate: '2024-01-31',
      address: '吉隆坡市中心',
      emergencyContact: '张太太',
      emergencyPhone: '012-3456790',
      packageInfo: {
        type: 'new',
        usedLessons: 8,
        totalLessons: 20,
        expiryDate: '2024-02-15'
      },
      specialNotes: ['系统教材更新'],
      lastReminderDate: undefined
    },
    {
      id: '2',
      name: '李小红',
      parentName: '李女士',
      phone: '012-3456791',
      email: 'li@email.com',
      courseType: '小班制',
      subject: '英语',
      lessons: 8,
      rate: 60,
      totalAmount: 480,
      paidAmount: 240,
      balance: 240,
      status: 'partial',
      reminderCount: 1,
      startDate: '2024-01-05',
      paymentDueDate: '2024-02-05',
      address: '八打灵再也',
      emergencyContact: '李先生',
      emergencyPhone: '012-3456792',
      packageInfo: undefined,
      specialNotes: [],
      lastReminderDate: '2024-01-22'
    },
    {
      id: '3',
      name: '王小华',
      parentName: '王先生',
      phone: '012-3456793',
      email: 'wang@email.com',
      courseType: '一对一',
      subject: '华文',
      lessons: 10,
      rate: 75,
      totalAmount: 750,
      paidAmount: 750,
      balance: 0,
      status: 'completed',
      reminderCount: 0,
      startDate: '2024-01-10',
      paymentDueDate: '2024-02-10',
      address: '梳邦再也',
      emergencyContact: '王太太',
      emergencyPhone: '012-3456794',
      packageInfo: {
        type: 'old',
        usedLessons: 15,
        totalLessons: 25,
        expiryDate: '2024-01-30'
      },
      specialNotes: ['公假扣除2节'],
      lastReminderDate: '2024-01-15'
    }
  ]

  // 处理Excel文件导入
  const handleImportExcel = (file: File) => {
    console.log('开始导入文件:', file.name, '文件大小:', file.size, '文件类型:', file.type)
    
    // 检查文件类型
    if (!file.name.match(/\.(xlsx|xls)$/i)) {
      message.error('请选择Excel文件格式 (.xlsx 或 .xls)')
      return false
    }
    
    // 检查文件大小 (限制为10MB)
    if (file.size > 10 * 1024 * 1024) {
      message.error('文件大小不能超过10MB')
      return false
    }
    
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        console.log('文件读取成功，数据长度:', data.length)
        
        const workbook = XLSX.read(data, { type: 'array' })
        console.log('Excel解析成功，工作表数量:', workbook.SheetNames.length)
        console.log('工作表名称:', workbook.SheetNames)
        
        // 读取所有工作表的数据
        let allStudents: StudentData[] = []
        let totalRows = 0
        
        workbook.SheetNames.forEach((sheetName, sheetIndex) => {
          console.log(`正在处理第${sheetIndex + 1}个工作表: ${sheetName}`)
          
          const worksheet = workbook.Sheets[sheetName]
          const jsonData = XLSX.utils.sheet_to_json(worksheet)
          
          console.log(`工作表 ${sheetName} 包含 ${jsonData.length} 行数据`)
          
          if (jsonData.length === 0) {
            console.log(`工作表 ${sheetName} 没有数据，跳过`)
            return
          }

          // 检查必需的列名
          const firstRow = jsonData[0] as any
          const requiredColumns = ['学生姓名', '应收金额']
          const missingColumns = requiredColumns.filter(col => !firstRow[col])
          
          if (missingColumns.length > 0) {
            console.warn(`工作表 ${sheetName} 缺少必需的列: ${missingColumns.join(', ')}`)
            console.log(`工作表 ${sheetName} 可用的列:`, Object.keys(firstRow))
            return
          }

          // 处理当前工作表的数据
          const sheetStudents: StudentData[] = jsonData.map((row: any, index: number) => {
            console.log(`处理工作表 ${sheetName} 第${index + 1}行数据:`, row)
            
            const student: StudentData = {
              id: `${Date.now()}_${sheetIndex}_${index}`,
              name: row['学生姓名'] || `学生${sheetIndex + 1}_${index + 1}`,
              parentName: '', // 您的模板中没有家长姓名，设为空
              phone: '', // 您的模板中没有联系电话，设为空
              email: '', // 您的模板中没有邮箱，设为空
              courseType: '一对一', // 默认值
              subject: '待定', // 默认值
              lessons: 0, // 默认值
              rate: 0, // 默认值
              totalAmount: Number(row['应收金额']) || 0,
              paidAmount: Number(row['收款金额']) || 0,
              balance: (Number(row['应收金额']) || 0) - (Number(row['收款金额']) || 0),
              status: getPaymentStatus(row['收款状态']),
              reminderCount: getReminderCount(row),
              startDate: new Date().toISOString().split('T')[0], // 默认今天
              paymentDueDate: new Date().toISOString().split('T')[0], // 默认今天
              address: '', // 默认值
              emergencyContact: '', // 默认值
              emergencyPhone: '', // 默认值
              packageInfo: undefined, // 默认值
              specialNotes: row['催缴备注'] ? [row['催缴备注']] : [],
              lastReminderDate: getLastReminderDate(row)
            }
            
            console.log(`工作表 ${sheetName} 第${index + 1}行处理完成:`, student)
            return student
          })

          allStudents = [...allStudents, ...sheetStudents]
          totalRows += jsonData.length
          
          console.log(`工作表 ${sheetName} 处理完成，添加了 ${sheetStudents.length} 个学生`)
        })

        console.log('所有工作表处理完成，总共导入学生数:', allStudents.length)
        console.log('所有学生数据:', allStudents)

        if (allStudents.length === 0) {
          message.error('所有工作表中都没有找到有效数据，请检查文件格式')
          return
        }

        setImportedData(allStudents)
        setIsDataLoaded(true)
        message.success(`成功导入 ${allStudents.length} 个学生资料（来自 ${workbook.SheetNames.length} 个工作表）`)
        
      } catch (error) {
        console.error('导入Excel失败，详细错误:', error)
        message.error(`导入Excel文件失败: ${error instanceof Error ? error.message : '未知错误'}`)
        
        // 显示更详细的错误信息
        if (error instanceof Error) {
          console.error('错误堆栈:', error.stack)
        }
      }
    }
    
    reader.onerror = (error) => {
      console.error('文件读取失败:', error)
      message.error('文件读取失败，请检查文件是否损坏')
    }
    
    reader.readAsArrayBuffer(file)
    return false
  }

  // 根据收款状态获取系统状态
  const getPaymentStatus = (status: string): 'pending' | 'overdue' | 'partial' | 'completed' | 'first-reminder' => {
    if (!status) return 'pending'
    
    const statusMap: { [key: string]: 'pending' | 'overdue' | 'partial' | 'completed' | 'first-reminder' } = {
      '已收款': 'completed',
      '部分收款': 'partial',
      '未收款': 'pending',
      '逾期': 'overdue'
    }
    
    return statusMap[status] || 'pending'
  }

  // 根据催缴记录计算催缴次数
  const getReminderCount = (row: any): number => {
    let count = 0
    if (row['第一次催缴日期']) count++
    if (row['第二次催缴日期']) count++
    return count
  }

  // 获取最后催缴日期
  const getLastReminderDate = (row: any): string | undefined => {
    if (row['第二次催缴日期']) return row['第二次催缴日期']
    if (row['第一次催缴日期']) return row['第一次催缴日期']
    return undefined
  }

  // 下载Excel模板
  const downloadTemplate = () => {
    const templateData = [
      {
        '学生姓名': '张小明',
        '应收金额': 960,
        '第一次催缴日期': '2024-01-15',
        '第一次催缴方式': 'WhatsApp',
        '家长回应': '本周内付款',
        '第二次催缴日期': '2024-01-22',
        '第二次催缴方式': '电话',
        '收款日期': '2024-01-25',
        '收款金额': 960,
        '收款状态': '已收款',
        '催缴备注': '家长积极配合，按时付款'
      },
      {
        '学生姓名': '李小红',
        '应收金额': 480,
        '第一次催缴日期': '2024-01-18',
        '第一次催缴方式': 'WhatsApp',
        '家长回应': '需要分期付款',
        '第二次催缴日期': '',
        '第二次催缴方式': '',
        '收款日期': '2024-01-20',
        '收款金额': 240,
        '收款状态': '部分收款',
        '催缴备注': '家长要求分期，已收一半'
      }
    ]
    
    const ws = XLSX.utils.json_to_sheet(templateData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, '催缴管理模板')
    
    XLSX.writeFile(wb, '业乐教育中心催缴管理模板.xlsx')
    message.success('Excel模板已下载，请按照模板格式填写数据')
  }

  // 加载示例数据
  const loadSampleData = () => {
    setImportedData(sampleStudents)
    setIsDataLoaded(true)
    message.success('已加载示例学生数据')
  }

  // 清空数据
  const clearData = () => {
    setImportedData([])
    setIsDataLoaded(false)
    message.success('数据已清空')
  }

  // 保存数据到localStorage
  const saveToSystem = () => {
    localStorage.setItem('students', JSON.stringify(importedData))
    message.success('学生资料已保存到系统！现在可以访问"学生管理"页面查看')
  }

  // 表格列定义
  const columns = [
    {
      title: '学生姓名',
      dataIndex: 'name',
      key: 'name',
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
      title: '应收总额',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (value: number) => <Text strong style={{ color: '#cf1322' }}>RM {value}</Text>
    },
    {
      title: '已收金额',
      dataIndex: 'paidAmount',
      key: 'paidAmount',
      render: (value: number) => <Text style={{ color: '#3f8600' }}>RM {value}</Text>
    },
    {
      title: '余额',
      dataIndex: 'balance',
      key: 'balance',
      render: (value: number) => <Text style={{ color: '#fa8c16' }}>RM {value}</Text>
    },
    {
      title: '缴费状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusColors = {
          'pending': 'orange',
          'partial': 'blue',
          'completed': 'green',
          'overdue': 'red',
          'first-reminder': 'yellow'
        }
        const statusLabels = {
          'pending': '待缴费',
          'partial': '部分收款',
          'completed': '已收完',
          'overdue': '逾期未缴',
          'first-reminder': '首次提醒'
        }
        return (
          <Tag color={statusColors[status as keyof typeof statusColors] || 'default'}>
            {statusLabels[status as keyof typeof statusLabels] || status}
          </Tag>
        )
      }
    }
  ]

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <div style={{ marginBottom: '24px' }}>
          <Title level={2}>催缴管理数据导入</Title>
          <Text type="secondary">导入业乐教育中心的催缴管理数据，支持Excel文件和示例数据</Text>
        </div>

        {/* 操作按钮区域 */}
        <Space size="large" style={{ marginBottom: '24px' }}>
          <Upload
            name="file"
            accept=".xlsx,.xls"
            beforeUpload={handleImportExcel}
            showUploadList={false}
          >
            <Button icon={<UploadOutlined />} type="primary" size="large">
              导入Excel文件
            </Button>
          </Upload>

          <Button 
            icon={<DownloadOutlined />} 
            size="large"
            onClick={downloadTemplate}
          >
            下载Excel模板
          </Button>

          <Button 
            icon={<UserOutlined />} 
            size="large"
            onClick={loadSampleData}
          >
            加载示例数据
          </Button>

          <Button 
            icon={<UserOutlined />} 
            size="large"
            onClick={saveToSystem}
            disabled={!isDataLoaded}
            type="primary"
          >
            保存到系统
          </Button>

          <Button 
            size="large"
            onClick={clearData}
            disabled={!isDataLoaded}
          >
            清空数据
          </Button>
        </Space>

        {/* 说明信息 */}
        <Alert
          message="数据导入说明"
          description={
            <div>
              <p><strong>支持的文件格式：</strong>.xlsx, .xls</p>
              <p><strong>必需列名：</strong>学生姓名、应收金额</p>
              <p><strong>完整列名：</strong>学生姓名、应收金额、第一次催缴日期、第一次催缴方式、家长回应、第二次催缴日期、第二次催缴方式、收款日期、收款金额、收款状态、催缴备注</p>
              <p><strong>多工作表支持：</strong>系统会自动读取Excel文件中的所有工作表（包括第6页），每个工作表的数据都会被导入</p>
              <p><strong>注意：</strong>导入数据后，请点击"保存到系统"按钮将数据保存到系统中</p>
              <p><strong>如果导入失败：</strong>请先下载Excel模板，按照模板格式填写数据，或查看浏览器控制台的错误信息</p>
            </div>
          }
          type="info"
          showIcon
          style={{ marginBottom: '24px' }}
        />

        {/* 调试信息区域 */}
        <Alert
          message="导入调试信息"
          description={
            <div>
              <p><strong>导入步骤：</strong></p>
              <ol>
                <li>下载Excel模板，按照模板格式填写催缴管理数据</li>
                <li>点击"导入Excel文件"按钮，选择填写好的Excel文件</li>
                <li>系统会自动验证文件格式和必需列名</li>
                <li>系统会读取所有工作表（包括第6页）的数据</li>
                <li>导入成功后，点击"保存到系统"将数据保存到系统中</li>
              </ol>
              <p><strong>常见问题：</strong></p>
              <ul>
                <li>确保Excel文件第一行包含列标题</li>
                <li>列名必须完全匹配（包括空格和标点符号）</li>
                <li>日期格式建议使用 YYYY-MM-DD 格式</li>
                <li>数字字段不要包含货币符号或千分位分隔符</li>
                <li>收款状态建议使用：已收款、部分收款、未收款、逾期</li>
                <li>如果第6页数据没有导入，请检查列名是否匹配</li>
              </ul>
              <p><strong>调试方法：</strong>按F12打开浏览器控制台，查看导入过程中的详细日志信息</p>
            </div>
          }
          type="warning"
          showIcon
          style={{ marginBottom: '24px' }}
        />

        {/* 数据预览 */}
        {isDataLoaded && (
          <div>
            <Divider orientation="left">数据预览</Divider>
            <div style={{ marginBottom: '16px' }}>
              <Text strong>共导入 {importedData.length} 个学生</Text>
              <Text type="secondary" style={{ marginLeft: '16px' }}>
                应收总额: RM {importedData.reduce((sum, s) => sum + s.balance, 0).toFixed(2)}
              </Text>
            </div>
            <Table
              columns={columns}
              dataSource={importedData}
              rowKey="id"
              pagination={{ pageSize: 10 }}
              scroll={{ x: 1000 }}
              size="small"
            />
          </div>
        )}

        {/* 示例数据说明 */}
        {!isDataLoaded && (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <FileExcelOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
            <Title level={4}>开始导入学生数据</Title>
            <Text type="secondary">
              您可以：<br />
              1. 上传Excel文件导入您的学生资料<br />
              2. 点击"加载示例数据"查看系统功能演示<br />
              3. 导入完成后点击"保存到系统"将数据保存到系统中
            </Text>
          </div>
        )}
      </Card>
    </div>
  )
}

export default DataImport


