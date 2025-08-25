import React, { useState } from 'react'
import { Card, Typography, Row, Col, Form, Input, InputNumber, Select, Switch, Button, Space, Divider, message } from 'antd'
import { SaveOutlined, ReloadOutlined, KeyOutlined, BellOutlined, CalendarOutlined, DollarOutlined } from '@ant-design/icons'

const { Title, Text } = Typography
const { Option } = Select

const Settings: React.FC = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  const handleSave = async (values: any) => {
    setLoading(true)
    try {
      // 模拟保存操作
      await new Promise(resolve => setTimeout(resolve, 1000))
      message.success('设置保存成功！')
    } catch (error) {
      message.error('保存失败！')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    form.resetFields()
    message.info('设置已重置')
  }

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>系统设置</Title>
        <Text type="secondary">配置系统参数和催收规则</Text>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        initialValues={{
          oneOnOneRate: 80,
          smallGroupRate: 60,
          newPackagePrice: 1500,
          oldPackagePrice: 1200,
          packageValidity: 12,
          firstReminderDays: 7,
          reminderInterval: 3,
          maxReminders: 5,
          whatsappEnabled: true,
          emailEnabled: true,
          pushEnabled: false,
          publicHolidayDeduction: true,
          makeUpLessonEnabled: true
        }}
      >
        <Row gutter={[16, 16]}>
          {/* 收费标准设置 */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <DollarOutlined />
                  收费标准设置
                </Space>
              }
              style={{ marginBottom: '16px' }}
            >
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item label="一对一课程费率" name="oneOnOneRate">
                    <InputNumber
                      min={0}
                      max={1000}
                      formatter={value => `RM ${value}`}
                      parser={value => value!.replace('RM ', '')}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="小班课程费率" name="smallGroupRate">
                    <InputNumber
                      min={0}
                      max={1000}
                      formatter={value => `RM ${value}`}
                      parser={value => value!.replace('RM ', '')}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item label="新配套价格" name="newPackagePrice">
                    <InputNumber
                      min={0}
                      max={10000}
                      formatter={value => `RM ${value}`}
                      parser={value => value!.replace('RM ', '')}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="旧配套价格" name="oldPackagePrice">
                    <InputNumber
                      min={0}
                      max={10000}
                      formatter={value => `RM ${value}`}
                      parser={value => value!.replace('RM ', '')}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="配套有效期(月)" name="packageValidity">
                <InputNumber
                  min={1}
                  max={60}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Card>
          </Col>

          {/* 催收规则设置 */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <KeyOutlined />
                  催收规则设置
                </Space>
              }
              style={{ marginBottom: '16px' }}
            >
              <Form.Item label="首次催收时间(天)" name="firstReminderDays">
                <InputNumber
                  min={1}
                  max={30}
                  style={{ width: '100%' }}
                />
              </Form.Item>

              <Form.Item label="催收间隔时间(天)" name="reminderInterval">
                <InputNumber
                  min={1}
                  max={30}
                  style={{ width: '100%' }}
                />
              </Form.Item>

              <Form.Item label="最大催收次数" name="maxReminders">
                <InputNumber
                  min={1}
                  max={20}
                  style={{ width: '100%' }}
                />
              </Form.Item>

              <Form.Item label="催收方式" style={{ marginBottom: '8px' }}>
                <div style={{ marginBottom: '8px' }}>
                  <Form.Item name="whatsappEnabled" valuePropName="checked" noStyle>
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                  <Text style={{ marginLeft: '8px' }}>WhatsApp催收</Text>
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <Form.Item name="emailEnabled" valuePropName="checked" noStyle>
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                  <Text style={{ marginLeft: '8px' }}>邮件催收</Text>
                </div>
                <div>
                  <Form.Item name="pushEnabled" valuePropName="checked" noStyle>
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                  <Text style={{ marginLeft: '8px' }}>手机推送通知</Text>
                </div>
              </Form.Item>
            </Card>
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          {/* 公假管理 */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <CalendarOutlined />
                  公假管理
                </Space>
              }
              style={{ marginBottom: '16px' }}
            >
              <Form.Item label="公假扣费规则" name="publicHolidayDeduction" valuePropName="checked">
                <Switch 
                  checkedChildren="公假扣除费用" 
                  unCheckedChildren="公假不扣费" 
                />
              </Form.Item>

              <Form.Item label="补课安排" name="makeUpLessonEnabled" valuePropName="checked">
                <Switch 
                  checkedChildren="允许补课" 
                  unCheckedChildren="不允许补课" 
                />
              </Form.Item>

              <div style={{ padding: '12px', background: '#f0f2f5', borderRadius: '6px' }}>
                <Text type="secondary">
                  公假日期可通过Excel文件批量导入，支持国定假期、学校假期和特殊假期
                </Text>
              </div>

              <Space style={{ marginTop: '16px' }}>
                <Button icon={<CalendarOutlined />}>
                  导入公假日期
                </Button>
                <Button>
                  管理公假设置
                </Button>
              </Space>
            </Card>
          </Col>

          {/* 系统通知设置 */}
          <Col xs={24} lg={12}>
            <Card 
              title={
                <Space>
                  <BellOutlined />
                  系统通知设置
                </Space>
              }
              style={{ marginBottom: '16px' }}
            >
              <Form.Item label="新月份开始提醒" name="monthStartReminder" valuePropName="checked">
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>

              <Form.Item label="催收时间到达提醒" name="reminderTimeAlert" valuePropName="checked">
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>

              <Form.Item label="配套即将到期提醒" name="packageExpiryAlert" valuePropName="checked">
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>

              <Form.Item label="异常数据检测提醒" name="dataAnomalyAlert" valuePropName="checked">
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>

              <div style={{ padding: '12px', background: '#f6ffed', borderRadius: '6px', marginTop: '16px' }}>
                <Text type="secondary">
                  系统将根据设置自动发送提醒通知，帮助您及时处理催收任务
                </Text>
              </div>
            </Card>
          </Col>
        </Row>

        {/* 操作按钮 */}
        <Card style={{ marginTop: '16px' }}>
          <div style={{ textAlign: 'center' }}>
            <Space size="large">
              <Button 
                type="primary" 
                icon={<SaveOutlined />} 
                size="large"
                loading={loading}
                htmlType="submit"
              >
                保存设置
              </Button>
              <Button 
                icon={<ReloadOutlined />} 
                size="large"
                onClick={handleReset}
              >
                重置设置
              </Button>
            </Space>
          </div>
        </Card>
      </Form>
    </div>
  )
}

export default Settings


