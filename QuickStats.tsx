import React from 'react'
import { Row, Col, Card, Statistic, Progress, Badge } from 'antd'
import { 
  TeamOutlined, 
  DollarOutlined, 
  BarChartOutlined, 
  ExclamationCircleOutlined 
} from '@ant-design/icons'

interface QuickStatsProps {
  totalStudents?: number
  totalReceivables?: number
  collectionProgress?: number
  overdueCount?: number
}

const QuickStats: React.FC<QuickStatsProps> = ({
  totalStudents = 0,
  totalReceivables = 0,
  collectionProgress = 0,
  overdueCount = 0
}) => {
  return (
    <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
      {/* 总学生数 */}
      <Col xs={24} sm={12} lg={6}>
        <Card 
          hoverable 
          style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white'
          }}
        >
          <Statistic
            title={
              <span style={{ color: 'white', fontSize: '14px' }}>
                本月活跃学生
              </span>
            }
            value={totalStudents}
            prefix={<TeamOutlined style={{ color: 'white' }} />}
            valueStyle={{ color: 'white', fontSize: '32px', fontWeight: 'bold' }}
          />
        </Card>
      </Col>

      {/* 应收总额 */}
      <Col xs={24} sm={12} lg={6}>
        <Card 
          hoverable 
          style={{ 
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white'
          }}
        >
          <Statistic
            title={
              <span style={{ color: 'white', fontSize: '14px' }}>
                待收取学费
              </span>
            }
            value={totalReceivables}
            prefix={<DollarOutlined style={{ color: 'white' }} />}
            suffix="RM"
            valueStyle={{ color: 'white', fontSize: '32px', fontWeight: 'bold' }}
          />
        </Card>
      </Col>

      {/* 催收进度 */}
      <Col xs={24} sm={12} lg={6}>
        <Card 
          hoverable 
          style={{ 
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            color: 'white'
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <Progress
              type="circle"
              percent={collectionProgress}
              size={80}
              strokeColor="white"
              trailColor="rgba(255,255,255,0.3)"
              format={(percent) => (
                <div style={{ color: 'white' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                    {percent}%
                  </div>
                  <div style={{ fontSize: '12px' }}>已收/总数</div>
                </div>
              )}
            />
            <div style={{ marginTop: '8px', color: 'white', fontSize: '14px' }}>
              催收进度
            </div>
          </div>
        </Card>
      </Col>

      {/* 紧急提醒 */}
      <Col xs={24} sm={12} lg={6}>
        <Card 
          hoverable 
          style={{ 
            background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            color: 'white'
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <Badge count={overdueCount} size="small" style={{ backgroundColor: '#ff4d4f' }}>
              <ExclamationCircleOutlined 
                style={{ 
                  fontSize: '48px', 
                  color: 'white',
                  animation: 'pulse 2s infinite'
                }} 
              />
            </Badge>
            <div style={{ marginTop: '8px', color: 'white', fontSize: '14px' }}>
              超期未缴费
            </div>
            <div style={{ color: 'white', fontSize: '12px', marginTop: '4px' }}>
              需要立即处理
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  )
}

export default QuickStats

