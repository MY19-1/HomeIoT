# HomeIoT —— 基于 ESP32 与人工智能的智能家居环境监测与联动控制系统

## 1. 项目简介

HomeIoT 是一个融合物联网感知、嵌入式开发、后端服务与人工智能技术的智能家居原型系统。

项目以 ESP32 为核心硬件，通过多种传感器采集室内环境数据，利用 MQTT 协议实现设备与服务器之间的数据通信，再由 Spring Boot 后端完成数据处理、存储与业务管理。系统结合人工智能模型和气象数据，为用户提供环境分析与智能建议，同时支持通过 Web 页面远程下发设备控制指令。

项目致力于构建一个集 **环境感知、数据管理、智能分析、异常告警和设备控制** 于一体的智能家居管理系统。

## 2. 核心功能

### 2.1 多元环境感知
- 基于 DHT11 采集室内温度、湿度。
- 基于光敏传感器检测环境光照。
- 基于 PIR 人体红外传感器检测人体活动。
- ESP32 定时采集并通过 MQTT 发布环境数据。

### 2.2 实时数据监测与历史记录
- Web 页面展示设备采集的环境数据。
- 后端解析 MQTT 消息并处理传感器数据。
- 使用 Spring Data JPA 将数据持久化至 MySQL。
- 支持查看历史环境数据。

### 2.3 异常检测与邮件告警
- 根据预设温湿度阈值判断环境异常。
- 异常发生时通过 SMTP 发送邮件通知。
- 记录异常告警及恢复信息。
- 对同一持续异常事件进行状态管理，避免重复发送告警邮件。

### 2.4 AI 环境分析
- 接入 SiliconFlow 平台提供的 DeepSeek 模型。
- 根据室内环境数据生成分析结果与改善建议。
- 结合室外气象数据，为室内外环境对比提供参考。
- 通过 AI 对话接口进行交互。

### 2.5 室外天气信息
- 接入 Open-Meteo 天气 API。
- 获取室外天气信息。
- 将室外天气与室内传感器数据结合展示与分析。

### 2.6 MQTT 设备联动控制
- 支持通过 Web 页面控制 ESP32 外接 LED。
- 支持通过 Web 页面控制蜂鸣器。
- 后端通过 MQTT 发布控制指令，ESP32 订阅指令并执行对应操作。

## 3. 系统架构

系统整体采用分层设计：

| 层级 | 主要组成 | 核心职责 |
|---|---|---|
| 感知与执行层 | ESP32、DHT11、光敏传感器、PIR、LED、蜂鸣器 | 环境数据采集与设备执行 |
| 网络通信层 | Wi-Fi、MQTT、HTTP、TCP/IP | 设备与服务端之间的数据传输 |
| 平台服务层 | Spring Boot、Spring Data JPA、Jackson、SMTP | 数据处理、业务逻辑、数据持久化与邮件通知 |
| 数据层 | MySQL | 环境数据与异常告警记录 |
| 应用层 | HTML、CSS、JavaScript、DeepSeek、Open-Meteo | Web 可视化、AI 分析与天气信息展示 |

## 4. 技术栈

### 硬件与嵌入式
- ESP32
- Arduino IDE / Arduino Core
- C/C++
- DHT11
- 光敏传感器
- PIR 人体红外传感器
- LED、无源蜂鸣器

### 后端开发
- Java 17
- Spring Boot 4.1.2
- Spring Data JPA
- Hibernate
- MySQL 5.7
- Eclipse Paho MQTT Client
- Jackson
- Spring Mail

### 前端开发
- HTML
- CSS
- JavaScript
- Lucide Icons

### 外部服务与通信协议
- MQTT / Mosquitto
- HTTP
- Open-Meteo API
- SiliconFlow API（DeepSeek 模型）
- SMTP 邮件服务

## 5. 系统数据通信流程

### 数据上行流程

ESP32 采集环境数据 → MQTT 发布消息 → Mosquitto Broker 转发消息 → Spring Boot 订阅并解析数据 → Service 业务处理 → Spring Data JPA 持久化至 MySQL → 前端通过 HTTP 获取数据并展示。

### 设备控制下行流程

用户在 Web 页面发起控制操作 → HTTP 请求发送至 Spring Boot → 后端处理控制请求 → MQTT 发布控制指令 → ESP32 订阅指令 → 解析指令并控制对应 GPIO。

## 6. 项目运行说明

### 环境要求

- JDK 17
- Maven
- MySQL 5.7 或兼容版本
- Mosquitto MQTT Broker
- Arduino IDE（用于 ESP32 固件开发与烧录）

### 后端配置

进入项目目录：

```bash
cd HomeIoT
```

根据实际环境配置 `application.properties` 中的数据库、MQTT、邮件及 AI 服务参数。

项目使用环境变量管理敏感配置，请在运行环境中配置：

| 环境变量 | 用途 |
|---|---|
| DB_USERNAME | MySQL 用户名 |
| DB_PASSWORD | MySQL 密码 |
| MAIL_USERNAME | SMTP 发件邮箱 |
| MAIL_PASSWORD | SMTP 邮箱授权码 |
| MAIL_RECEIVER | 告警邮件接收地址 |
| SILICONFLOW_API_KEY | SiliconFlow API Key |

https://cloud.siliconflow.cn/me/models 选择大模型并获取SiliconFlow API Key

注意选择不同的大模型，要把对应的URL和model进行更改

启动 MySQL 和 Mosquitto 服务后，使用 IDE 运行 Spring Boot 启动类，或通过 Maven 启动：

```bash
mvn spring-boot:run
```

### ESP32 配置

使用 Arduino IDE 打开 ESP32 固件工程，根据实际网络环境配置 Wi-Fi、MQTT Broker 地址、设备标识及传感器引脚，完成编译和烧录。

注意：ESP32 与 MQTT Broker 必须处于能够互相访问的网络环境中。

## 7. 当前项目情况与不足

目前项目已完成基本软硬件集成，实现了环境数据采集、MQTT 通信、后端数据处理、数据库存储、Web 监测、AI 环境分析、邮件告警及设备控制等功能。

当前仍有以下改进空间：

- 目前以单 ESP32 设备为主要验证对象。
- 远程跨网络访问能力尚未实现。
- 尚未实现完整的用户与家庭权限管理。
- 设备自动化联动规则有待扩展。
- 仍需进一步开展长时间运行及异常网络环境下的稳定性测试。

## 8. 后续规划

- 完善多设备接入与统一管理。
- 探索基于 VPN 组网的远程访问方案。
- 增加用户、家庭与设备权限管理。
- 扩展自动化场景与智能联动规则。
- 进一步完善系统稳定性与异常处理机制。

## 9. 项目说明

本项目为个人主导开发的物联网实践项目，涵盖嵌入式设备开发、后端服务开发、网络通信、数据存储及人工智能应用等方向。

项目仍在持续完善中，欢迎交流与提出建议。
