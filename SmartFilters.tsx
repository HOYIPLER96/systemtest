import React, { useState } from 'react'
import { Card, Row, Col, Select, Slider, Checkbox, Input, Space, Button, Tag } from 'antd'
import { SearchOutlined, FilterOutlined, ClearOutlined } from '@ant-design/icons'

const { Search } = Input
const { Option } = Select

interface FilterState {
  paymentStatus: string
  courseType: string
  amountRange: [number, number]
  reminderCount: string
  specialCases: string[]
  searchText: string
}

const SmartFilters: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    paymentStatus: 'all',
    courseType: 'all',
    amountRange: [0, 1000],
    reminderCount: 'all',
    specialCases: [],
    searchText: '',
  })

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleClearFilters = () => {
    setFilters({
      paymentStatus: 'all',
      courseType: 'all',
      amountRange: [0, 1000],
      reminderCount: 'all',
      specialCases: [],
      searchText: '',
    })
  }

  const handleSearch = (value: string) => {
    handleFilterChange('searchText', value)
  }

  return (
    <Card title="智能筛选与搜索" style={{ marginBottom: '24px' }}>
      <Row gutter={[16, 16]}>
        {/* 缴费状态筛选 */}
        <Col xs={24} sm={12} lg={6}>
          <div>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>缴费状态</div>
            <Select
              value={filters.paymentStatus}
              onChange={(value) => handleFilterChange('paymentStatus', value)}
              style={{ width: '100%' }}
              placeholder="选择缴费状态"
            >
              <Option value="all">全部 (0)</Option>
              <Option value="unpaid">未缴费 (0)</Option>
              <Option value="partial">部分缴费 (0)</Option>
              <Option value="completed">已完成 (0)</Option>
            </Select>
          </div>
        </Col>

        {/* 课程类型筛选 */}
        <Col xs={24} sm={12} lg={6}>
          <div>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>课程类型</div>
            <Select
              value={filters.courseType}
              onChange={(value) => handleFilterChange('courseType', value)}
              style={{ width: '100%' }}
              placeholder="选择课程类型"
            >
              <Option value="all">全部 (0)</Option>
              <Option value="one-on-one">一对一 (0)</Option>
              <Option value="small-group">小班制 (0)</Option>
            </Select>
          </div>
        </Col>

        {/* 金额范围筛选 */}
        <Col xs={24} sm={12} lg={6}>
          <div>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>
              金额范围: RM {filters.amountRange[0]} - RM {filters.amountRange[1]}
            </div>
            <Slider
              range
              min={0}
              max={1000}
              value={filters.amountRange}
              onChange={(value) => handleFilterChange('amountRange', value)}
              tipFormatter={(value) => `RM ${value}`}
            />
          </div>
        </Col>

        {/* 催收次数筛选 */}
        <Col xs={24} sm={12} lg={6}>
          <div>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>催收次数</div>
            <Select
              value={filters.reminderCount}
              onChange={(value) => handleFilterChange('reminderCount', value)}
              style={{ width: '100%' }}
              placeholder="选择催收次数"
            >
              <Option value="all">全部 (156)</Option>
              <Option value="none">未催收 (45)</Option>
              <Option value="once">1次 (67)</Option>
              <Option value="twice">2次 (34)</Option>
              <Option value="more">3次以上 (10)</Option>
            </Select>
          </div>
        </Col>

        {/* 特殊情况筛选 */}
        <Col xs={24} sm={12} lg={6}>
          <div>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>特殊情况</div>
            <Checkbox.Group
              value={filters.specialCases}
              onChange={(value) => handleFilterChange('specialCases', value)}
            >
              <Space direction="vertical">
                <Checkbox value="package">有配套 (23)</Checkbox>
                <Checkbox value="notes">有特殊备注 (12)</Checkbox>
                <Checkbox value="textbook">系统教材更新 (8)</Checkbox>
              </Space>
            </Checkbox.Group>
          </div>
        </Col>

        {/* 高级搜索 */}
        <Col xs={24} sm={12} lg={6}>
          <div>
            <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>高级搜索</div>
            <Search
              placeholder="学生姓名、家长姓名、电话号码"
              value={filters.searchText}
              onChange={(e) => handleFilterChange('searchText', e.target.value)}
              onSearch={handleSearch}
              enterButton={<SearchOutlined />}
              style={{ width: '100%' }}
            />
          </div>
        </Col>

        {/* 操作按钮 */}
        <Col xs={24}>
          <Space>
            <Button 
              type="primary" 
              icon={<FilterOutlined />}
              onClick={() => console.log('应用筛选', filters)}
            >
              应用筛选
            </Button>
            <Button 
              icon={<ClearOutlined />}
              onClick={handleClearFilters}
            >
              清除筛选
            </Button>
          </Space>
        </Col>
      </Row>

      {/* 当前筛选条件显示 */}
      {(filters.paymentStatus !== 'all' || 
        filters.courseType !== 'all' || 
        filters.reminderCount !== 'all' || 
        filters.specialCases.length > 0 || 
        filters.searchText) && (
        <div style={{ marginTop: '16px', padding: '12px', background: '#f6ffed', borderRadius: '6px' }}>
          <div style={{ marginBottom: '8px', fontWeight: 'bold' }}>当前筛选条件：</div>
          <Space wrap>
            {filters.paymentStatus !== 'all' && (
              <Tag closable onClose={() => handleFilterChange('paymentStatus', 'all')}>
                缴费状态: {filters.paymentStatus === 'unpaid' ? '未缴费' : 
                           filters.paymentStatus === 'partial' ? '部分缴费' : '已完成'}
              </Tag>
            )}
            {filters.courseType !== 'all' && (
              <Tag closable onClose={() => handleFilterChange('courseType', 'all')}>
                课程类型: {filters.courseType === 'one-on-one' ? '一对一' : '小班制'}
              </Tag>
            )}
            {filters.reminderCount !== 'all' && (
              <Tag closable onClose={() => handleFilterChange('reminderCount', 'all')}>
                催收次数: {filters.reminderCount === 'none' ? '未催收' :
                           filters.reminderCount === 'once' ? '1次' :
                           filters.reminderCount === 'twice' ? '2次' : '3次以上'}
              </Tag>
            )}
            {filters.specialCases.map(case_ => (
              <Tag 
                key={case_} 
                closable 
                onClose={() => handleFilterChange('specialCases', 
                  filters.specialCases.filter(c => c !== case_)
                )}
              >
                {case_ === 'package' ? '有配套' :
                 case_ === 'notes' ? '有特殊备注' : '系统教材更新'}
              </Tag>
            ))}
            {filters.searchText && (
              <Tag 
                closable 
                onClose={() => handleFilterChange('searchText', '')}
              >
                搜索: {filters.searchText}
              </Tag>
            )}
          </Space>
        </div>
      )}
    </Card>
  )
}

export default SmartFilters

