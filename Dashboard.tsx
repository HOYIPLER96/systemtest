import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Typography, Space, Divider, Alert, Button } from 'antd'
import { 
  DashboardOutlined, 
  UserOutlined, 
  DollarOutlined, 
  ExclamationCircleOutlined,
  UploadOutlined,
  FilterOutlined,
  ThunderboltOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import QuickStats from './QuickStats'
import ExcelUploader from './ExcelUploader'
import SmartFilters from './SmartFilters'
import BatchOperations from './BatchOperations'
import { StudentData } from './StudentDataManager'

const { Title, Text } = Typography

const Dashboard: React.FC = () => {
  const [showDataImport, setShowDataImport] = useState(false)
  const [students, setStudents] = useState<StudentData[]>([])
  const navigate = useNavigate()

  // 从localStorage加载学生数据
  useEffect(() => {
    const savedStudents = localStorage.getItem('students')
    if (savedStudents) {
      try {
        setStudents(JSON.parse(savedStudents))
      } catch (error) {
        console.error('加载学生数据失败:', error)
      }
    }
  }, [])

  // 计算统计数据
  const totalStudents = students.length
  const totalReceivables = students.reduce((sum, s) => sum + s.balance, 0)
  const collectionProgress = students.length > 0 
    ? Math.round((students.filter(s => s.status === 'completed').length / students.length) * 100)
    : 0
  const overdueCount = students.filter(s => s.status === 'overdue').length

  return (
    <div>
      {/* 快速统计面板 */}
      <QuickStats 
        totalStudents={totalStudents}
        totalReceivables={totalReceivables}
        collectionProgress={collectionProgress}
        overdueCount={overdueCount}
      />

      {/* 主要功能区域 */}
      <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
        {/* 数据导入区域 */}
        <Col xs={24} lg={12}>
          <Card 
            title="数据导入与同步" 
            extra={
              <Button 
                type="text" 
                onClick={() => setShowDataImport(!showDataImport)}
              >
                {showDataImport ? '隐藏' : '显示'}
              </Button>
            }
          >
            {showDataImport ? (
              <ExcelUploader />
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <UploadOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
                <p>点击上方按钮开始导入学生数据</p>
                <Button 
                  type="primary" 
                  onClick={() => setShowDataImport(true)}
                >
                  开始导入
                </Button>
              </div>
            )}
          </Card>
        </Col>

        {/* 学生管理快捷入口 */}
        <Col xs={24} lg={12}>
          <Card 
            title="学生资料管理" 
            extra={
              <Button 
                type="primary" 
                icon={<UserOutlined />}
                onClick={() => navigate('/student-management')}
              >
                进入管理
              </Button>
            }
          >
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <UserOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
              <Title level={4}>管理学生资料</Title>
              <Text type="secondary">
                添加、编辑、删除学生信息<br />
                管理缴费状态和催收记录
              </Text>
              <div style={{ marginTop: '24px' }}>
                <Space>
                  <Button 
                    type="primary" 
                    icon={<UserOutlined />}
                    onClick={() => navigate('/student-management')}
                  >
                    学生管理
                  </Button>
                  <Button 
                    icon={<DollarOutlined />}
                    onClick={() => navigate('/fee-collection')}
                  >
                    催收管理
                  </Button>
                </Space>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 智能筛选与搜索 */}
      <Card title="智能筛选与搜索" style={{ marginTop: '24px' }}>
        <SmartFilters />
      </Card>

      {/* 批量操作面板 */}
      <Card title="批量操作" style={{ marginTop: '24px' }}>
        <BatchOperations 
          selectedStudents={[]}
          totalStudents={students.length}
        />
      </Card>

      {/* 学生列表区域 - 显示实际数据 */}
      <Card title="学生信息概览" style={{ marginTop: '24px' }}>
        {students.length > 0 ? (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <Text strong>当前共有 {students.length} 个学生</Text>
              <Text type="secondary" style={{ marginLeft: '16px' }}>
                应收总额: RM {totalReceivables.toFixed(2)}
              </Text>
            </div>
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <Text>学生数据已加载，请访问"学生管理"页面查看详细信息</Text>
              <div style={{ marginTop: '16px' }}>
                <Button 
                  type="primary" 
                  onClick={() => navigate('/student-management')}
                >
                  查看学生管理
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <Alert
              message="暂无学生数据"
              description="请点击上方按钮导入学生数据。"
              type="info"
              showIcon
            />
            <div style={{ marginTop: '24px' }}>
              <Space>
                <Button 
                  type="primary" 
                  onClick={() => navigate('/student-management')}
                >
                  添加学生
                </Button>
                <Button 
                  onClick={() => setShowDataImport(true)}
                >
                  导入数据
                </Button>
                <Button 
                  onClick={() => navigate('/data-import')}
                >
                  数据导入页面
                </Button>
              </Space>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default Dashboard

