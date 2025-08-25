import React, { useState } from 'react'
import { Upload, Card, Button, Progress, Table, message, Space, Tag } from 'antd'
import { InboxOutlined, FileExcelOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons'
import type { UploadProps, UploadFile } from 'antd/es/upload/interface'
import * as XLSX from 'xlsx'

const { Dragger } = Upload

interface StudentData {
  key: string
  name: string
  parentName: string
  phone: string
  courseType: string
  subject: string
  lessons: number
  rate: number
  total: number
  status: string
}

const ExcelUploader: React.FC = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [previewData, setPreviewData] = useState<StudentData[]>([])
  const [processingStatus, setProcessingStatus] = useState<string>('')

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    accept: '.xlsx,.xls',
    fileList,
    beforeUpload: (file) => {
      const isExcel = file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
                     file.type === 'application/vnd.ms-excel'
      if (!isExcel) {
        message.error('只能上传Excel文件！')
        return false
      }
      const isLt10M = file.size / 1024 / 1024 < 10
      if (!isLt10M) {
        message.error('文件大小不能超过10MB！')
        return false
      }
      return false // 阻止自动上传
    },
    onChange: (info) => {
      setFileList(info.fileList)
      if (info.file.status === 'removed') {
        setPreviewData([])
        setProcessingStatus('')
      }
    },
    onDrop: (e) => {
      console.log('Dropped files', e.dataTransfer.files)
    },
  }

  const handleFileProcess = async (file: File) => {
    setUploading(true)
    setUploadProgress(0)
    setProcessingStatus('正在识别学生信息... ⏳')

    try {
      // 模拟处理进度
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval)
            return 100
          }
          return prev + 20
        })
      }, 200)

      // 读取Excel文件
      const data = await readExcelFile(file)
      
      // 模拟处理过程
      await new Promise(resolve => setTimeout(resolve, 1000))
      setProcessingStatus('正在计算收费金额... ⏳')
      await new Promise(resolve => setTimeout(resolve, 1000))
      setProcessingStatus('正在处理配套信息... ⏳')
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setPreviewData(data)
      setProcessingStatus('数据处理完成！✅')
      message.success('文件处理成功！')
      
      clearInterval(progressInterval)
      setUploadProgress(100)
    } catch (error) {
      message.error('文件处理失败！')
      setProcessingStatus('')
    } finally {
      setUploading(false)
    }
  }

  const readExcelFile = (file: File): Promise<StudentData[]> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = e.target?.result
          const workbook = XLSX.read(data, { type: 'binary' })
          const sheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[sheetName]
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
          
          // 转换为表格数据格式
          const tableData: StudentData[] = jsonData.slice(1, 11).map((row: any, index: number) => ({
            key: index.toString(),
            name: row[0] || '未知',
            parentName: row[1] || '未知',
            phone: row[2] || '未知',
            courseType: row[3] || '未知',
            subject: row[4] || '未知',
            lessons: parseInt(row[5]) || 0,
            rate: parseFloat(row[6]) || 0,
            total: (parseInt(row[5]) || 0) * (parseFloat(row[6]) || 0),
            status: row[7] || '未缴费'
          }))
          
          resolve(tableData)
        } catch (error) {
          reject(error)
        }
      }
      reader.onerror = reject
      reader.readAsBinaryString(file)
    })
  }

  const handleUpload = () => {
    if (fileList.length === 0) {
      message.warning('请先选择文件！')
      return
    }
    const file = fileList[0].originFileObj
    if (file) {
      handleFileProcess(file)
    }
  }

  const handleConfirmImport = () => {
    message.success('数据导入成功！')
    // 这里可以调用API保存数据
  }

  const handleReupload = () => {
    setFileList([])
    setPreviewData([])
    setProcessingStatus('')
    setUploadProgress(0)
  }

  const columns = [
    {
      title: '学生姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '家长姓名',
      dataIndex: 'parentName',
      key: 'parentName',
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '课程类型',
      dataIndex: 'courseType',
      key: 'courseType',
      render: (text: string) => (
        <Tag color={text === '一对一' ? 'blue' : 'green'}>{text}</Tag>
      ),
    },
    {
      title: '科目',
      dataIndex: 'subject',
      key: 'subject',
    },
    {
      title: '课时',
      dataIndex: 'lessons',
      key: 'lessons',
    },
    {
      title: '单价(RM)',
      dataIndex: 'rate',
      key: 'rate',
    },
    {
      title: '小计(RM)',
      dataIndex: 'total',
      key: 'total',
      render: (value: number) => `RM ${value.toFixed(2)}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (text: string) => (
        <Tag color={text === '未缴费' ? 'red' : 'green'}>{text}</Tag>
      ),
    },
  ]

  return (
    <div style={{ marginBottom: '24px' }}>
      <Card title="Excel文件上传" style={{ marginBottom: '16px' }}>
        <Dragger {...uploadProps} style={{ marginBottom: '16px' }}>
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">拖拽Excel文件到此处或点击选择</p>
          <p className="ant-upload-hint">
            支持的文件格式：.xlsx, .xls (文件大小不超过10MB)
          </p>
        </Dragger>

        {fileList.length > 0 && (
          <Space style={{ marginBottom: '16px' }}>
            <Button 
              type="primary" 
              icon={<FileExcelOutlined />}
              onClick={handleUpload}
              loading={uploading}
            >
              开始处理
            </Button>
            <Button 
              icon={<CloseCircleOutlined />}
              onClick={handleReupload}
            >
              重新上传
            </Button>
          </Space>
        )}

        {uploading && (
          <div style={{ marginBottom: '16px' }}>
            <Progress percent={uploadProgress} status="active" />
            <div style={{ marginTop: '8px', color: '#1890ff' }}>
              {processingStatus}
            </div>
          </div>
        )}
      </Card>

      {previewData.length > 0 && (
        <Card title="数据预览" style={{ marginBottom: '16px' }}>
          <Table 
            columns={columns} 
            dataSource={previewData} 
            pagination={false}
            size="small"
            scroll={{ x: 800 }}
          />
          
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <Space>
              <Button 
                type="primary" 
                icon={<CheckCircleOutlined />}
                onClick={handleConfirmImport}
              >
                确认导入
              </Button>
              <Button 
                icon={<CloseCircleOutlined />}
                onClick={handleReupload}
              >
                重新上传
              </Button>
            </Space>
          </div>
        </Card>
      )}
    </div>
  )
}

export default ExcelUploader

