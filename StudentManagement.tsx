import React, { useState, useEffect } from 'react'
import { Card, Typography, Space, Button, message, Upload, Modal } from 'antd'
import { 
  PlusOutlined, 
  UploadOutlined, 
  DownloadOutlined,
  ReloadOutlined,
  FileExcelOutlined,
  MessageOutlined
} from '@ant-design/icons'
import StudentDataManager, { StudentData } from './StudentDataManager'
import * as XLSX from 'xlsx'
import dayjs from 'dayjs'

const { Title, Text } = Typography

const StudentManagement: React.FC = () => {
  const [students, setStudents] = useState<StudentData[]>([])
  const [isImportModalVisible, setIsImportModalVisible] = useState(false)

  // 从 localStorage 加载学生数据
  useEffect(() => {
    const savedStudents = localStorage.getItem('students')
    if (savedStudents) {
      try {
        setStudents(JSON.parse(savedStudents))
      } catch (error) {
        console.error('加载学生数据失败:', error)
        message.error('加载学生数据失败')
      }
    }
  }, [])

  // 保存学生数据到 localStorage
  const saveStudents = (newStudents: StudentData[]) => {
    setStudents(newStudents)
    localStorage.setItem('students', JSON.stringify(newStudents))
  }

  // 处理学生数据变化
  const handleStudentsChange = (newStudents: StudentData[]) => {
    saveStudents(newStudents)
  }

  // 一键导入催收任务
  const importToCollectionTasks = () => {
    // 筛选有余额需要催收的学生
    const studentsWithBalance = students.filter(student => student.balance > 0)
    
    if (studentsWithBalance.length === 0) {
      message.warning('没有需要催收的学生（所有学生都已缴费完成）')
      return
    }

    // 获取现有的催收任务
    const existingTasks = localStorage.getItem('collectionTasks')
    let currentTasks = []
    if (existingTasks) {
      try {
        currentTasks = JSON.parse(existingTasks)
      } catch (error) {
        console.error('加载现有催收任务失败:', error)
      }
    }

    // 为每个有余额的学生创建催收任务
    const newTasks = studentsWithBalance.map(student => {
      // 检查是否已存在该学生的催收任务
      const existingTask = currentTasks.find((task: any) => 
        task.studentName === student.name && task.phone === student.phone
      )

               if (existingTask) {
           // 如果任务已存在，更新金额和状态
           return {
             ...existingTask,
             amount: student.balance,
             status: 'pending',
             scheduledDate: dayjs().format('YYYY-MM-DD'),
             message: `For the following class ( start from ${dayjs().format('YYYY年M月')} )

Timetable :



The payment is charged in advance before the class starts.😄

Kindly bank in to the account :

6336732206
HO YIP LER
Public bank
RM ${student.balance}

Or 

Touchngo

Use the link below to pay:

https://payment.tngdigital.com.my/sc/bDLnHl3xkh

Total: RM ${student.balance}

您好，所以以上为接下来${dayjs().format('YYYY年M月')}需要缴付的学费呀。谢谢你`
           }
         } else {
           // 创建新的催收任务
           return {
             id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
             studentId: student.id,
             studentName: student.name,
             parentName: student.parentName,
             phone: student.phone,
             amount: student.balance,
             method: 'whatsapp',
             status: 'pending',
             message: `For the following class ( start from ${dayjs().format('YYYY年M月')} )

Timetable :



The payment is charged in advance before the class starts.😄

Kindly bank in to the account :

6336732206
HO YIP LER
Public bank
RM ${student.balance}

Or 

Touchngo

Use the link below to pay:

https://payment.tngdigital.com.my/sc/bDLnHl3xkh

Total: RM ${student.balance}

您好，所以以上为接下来${dayjs().format('YYYY年M月')}需要缴付的学费呀。谢谢你`,
             scheduledDate: dayjs().format('YYYY-MM-DD'),
             reminderCount: student.reminderCount || 0,
             notes: `自动从学生管理导入，科目：${student.subject}，课程类型：${student.courseType}`,
             priority: student.balance > 500 ? 'high' : student.balance > 200 ? 'medium' : 'low'
           }
         }
    })

    // 合并现有任务和新任务，去重
    const allTasks = [...currentTasks]
    newTasks.forEach(newTask => {
      const existingIndex = allTasks.findIndex((task: any) => 
        task.studentName === newTask.studentName && task.phone === newTask.phone
      )
      if (existingIndex >= 0) {
        allTasks[existingIndex] = newTask
      } else {
        allTasks.push(newTask)
      }
    })

    // 保存到localStorage
    localStorage.setItem('collectionTasks', JSON.stringify(allTasks))

    // 显示成功消息
    const newTaskCount = newTasks.filter(task => 
      !currentTasks.some((existingTask: any) => 
        existingTask.studentName === task.studentName && existingTask.phone === task.phone
      )
    ).length

    const updatedTaskCount = newTasks.filter(task => 
      currentTasks.some((existingTask: any) => 
        existingTask.studentName === task.studentName && existingTask.phone === task.phone
      )
    ).length

    let successMessage = `成功导入催收任务！`
    if (newTaskCount > 0) {
      successMessage += `\n新增任务：${newTaskCount}个`
    }
    if (updatedTaskCount > 0) {
      successMessage += `\n更新任务：${updatedTaskCount}个`
    }
    successMessage += `\n总计：${allTasks.length}个催收任务`

    Modal.success({
      title: '催收任务导入成功',
      content: (
        <div>
          <p>✅ {successMessage}</p>
          <p style={{ marginTop: '16px', fontSize: '14px', color: '#666' }}>
            您现在可以前往"催收管理"页面查看和管理这些催收任务了！
          </p>
        </div>
      ),
      okText: '前往催收管理',
      onOk: () => {
        // 这里可以添加导航到催收管理页面的逻辑
        // 由于是单页应用，用户需要手动点击导航
        message.info('请点击左侧菜单的"催收管理"查看导入的任务')
      }
    })
  }

  // 导出学生数据到 Excel
  const exportToExcel = () => {
    if (students.length === 0) {
      message.warning('没有学生数据可导出')
      return
    }

    const worksheet = XLSX.utils.json_to_sheet(students.map(student => ({
      '学生姓名': student.name,
      '家长姓名': student.parentName,
      '联系电话': student.phone,
      '邮箱': student.email || '',
      '课程类型': student.courseType,
      '科目': student.subject,
      '课时数量': student.lessons,
      '单节课费用': student.rate,
      '应收总额': student.totalAmount,
      '已收金额': student.paidAmount,
      '余额': student.balance,
      '缴费状态': student.status,
      '催收次数': student.reminderCount,
      '开始日期': student.startDate,
      '缴费截止日期': student.paymentDueDate,
      '地址': student.address || '',
      '紧急联系人': student.emergencyContact || '',
      '紧急联系电话': student.emergencyPhone || '',
      '配套类型': student.packageInfo?.type || '无',
      '已使用课时': student.packageInfo?.usedLessons || 0,
      '总课时': student.packageInfo?.totalLessons || 0,
      '配套到期日期': student.packageInfo?.expiryDate || '',
      '特殊备注': student.specialNotes?.join(', ') || '',
      '最后催收日期': student.lastReminderDate || ''
    })))

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, '学生资料')
    
    // 生成文件名
    const fileName = `业乐教育中心学生资料_${new Date().toISOString().split('T')[0]}.xlsx`
    
    // 下载文件
    XLSX.writeFile(workbook, fileName)
    message.success('学生资料已导出到Excel文件')
  }

  // 导入 Excel 文件
  const handleImportExcel = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: 'array' })
        const worksheet = workbook.Sheets[workbook.SheetNames[0]]
        const jsonData = XLSX.utils.sheet_to_json(worksheet)

        const importedStudents: StudentData[] = jsonData.map((row: any, index: number) => ({
          id: Date.now().toString() + index,
          name: row['学生姓名'] || row['姓名'] || `学生${index + 1}`,
          parentName: row['家长姓名'] || row['家长'] || '',
          phone: row['联系电话'] || row['电话'] || '',
          email: row['邮箱'] || '',
          courseType: row['课程类型'] || '一对一',
          subject: row['科目'] || '',
          lessons: Number(row['课时数量']) || 0,
          rate: Number(row['单节课费用']) || 0,
          totalAmount: Number(row['应收总额']) || 0,
          paidAmount: Number(row['已收金额']) || 0,
          balance: Number(row['余额']) || 0,
          status: row['缴费状态'] || 'pending',
          reminderCount: Number(row['催收次数']) || 0,
          startDate: row['开始日期'] || new Date().toISOString().split('T')[0],
          paymentDueDate: row['缴费截止日期'] || new Date().toISOString().split('T')[0],
          address: row['地址'] || '',
          emergencyContact: row['紧急联系人'] || '',
          emergencyPhone: row['紧急联系电话'] || '',
          packageInfo: row['配套类型'] && row['配套类型'] !== '无' ? {
            type: row['配套类型'] === '新配套' ? 'new' : 'old',
            usedLessons: Number(row['已使用课时']) || 0,
            totalLessons: Number(row['总课时']) || 0,
            expiryDate: row['配套到期日期'] || ''
          } : undefined,
          specialNotes: row['特殊备注'] ? [row['特殊备注']] : [],
          lastReminderDate: row['最后催收日期'] || undefined
        }))

        // 验证数据
        const validStudents = importedStudents.filter(student => 
          student.name && student.parentName && student.phone
        )

        if (validStudents.length === 0) {
          message.error('Excel文件中没有找到有效的学生数据')
          return
        }

        // 合并现有数据和新数据
        const existingNames = students.map(s => s.name.toLowerCase())
        const newStudents = validStudents.filter(student => 
          !existingNames.includes(student.name.toLowerCase())
        )
        const duplicateStudents = validStudents.filter(student => 
          existingNames.includes(student.name.toLowerCase())
        )

        if (duplicateStudents.length > 0) {
          Modal.confirm({
            title: '发现重复学生',
            content: `发现 ${duplicateStudents.length} 个重复的学生姓名，是否要覆盖现有数据？`,
            onOk: () => {
              const updatedStudents = [...students.filter(s => 
                !duplicateStudents.some(ds => ds.name.toLowerCase() === s.name.toLowerCase())
              ), ...validStudents]
              saveStudents(updatedStudents)
              message.success(`成功导入 ${validStudents.length} 个学生资料`)
            },
            onCancel: () => {
              const updatedStudents = [...students, ...newStudents]
              saveStudents(updatedStudents)
              message.success(`成功导入 ${newStudents.length} 个新学生资料`)
            }
          })
        } else {
          const updatedStudents = [...students, ...newStudents]
          saveStudents(updatedStudents)
          message.success(`成功导入 ${newStudents.length} 个学生资料`)
        }

        setIsImportModalVisible(false)
      } catch (error) {
        console.error('导入Excel失败:', error)
        message.error('导入Excel文件失败，请检查文件格式')
      }
    }
    reader.readAsArrayBuffer(file)
    return false // 阻止自动上传
  }

  // 清空所有学生数据
  const clearAllStudents = () => {
    Modal.confirm({
      title: '确认清空',
      content: '确定要清空所有学生资料吗？此操作不可恢复！',
      okText: '确定',
      cancelText: '取消',
      okType: 'danger',
      onOk: () => {
        setStudents([])
        localStorage.removeItem('students')
        message.success('所有学生资料已清空')
      }
    })
  }

  // 计算需要催收的学生数量
  const studentsNeedingCollection = students.filter(student => student.balance > 0).length
  const totalBalance = students.reduce((sum, s) => sum + s.balance, 0)

  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <Title level={2} style={{ margin: 0 }}>学生资料管理</Title>
            <Text type="secondary">管理业乐教育中心的所有学生资料和缴费信息</Text>
          </div>
          <Space>
            <Button 
              type="primary"
              icon={<MessageOutlined />} 
              onClick={importToCollectionTasks}
              disabled={studentsNeedingCollection === 0}
              style={{ background: '#52c41a', borderColor: '#52c41a' }}
            >
              一键导入催收任务
            </Button>
            <Button 
              icon={<UploadOutlined />} 
              onClick={() => setIsImportModalVisible(true)}
            >
              导入Excel
            </Button>
            <Button 
              icon={<DownloadOutlined />} 
              onClick={exportToExcel}
              disabled={students.length === 0}
            >
              导出Excel
            </Button>
            <Button 
              icon={<ReloadOutlined />} 
              onClick={() => window.location.reload()}
            >
              刷新页面
            </Button>
            <Button 
              danger 
              onClick={clearAllStudents}
              disabled={students.length === 0}
            >
              清空所有
            </Button>
          </Space>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <Text strong>当前共有 {students.length} 个学生</Text>
          {students.length > 0 && (
            <>
              <Text type="secondary" style={{ marginLeft: '16px' }}>
                应收总额: RM {totalBalance.toFixed(2)}
              </Text>
              {studentsNeedingCollection > 0 && (
                <Text type="danger" style={{ marginLeft: '16px' }}>
                  待催收: {studentsNeedingCollection} 人 (RM {totalBalance.toFixed(2)})
                </Text>
              )}
            </>
          )}
        </div>

        <StudentDataManager 
          students={students}
          onStudentsChange={handleStudentsChange}
        />
      </Card>

      {/* 导入Excel模态框 */}
      <Modal
        title="导入Excel文件"
        open={isImportModalVisible}
        onCancel={() => setIsImportModalVisible(false)}
        footer={null}
        width={500}
      >
        <div style={{ textAlign: 'center', padding: '24px' }}>
          <FileExcelOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
          <p>请选择包含学生资料的Excel文件</p>
          <p style={{ fontSize: '12px', color: '#999' }}>
            支持的文件格式: .xlsx, .xls<br />
            请确保Excel文件包含必要的列：学生姓名、家长姓名、联系电话等
          </p>
          <Upload.Dragger
            name="file"
            accept=".xlsx,.xls"
            beforeUpload={handleImportExcel}
            showUploadList={false}
            style={{ marginTop: '16px' }}
          >
            <p className="ant-upload-drag-icon">
              <UploadOutlined />
            </p>
            <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            <p className="ant-upload-hint">
              支持单个或批量上传，严禁上传公司数据或其他敏感文件
            </p>
          </Upload.Dragger>
        </div>
      </Modal>
    </div>
  )
}

export default StudentManagement


