# 📱 业乐教育中心催费管理系统 - 消息模板配置

## 🎯 WhatsApp催收消息模板

### 📋 默认催款模板

```
For the following class ( start from {月份} )

Timetable :



The payment is charged in advance before the class starts.😄

Kindly bank in to the account :

6336732206
HO YIP LER
Public bank
RM {金额}

Or 

Touchngo

Use the link below to pay:

https://payment.tngdigital.com.my/sc/bDLnHl3xkh

Total: RM {金额}

您好，所以以上为接下来{月份}需要缴付的学费呀。谢谢你
```

### 🔧 模板变量说明

- `{月份}` - 自动替换为当前月份（如：8月、9月）
- `{金额}` - 自动替换为学生应付金额
- `{学生姓名}` - 学生姓名（可选）
- `{家长姓名}` - 家长姓名（可选）

### 📍 支付信息

#### 🏦 银行转账
- **银行**: Public Bank
- **账户号码**: 6336732206
- **账户名称**: HO YIP LER

#### 💳 Touch 'n Go
- **支付链接**: https://payment.tngdigital.com.my/sc/bDLnHl3xkh

### 📱 联系方式
- **WhatsApp**: 011-25408176

### 🎨 模板特点

1. **双语支持** - 英文+中文，适合马来西亚家长
2. **支付方式多样** - 银行转账 + Touch 'n Go
3. **信息完整** - 包含所有必要的支付信息
4. **友好语气** - 使用表情符号和礼貌用语
5. **自动填充** - 系统自动填入学生信息和金额

### 🔄 如何修改模板

如需修改消息模板，请编辑以下文件：
- `FeeCollection.tsx` - 催收管理页面的模板
- `StudentManagement.tsx` - 学生管理页面的自动导入模板

### 📝 使用说明

1. **手动生成**: 在催收管理页面点击"📝 生成默认催款模板"按钮
2. **自动生成**: 从学生管理导入催收任务时自动生成
3. **自定义编辑**: 可以手动编辑模板内容
4. **一键发送**: 点击发送按钮自动打开WhatsApp

---

**模板已配置完成，现在可以使用新的催款消息格式了！** 🎉
