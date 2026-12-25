# 简道云 HTTP 触发中继

未配置 [IP 白名单](https://hc.finecloud.com/app/doc/19774) 时，简道云 HTTP 触发限制为 1 次/秒；配置后可提升至 20 次/秒。

本项目在自建 [PocketBase](https://pocketbase.io/) 服务上转发请求。发送方无需固定公网 IP，由中继服务器以固定 IP 转发，即可使用配置白名单后的触发频率。

> 本项目为社区项目，不是简道云官方产品。

## 使用方式

1. 将中继服务器的固定公网出口 IPv4 地址加入简道云「指定可触发的 IP」。

2. 外部系统调用时，将简道云 HTTP 触发地址的域名替换为中继域名，路径保持不变：

```diff
- https://api.jiandaoyun.com/api/v1/automation/tenant/<租户-ID>/hooks/<触发器-ID>
+ https://<中继域名>/api/v1/automation/tenant/<租户-ID>/hooks/<触发器-ID>
```

## 部署

> PocketBase 部署可参考 [PocketBase 部署文档](https://pocketbase.io/docs/going-to-production/)。

将 [pb_hooks/jdy-trigger-relay.pb.js](./pb_hooks/jdy-trigger-relay.pb.js) 复制到 PocketBase 可执行文件所在目录下的 `pb_hooks` 目录：

```text
relay/
├── pocketbase
└── pb_hooks/
    └── jdy-trigger-relay.pb.js
```

中继服务器需要：

- 可公开访问的 HTTPS 域名。
- 固定公网出口 IPv4 地址。


## 已知行为差异

- 请求体超过 2 MiB 时，由中继返回 PocketBase 的 `413` 错误，不会转发到简道云；因此不会收到简道云原生的「Request entity too large」错误响应。


## 问题交流

本项目相关问题，欢迎微信扫码交流：

<img src="./assets/wechat-qrcode.png" alt="微信二维码" width="200">
