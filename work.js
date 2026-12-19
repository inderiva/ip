const FIELD_LABELS = {
  ip: 'IP Address',
  httpProtocol: 'HTTP Protocol',
  requestPriority: 'Request Priority',
  city: 'City',
  country: 'Country',
  continent: 'Continent',
  region: 'Region',
  regionCode: 'Region Code',
  timezone: 'Timezone',
  postalCode: 'Postal Code',
  metroCode: 'Metro Code (DMA)',
  isEUCountry: 'EU Country',
  coordinates: 'Coordinates',
  asn: 'ASN',
  asOrganization: 'ISP / Organization',
  colo: 'Data Center',
  rdns: 'Reverse DNS (PTR)',
  tlsVersion: 'TLS Version',
  tlsCipher: 'TLS Cipher',
  tlsClientHelloLength: 'TLS Hello Length',
  botScore: 'Bot Score',
  verifiedBot: 'Verified Bot',
  staticResource: 'Static Resource',
  ja3Hash: 'JA3 Fingerprint',
  ja4: 'JA4 Fingerprint',
  userAgent: 'User Agent',
  clientAcceptEncoding: 'Accept Encoding',
  acceptLanguage: 'Accept Language',
  referer: 'Referer',
  cfRay: 'CF-Ray ID',
  cfVisitor: 'CF-Visitor',
  cfIpCountry: 'CF-IP-Country',
};

const CANONICAL_KEYS = Object.fromEntries(
  Object.keys(FIELD_LABELS).map((k) => [k.toLowerCase(), k])
);

const PLAIN_FIELD_ROUTES = {
  '/ip': 'ip',
  '/colo': 'colo',
  '/asn': 'asn',
  '/country': 'country',
  '/city': 'city',
  '/ua': 'userAgent',
  '/timezone': 'timezone',
  '/tls': 'tlsVersion',
  '/protocol': 'httpProtocol',
};

const MAX_ECHO_BODY_BYTES = 64 * 1024;
const DEFAULT_DOWN_BYTES = 10 * 1024 * 1024;
const MAX_SPEED_BYTES = 50 * 1024 * 1024;
const STREAM_CHUNK_SIZE = 64 * 1024;

const COPY_ICON = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8"></rect><path d="M10.5 5.5V2.5h-8v8h3"></path></svg>`;

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="5" fill="#14171A"/><text x="15" y="21.5" text-anchor="middle" font-family="ui-monospace,SF Mono,Menlo,Consolas,monospace" font-size="14" font-weight="700" fill="#F6F5F1">IP</text><circle cx="25.5" cy="6.5" r="2.6" fill="#C8431A"/></svg>`;

// Crisp 32x32 PNG-inside-ICO rendered from FAVICON_SVG (755 bytes)
const FAVICON_ICO_B64 =
  'AAABAAEAICAAAAEAIADdAgAAFgAAAIlQTkcNChoKAAAADUlIRFIAAAAgAAAAIAgGAAAAc3p69AAAApJJREFUeJzsl09o01Acx7+v6WzXrOC2Stsd55+DHraJevKgoEy9CF6cTmEiAy+evMiYuMnGEMSDf9YNHXgfolDcdtgU50BQZOtWK6jNrKDbaMYU0yaizfMl1WkNxAhJetkH2uT38nv5ffPLL7/kefGT6g2RgxwhPRSknhCshwNQik8EVChQ2rmSXRzVxjjtVxuO9hKQGCGkjgX3wyH0cxMSJcDxQCDolfPSJAmFInvBeR7CZSilKpPUzFVWBQfYlW+Cy7CYLBE07GX/jXCIeh9FexTYWAmkZeD2IkFa+UMEi01C4ToKhxjaTBH2kVV76SvF6TekxMcDh6jmSoNraLY27oqAzwUgXygNJn2nWCm4lAGV3eGbHwClULS1beyj0c/RGrCCF2XGVMDOHdtxoHm/YVwURcQGh/T9jvPnwHHF00hSDrPJl5iYeASrmN6Cvt4utB47ahhXFAVbtjbp+++FV4bjuXweLa1tSCTm8C9Mi/DZ8xeYnkkgKy7rtqqquv14csrgm0ylIAjzWosFHwig/9pVWMFUwL37cRw+0oJ4fES3ZVnW7fYzZw2+128MYs++Q3gy9VS3I5EwrGB7EQaDvL7VMmEF2/pAX083Xqem0dTYoNujY+OW5tmWgZqa398w8+8y6LzYbWmebQL6B27hwcgY3qYFViuK5Xm2CUjMJjGXTOF/MRXQdaEDp9pOQP92YPA8j0w6xRqOhG0Nu2AHpgJ8/nWrwX+h2RUVFQZfq1X/N2svozUBZRfgYeW7hHLBYnvYIzCDMqHFZi8jcqW4THI5OItJVHqZk3NfhABfFWANZjdchC2GL4nZhTva6hhyThr3+/hhwsHP0lLLDjqzPAfNsL56V/1GTy6LC8Pa2A8AAAD//ykas3AAAAAGSURBVAMAXsjdijv3BWsAAAAASUVORK5CYII=';

// Simplified equirectangular continent outlines (viewBox 0 0 360 180: x = lon+180, y = 90-lat)
const WORLD_LAND_PATH = [
  'M18,22 L52,18 L76,20 L102,24 L118,30 L108,38 L100,44 L96,52 L88,58 L82,66 L76,72 L86,78 L98,84 L104,88 L96,90 L84,82 L76,76 L70,74 L64,70 L56,64 L54,54 L46,44 L34,36 L22,32 Z',
  'M118,12 L144,10 L160,16 L156,28 L142,36 L128,34 L120,24 Z',
  'M100,88 L112,86 L126,90 L138,100 L146,112 L140,126 L130,138 L120,150 L114,158 L108,150 L104,134 L100,118 L96,104 L96,94 Z',
  'M168,28 L184,22 L202,24 L212,30 L216,38 L208,44 L198,46 L188,50 L180,50 L172,48 L168,42 Z',
  'M168,36 L174,34 L176,40 L170,42 Z',
  'M166,54 L182,52 L198,54 L214,58 L224,68 L230,82 L224,96 L218,110 L212,124 L204,134 L196,134 L188,122 L182,106 L178,94 L168,84 L162,72 L164,62 Z',
  'M224,114 L229,112 L228,126 L222,126 Z',
  'M208,24 L238,18 L278,18 L314,22 L338,26 L342,34 L326,42 L316,52 L308,60 L298,66 L292,76 L284,82 L276,78 L268,72 L262,82 L254,84 L248,74 L240,70 L232,74 L224,68 L216,58 L210,48 L206,36 Z',
  'M314,48 L320,44 L322,52 L316,58 Z',
  'M280,82 L292,84 L298,92 L288,96 L278,90 Z',
  'M300,84 L314,88 L312,96 L298,92 Z',
  'M294,112 L312,108 L326,114 L334,126 L328,138 L316,144 L302,140 L292,130 L290,120 Z',
  'M340,140 L346,136 L348,144 L342,150 Z',
].join(' ');

const HTML_SECURITY_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'private, no-cache, no-store, must-revalidate',
  'Vary': 'Accept-Language, Cookie',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy':
    "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self' https://ipv4.icanhazip.com https://ipv6.icanhazip.com; img-src 'self' data:; base-uri 'none'; form-action 'self'",
};

const I18N = {
  en: {
    htmlLang: 'en',
    switchLang: '中文',
    switchLangTo: 'zh',
    switchLangAria: 'Switch language to Chinese',
    nav: { '/': 'Overview', '/lookup': 'Lookup', '/speed': 'Speed', '/headers': 'Headers', '/echo': 'Echo' },
    edgeSnapshot: 'Edge snapshot',
    footerLeft: 'Cloudflare edge toolkit · Single Worker · Zero storage',
    copy: 'Copy',
    copyIp: 'Copy IP',
    copyJson: 'Copy JSON',
    overview: 'Overview',
    rawJson: 'Raw JSON ↗',
    inspectJson: 'Inspect JSON payload',
    cliApi: 'CLI / API',
    fields: (n) => `${n} ${n === 1 ? 'field' : 'fields'}`,
    headersCount: (n) => `${n} ${n === 1 ? 'header' : 'headers'}`,
    paramsCount: (n) => `${n} ${n === 1 ? 'param' : 'params'}`,
    recordTypes: (n) => `${n} ${n === 1 ? 'record type' : 'record types'}`,
    notReported: (n) => `${n} ${n === 1 ? 'field' : 'fields'} not reported`,
    publicAddress: 'Public Address',
    publicIpBadge: 'Public IP',
    location: 'Location',
    locationUnavailable: 'Location unavailable',
    timezoneUnknown: 'Timezone unknown',
    network: 'Network',
    orgUnknown: 'Organization unknown',
    edgeNode: 'Edge Node',
    protocolUnknown: 'Protocol unknown',
    cfRay: 'CF-Ray',
    schemeRequest: (s) => `${s} request`,
    edgeTrace: 'Edge trace',
    geoHeading: 'Geography',
    transportHeading: 'Transport & Edge',
    clientHeading: 'Client & Headers',
    approxPos: 'Approximate position',
    coordsUnavailable: 'Coordinates unavailable',
    mapAria: (place) => `Map showing approximate location near ${place}`,
    mapAriaEmpty: 'World grid with unavailable coordinates',
    dualStackHeading: 'Dual-Stack Check',
    checkStack: 'Check v4 / v6',
    notProbedYet: 'Not probed yet',
    dynamicBadge: 'Dynamic SVG badge',
    badgeAlt: 'Live edge badge preview',
    overviewDesc: 'Public IP address, rDNS, RDAP lookup, edge speed test, and HTTP diagnostics',
    yes: 'Yes',
    no: 'No',
    fieldLabels: FIELD_LABELS,
    // Lookup
    lookupMeta: 'IP & Domain Lookup',
    lookupRightMeta: 'No API Key · Direct RIR',
    lookupDefaultTitle: 'Lookup any IP or domain',
    lookupPlaceholder: '1.1.1.1, 2606:4700::1111, or github.com',
    lookupBtn: 'Lookup',
    lookupHowItWorks: 'How it works',
    lookupIntro: 'Enter any IPv4, IPv6, or domain above — or visit directly at /1.1.1.1 or /lookup/github.com.',
    lookupInvalid: (q) => `“${q}” is not a valid IPv4, IPv6, or domain name.`,
    lookupBadEncoding: 'Invalid URL encoding in request path.',
    lookupDnsHeading: 'DNS Records (DoH)',
    lookupRdapHeading: 'Network & RDAP',
    lookupNoRdap: 'No network registration details found.',
    lookupTitleSuffix: 'Lookup',
    lookupDesc: 'RDAP IP registration and Cloudflare DoH DNS/PTR lookup',
    rdapLabels: {
      targetIp: 'Target IP',
      mappedIpv4: 'Mapped IPv4',
      punycode: 'ASCII (Punycode)',
      rdns: 'Reverse DNS (PTR)',
      cidr: 'CIDR Block',
      range: 'Address Range',
      name: 'Network Name',
      org: 'Organization',
      country: 'Country',
      type: 'Allocation Type',
      abuseEmail: 'Abuse Email',
      abuseHandle: 'Abuse Handle',
      status: 'Status',
      registered: 'Registered',
      lastChanged: 'Last Changed',
      handle: 'RDAP Handle',
      source: 'RDAP Registry',
      rdapStatus: 'RDAP Status',
    },
    // Speed
    speedMeta: 'Edge Speed & Latency',
    speedSub: 'Measures RTT, jitter, streaming download, and upload throughput directly against Cloudflare edge.',
    speedRunBtn: 'Run Speed Test',
    speedReady: 'Ready. Zero storage — payloads are generated and discarded in-stream.',
    speedMedianRtt: 'Median RTT',
    speedPingsTo: (c) => `10 pings to ${c}`,
    speedJitter: 'Jitter',
    speedJitterSub: 'Mean inter-sample delta',
    speedDownload: 'Download',
    speedDownSub: 'ReadableStream /down',
    speedUpload: 'Upload',
    speedUpSub: 'Stream sink POST /up',
    speedSparkTitle: 'RTT Distribution (ms)',
    speedSamples: '10 samples',
    speedSparkEmpty: (c) => `Click “Run Speed Test” to measure latency to ${c}`,
    speedDetailTitle: 'Measurement Details',
    speedLiveSession: 'Live session',
    speedEdgeDc: 'Edge Data Center',
    speedTransport: 'Transport',
    speedMinRtt: 'Min RTT',
    speedP95Rtt: 'P95 RTT',
    speedDownThroughput: 'Download Throughput',
    speedUpThroughput: 'Upload Throughput',
    speedTitle: 'Speed',
    speedDesc: 'Cloudflare edge latency, jitter, download, and upload throughput test',
    // Headers
    headersMeta: 'HTTP Request',
    headersSub: 'Exact request headers observed at the Cloudflare edge.',
    headersListTitle: 'Received Headers',
    headersEmpty: 'No request headers reported.',
    headersTitle: 'Headers',
    headersDesc: 'Inspect incoming HTTP request headers at the Cloudflare edge',
    // Echo
    echoMeta: 'Request Echo',
    echoSub: 'Echoes method, query, headers, body, and edge metadata as JSON.',
    echoSummaryTitle: 'Request Summary',
    echoQueryTitle: 'Query Parameters',
    echoQueryEmpty: 'No query parameters. Try appending ?hello=world.',
    echoHeadersTitle: 'Headers',
    echoTitle: 'Echo',
    echoDesc: 'HTTP request echo endpoint on Cloudflare Workers',
    echoLabels: { method: 'Method', path: 'Path', clientIp: 'Client IP', edgeNode: 'Edge Node', timestamp: 'Timestamp' },
    // Client JS runtime i18n
    client: {
      copied: 'Copied',
      copiedJson: 'Copied JSON',
      copiedToast: 'Copied to clipboard',
      copyFailed: 'Copy failed',
      clipboardUnavailable: 'Clipboard unavailable',
      themePrefix: 'Theme: ',
      themeModes: { auto: 'Auto', light: 'Light', dark: 'Dark' },
      checking: 'Checking…',
      recheck: 'Recheck',
      probing: 'Probing IPv4 and IPv6 egress…',
      unavailable: 'Unavailable',
      splitRouting: 'Split routing: IPv4 ({v4}) ≠ IPv6 ({v6})',
      dualStackActive: 'Dual-stack active',
      ipv4Only: 'IPv4 only (IPv6 unreachable)',
      ipv6Only: 'IPv6 only (IPv4 unreachable)',
      probeBlocked: 'Probe blocked or timed out',
      runSpeed: 'Run Speed Test',
      stop: 'Stop',
      runAgain: 'Run Again',
      testStopped: 'Test stopped.',
      warming: 'Warming edge connection…',
      measuringRtt: 'Measuring RTT ({i}/10)…',
      minP95: 'Min {min} · P95 {p95} ms',
      meanDelta: 'Mean delta across {n} pings',
      downloading: 'Downloading {mb} MiB from edge…',
      uploading: 'Uploading {mb} MiB to edge…',
      transferSub: '{mb} MiB in {s} s',
      edgeRx: 'edge rx {ms} ms',
      completed: 'Completed · {n} pings + down/up measured.',
      interrupted: 'Test interrupted: ',
      networkError: 'network error',
    },
  },
  zh: {
    htmlLang: 'zh-CN',
    switchLang: 'EN',
    switchLangTo: 'en',
    switchLangAria: '切换为英文界面',
    nav: { '/': '概览', '/lookup': '查询', '/speed': '测速', '/headers': '请求头', '/echo': '回显' },
    edgeSnapshot: '边缘快照',
    footerLeft: 'Cloudflare 边缘网络工具箱 · 单文件 Worker · 零存储',
    copy: '复制',
    copyIp: '复制 IP',
    copyJson: '复制 JSON',
    overview: '返回概览',
    rawJson: '原始 JSON ↗',
    inspectJson: '查看 JSON 载荷',
    cliApi: 'CLI / 接口',
    fields: (n) => `${n} 项`,
    headersCount: (n) => `${n} 条请求头`,
    paramsCount: (n) => `${n} 个参数`,
    recordTypes: (n) => `${n} 类记录`,
    notReported: (n) => `${n} 项字段边缘未返回`,
    publicAddress: '公网 IP 地址',
    publicIpBadge: '公网地址',
    location: '归属地',
    locationUnavailable: '位置未知',
    timezoneUnknown: '时区未知',
    network: '所属网络',
    orgUnknown: '运营商未知',
    edgeNode: '边缘节点',
    protocolUnknown: '协议未知',
    cfRay: 'CF-Ray 追踪',
    schemeRequest: (s) => `${s} 请求`,
    edgeTrace: '边缘请求追踪',
    geoHeading: '地理位置',
    transportHeading: '传输与边缘',
    clientHeading: '客户端与请求头',
    approxPos: '大致位置',
    coordsUnavailable: '坐标不可用',
    mapAria: (place) => `标记在 ${place} 附近的参考位置图`,
    mapAriaEmpty: '无坐标数据的世界经纬网格',
    dualStackHeading: '双栈出口检测',
    checkStack: '检测 v4 / v6',
    notProbedYet: '尚未检测',
    dynamicBadge: '动态 SVG 徽章',
    badgeAlt: '实时边缘状态徽章预览',
    overviewDesc: '公网 IP、反向解析 PTR、RDAP 查询、边缘测速与 HTTP 请求诊断工具',
    yes: '是',
    no: '否',
    fieldLabels: {
      ip: 'IP 地址',
      httpProtocol: 'HTTP 协议',
      requestPriority: '请求优先级',
      city: '城市',
      country: '国家 / 地区',
      continent: '大洲',
      region: '省 / 州',
      regionCode: '行政区代码',
      timezone: '时区',
      postalCode: '邮政编码',
      metroCode: '都会区代码 (DMA)',
      isEUCountry: '欧盟成员国',
      coordinates: '经纬度',
      asn: '自治系统号 (ASN)',
      asOrganization: '运营商 / 机构',
      colo: '边缘数据中心',
      rdns: '反向解析 (PTR)',
      tlsVersion: 'TLS 版本',
      tlsCipher: 'TLS 加密套件',
      tlsClientHelloLength: 'TLS Hello 长度',
      botScore: 'Bot 评分',
      verifiedBot: '已验证爬虫',
      staticResource: '静态资源',
      ja3Hash: 'JA3 指纹',
      ja4: 'JA4 指纹',
      userAgent: 'User Agent',
      clientAcceptEncoding: '支持压缩 (Encoding)',
      acceptLanguage: '偏好语言 (Language)',
      referer: '来源页 (Referer)',
      cfRay: 'CF-Ray ID',
      cfVisitor: 'CF-Visitor',
      cfIpCountry: 'CF-IP-Country',
    },
    // Lookup
    lookupMeta: 'IP 与域名查询',
    lookupRightMeta: '免 API Key · 直连注册局',
    lookupDefaultTitle: '查询任意 IP 或域名',
    lookupPlaceholder: '输入 1.1.1.1、2606:4700::1111 或 github.com',
    lookupBtn: '查询',
    lookupHowItWorks: '使用说明',
    lookupIntro: '在上方输入任意 IPv4、IPv6 或域名，也可直接访问 /1.1.1.1 或 /lookup/github.com。',
    lookupInvalid: (q) => `“${q}” 不是有效的 IPv4、IPv6 地址或域名。`,
    lookupBadEncoding: '请求路径包含非法的 URL 编码。',
    lookupDnsHeading: 'DNS 解析记录 (DoH)',
    lookupRdapHeading: '网络归属与 RDAP 注册信息',
    lookupNoRdap: '未查到网络注册信息。',
    lookupTitleSuffix: '查询',
    lookupDesc: '基于 RDAP 与 Cloudflare DoH 的 IP 归属及 DNS/PTR 查询',
    rdapLabels: {
      targetIp: '目标 IP',
      mappedIpv4: '映射 IPv4',
      punycode: 'ASCII 域名 (Punycode)',
      rdns: '反向解析 (PTR)',
      cidr: 'CIDR 网段',
      range: '地址范围',
      name: '网络名称',
      org: '注册机构',
      country: '国家 / 地区',
      type: '分配类型',
      abuseEmail: '滥用举报邮箱',
      abuseHandle: '滥用处理句柄',
      status: '状态',
      registered: '注册日期',
      lastChanged: '最近变更',
      handle: 'RDAP 句柄',
      source: 'RDAP 注册局',
      rdapStatus: 'RDAP 状态',
    },
    // Speed
    speedMeta: '边缘测速与延迟',
    speedSub: '直连当前 Cloudflare 边缘节点，实时测量往返延迟、抖动与流式上下行速率。',
    speedRunBtn: '开始测速',
    speedReady: '就绪。零存储模式——测试流量实时流式生成并当场丢弃。',
    speedMedianRtt: '中位延迟',
    speedPingsTo: (c) => `向 ${c} 节点发送 10 次探测`,
    speedJitter: '网络抖动',
    speedJitterSub: '相邻采样平均差值',
    speedDownload: '下行速率',
    speedDownSub: '流式下载 /down',
    speedUpload: '上行速率',
    speedUpSub: '流式上传 POST /up',
    speedSparkTitle: '延迟分布 (ms)',
    speedSamples: '10 次采样',
    speedSparkEmpty: (c) => `点击「开始测速」测量到 ${c} 节点的实时延迟`,
    speedDetailTitle: '测量详情',
    speedLiveSession: '本次会话',
    speedEdgeDc: '边缘数据中心',
    speedTransport: '传输协议',
    speedMinRtt: '最小延迟 (Min)',
    speedP95Rtt: '95 分位延迟 (P95)',
    speedDownThroughput: '下行吞吐',
    speedUpThroughput: '上行吞吐',
    speedTitle: '测速',
    speedDesc: 'Cloudflare 边缘延迟、抖动与流式上下行测速',
    // Headers
    headersMeta: 'HTTP 请求头',
    headersSub: 'Cloudflare 边缘节点实际收到的完整请求头。',
    headersListTitle: '已接收请求头',
    headersEmpty: '未收到请求头。',
    headersTitle: '请求头',
    headersDesc: '查看到达 Cloudflare 边缘节点的完整 HTTP 请求头',
    // Echo
    echoMeta: '请求回显',
    echoSub: '原样回显请求方法、查询参数、请求头、请求体与边缘元数据。',
    echoSummaryTitle: '请求概览',
    echoQueryTitle: '查询参数 (Query)',
    echoQueryEmpty: '暂无查询参数，可尝试在地址后追加 ?hello=world。',
    echoHeadersTitle: '请求头',
    echoTitle: '回显',
    echoDesc: '基于 Cloudflare Workers 的 HTTP 请求回显工具',
    echoLabels: { method: '请求方法', path: '请求路径', clientIp: '客户端 IP', edgeNode: '边缘节点', timestamp: '时间戳' },
    // Client JS runtime i18n
    client: {
      copied: '已复制',
      copiedJson: '已复制 JSON',
      copiedToast: '已复制到剪贴板',
      copyFailed: '复制失败',
      clipboardUnavailable: '剪贴板不可用',
      themePrefix: '主题：',
      themeModes: { auto: '自动', light: '浅色', dark: '深色' },
      checking: '检测中…',
      recheck: '重新检测',
      probing: '正在探测 IPv4 与 IPv6 出口…',
      unavailable: '不可用',
      splitRouting: '检测到分流：IPv4 ({v4}) ≠ IPv6 ({v6})',
      dualStackActive: '双栈正常',
      ipv4Only: '仅 IPv4 可达（IPv6 不可用）',
      ipv6Only: '仅 IPv6 可达（IPv4 不可用）',
      probeBlocked: '探测超时或被拦截',
      runSpeed: '开始测速',
      stop: '停止',
      runAgain: '重新测速',
      testStopped: '测试已停止。',
      warming: '正在预热边缘连接…',
      measuringRtt: '正在测量往返延迟 ({i}/10)…',
      minP95: '最小 {min} · P95 {p95} ms',
      meanDelta: '{n} 次探测平均抖动',
      downloading: '正在从边缘下载 {mb} MiB…',
      uploading: '正在向边缘上传 {mb} MiB…',
      transferSub: '{mb} MiB / {s} 秒',
      edgeRx: '边缘接收耗时 {ms} ms',
      completed: '测试完成 · 已完成 {n} 次延迟与上下行测量。',
      interrupted: '测试中断：',
      networkError: '网络异常',
    },
  },
};

function safeDecodeURIComponent(value) {
  try {
    return { ok: true, value: decodeURIComponent(value) };
  } catch {
    return { ok: false, value: String(value ?? '') };
  }
}

function parseCookie(cookieHeader, name) {
  if (!cookieHeader) return '';
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) {
      return safeDecodeURIComponent(part.slice(idx + 1).trim()).value;
    }
  }
  return '';
}

function detectLang(request, urlObj) {
  const param = (urlObj.searchParams.get('lang') || '').toLowerCase();
  if (param === 'zh' || param.startsWith('zh-')) return 'zh';
  if (param === 'en' || param.startsWith('en-')) return 'en';

  const cookieLang = parseCookie(request.headers.get('cookie') || '', 'ip-lang').toLowerCase();
  if (cookieLang === 'zh' || cookieLang === 'en') return cookieLang;

  const acceptLang = request.headers.get('accept-language') || '';
  if (acceptLang) {
    const prefs = acceptLang
      .split(',')
      .map((item) => {
        const [tagPart, ...rest] = item.trim().split(';');
        const tag = (tagPart || '').toLowerCase();
        let q = 1;
        for (const p of rest) {
          const m = p.trim().match(/^q=([0-9.]+)$/);
          if (m) q = Number(m[1]);
        }
        return { tag, q: Number.isFinite(q) ? q : 0 };
      })
      .filter((x) => x.tag && x.q > 0)
      .sort((a, b) => b.q - a.q);

    for (const { tag } of prefs) {
      if (tag === 'zh' || tag.startsWith('zh-')) return 'zh';
      if (tag === 'en' || tag.startsWith('en-')) return 'en';
    }
  }
  return 'en';
}

function corsHeaders(methods = 'GET, HEAD, OPTIONS') {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': methods,
    'Access-Control-Allow-Headers': '*',
  };
}

function decodeBase64Bytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function gatherRequestData(request) {
  const cf = request.cf || {};
  const headers = request.headers;
  const hasCoords =
    cf.latitude !== undefined &&
    cf.latitude !== null &&
    cf.latitude !== '' &&
    cf.longitude !== undefined &&
    cf.longitude !== null &&
    cf.longitude !== '';

  return {
    ip: headers.get('cf-connecting-ip') || headers.get('x-real-ip') || 'Unknown',
    httpProtocol: cf.httpProtocol || 'Unknown',
    requestPriority: cf.requestPriority || 'Unknown',
    city: cf.city || 'Unknown',
    country: cf.country || 'Unknown',
    continent: cf.continent || 'Unknown',
    region: cf.region || 'Unknown',
    regionCode: cf.regionCode || 'Unknown',
    timezone: cf.timezone || 'Unknown',
    postalCode: cf.postalCode || 'Unknown',
    metroCode: cf.metroCode || 'Unknown',
    isEUCountry: cf.isEUCountry === '1' ? 'Yes' : cf.isEUCountry === '0' ? 'No' : 'Unknown',
    coordinates: hasCoords ? `${cf.latitude}, ${cf.longitude}` : 'Unknown',
    latitude: cf.latitude,
    longitude: cf.longitude,
    asn: cf.asn || 'Unknown',
    asOrganization: cf.asOrganization || 'Unknown',
    colo: cf.colo || 'Unknown',
    rdns: 'Unknown',
    tlsVersion: cf.tlsVersion || 'Unknown',
    tlsCipher: cf.tlsCipher || 'Unknown',
    tlsClientHelloLength: cf.tlsClientHelloLength || 'Unknown',
    botScore: cf.botManagement?.score ?? 'Unknown',
    verifiedBot: cf.botManagement?.verifiedBot ?? 'Unknown',
    staticResource: cf.botManagement?.staticResource ?? 'Unknown',
    ja3Hash: cf.botManagement?.ja3Hash || 'Unknown',
    ja4: cf.botManagement?.ja4 || 'Unknown',
    userAgent: headers.get('user-agent') || 'Unknown',
    clientAcceptEncoding: cf.clientAcceptEncoding || headers.get('accept-encoding') || 'Unknown',
    acceptLanguage: headers.get('accept-language') || 'Unknown',
    referer: headers.get('referer') || 'Unknown',
    cfRay: headers.get('cf-ray') || 'Unknown',
    cfVisitor: headers.get('cf-visitor') || 'Unknown',
    cfIpCountry: headers.get('cf-ipcountry') || 'Unknown',
  };
}

// IP / Domain validation & PTR conversion
function isValidIpv4(str) {
  if (!str || typeof str !== 'string') return false;
  const parts = str.split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => /^(0|[1-9]\d{0,2})$/.test(p) && Number(p) <= 255);
}

function expandIpv6(str) {
  if (!str || typeof str !== 'string' || !str.includes(':')) return null;
  if (str.includes(':::')) return null;
  const halves = str.split('::');
  if (halves.length > 2) return null;

  const parseHalf = (half, allowTrailingIpv4) => {
    if (!half) return [];
    const tokens = half.split(':');
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok.includes('.')) {
        if (!allowTrailingIpv4 || i !== tokens.length - 1 || !isValidIpv4(tok)) return null;
        const [a, b, c, d] = tok.split('.').map(Number);
        out.push(((a << 8) | b).toString(16).padStart(4, '0'));
        out.push(((c << 8) | d).toString(16).padStart(4, '0'));
      } else if (/^[0-9a-fA-F]{1,4}$/.test(tok)) {
        out.push(tok.padStart(4, '0').toLowerCase());
      } else {
        return null;
      }
    }
    return out;
  };

  const left = parseHalf(halves[0], halves.length === 1);
  if (!left) return null;
  const right = halves.length === 2 ? parseHalf(halves[1], true) : [];
  if (!right) return null;

  const missing = 8 - (left.length + right.length);
  if (halves.length === 1 && missing !== 0) return null;
  if (halves.length === 2 && missing < 1) return null;

  const groups = [...left, ...Array(Math.max(0, missing)).fill('0000'), ...right];
  return groups.length === 8 ? groups : null;
}

function extractMappedIpv4(ip) {
  const groups = expandIpv6(ip);
  if (!groups) return null;
  if (
    groups[0] === '0000' &&
    groups[1] === '0000' &&
    groups[2] === '0000' &&
    groups[3] === '0000' &&
    groups[4] === '0000' &&
    groups[5] === 'ffff'
  ) {
    const hi = parseInt(groups[6], 16);
    const lo = parseInt(groups[7], 16);
    return `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
  }
  return null;
}

function isValidIpv6(str) {
  return expandIpv6(str) !== null;
}

function isValidIp(str) {
  return isValidIpv4(str) || isValidIpv6(str);
}

function normalizeDomain(str) {
  if (!str || typeof str !== 'string') return null;
  const trimmed = str.trim();
  if (!trimmed || trimmed.length > 253) return null;
  if (/[\s/\\?#@:[\]%]/.test(trimmed)) return null;
  if (!/[.。．｡]/.test(trimmed)) return null;

  const withoutTrailingDot = trimmed.replace(/[.。．｡]$/, '');
  if (!withoutTrailingDot || isValidIpv4(withoutTrailingDot)) return null;

  let ascii = '';
  try {
    const u = new URL(`http://${withoutTrailingDot}`);
    if (u.port || u.username || u.password || u.pathname !== '/' || u.search || u.hash) return null;
    ascii = u.hostname.toLowerCase();
  } catch {
    return null;
  }

  if (!ascii || ascii.length > 253 || isValidIpv4(ascii)) return null;
  const labels = ascii.split('.');
  if (labels.length < 2) return null;
  const tld = labels[labels.length - 1];
  if (!/^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,58}[a-z0-9])$/.test(tld)) return null;
  if (!labels.every((l) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(l))) return null;
  return ascii;
}

function isValidDomain(str) {
  return normalizeDomain(str) !== null;
}

function ipToPtrName(ip) {
  if (isValidIpv4(ip)) {
    return `${ip.split('.').reverse().join('.')}.in-addr.arpa`;
  }
  const groups = expandIpv6(ip);
  if (groups) {
    return `${groups.join('').split('').reverse().join('.')}.ip6.arpa`;
  }
  return null;
}

// Cloudflare DoH + RDAP
async function queryDoh(name, type, timeoutMs = 1500) {
  try {
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}`,
      {
        headers: { Accept: 'application/dns-json' },
        signal: AbortSignal.timeout(timeoutMs),
      }
    );
    if (!res.ok) return [];
    const json = await res.json();
    if (!Array.isArray(json.Answer)) return [];
    return json.Answer.map((a) => ({
      data: typeof a.data === 'string' ? a.data.replace(/\.$/, '') : String(a.data ?? ''),
      ttl: a.TTL,
      type: a.type,
    })).filter((a) => a.data);
  } catch {
    return [];
  }
}

async function lookupPtr(ip, timeoutMs = 1500) {
  const ptrName = ipToPtrName(ip);
  if (!ptrName) return null;
  const answers = await queryDoh(ptrName, 'PTR', timeoutMs);
  return answers.length ? answers[0].data : null;
}

function extractRdapEntities(entities, acc = { orgs: [], abuseEmails: [], abuseHandles: [] }) {
  if (!Array.isArray(entities)) return acc;
  for (const ent of entities) {
    const roles = Array.isArray(ent.roles) ? ent.roles.map((r) => String(r).toLowerCase()) : [];
    const vcardItems = Array.isArray(ent.vcardArray) && Array.isArray(ent.vcardArray[1]) ? ent.vcardArray[1] : [];
    let fn = '';
    let email = '';
    for (const item of vcardItems) {
      if (!Array.isArray(item) || item.length < 4) continue;
      if (item[0] === 'fn' && typeof item[3] === 'string' && !fn) fn = item[3].trim();
      if (item[0] === 'email' && typeof item[3] === 'string' && !email) email = item[3].trim();
    }
    if (roles.includes('abuse')) {
      if (email && !acc.abuseEmails.includes(email)) acc.abuseEmails.push(email);
      if (ent.handle && !acc.abuseHandles.includes(ent.handle)) acc.abuseHandles.push(ent.handle);
    }
    if (fn && (roles.includes('registrant') || roles.includes('administrative') || roles.includes('technical') || !roles.length)) {
      if (!acc.orgs.includes(fn)) acc.orgs.push(fn);
    }
    if (Array.isArray(ent.entities)) {
      extractRdapEntities(ent.entities, acc);
    }
  }
  return acc;
}

function formatIsoDate(iso) {
  if (!iso || typeof iso !== 'string') return '';
  return iso.slice(0, 10);
}

async function lookupRdap(ip, timeoutMs = 5500) {
  try {
    const res = await fetch(`https://rdap.org/ip/${encodeURIComponent(ip)}`, {
      headers: {
        Accept: 'application/rdap+json, application/json',
        'User-Agent': 'inderiva-ip-worker/1.0',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      return { ok: false, status: res.status, error: `RDAP returned HTTP ${res.status}` };
    }
    const raw = await res.json();
    const cidrs = Array.isArray(raw.cidr0_cidrs)
      ? raw.cidr0_cidrs
          .map((c) => {
            const prefix = c.v4prefix || c.v6prefix;
            return prefix !== undefined && c.length !== undefined ? `${prefix}/${c.length}` : '';
          })
          .filter(Boolean)
      : [];
    const range = raw.startAddress && raw.endAddress ? `${raw.startAddress} - ${raw.endAddress}` : '';
    const ent = extractRdapEntities(raw.entities);
    const events = {};
    if (Array.isArray(raw.events)) {
      for (const ev of raw.events) {
        if (ev.eventAction && ev.eventDate) events[ev.eventAction.toLowerCase()] = formatIsoDate(ev.eventDate);
      }
    }
    let source = '';
    if (Array.isArray(raw.notices)) {
      const srcNotice = raw.notices.find((n) => String(n.title || '').toLowerCase() === 'source');
      if (srcNotice && Array.isArray(srcNotice.description) && srcNotice.description.length) {
        source = srcNotice.description[srcNotice.description.length - 1];
      }
    }
    if (!source && res.url) {
      try {
        source = new URL(res.url).host;
      } catch {}
    }

    return {
      ok: true,
      ip,
      ipVersion: raw.ipVersion || (ip.includes(':') ? 'v6' : 'v4'),
      cidr: cidrs.length ? cidrs.join(', ') : range || 'Unknown',
      range: range || 'Unknown',
      name: raw.name || 'Unknown',
      handle: raw.handle || 'Unknown',
      country: raw.country || 'Unknown',
      type: raw.type || 'Unknown',
      organization: ent.orgs[0] || raw.name || 'Unknown',
      abuseEmail: ent.abuseEmails[0] || 'Unknown',
      abuseHandle: ent.abuseHandles[0] || 'Unknown',
      status: Array.isArray(raw.status) && raw.status.length ? raw.status.join(', ') : 'Unknown',
      registered: events.registration || 'Unknown',
      lastChanged: events['last changed'] || 'Unknown',
      source: source || 'RDAP',
    };
  } catch (err) {
    return { ok: false, error: err?.name === 'TimeoutError' ? 'RDAP lookup timed out' : 'RDAP lookup unavailable' };
  }
}

async function performLookup(target) {
  const trimmed = target.trim();
  if (isValidIp(trimmed)) {
    const mappedIpv4 = extractMappedIpv4(trimmed);
    let [rdap, ptr] = await Promise.all([lookupRdap(trimmed), lookupPtr(trimmed, 2000)]);
    if (mappedIpv4) {
      const [fallbackRdap, fallbackPtr] = await Promise.all([
        !rdap?.ok ? lookupRdap(mappedIpv4) : Promise.resolve(rdap),
        !ptr ? lookupPtr(mappedIpv4, 2000) : Promise.resolve(ptr),
      ]);
      rdap = fallbackRdap;
      ptr = fallbackPtr;
    }
    return {
      query: trimmed,
      kind: trimmed.includes(':') ? 'ipv6' : 'ipv4',
      ip: trimmed,
      ...(mappedIpv4 ? { mappedIpv4 } : {}),
      rdns: ptr || 'Unknown',
      dns: null,
      rdap,
    };
  }

  const asciiDomain = normalizeDomain(trimmed);
  if (asciiDomain) {
    const [aRecs, aaaaRecs, cnameRecs, nsRecs, mxRecs] = await Promise.all([
      queryDoh(asciiDomain, 'A', 2000),
      queryDoh(asciiDomain, 'AAAA', 2000),
      queryDoh(asciiDomain, 'CNAME', 2000),
      queryDoh(asciiDomain, 'NS', 2000),
      queryDoh(asciiDomain, 'MX', 2000),
    ]);
    const ipv4s = aRecs.filter((r) => isValidIpv4(r.data)).map((r) => r.data);
    const ipv6s = aaaaRecs.filter((r) => isValidIpv6(r.data)).map((r) => r.data);
    const primaryIp = ipv4s[0] || ipv6s[0] || null;
    const [rdap, ptr] = primaryIp
      ? await Promise.all([lookupRdap(primaryIp), lookupPtr(primaryIp, 2000)])
      : [null, null];

    const displayDomain = trimmed.replace(/[.。．｡]$/, '');
    return {
      query: displayDomain,
      ...(asciiDomain !== displayDomain.toLowerCase() ? { punycode: asciiDomain } : {}),
      kind: 'domain',
      ip: primaryIp || 'Unknown',
      rdns: ptr || 'Unknown',
      dns: {
        A: ipv4s,
        AAAA: ipv6s,
        CNAME: cnameRecs.map((r) => r.data),
        NS: nsRecs.map((r) => r.data),
        MX: mxRecs.map((r) => r.data),
      },
      rdap,
    };
  }

  return null;
}

function getSortedHeaders(headers) {
  const entries = [...headers.entries()].sort(([a], [b]) => a.localeCompare(b));
  return Object.fromEntries(entries);
}

function getQueryObject(searchParams) {
  const out = {};
  for (const [key, value] of searchParams.entries()) {
    if (out[key] === undefined) {
      out[key] = value;
    } else if (Array.isArray(out[key])) {
      out[key].push(value);
    } else {
      out[key] = [out[key], value];
    }
  }
  return out;
}

async function readBoundedBody(request, maxBytes = MAX_ECHO_BODY_BYTES) {
  if (request.method === 'GET' || request.method === 'HEAD' || !request.body) {
    return { body: '', bodyBytes: 0, bodyTruncated: false, json: null, form: null };
  }

  const reader = request.body.getReader();
  const chunks = [];
  let keptBytes = 0;
  let totalBytes = 0;
  let truncated = false;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || !value.byteLength) continue;
      totalBytes += value.byteLength;
      if (keptBytes < maxBytes) {
        const remaining = maxBytes - keptBytes;
        const slice = value.byteLength <= remaining ? value : value.subarray(0, remaining);
        chunks.push(slice);
        keptBytes += slice.byteLength;
      }
      if (totalBytes > maxBytes) {
        truncated = true;
        await reader.cancel();
        break;
      }
    }
  } catch {
    // Ignore stream cancellation / abort errors after partial read
  }

  const merged = new Uint8Array(keptBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder('utf-8', { fatal: false }).decode(merged);
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  let json = null;
  let form = null;

  if (!truncated && text.length > 0) {
    if (contentType.includes('application/json') || contentType.includes('+json')) {
      try {
        json = JSON.parse(text);
      } catch {
        json = null;
      }
    } else if (contentType.includes('application/x-www-form-urlencoded')) {
      form = getQueryObject(new URLSearchParams(text));
    }
  }

  return { body: text, bodyBytes: totalBytes, bodyTruncated: truncated, json, form };
}

function getFlagEmoji(countryCode) {
  if (!countryCode || countryCode.length !== 2) return '';
  return String.fromCodePoint(
    ...[...countryCode.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)
  );
}

function filterFields(obj, fieldList) {
  if (!fieldList) return obj;
  const result = {};
  for (const raw of fieldList) {
    const canonical = CANONICAL_KEYS[raw] || raw;
    if (canonical && obj[canonical] !== undefined) {
      result[canonical] = obj[canonical];
    }
  }
  return result;
}

function toPublicSnapshot(data) {
  const out = { ...data };
  delete out.latitude;
  delete out.longitude;
  return out;
}

function createJsonResponse(payload, status = 200, methods = 'GET, HEAD, OPTIONS') {
  return new Response(JSON.stringify(payload, null, 2) + '\n', {
    status,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'private, no-cache, no-store, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      ...corsHeaders(methods),
    },
  });
}

function createTextResponse(text, status = 200, methods = 'GET, HEAD, OPTIONS', extraHeaders = {}) {
  const body = text.endsWith('\n') ? text : `${text}\n`;
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'private, no-cache, no-store, must-revalidate',
      'X-Content-Type-Options': 'nosniff',
      ...corsHeaders(methods),
      ...extraHeaders,
    },
  });
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
}

function safeJsonForScript(obj) {
  return JSON.stringify(obj, null, 2)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function displayValue(value) {
  return value === undefined || value === null || value === '' ? 'Unknown' : String(value);
}

function isKnown(value) {
  return displayValue(value) !== 'Unknown';
}

function formatCoordLabel(lat, lon) {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lon).toFixed(4)}° ${lonDir}`;
}

function parseScheme(cfVisitor) {
  if (!isKnown(cfVisitor)) return '';
  try {
    const parsed = JSON.parse(cfVisitor);
    return typeof parsed.scheme === 'string' ? parsed.scheme.toUpperCase() : '';
  } catch {
    return '';
  }
}

// Dynamic visitor SVG badge (/badge.svg)
function renderBadgeSvg(data, urlObj) {
  const theme = (urlObj.searchParams.get('theme') || 'light').toLowerCase() === 'dark' ? 'dark' : 'light';
  const show = (urlObj.searchParams.get('show') || 'full').toLowerCase();
  const rawLabel = (urlObj.searchParams.get('label') || 'EDGE').trim().slice(0, 16) || 'EDGE';

  const parts = [];
  if (show === 'ip') {
    parts.push(displayValue(data.ip));
  } else if (show === 'colo') {
    if (isKnown(data.colo)) parts.push(data.colo);
    if (isKnown(data.httpProtocol)) parts.push(data.httpProtocol);
    if (isKnown(data.tlsVersion)) parts.push(data.tlsVersion);
  } else {
    parts.push(displayValue(data.ip));
    if (isKnown(data.colo)) parts.push(data.colo);
    if (isKnown(data.httpProtocol)) parts.push(data.httpProtocol);
  }
  const valueText = (parts.length ? parts.join(' · ') : 'Unknown').slice(0, 64);

  const charW = 6.75;
  const leftW = Math.max(54, Math.round(rawLabel.length * charW + 30));
  const rightW = Math.max(72, Math.round(valueText.length * charW + 22));
  const totalW = leftW + rightW;
  const h = 24;

  const palette =
    theme === 'dark'
      ? {
          leftBg: '#1E2226',
          leftInk: '#F1EFE9',
          rightBg: '#111315',
          rightInk: '#E6E3DC',
          border: '#32373D',
          dot: '#F06A3E',
        }
      : {
          leftBg: '#14171A',
          leftInk: '#F6F5F1',
          rightBg: '#F6F5F1',
          rightInk: '#14171A',
          border: '#D6D2C9',
          dot: '#C8431A',
        };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${h}" viewBox="0 0 ${totalW} ${h}" role="img" aria-label="${escapeHtml(rawLabel)}: ${escapeHtml(valueText)}">
  <title>${escapeHtml(rawLabel)}: ${escapeHtml(valueText)}</title>
  <clipPath id="r"><rect x="0.5" y="0.5" width="${totalW - 1}" height="${h - 1}" rx="3"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${leftW}" height="${h}" fill="${palette.leftBg}"/>
    <rect x="${leftW}" width="${rightW}" height="${h}" fill="${palette.rightBg}"/>
  </g>
  <rect x="0.5" y="0.5" width="${totalW - 1}" height="${h - 1}" rx="3" fill="none" stroke="${palette.border}"/>
  <circle cx="12" cy="${h / 2}" r="3" fill="${palette.dot}"/>
  <text x="21" y="15.5" fill="${palette.leftInk}" font-family="ui-monospace,SF Mono,Menlo,Consolas,monospace" font-size="11" font-weight="700" letter-spacing="0.04em">${escapeHtml(rawLabel)}</text>
  <text x="${leftW + 11}" y="15.5" fill="${palette.rightInk}" font-family="ui-monospace,SF Mono,Menlo,Consolas,monospace" font-size="11" font-weight="600">${escapeHtml(valueText)}</text>
</svg>`;
}

// Terminal renderers
function makeAnsiHelpers(ansi) {
  if (!ansi) {
    return {
      bold: (s) => s,
      dim: (s) => s,
      accent: (s) => s,
      rule: '----------------------------------------------------------',
    };
  }
  return {
    bold: (s) => `\x1b[1m${s}\x1b[0m`,
    dim: (s) => `\x1b[2m${s}\x1b[0m`,
    accent: (s) => `\x1b[38;5;202m${s}\x1b[0m`,
    rule: '\x1b[2m──────────────────────────────────────────────────────────\x1b[0m',
  };
}

function renderTerminalSnapshot(data, origin, { ansi = true, fields = null } = {}) {
  const a = makeAnsiHelpers(ansi);
  const pad = (label) => label.padEnd(18, ' ');
  const lines = [];

  if (fields && fields.length) {
    const filtered = toPublicSnapshot(filterFields(data, fields));
    lines.push(a.bold(origin.replace(/^https?:\/\//, '')));
    lines.push(a.rule);
    for (const [k, v] of Object.entries(filtered)) {
      const label = FIELD_LABELS[k] || k;
      const val = displayValue(v);
      lines.push(`${a.dim(pad(label))}  ${val === 'Unknown' ? a.dim(val) : val}`);
    }
    return lines.join('\n') + '\n';
  }

  const ip = displayValue(data.ip);
  const family = isKnown(ip) ? (ip.includes(':') ? 'IPv6' : 'IPv4') : 'IP';
  const metaParts = [data.colo, data.httpProtocol, data.tlsVersion].filter(isKnown);
  const meta = metaParts.length ? `  ${a.dim('(' + metaParts.join(' · ') + ')')}` : '';

  lines.push(`${a.accent(family.padEnd(4, ' '))}  ${a.bold(ip)}${meta}`);
  lines.push(a.rule);

  const groups = [
    ['Geography', ['city', 'region', 'country', 'continent', 'timezone', 'postalCode', 'metroCode', 'isEUCountry', 'coordinates']],
    ['Transport & Edge', ['asn', 'asOrganization', 'rdns', 'colo', 'httpProtocol', 'requestPriority', 'tlsVersion', 'tlsCipher', 'tlsClientHelloLength', 'botScore', 'verifiedBot', 'staticResource']],
    ['Client & Headers', ['userAgent', 'acceptLanguage', 'clientAcceptEncoding', 'referer', 'cfRay', 'cfVisitor', 'cfIpCountry', 'ja3Hash', 'ja4']],
  ];

  let missingCount = 0;
  for (const [title, keys] of groups) {
    const rows = [];
    for (const key of keys) {
      const val = displayValue(data[key]);
      if (val === 'Unknown') {
        missingCount++;
      } else {
        rows.push([FIELD_LABELS[key] || key, key === 'asn' ? `AS${val}` : val]);
      }
    }
    if (!rows.length) continue;
    lines.push(a.accent(title.toUpperCase()));
    for (const [label, val] of rows) {
      lines.push(`  ${a.dim(pad(label))}  ${val}`);
    }
    lines.push('');
  }

  lines.push(a.rule);
  const footerParts = [];
  if (missingCount > 0) footerParts.push(`${missingCount} fields not reported`);
  footerParts.push(`JSON: ${origin}/?format=json`);
  footerParts.push(`IP: ${origin}/ip`);
  lines.push(a.dim(footerParts.join(' · ')));

  return lines.join('\n') + '\n';
}

function renderHeadersTerminal(headersObj, { ansi = true } = {}) {
  const a = makeAnsiHelpers(ansi);
  const entries = Object.entries(headersObj);
  const width = Math.min(28, Math.max(12, ...entries.map(([k]) => k.length)));
  const lines = [
    `${a.accent('HEADERS')}  ${a.bold(`${entries.length} received`)}`,
    a.rule,
    ...entries.map(([k, v]) => `${a.dim(k.padEnd(width, ' '))}  ${v}`),
  ];
  return lines.join('\n') + '\n';
}

function renderEchoTerminal(echoPayload, { ansi = true } = {}) {
  const a = makeAnsiHelpers(ansi);
  const pad = (label) => label.padEnd(14, ' ');
  const lines = [
    `${a.accent(echoPayload.method)}  ${a.bold(echoPayload.path)}  ${a.dim('(' + echoPayload.edge.colo + ' · ' + echoPayload.edge.httpProtocol + ')')}`,
    a.rule,
    `${a.dim(pad('URL'))}  ${echoPayload.url}`,
    `${a.dim(pad('Client IP'))}  ${echoPayload.edge.ip}`,
    `${a.dim(pad('Timestamp'))}  ${echoPayload.timestamp}`,
  ];
  const qEntries = Object.entries(echoPayload.query);
  if (qEntries.length) {
    lines.push('', a.accent('QUERY'));
    for (const [k, v] of qEntries) {
      lines.push(`  ${a.dim(pad(k))}  ${Array.isArray(v) ? v.join(', ') : v}`);
    }
  }
  lines.push('', a.accent('HEADERS'));
  for (const [k, v] of Object.entries(echoPayload.headers)) {
    lines.push(`  ${a.dim(k.padEnd(22, ' '))}  ${v}`);
  }
  if (echoPayload.bodyBytes > 0) {
    lines.push('', a.accent(`BODY (${echoPayload.bodyBytes} bytes${echoPayload.bodyTruncated ? ', truncated' : ''})`));
    lines.push(echoPayload.body);
  }
  return lines.join('\n') + '\n';
}

function renderLookupTerminal(result, { ansi = true } = {}) {
  const a = makeAnsiHelpers(ansi);
  const pad = (label) => label.padEnd(16, ' ');
  const lines = [
    `${a.accent(result.kind.toUpperCase())}  ${a.bold(result.query)}`,
    a.rule,
  ];
  if (result.dns) {
    lines.push(a.accent('DNS RECORDS'));
    if (result.punycode) lines.push(`  ${a.dim(pad('Punycode'))}  ${result.punycode}`);
    for (const [t, vals] of Object.entries(result.dns)) {
      if (vals.length) lines.push(`  ${a.dim(pad(t))}  ${vals.join(', ')}`);
    }
    lines.push('');
  }
  if (isKnown(result.ip)) {
    lines.push(a.accent('NETWORK & RDAP'));
    lines.push(`  ${a.dim(pad('Resolved IP'))}  ${result.ip}`);
    if (result.mappedIpv4) lines.push(`  ${a.dim(pad('Mapped IPv4'))}  ${result.mappedIpv4}`);
    if (isKnown(result.rdns)) lines.push(`  ${a.dim(pad('Reverse DNS'))}  ${result.rdns}`);
    if (result.rdap && result.rdap.ok) {
      const r = result.rdap;
      for (const [k, v] of [
        ['CIDR', r.cidr],
        ['Network Name', r.name],
        ['Organization', r.organization],
        ['Country', r.country],
        ['Abuse Contact', r.abuseEmail],
        ['Type', r.type],
        ['Status', r.status],
        ['Registered', r.registered],
        ['Last Changed', r.lastChanged],
        ['Source', r.source],
      ]) {
        if (isKnown(v)) lines.push(`  ${a.dim(pad(k))}  ${v}`);
      }
    } else if (result.rdap && result.rdap.error) {
      lines.push(`  ${a.dim(pad('RDAP'))}  ${result.rdap.error}`);
    }
  }
  return lines.join('\n') + '\n';
}

// HTML component builders
function renderKeyValueRows(entries, t) {
  return entries
    .map(([label, value, rawOverride]) => {
      const valStr = displayValue(value);
      const copyVal = rawOverride !== undefined ? displayValue(rawOverride) : valStr;
      const isLong = valStr.length > 44 || label.toLowerCase().includes('user-agent') || label.toLowerCase().includes('cookie');
      return `<div class="spec-row${isLong ? ' is-long' : ''}">
        <dt>${escapeHtml(label)}</dt>
        <dd>
          <span class="spec-value">${escapeHtml(valStr)}</span>
          <button class="row-copy" type="button" data-copy-value="${escapeHtml(copyVal)}" aria-label="${escapeHtml(t.copy)} ${escapeHtml(label)}">${escapeHtml(t.copy)}</button>
        </dd>
      </div>`;
    })
    .join('');
}

function renderDataRows(keys, data, t) {
  const present = [];
  const missing = [];
  for (const key of keys) {
    const raw = displayValue(data[key]);
    if (raw === 'Unknown') {
      missing.push(key);
    } else {
      let shown = raw;
      if (key === 'isEUCountry') {
        shown = raw === 'Yes' ? t.yes : raw === 'No' ? t.no : raw;
      }
      present.push([t.fieldLabels[key] || FIELD_LABELS[key] || key, shown, raw]);
    }
  }
  return { rowsHtml: renderKeyValueRows(present, t), missing, presentCount: present.length };
}

function renderWorldLocator(lat, lon, hasCoords, city, country, t) {
  const graticuleLines = [];
  for (let x = 60; x < 360; x += 60) {
    const isPrime = x === 180;
    graticuleLines.push(
      `<line x1="${x}" y1="0" x2="${x}" y2="180" class="${isPrime ? 'map-axis' : 'map-grid'}" />`
    );
  }
  for (let y = 30; y < 180; y += 30) {
    const isEq = y === 90;
    graticuleLines.push(
      `<line x1="0" y1="${y}" x2="360" y2="${y}" class="${isEq ? 'map-axis' : 'map-grid'}" />`
    );
  }

  let marker = '';
  let coordText = t.coordsUnavailable;
  let mapUrl = '';
  if (hasCoords) {
    const x = Math.max(4, Math.min(356, ((lon + 180) / 360) * 360));
    const y = Math.max(4, Math.min(176, ((90 - lat) / 180) * 180));
    coordText = formatCoordLabel(lat, lon);
    mapUrl = `https://www.openstreetmap.org/?mlat=${lat.toFixed(6)}&mlon=${lon.toFixed(6)}#map=10/${lat.toFixed(6)}/${lon.toFixed(6)}`;
    marker = `
      <line x1="${x.toFixed(2)}" y1="0" x2="${x.toFixed(2)}" y2="180" class="map-crosshair" />
      <line x1="0" y1="${y.toFixed(2)}" x2="360" y2="${y.toFixed(2)}" class="map-crosshair" />
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="8" class="map-halo" />
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="3.4" class="map-pin" />
    `;
  }

  const placeLabel = [city !== 'Unknown' ? city : '', country !== 'Unknown' ? country : '']
    .filter(Boolean)
    .join(', ');

  return `<figure class="locator-card">
    <div class="locator-head">
      <span class="micro-label">${escapeHtml(t.approxPos)}</span>
      ${mapUrl ? `<a class="inline-link" href="${escapeHtml(mapUrl)}" target="_blank" rel="noreferrer">OpenStreetMap ↗</a>` : ''}
    </div>
    <svg class="world-svg" viewBox="0 0 360 180" role="img" aria-label="${escapeHtml(hasCoords ? t.mapAria(placeLabel || coordText) : t.mapAriaEmpty)}">
      ${graticuleLines.join('')}
      <path d="${WORLD_LAND_PATH}" class="map-land" />
      ${marker}
      <text x="6" y="86" class="map-deg">0°</text>
      <text x="184" y="12" class="map-deg">0°</text>
      <text x="6" y="26" class="map-deg">60°N</text>
      <text x="6" y="146" class="map-deg">60°S</text>
    </svg>
    <figcaption class="locator-foot">
      <span class="mono">${escapeHtml(coordText)}</span>
      ${placeLabel ? `<span class="locator-place">${escapeHtml(placeLabel)}</span>` : ''}
    </figcaption>
  </figure>`;
}

const BASE_CSS = `
    :root {
      color-scheme: light;
      --bg: #F6F5F1;
      --surface: #FFFFFF;
      --subtle: #ECE9E1;
      --ink: #14171A;
      --ink-2: #4A5158;
      --ink-3: #666E76;
      --rule: #D6D2C9;
      --rule-strong: #14171A;
      --accent: #C8431A;
      --accent-soft: rgba(200, 67, 26, 0.11);
      --ok: #1E7A4C;
      --ok-soft: rgba(30, 122, 76, 0.11);
      --map-land: #E3DFD5;
      --map-grid: #DFDBD1;
      --map-axis: #C7C2B6;
      --sans: ui-sans-serif, -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
      --mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        color-scheme: dark;
        --bg: #111315;
        --surface: #171A1D;
        --subtle: #1E2226;
        --ink: #F1EFE9;
        --ink-2: #B8B5AD;
        --ink-3: #8D8A82;
        --rule: #2A2E33;
        --rule-strong: #EAE7E0;
        --accent: #F06A3E;
        --accent-soft: rgba(240, 106, 62, 0.15);
        --ok: #44B87C;
        --ok-soft: rgba(68, 184, 124, 0.15);
        --map-land: #23272C;
        --map-grid: #1F2327;
        --map-axis: #363B42;
      }
    }
    :root[data-theme="dark"] {
      color-scheme: dark;
      --bg: #111315;
      --surface: #171A1D;
      --subtle: #1E2226;
      --ink: #F1EFE9;
      --ink-2: #B8B5AD;
      --ink-3: #8D8A82;
      --rule: #2A2E33;
      --rule-strong: #EAE7E0;
      --accent: #F06A3E;
      --accent-soft: rgba(240, 106, 62, 0.15);
      --ok: #44B87C;
      --ok-soft: rgba(68, 184, 124, 0.15);
      --map-land: #23272C;
      --map-grid: #1F2327;
      --map-axis: #363B42;
    }

    *, *::before, *::after { box-sizing: border-box; }
    html { min-width: 320px; }
    body {
      margin: 0;
      min-height: 100vh;
      background: var(--bg);
      color: var(--ink);
      font-family: var(--sans);
      font-size: 14px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }
    a { color: inherit; }
    button, input, select { font: inherit; color: inherit; }
    a:focus-visible, button:focus-visible, summary:focus-visible, input:focus-visible, select:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    .mono { font-family: var(--mono); font-variant-numeric: tabular-nums; }
    .shell { width: min(1160px, calc(100% - 48px)); margin: 0 auto; }

    /* Topbar */
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      min-height: 54px;
      padding: 10px 0;
      border-bottom: 1px solid var(--rule);
    }
    .topbar-left { display: flex; align-items: center; gap: 18px; min-width: 0; }
    .brand {
      display: inline-flex; align-items: center; gap: 10px;
      text-decoration: none; font-family: var(--mono); font-size: 13px;
      font-weight: 600; letter-spacing: -0.01em; white-space: nowrap;
    }
    .brand-mark {
      display: inline-grid; place-items: center; width: 24px; height: 24px;
      border-radius: 3px; background: var(--ink); color: var(--bg);
      font-size: 11px; font-weight: 700; letter-spacing: -0.02em;
    }
    .brand-host { color: var(--ink-2); font-weight: 500; }
    .route-nav {
      display: inline-flex; align-items: center; gap: 2px;
      padding-left: 14px; border-left: 1px solid var(--rule);
    }
    .route-tab {
      padding: 4px 8px; border-radius: 3px; font-family: var(--mono);
      font-size: 12px; color: var(--ink-3); text-decoration: none;
      transition: color 140ms ease, background-color 140ms ease;
    }
    .route-tab:hover { color: var(--ink); background: var(--subtle); }
    .route-tab[aria-current="page"] { color: var(--ink); font-weight: 600; background: var(--subtle); }
    .topbar-right { display: flex; align-items: center; gap: 10px; flex: 0 0 auto; }
    .edge-status {
      display: inline-flex; align-items: center; gap: 7px;
      font-family: var(--mono); font-size: 12px; color: var(--ink-2);
    }
    .edge-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); flex: 0 0 auto; }
    .nav-link, .theme-btn {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 9px; border: 1px solid var(--rule); border-radius: 3px;
      background: transparent; color: var(--ink-2); font-family: var(--mono);
      font-size: 12px; text-decoration: none; cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
    }
    .nav-link:hover, .theme-btn:hover { border-color: var(--ink); color: var(--ink); background: var(--subtle); }

    /* Specimen header */
    .specimen { padding: 34px 0 26px; border-bottom: 1.5px solid var(--rule-strong); }
    .specimen-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
    .micro-label {
      font-family: var(--mono); font-size: 11px; font-weight: 600;
      letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-3);
    }
    .specimen-tag { display: inline-flex; align-items: center; gap: 8px; }
    .family-badge {
      display: inline-block; padding: 2px 6px; border-radius: 2px;
      background: var(--accent-soft); color: var(--accent);
      font-family: var(--mono); font-size: 11px; font-weight: 600;
      letter-spacing: 0.05em; text-transform: uppercase;
    }
    .badge-ok { background: var(--ok-soft); color: var(--ok); }
    .specimen-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
    .ip-display {
      margin: 0; min-width: 0; font-family: var(--mono);
      font-size: clamp(2.1rem, 5.2vw, 4.35rem); font-weight: 600;
      letter-spacing: -0.04em; line-height: 1.04;
      font-variant-numeric: tabular-nums; color: var(--ink); overflow-wrap: anywhere;
    }
    .ip-display.is-ipv6 { font-size: clamp(1.35rem, 3vw, 2.55rem); letter-spacing: -0.025em; line-height: 1.15; }
    .page-title {
      margin: 0; min-width: 0; font-family: var(--mono);
      font-size: clamp(1.7rem, 3.6vw, 2.85rem); font-weight: 600;
      letter-spacing: -0.035em; line-height: 1.1; color: var(--ink);
      overflow-wrap: anywhere;
    }
    .page-sub { margin: 10px 0 0; color: var(--ink-2); font-size: 14px; }
    .specimen-actions { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; padding-bottom: 4px; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 7px;
      height: 36px; padding: 0 14px; border-radius: 3px; border: 1px solid var(--ink);
      font-family: var(--mono); font-size: 12px; font-weight: 600; cursor: pointer;
      white-space: nowrap; text-decoration: none;
      transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
    }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-primary { background: var(--ink); color: var(--bg); }
    .btn-primary:hover:not(:disabled) { background: var(--accent); border-color: var(--accent); color: #FFFFFF; }
    .btn-secondary { background: transparent; border-color: var(--rule); color: var(--ink); }
    .btn-secondary:hover:not(:disabled) { border-color: var(--ink); background: var(--subtle); }
    .btn[data-state="copied"] { background: var(--accent); border-color: var(--accent); color: #FFFFFF; }
    .btn-sm { height: 28px; padding: 0 10px; font-size: 11px; }

    /* Search bar for /lookup */
    .lookup-form { display: flex; gap: 8px; margin-top: 18px; max-width: 560px; }
    .lookup-input {
      flex: 1 1 auto; min-width: 0; height: 36px; padding: 0 12px;
      border: 1px solid var(--rule); border-radius: 3px; background: var(--surface);
      font-family: var(--mono); font-size: 13px; color: var(--ink);
    }
    .lookup-input:focus { border-color: var(--ink); }
    .select-box {
      height: 36px; padding: 0 10px; border: 1px solid var(--rule); border-radius: 3px;
      background: var(--surface); font-family: var(--mono); font-size: 12px; color: var(--ink);
    }

    /* 4-column readout strip */
    .readout-strip {
      display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
      border-bottom: 1px solid var(--rule);
    }
    .readout-cell { min-width: 0; padding: 18px 20px 18px 0; }
    .readout-cell + .readout-cell { padding-left: 20px; border-left: 1px solid var(--rule); }
    .readout-value {
      margin: 6px 0 2px; font-size: 16px; font-weight: 600; letter-spacing: -0.015em;
      color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .readout-value.mono { font-size: 15px; }
    .readout-value.metric-big { font-family: var(--mono); font-size: 24px; letter-spacing: -0.03em; }
    .readout-value.is-unknown { color: var(--ink-3); font-weight: 500; }
    .readout-sub {
      font-family: var(--mono); font-size: 12px; color: var(--ink-3);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .flag { margin-right: 6px; font-style: normal; }

    /* Workspace */
    .workspace {
      display: grid; grid-template-columns: minmax(0, 1.22fr) minmax(300px, 0.78fr);
      gap: 44px; padding: 32px 0 40px; align-items: start;
    }
    .spec-section + .spec-section { margin-top: 32px; }
    .section-head {
      display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
      padding-bottom: 8px; border-bottom: 1px solid var(--rule-strong);
    }
    .section-head h2 {
      margin: 0; font-size: 13px; font-weight: 650; letter-spacing: 0.04em;
      text-transform: uppercase; color: var(--ink);
    }
    html[lang="zh-CN"] .section-head h2 { text-transform: none; letter-spacing: 0.01em; font-size: 13.5px; }
    .section-count { font-family: var(--mono); font-size: 11px; color: var(--ink-3); }
    .spec-list { margin: 0; }
    .spec-row {
      display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 16px;
      align-items: baseline; padding: 10px 0; border-bottom: 1px solid var(--rule);
    }
    .spec-row dt { font-size: 13px; color: var(--ink-2); overflow-wrap: anywhere; }
    .spec-row dd {
      margin: 0; min-width: 0; display: flex; align-items: baseline;
      justify-content: space-between; gap: 12px;
    }
    .spec-value {
      min-width: 0; font-family: var(--mono); font-size: 13px; line-height: 1.48;
      color: var(--ink); overflow-wrap: anywhere; font-variant-numeric: tabular-nums;
    }
    .spec-row.is-long .spec-value { font-size: 12.5px; line-height: 1.55; }
    .row-copy {
      flex: 0 0 auto; padding: 2px 7px; border: 1px solid transparent; border-radius: 2px;
      background: transparent; color: var(--ink-3); font-family: var(--mono);
      font-size: 11px; cursor: pointer; opacity: 0;
      transition: opacity 120ms ease, color 120ms ease, border-color 120ms ease, background-color 120ms ease;
    }
    .spec-row:hover .row-copy, .spec-row:focus-within .row-copy, .row-copy[data-state="copied"] { opacity: 1; }
    .row-copy:hover { color: var(--ink); border-color: var(--rule); background: var(--subtle); }
    .row-copy[data-state="copied"] { color: var(--accent); border-color: var(--accent); background: var(--accent-soft); }
    .empty-note {
      padding: 14px 0; color: var(--ink-3); font-family: var(--mono);
      font-size: 12.5px; border-bottom: 1px solid var(--rule); margin: 0;
    }

    /* Side rail & Cards */
    .side-rail { display: flex; flex-direction: column; gap: 20px; position: sticky; top: 20px; }
    .locator-card, .cli-card, .utility-card {
      margin: 0; padding: 16px; background: var(--surface);
      border: 1px solid var(--rule); border-radius: 4px;
    }
    .locator-head, .cli-head {
      display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px;
    }
    .inline-link {
      font-family: var(--mono); font-size: 11.5px; color: var(--accent);
      text-decoration: none; text-underline-offset: 2px;
    }
    .inline-link:hover { text-decoration: underline; }
    .world-svg {
      display: block; width: 100%; height: auto; background: var(--bg);
      border: 1px solid var(--rule); border-radius: 2px;
    }
    .map-grid { stroke: var(--map-grid); stroke-width: 0.5; }
    .map-axis { stroke: var(--map-axis); stroke-width: 0.7; stroke-dasharray: 2 2; }
    .map-land { fill: var(--map-land); stroke: var(--map-axis); stroke-width: 0.4; }
    .map-crosshair { stroke: var(--accent); stroke-width: 0.7; stroke-dasharray: 2 2; opacity: 0.7; }
    .map-halo { fill: var(--accent-soft); stroke: var(--accent); stroke-width: 0.8; }
    .map-pin { fill: var(--accent); }
    .map-deg { font-family: var(--mono); font-size: 7px; fill: var(--ink-3); }
    .locator-foot {
      display: flex; align-items: baseline; justify-content: space-between;
      gap: 10px; margin-top: 10px; font-size: 12px; color: var(--ink-2);
    }
    .locator-place { color: var(--ink-3); text-align: right; }

    /* Dual-stack card */
    .stack-rows { display: flex; flex-direction: column; gap: 8px; }
    .stack-row {
      display: flex; align-items: baseline; justify-content: space-between; gap: 10px;
      padding: 7px 10px; background: var(--bg); border: 1px solid var(--rule); border-radius: 3px;
      font-family: var(--mono); font-size: 12px;
    }
    .stack-tag { color: var(--ink-3); font-size: 11px; font-weight: 600; flex: 0 0 38px; }
    .stack-val { min-width: 0; overflow-wrap: anywhere; text-align: right; color: var(--ink); }
    .stack-val.is-dim { color: var(--ink-3); }
    .stack-verdict {
      margin-top: 10px; padding: 7px 10px; border-radius: 3px; font-family: var(--mono);
      font-size: 11.5px; background: var(--subtle); color: var(--ink-2); display: none;
    }
    .stack-verdict.is-visible { display: block; }
    .stack-verdict.is-split { background: var(--accent-soft); color: var(--accent); }
    .stack-verdict.is-ok { background: var(--ok-soft); color: var(--ok); }

    /* Speed sparkline & progress */
    .spark-wrap {
      margin-top: 14px; padding: 14px; background: var(--surface);
      border: 1px solid var(--rule); border-radius: 4px;
    }
    .spark-svg { display: block; width: 100%; height: 112px; }
    .spark-bar { fill: var(--ink); }
    .spark-bar.is-peak { fill: var(--accent); }
    .spark-grid { stroke: var(--rule); stroke-width: 0.7; stroke-dasharray: 2 2; }
    .spark-text { font-family: var(--mono); font-size: 10px; fill: var(--ink-3); }
    .progress-track {
      height: 4px; width: 100%; background: var(--subtle); border-radius: 2px;
      overflow: hidden; margin-top: 14px;
    }
    .progress-fill {
      height: 100%; width: 0%; background: var(--accent);
      transition: width 120ms linear;
    }
    .speed-log { margin: 8px 0 0; font-family: var(--mono); font-size: 12px; color: var(--ink-3); }

    /* CLI commands */
    .cli-cmd {
      display: flex; align-items: flex-start; justify-content: space-between;
      gap: 10px; padding: 7px 10px; background: var(--bg);
      border: 1px solid var(--rule); border-radius: 3px; margin-bottom: 8px;
    }
    .cli-cmd:last-of-type { margin-bottom: 0; }
    .cli-cmd code {
      min-width: 0; font-family: var(--mono); font-size: 11.2px; line-height: 1.5;
      color: var(--ink); white-space: pre-wrap; overflow-wrap: anywhere;
    }
    .mini-copy {
      flex: 0 0 auto; padding: 3px 8px; border: 1px solid var(--rule); border-radius: 2px;
      background: var(--surface); color: var(--ink-2); font-family: var(--mono);
      font-size: 11px; cursor: pointer;
    }
    .mini-copy:hover { border-color: var(--ink); color: var(--ink); }
    .mini-copy[data-state="copied"] { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
    .endpoint-tags {
      display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px;
      padding-top: 10px; border-top: 1px solid var(--rule);
    }
    .endpoint-tag {
      padding: 2px 7px; border: 1px solid var(--rule); border-radius: 2px;
      font-family: var(--mono); font-size: 11px; color: var(--ink-2);
      text-decoration: none; background: var(--bg);
    }
    .endpoint-tag:hover { border-color: var(--ink); color: var(--ink); }

    /* Disclosures */
    .disclosure { border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); }
    .disclosure + .disclosure { border-top: 0; }
    .disclosure summary {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 0; cursor: pointer; list-style: none; font-family: var(--mono);
      font-size: 12px; color: var(--ink-2);
    }
    .disclosure summary::-webkit-details-marker { display: none; }
    .disclosure summary:hover { color: var(--ink); }
    .disclosure-caret { font-size: 11px; color: var(--ink-3); transition: transform 140ms ease; }
    .disclosure[open] .disclosure-caret { transform: rotate(90deg); }
    .json-pre {
      margin: 0 0 14px; padding: 12px; max-height: 300px; overflow: auto;
      background: var(--surface); border: 1px solid var(--rule); border-radius: 3px;
      font-family: var(--mono); font-size: 11.5px; line-height: 1.5; color: var(--ink);
    }
    .badge-preview {
      display: flex; flex-direction: column; gap: 10px; margin: 0 0 14px;
    }
    .badge-preview img { max-width: 100%; height: 24px; width: auto; align-self: flex-start; }
    .missing-list { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 14px; padding: 0; list-style: none; }
    .missing-chip {
      padding: 3px 7px; border: 1px solid var(--rule); border-radius: 2px;
      font-family: var(--mono); font-size: 11px; color: var(--ink-3); background: var(--subtle);
    }

    /* Toast & Footer */
    .toast {
      position: fixed; right: 24px; bottom: 24px; padding: 8px 12px;
      background: var(--ink); color: var(--bg); font-family: var(--mono);
      font-size: 12px; border-radius: 3px; opacity: 0; transform: translateY(6px);
      pointer-events: none; transition: opacity 150ms ease, transform 150ms ease;
    }
    .toast.is-visible { opacity: 1; transform: translateY(0); }
    .footer {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 18px 0 32px; border-top: 1px solid var(--rule);
      font-family: var(--mono); font-size: 11.5px; color: var(--ink-3);
    }
    .footer a { text-decoration: none; color: var(--ink-2); }
    .footer a:hover { color: var(--accent); text-decoration: underline; }

    @media (max-width: 960px) {
      .workspace { grid-template-columns: 1fr; gap: 32px; }
      .side-rail { position: static; }
      .readout-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .readout-cell:nth-child(3) { padding-left: 0; border-left: 0; }
      .readout-cell:nth-child(n+3) { border-top: 1px solid var(--rule); }
    }
    @media (max-width: 780px) {
      .shell { width: calc(100% - 32px); }
      .specimen { padding: 26px 0 22px; }
      .specimen-row { flex-direction: column; align-items: flex-start; gap: 16px; }
      .spec-row { grid-template-columns: 1fr; gap: 4px; }
      .row-copy { opacity: 1; }
      .topbar-right .edge-status, .route-nav { display: none; }
      .footer { flex-direction: column; align-items: flex-start; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition-duration: 0.01ms !important; }
    }
`;

const BASE_SCRIPT = `
    (function () {
      const jsonNode = document.getElementById('snapshot-data');
      const rawJson = jsonNode ? jsonNode.textContent : '{}';
      const preview = document.getElementById('json-preview');
      if (preview) preview.textContent = rawJson;

      let L = {};
      try {
        const i18nNode = document.getElementById('ui-i18n');
        if (i18nNode) L = JSON.parse(i18nNode.textContent || '{}');
      } catch (e) {}
      const fmt = (tpl, vars) => String(tpl || '').replace(/\\{(\\w+)\\}/g, (_, k) => (vars && vars[k] !== undefined ? vars[k] : ''));

      const toast = document.getElementById('toast');
      let toastTimer = null;
      function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1500);
      }

      function copyText(text, btn, labelNode, doneLabel) {
        if (!text || text === 'Unknown') return;
        const applyFeedback = () => {
          if (btn) {
            const prev = labelNode ? labelNode.textContent : '';
            btn.dataset.state = 'copied';
            if (labelNode) labelNode.textContent = doneLabel || L.copied || 'Copied';
            setTimeout(() => {
              btn.dataset.state = '';
              if (labelNode) labelNode.textContent = prev;
            }, 1300);
          }
          showToast(doneLabel || L.copiedToast || 'Copied to clipboard');
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(applyFeedback).catch(() => showToast(L.copyFailed || 'Copy failed'));
        } else {
          showToast(L.clipboardUnavailable || 'Clipboard unavailable');
        }
      }

      document.querySelectorAll('[data-copy-value]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-copy-value') || '';
          const span = btn.querySelector('span') || btn;
          copyText(val, btn, span, L.copied || 'Copied');
        });
      });

      const copyJsonBtn = document.getElementById('copy-json-btn');
      if (copyJsonBtn) {
        copyJsonBtn.addEventListener('click', () => {
          const span = copyJsonBtn.querySelector('span') || copyJsonBtn;
          copyText(rawJson, copyJsonBtn, span, L.copiedJson || 'Copied JSON');
        });
      }

      const langBtn = document.getElementById('lang-toggle');
      if (langBtn) {
        langBtn.addEventListener('click', () => {
          const next = langBtn.getAttribute('data-next-lang') || 'en';
          document.cookie = 'ip-lang=' + encodeURIComponent(next) + '; Path=/; Max-Age=31536000; SameSite=Lax';
          const u = new URL(window.location.href);
          u.searchParams.delete('lang');
          window.location.href = u.pathname + u.search + u.hash;
        });
      }

      const themeBtn = document.getElementById('theme-toggle');
      const modes = ['auto', 'light', 'dark'];
      function applyTheme(mode) {
        if (mode === 'auto') document.documentElement.removeAttribute('data-theme');
        else document.documentElement.setAttribute('data-theme', mode);
        if (themeBtn) {
          const label = (L.themeModes && L.themeModes[mode]) || (mode.charAt(0).toUpperCase() + mode.slice(1));
          themeBtn.textContent = (L.themePrefix || 'Theme: ') + label;
        }
      }
      let currentMode = 'auto';
      try {
        const saved = localStorage.getItem('ip-theme');
        if (modes.includes(saved)) currentMode = saved;
      } catch (e) {}
      applyTheme(currentMode);
      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          currentMode = modes[(modes.indexOf(currentMode) + 1) % modes.length];
          try { localStorage.setItem('ip-theme', currentMode); } catch (e) {}
          applyTheme(currentMode);
        });
      }

      // Dual-stack v4/v6 probe on overview page
      const stackBtn = document.getElementById('stack-check-btn');
      if (stackBtn) {
        const v4El = document.getElementById('stack-v4');
        const v6El = document.getElementById('stack-v6');
        const verdictEl = document.getElementById('stack-verdict');
        const currentCountry = stackBtn.getAttribute('data-current-country') || '';

        async function fetchIpWithTimeout(url) {
          const ctrl = new AbortController();
          const t = setTimeout(() => ctrl.abort(), 3500);
          try {
            const res = await fetch(url, { mode: 'cors', cache: 'no-store', signal: ctrl.signal });
            if (!res.ok) return null;
            return (await res.text()).trim();
          } catch {
            return null;
          } finally {
            clearTimeout(t);
          }
        }

        async function fetchCountry(ip) {
          try {
            const res = await fetch('/lookup/' + encodeURIComponent(ip) + '?format=json', { cache: 'no-store' });
            if (!res.ok) return '';
            const j = await res.json();
            return (j.rdap && j.rdap.ok && j.rdap.country && j.rdap.country !== 'Unknown') ? j.rdap.country : '';
          } catch {
            return '';
          }
        }

        stackBtn.addEventListener('click', async () => {
          stackBtn.disabled = true;
          stackBtn.textContent = L.checking || 'Checking…';
          if (verdictEl) {
            verdictEl.className = 'stack-verdict is-visible';
            verdictEl.textContent = L.probing || 'Probing IPv4 and IPv6 egress…';
          }
          const [v4, v6] = await Promise.all([
            fetchIpWithTimeout('https://ipv4.icanhazip.com/'),
            fetchIpWithTimeout('https://ipv6.icanhazip.com/'),
          ]);
          if (v4El) {
            v4El.textContent = v4 || L.unavailable || 'Unavailable';
            v4El.classList.toggle('is-dim', !v4);
          }
          if (v6El) {
            v6El.textContent = v6 || L.unavailable || 'Unavailable';
            v6El.classList.toggle('is-dim', !v6);
          }

          if (verdictEl) {
            if (v4 && v6) {
              const [c4, c6] = await Promise.all([fetchCountry(v4), fetchCountry(v6)]);
              const label4 = c4 || currentCountry || '?';
              const label6 = c6 || '?';
              if (c4 && c6 && c4 !== c6) {
                verdictEl.className = 'stack-verdict is-visible is-split';
                verdictEl.textContent = fmt(L.splitRouting, { v4: label4, v6: label6 });
              } else {
                verdictEl.className = 'stack-verdict is-visible is-ok';
                verdictEl.textContent = (L.dualStackActive || 'Dual-stack active') + (c4 ? ' · ' + c4 : '');
              }
            } else if (v4) {
              verdictEl.className = 'stack-verdict is-visible is-ok';
              verdictEl.textContent = L.ipv4Only || 'IPv4 only';
            } else if (v6) {
              verdictEl.className = 'stack-verdict is-visible is-ok';
              verdictEl.textContent = L.ipv6Only || 'IPv6 only';
            } else {
              verdictEl.className = 'stack-verdict is-visible';
              verdictEl.textContent = L.probeBlocked || 'Probe blocked or timed out';
            }
          }
          stackBtn.disabled = false;
          stackBtn.textContent = L.recheck || 'Recheck';
        });
      }

      // Lookup search form navigation
      const lookupForm = document.getElementById('lookup-form');
      if (lookupForm) {
        lookupForm.addEventListener('submit', (e) => {
          const inp = document.getElementById('lookup-input');
          const val = (inp && inp.value || '').trim();
          if (!val) {
            e.preventDefault();
            return;
          }
          e.preventDefault();
          window.location.href = '/lookup/' + encodeURIComponent(val);
        });
      }

      // Speed test runner on /speed
      const runSpeedBtn = document.getElementById('run-speed-btn');
      if (runSpeedBtn) {
        let abortCtrl = null;
        const sizeSelect = document.getElementById('speed-size');
        const fillEl = document.getElementById('speed-progress');
        const logEl = document.getElementById('speed-log');
        const rttMain = document.getElementById('m-rtt');
        const rttSub = document.getElementById('m-rtt-sub');
        const jitMain = document.getElementById('m-jitter');
        const jitSub = document.getElementById('m-jitter-sub');
        const downMain = document.getElementById('m-down');
        const downSub = document.getElementById('m-down-sub');
        const upMain = document.getElementById('m-up');
        const upSub = document.getElementById('m-up-sub');
        const sparkSvg = document.getElementById('spark-svg');
        const setRow = (id, text) => {
          const n = document.getElementById(id);
          if (n) n.textContent = text;
        };

        function percentile(sorted, p) {
          if (!sorted.length) return 0;
          const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
          return sorted[Math.max(0, idx)];
        }

        function renderSparkline(samples) {
          if (!sparkSvg || !samples.length) return;
          const max = Math.max(10, ...samples) * 1.15;
          const w = 600, h = 112, padB = 20, padT = 10, plotH = h - padB - padT;
          const step = w / 10;
          const barW = step * 0.56;
          const maxVal = Math.max(...samples);
          let out = '<line x1="0" y1="' + padT + '" x2="' + w + '" y2="' + padT + '" class="spark-grid"/>';
          out += '<line x1="0" y1="' + (padT + plotH / 2) + '" x2="' + w + '" y2="' + (padT + plotH / 2) + '" class="spark-grid"/>';
          out += '<line x1="0" y1="' + (h - padB) + '" x2="' + w + '" y2="' + (h - padB) + '" class="spark-grid"/>';
          samples.forEach((v, i) => {
            const bh = Math.max(3, (v / max) * plotH);
            const x = i * step + (step - barW) / 2;
            const y = h - padB - bh;
            const cls = v === maxVal && samples.length > 1 ? 'spark-bar is-peak' : 'spark-bar';
            out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="1.5" class="' + cls + '"/>';
            out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (h - 5) + '" text-anchor="middle" class="spark-text">' + Math.round(v) + '</text>';
          });
          sparkSvg.innerHTML = out;
        }

        runSpeedBtn.addEventListener('click', async () => {
          if (abortCtrl) {
            abortCtrl.abort();
            abortCtrl = null;
            runSpeedBtn.textContent = L.runSpeed || 'Run Speed Test';
            if (logEl) logEl.textContent = L.testStopped || 'Test stopped.';
            return;
          }
          abortCtrl = new AbortController();
          const signal = abortCtrl.signal;
          const downBytes = Number(sizeSelect ? sizeSelect.value : 10485760) || 10485760;
          const upBytes = Math.min(downBytes, 4 * 1024 * 1024);

          runSpeedBtn.textContent = L.stop || 'Stop';
          if (fillEl) fillEl.style.width = '4%';
          const samples = [];

          try {
            if (logEl) logEl.textContent = L.warming || 'Warming edge connection…';
            await fetch('/ping?w=1', { cache: 'no-store', signal });

            for (let i = 0; i < 10; i++) {
              if (logEl) logEl.textContent = fmt(L.measuringRtt, { i: i + 1 });
              const t0 = performance.now();
              await fetch('/ping?n=' + i + '&t=' + Date.now(), { cache: 'no-store', signal });
              const dt = performance.now() - t0;
              samples.push(dt);
              renderSparkline(samples);
              const sorted = [...samples].sort((a, b) => a - b);
              const med = percentile(sorted, 50);
              const min = sorted[0];
              const p95 = percentile(sorted, 95);
              let jitter = 0;
              if (samples.length > 1) {
                let diffSum = 0;
                for (let j = 1; j < samples.length; j++) diffSum += Math.abs(samples[j] - samples[j - 1]);
                jitter = diffSum / (samples.length - 1);
              }
              if (rttMain) { rttMain.textContent = med.toFixed(1) + ' ms'; rttMain.classList.remove('is-unknown'); }
              if (rttSub) rttSub.textContent = fmt(L.minP95, { min: min.toFixed(1), p95: p95.toFixed(1) });
              if (jitMain) { jitMain.textContent = jitter.toFixed(1) + ' ms'; jitMain.classList.remove('is-unknown'); }
              if (jitSub) jitSub.textContent = fmt(L.meanDelta, { n: samples.length });
              setRow('s-min', min.toFixed(1) + ' ms');
              setRow('s-med', med.toFixed(1) + ' ms');
              setRow('s-p95', p95.toFixed(1) + ' ms');
              setRow('s-jit', jitter.toFixed(1) + ' ms');
              if (fillEl) fillEl.style.width = (8 + (i + 1) * 3.2) + '%';
            }

            if (logEl) logEl.textContent = fmt(L.downloading, { mb: (downBytes / 1048576).toFixed(0) });
            const dStart = performance.now();
            const dRes = await fetch('/down?bytes=' + downBytes + '&t=' + Date.now(), { cache: 'no-store', signal });
            const reader = dRes.body.getReader();
            let got = 0;
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              got += value.byteLength;
              const secs = Math.max(0.001, (performance.now() - dStart) / 1000);
              const mbps = (got * 8) / (secs * 1e6);
              if (downMain) { downMain.textContent = mbps.toFixed(1) + ' Mbps'; downMain.classList.remove('is-unknown'); }
              if (fillEl) fillEl.style.width = (40 + (got / downBytes) * 35) + '%';
            }
            const dSecs = Math.max(0.001, (performance.now() - dStart) / 1000);
            const dMbps = (got * 8) / (dSecs * 1e6);
            if (downMain) downMain.textContent = dMbps.toFixed(2) + ' Mbps';
            if (downSub) downSub.textContent = fmt(L.transferSub, { mb: (got / 1048576).toFixed(1), s: dSecs.toFixed(2) });
            setRow('s-down', dMbps.toFixed(2) + ' Mbps (' + (got / 1048576).toFixed(1) + ' MiB)');

            if (logEl) logEl.textContent = fmt(L.uploading, { mb: (upBytes / 1048576).toFixed(0) });
            const payload = new Uint8Array(upBytes);
            const uStart = performance.now();
            const uRes = await fetch('/up?t=' + Date.now(), {
              method: 'POST',
              body: payload,
              cache: 'no-store',
              signal,
            });
            const uJson = await uRes.json();
            const uSecs = Math.max(0.001, (performance.now() - uStart) / 1000);
            const uMbps = (upBytes * 8) / (uSecs * 1e6);
            if (upMain) { upMain.textContent = uMbps.toFixed(2) + ' Mbps'; upMain.classList.remove('is-unknown'); }
            if (upSub) upSub.textContent = fmt(L.transferSub, { mb: (upBytes / 1048576).toFixed(1), s: uSecs.toFixed(2) });
            setRow('s-up', uMbps.toFixed(2) + ' Mbps (' + fmt(L.edgeRx, { ms: uJson.durationMs }) + ')');
            if (fillEl) fillEl.style.width = '100%';
            if (logEl) logEl.textContent = fmt(L.completed, { n: samples.length });
          } catch (err) {
            if (err && err.name !== 'AbortError' && logEl) {
              logEl.textContent = (L.interrupted || 'Test interrupted: ') + (err.message || L.networkError || 'network error');
            }
          } finally {
            abortCtrl = null;
            runSpeedBtn.textContent = L.runAgain || 'Run Again';
          }
        });
      }
    })();
`;

function renderPageShell({
  lang,
  t,
  title,
  description,
  host,
  activeRoute,
  statusText,
  jsonHref,
  mainHtml,
  snapshotObj,
  footerEndpoint,
  status = 200,
}) {
  const navRoutes = ['/', '/lookup', '/speed', '/headers', '/echo'];
  const navHtml = navRoutes
    .map(
      (href) =>
        `<a class="route-tab" href="${href}"${activeRoute === href ? ' aria-current="page"' : ''}>${escapeHtml(t.nav[href])}</a>`
    )
    .join('');

  return new Response(
    `<!DOCTYPE html>
<html lang="${escapeHtml(t.htmlLang)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#F6F5F1" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111315" media="(prefers-color-scheme: dark)">
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <title>${escapeHtml(title)}</title>
  <style>${BASE_CSS}</style>
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand" href="/">
          <span class="brand-mark" aria-hidden="true">IP</span>
          <span class="brand-host">${escapeHtml(host)}</span>
        </a>
        <nav class="route-nav" aria-label="Tools">${navHtml}</nav>
      </div>
      <div class="topbar-right">
        <span class="edge-status"><span class="edge-dot" aria-hidden="true"></span>${escapeHtml(statusText)}</span>
        <a class="nav-link" href="${escapeHtml(jsonHref)}">JSON ↗</a>
        <button class="theme-btn" id="lang-toggle" type="button" data-next-lang="${escapeHtml(t.switchLangTo)}" aria-label="${escapeHtml(t.switchLangAria)}">${escapeHtml(t.switchLang)}</button>
        <button class="theme-btn" id="theme-toggle" type="button" aria-label="Toggle color theme">${escapeHtml(t.client.themePrefix + t.client.themeModes.auto)}</button>
      </div>
    </header>

    <main>${mainHtml}</main>

    <footer class="footer">
      <span>${escapeHtml(t.footerLeft)}</span>
      <a href="${escapeHtml(jsonHref)}">GET ${escapeHtml(footerEndpoint)}</a>
    </footer>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script type="application/json" id="snapshot-data">${safeJsonForScript(snapshotObj)}</script>
  <script type="application/json" id="ui-i18n">${safeJsonForScript(t.client)}</script>
  <script>${BASE_SCRIPT}</script>
</body>
</html>`,
    { status, headers: HTML_SECURITY_HEADERS }
  );
}

function getStatusText(data, t) {
  const parts = [];
  if (isKnown(data.colo)) parts.push(data.colo);
  if (isKnown(data.httpProtocol)) parts.push(data.httpProtocol);
  return parts.length ? parts.join(' · ') : t.edgeSnapshot;
}

function renderCliCommandsCard(origin, commands, jsonHref, t, showPlainTags = false) {
  const cmdHtml = commands
    .map(
      (cmd) => `<div class="cli-cmd">
        <code>${escapeHtml(cmd)}</code>
        <button class="mini-copy" type="button" data-copy-value="${escapeHtml(cmd)}">${escapeHtml(t.copy)}</button>
      </div>`
    )
    .join('');

  const tagsHtml = showPlainTags
    ? `<div class="endpoint-tags" aria-label="Plain text endpoints">
        ${['/ip', '/colo', '/asn', '/country', '/rdns', '/ua', '/badge.svg']
          .map((p) => `<a class="endpoint-tag" href="${p}">${p}</a>`)
          .join('')}
      </div>`
    : '';

  return `<section class="cli-card" aria-labelledby="cli-heading">
    <div class="cli-head">
      <span class="micro-label" id="cli-heading">${escapeHtml(t.cliApi)}</span>
      <a class="inline-link" href="${escapeHtml(jsonHref)}">${escapeHtml(t.rawJson)}</a>
    </div>
    ${cmdHtml}
    ${tagsHtml}
  </section>`;
}

function createOverviewHtmlResponse(data, urlObj, lang) {
  const t = I18N[lang] || I18N.en;
  const origin = urlObj.origin;
  const host = urlObj.host || 'ip';
  const snapshot = toPublicSnapshot(data);

  const ip = displayValue(data.ip);
  const isIpv6 = ip.includes(':');
  const ipFamily = isKnown(ip) ? (isIpv6 ? 'IPv6' : 'IPv4') : t.publicIpBadge;
  const city = displayValue(data.city);
  const country = displayValue(data.country);
  const region = displayValue(data.region);
  const countryCode = /^[A-Za-z]{2}$/.test(country) ? country.toUpperCase() : '';
  const flag = countryCode ? getFlagEmoji(countryCode) : '';
  const locationPrimary =
    [city !== 'Unknown' ? city : '', countryCode || (country !== 'Unknown' ? country : '')]
      .filter(Boolean)
      .join(', ') || t.locationUnavailable;
  const timezone = displayValue(data.timezone);
  const asn = displayValue(data.asn);
  const asnDisplay = isKnown(asn) ? `AS${asn}` : 'Unknown';
  const org = displayValue(data.asOrganization);
  const colo = displayValue(data.colo);
  const protocol = displayValue(data.httpProtocol);
  const tls = displayValue(data.tlsVersion);
  const ray = displayValue(data.cfRay);
  const scheme = parseScheme(displayValue(data.cfVisitor));

  const lat = Number(data.latitude);
  const lon = Number(data.longitude);
  const hasCoords =
    data.latitude !== undefined &&
    data.latitude !== null &&
    data.latitude !== '' &&
    data.longitude !== undefined &&
    data.longitude !== null &&
    data.longitude !== '' &&
    Number.isFinite(lat) &&
    Number.isFinite(lon);

  const geoSection = renderDataRows(
    ['continent', 'region', 'regionCode', 'timezone', 'postalCode', 'metroCode', 'isEUCountry', 'coordinates'],
    data,
    t
  );
  const transportSection = renderDataRows(
    ['httpProtocol', 'requestPriority', 'asn', 'asOrganization', 'rdns', 'colo', 'tlsVersion', 'tlsCipher', 'tlsClientHelloLength', 'botScore', 'verifiedBot', 'staticResource'],
    data,
    t
  );
  const clientSection = renderDataRows(
    ['userAgent', 'acceptLanguage', 'clientAcceptEncoding', 'referer', 'cfRay', 'cfVisitor', 'cfIpCountry', 'ja3Hash', 'ja4'],
    data,
    t
  );
  const allMissing = [...geoSection.missing, ...transportSection.missing, ...clientSection.missing];
  const jsonHref = '/?format=json';
  const badgeMd = `![Edge Status](${origin}/badge.svg)`;

  const cliCommands = [
    `curl ${origin}/ip`,
    `curl ${origin}/cli`,
    `curl ${origin}/1.1.1.1`,
  ];

  const v4Init = !isIpv6 && isKnown(ip) ? ip : t.notProbedYet;
  const v6Init = isIpv6 && isKnown(ip) ? ip : t.notProbedYet;

  const mainHtml = `
      <section class="specimen" aria-labelledby="ip-heading">
        <div class="specimen-meta">
          <div class="specimen-tag">
            <span class="micro-label" id="ip-heading">${escapeHtml(t.publicAddress)}</span>
            <span class="family-badge">${escapeHtml(ipFamily)}</span>
          </div>
          ${region !== 'Unknown' && country !== 'Unknown' ? `<span class="micro-label">${escapeHtml(region)} · ${escapeHtml(country)}</span>` : ''}
        </div>
        <div class="specimen-row">
          <h1 class="ip-display${isIpv6 ? ' is-ipv6' : ''}" id="ip-value">${escapeHtml(ip)}</h1>
          <div class="specimen-actions">
            <button class="btn btn-primary" type="button" id="copy-ip-btn" data-copy-value="${escapeHtml(ip)}">${COPY_ICON}<span>${escapeHtml(t.copyIp)}</span></button>
            <button class="btn btn-secondary" type="button" id="copy-json-btn"><span>${escapeHtml(t.copyJson)}</span></button>
          </div>
        </div>
      </section>

      <section class="readout-strip" aria-label="Connection summary">
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.location)}</span>
          <p class="readout-value${locationPrimary === t.locationUnavailable ? ' is-unknown' : ''}">${flag ? `<span class="flag" aria-hidden="true">${escapeHtml(flag)}</span>` : ''}${escapeHtml(locationPrimary)}</p>
          <p class="readout-sub">${escapeHtml(isKnown(timezone) ? timezone : t.timezoneUnknown)}</p>
        </div>
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.network)}</span>
          <p class="readout-value mono${isKnown(asn) ? '' : ' is-unknown'}">${escapeHtml(asnDisplay)}</p>
          <p class="readout-sub" title="${escapeHtml(org)}">${escapeHtml(isKnown(org) ? org : t.orgUnknown)}</p>
        </div>
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.edgeNode)}</span>
          <p class="readout-value mono${isKnown(colo) ? '' : ' is-unknown'}">${escapeHtml(colo)}</p>
          <p class="readout-sub">${escapeHtml([isKnown(protocol) ? protocol : '', isKnown(tls) ? tls : ''].filter(Boolean).join(' · ') || t.protocolUnknown)}</p>
        </div>
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.cfRay)}</span>
          <p class="readout-value mono${isKnown(ray) ? '' : ' is-unknown'}" title="${escapeHtml(ray)}">${escapeHtml(ray)}</p>
          <p class="readout-sub">${escapeHtml(scheme ? t.schemeRequest(scheme) : t.edgeTrace)}</p>
        </div>
      </section>

      <div class="workspace">
        <div class="spec-column">
          <section class="spec-section" aria-labelledby="geo-heading">
            <div class="section-head">
              <h2 id="geo-heading">${escapeHtml(t.geoHeading)}</h2>
              <span class="section-count">${escapeHtml(t.fields(geoSection.presentCount))}</span>
            </div>
            <dl class="spec-list">${geoSection.rowsHtml}</dl>
          </section>

          <section class="spec-section" aria-labelledby="transport-heading">
            <div class="section-head">
              <h2 id="transport-heading">${escapeHtml(t.transportHeading)}</h2>
              <span class="section-count">${escapeHtml(t.fields(transportSection.presentCount))}</span>
            </div>
            <dl class="spec-list">${transportSection.rowsHtml}</dl>
          </section>

          <section class="spec-section" aria-labelledby="client-heading">
            <div class="section-head">
              <h2 id="client-heading">${escapeHtml(t.clientHeading)}</h2>
              <span class="section-count">${escapeHtml(t.fields(clientSection.presentCount))}</span>
            </div>
            <dl class="spec-list">${clientSection.rowsHtml}</dl>
          </section>
        </div>

        <aside class="side-rail" aria-label="Position, dual-stack, and API tools">
          ${renderWorldLocator(lat, lon, hasCoords, city, country, t)}

          <section class="utility-card" aria-labelledby="stack-heading">
            <div class="cli-head">
              <span class="micro-label" id="stack-heading">${escapeHtml(t.dualStackHeading)}</span>
              <button class="btn btn-secondary btn-sm" type="button" id="stack-check-btn" data-current-country="${escapeHtml(countryCode)}">${escapeHtml(t.checkStack)}</button>
            </div>
            <div class="stack-rows">
              <div class="stack-row"><span class="stack-tag">IPv4</span><span class="stack-val${!isIpv6 && isKnown(ip) ? '' : ' is-dim'}" id="stack-v4">${escapeHtml(v4Init)}</span></div>
              <div class="stack-row"><span class="stack-tag">IPv6</span><span class="stack-val${isIpv6 && isKnown(ip) ? '' : ' is-dim'}" id="stack-v6">${escapeHtml(v6Init)}</span></div>
            </div>
            <div class="stack-verdict" id="stack-verdict" aria-live="polite"></div>
          </section>

          ${renderCliCommandsCard(origin, cliCommands, jsonHref, t, true)}

          <div>
            <details class="disclosure">
              <summary>
                <span>${escapeHtml(t.dynamicBadge)}</span>
                <span class="disclosure-caret" aria-hidden="true">▸</span>
              </summary>
              <div class="badge-preview">
                <img src="/badge.svg" alt="${escapeHtml(t.badgeAlt)}">
                <div class="cli-cmd">
                  <code>${escapeHtml(badgeMd)}</code>
                  <button class="mini-copy" type="button" data-copy-value="${escapeHtml(badgeMd)}">${escapeHtml(t.copy)}</button>
                </div>
              </div>
            </details>
            <details class="disclosure">
              <summary>
                <span>${escapeHtml(t.inspectJson)}</span>
                <span class="disclosure-caret" aria-hidden="true">▸</span>
              </summary>
              <pre class="json-pre" id="json-preview"></pre>
            </details>
            ${
              allMissing.length
                ? `<details class="disclosure">
              <summary>
                <span>${escapeHtml(t.notReported(allMissing.length))}</span>
                <span class="disclosure-caret" aria-hidden="true">▸</span>
              </summary>
              <ul class="missing-list">${allMissing.map((k) => `<li class="missing-chip">${escapeHtml(t.fieldLabels[k] || FIELD_LABELS[k] || k)}</li>`).join('')}</ul>
            </details>`
                : ''
            }
          </div>
        </aside>
      </div>`;

  return renderPageShell({
    lang,
    t,
    title: isKnown(ip) ? `${ip} · ${host}` : `IP · ${host}`,
    description: t.overviewDesc,
    host,
    activeRoute: '/',
    statusText: getStatusText(data, t),
    jsonHref,
    mainHtml,
    snapshotObj: snapshot,
    footerEndpoint: '?format=json',
  });
}

function createLookupHtmlResponse(result, data, urlObj, lang, errorMessage = '', status = 200) {
  const t = I18N[lang] || I18N.en;
  const rl = t.rdapLabels;
  const origin = urlObj.origin;
  const host = urlObj.host || 'ip';
  const queryVal = result ? result.query : '';
  const jsonHref = result ? `/lookup/${encodeURIComponent(result.query)}?format=json` : '/lookup?format=json';

  const examples = ['1.1.1.1', '8.8.8.8', '2606:4700::1111', 'github.com']
    .map((ex) => `<a class="endpoint-tag" href="/lookup/${encodeURIComponent(ex)}">${escapeHtml(ex)}</a>`)
    .join('');

  let bodyHtml = '';
  if (errorMessage) {
    bodyHtml = `<div class="workspace"><div class="spec-column"><p class="empty-note">${escapeHtml(errorMessage)}</p></div></div>`;
  } else if (!result) {
    bodyHtml = `<div class="workspace">
      <div class="spec-column">
        <section class="spec-section">
          <div class="section-head"><h2>${escapeHtml(t.lookupHowItWorks)}</h2><span class="section-count">RDAP + DoH</span></div>
          <p class="empty-note">${escapeHtml(t.lookupIntro)}</p>
        </section>
      </div>
      <aside class="side-rail">
        ${renderCliCommandsCard(origin, [`curl ${origin}/1.1.1.1`, `curl ${origin}/lookup/github.com`, `curl "${origin}/1.1.1.1?format=ansi"`], '/1.1.1.1?format=json', t, false)}
      </aside>
    </div>`;
  } else {
    const rdap = result.rdap;
    const netEntries = [];
    if (isKnown(result.ip)) netEntries.push([rl.targetIp, result.ip]);
    if (result.mappedIpv4) netEntries.push([rl.mappedIpv4, result.mappedIpv4]);
    if (isKnown(result.rdns)) netEntries.push([rl.rdns, result.rdns]);
    if (rdap && rdap.ok) {
      for (const [k, v] of [
        [rl.cidr, rdap.cidr],
        [rl.range, rdap.range],
        [rl.name, rdap.name],
        [rl.org, rdap.organization],
        [rl.country, rdap.country],
        [rl.type, rdap.type],
        [rl.abuseEmail, rdap.abuseEmail],
        [rl.abuseHandle, rdap.abuseHandle],
        [rl.status, rdap.status],
        [rl.registered, rdap.registered],
        [rl.lastChanged, rdap.lastChanged],
        [rl.handle, rdap.handle],
        [rl.source, rdap.source],
      ]) {
        if (isKnown(v)) netEntries.push([k, v]);
      }
    } else if (rdap && rdap.error) {
      netEntries.push([rl.rdapStatus, rdap.error]);
    }

    const dnsEntries = [];
    if (result.punycode) dnsEntries.push([rl.punycode, result.punycode]);
    if (result.dns) {
      for (const [recType, values] of Object.entries(result.dns)) {
        if (values.length) dnsEntries.push([recType, values.join(', ')]);
      }
    }

    bodyHtml = `<div class="workspace">
      <div class="spec-column">
        ${
          dnsEntries.length
            ? `<section class="spec-section" aria-labelledby="dns-heading">
          <div class="section-head"><h2 id="dns-heading">${escapeHtml(t.lookupDnsHeading)}</h2><span class="section-count">${escapeHtml(t.recordTypes(dnsEntries.length))}</span></div>
          <dl class="spec-list">${renderKeyValueRows(dnsEntries, t)}</dl>
        </section>`
            : ''
        }
        <section class="spec-section" aria-labelledby="rdap-heading">
          <div class="section-head"><h2 id="rdap-heading">${escapeHtml(t.lookupRdapHeading)}</h2><span class="section-count">${escapeHtml(t.fields(netEntries.length))}</span></div>
          ${netEntries.length ? `<dl class="spec-list">${renderKeyValueRows(netEntries, t)}</dl>` : `<p class="empty-note">${escapeHtml(t.lookupNoRdap)}</p>`}
        </section>
      </div>
      <aside class="side-rail">
        ${renderCliCommandsCard(
          origin,
          [
            `curl ${origin}/${isValidIp(result.query) ? result.query : 'lookup/' + result.query}`,
            `curl "${origin}/${isValidIp(result.query) ? result.query : 'lookup/' + result.query}?format=text"`,
          ],
          jsonHref,
          t,
          false
        )}
        <div>
          <details class="disclosure" open>
            <summary>
              <span>${escapeHtml(t.inspectJson)}</span>
              <span class="disclosure-caret" aria-hidden="true">▸</span>
            </summary>
            <pre class="json-pre" id="json-preview"></pre>
          </details>
        </div>
      </aside>
    </div>`;
  }

  const mainHtml = `
      <section class="specimen" aria-labelledby="lookup-heading">
        <div class="specimen-meta">
          <div class="specimen-tag">
            <span class="micro-label" id="lookup-heading">${escapeHtml(t.lookupMeta)}</span>
            ${result ? `<span class="family-badge">${escapeHtml(result.kind)}</span>` : '<span class="family-badge">RDAP + DoH</span>'}
          </div>
          <span class="micro-label">${escapeHtml(t.lookupRightMeta)}</span>
        </div>
        <div class="specimen-row">
          <div>
            <h1 class="page-title">${escapeHtml(result ? result.query : t.lookupDefaultTitle)}</h1>
            <form class="lookup-form" id="lookup-form" method="GET" action="/lookup">
              <input class="lookup-input" id="lookup-input" name="q" type="text" placeholder="${escapeHtml(t.lookupPlaceholder)}" value="${escapeHtml(queryVal)}" autocomplete="off" spellcheck="false" aria-label="${escapeHtml(t.lookupMeta)}">
              <button class="btn btn-primary" type="submit">${escapeHtml(t.lookupBtn)}</button>
            </form>
            <div class="endpoint-tags" style="border-top:0;padding-top:0;margin-top:10px">${examples}</div>
          </div>
          ${result ? `<div class="specimen-actions"><button class="btn btn-secondary" type="button" id="copy-json-btn">${COPY_ICON}<span>${escapeHtml(t.copyJson)}</span></button></div>` : ''}
        </div>
      </section>
      ${bodyHtml}`;

  return renderPageShell({
    lang,
    t,
    title: result ? `${result.query} · ${t.lookupTitleSuffix} · ${host}` : `${t.lookupTitleSuffix} · ${host}`,
    description: t.lookupDesc,
    host,
    activeRoute: '/lookup',
    statusText: getStatusText(data, t),
    jsonHref,
    mainHtml,
    snapshotObj: result || { usage: `GET ${origin}/<ip> or ${origin}/lookup/<domain>` },
    footerEndpoint: jsonHref,
    status,
  });
}

function createSpeedHtmlResponse(data, urlObj, lang) {
  const t = I18N[lang] || I18N.en;
  const origin = urlObj.origin;
  const host = urlObj.host || 'ip';
  const colo = displayValue(data.colo);
  const protocol = displayValue(data.httpProtocol);
  const tls = displayValue(data.tlsVersion);

  const mainHtml = `
      <section class="specimen" aria-labelledby="speed-heading">
        <div class="specimen-meta">
          <div class="specimen-tag">
            <span class="micro-label" id="speed-heading">${escapeHtml(t.speedMeta)}</span>
            <span class="family-badge">${escapeHtml(colo)}</span>
          </div>
          <span class="micro-label">${escapeHtml(protocol)} · ${escapeHtml(tls)}</span>
        </div>
        <div class="specimen-row">
          <div>
            <h1 class="page-title">/speed</h1>
            <p class="page-sub">${escapeHtml(t.speedSub)}</p>
          </div>
          <div class="specimen-actions">
            <select class="select-box" id="speed-size" aria-label="Download test size">
              <option value="5242880">5 MiB</option>
              <option value="10485760" selected>10 MiB</option>
              <option value="26214400">25 MiB</option>
            </select>
            <button class="btn btn-primary" type="button" id="run-speed-btn">${escapeHtml(t.speedRunBtn)}</button>
          </div>
        </div>
        <div class="progress-track" aria-hidden="true"><div class="progress-fill" id="speed-progress"></div></div>
        <p class="speed-log" id="speed-log" aria-live="polite">${escapeHtml(t.speedReady)}</p>
      </section>

      <section class="readout-strip" aria-label="Speed test summary">
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.speedMedianRtt)}</span>
          <p class="readout-value metric-big is-unknown" id="m-rtt">—</p>
          <p class="readout-sub" id="m-rtt-sub">${escapeHtml(t.speedPingsTo(colo))}</p>
        </div>
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.speedJitter)}</span>
          <p class="readout-value metric-big is-unknown" id="m-jitter">—</p>
          <p class="readout-sub" id="m-jitter-sub">${escapeHtml(t.speedJitterSub)}</p>
        </div>
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.speedDownload)}</span>
          <p class="readout-value metric-big is-unknown" id="m-down">—</p>
          <p class="readout-sub" id="m-down-sub">${escapeHtml(t.speedDownSub)}</p>
        </div>
        <div class="readout-cell">
          <span class="micro-label">${escapeHtml(t.speedUpload)}</span>
          <p class="readout-value metric-big is-unknown" id="m-up">—</p>
          <p class="readout-sub" id="m-up-sub">${escapeHtml(t.speedUpSub)}</p>
        </div>
      </section>

      <div class="workspace">
        <div class="spec-column">
          <section class="spec-section" aria-labelledby="spark-heading">
            <div class="section-head">
              <h2 id="spark-heading">${escapeHtml(t.speedSparkTitle)}</h2>
              <span class="section-count">${escapeHtml(t.speedSamples)}</span>
            </div>
            <div class="spark-wrap">
              <svg class="spark-svg" id="spark-svg" viewBox="0 0 600 112" role="img" aria-label="${escapeHtml(t.speedSparkTitle)}">
                <text x="300" y="60" text-anchor="middle" class="spark-text">${escapeHtml(t.speedSparkEmpty(colo))}</text>
              </svg>
            </div>
          </section>

          <section class="spec-section" aria-labelledby="speed-detail-heading">
            <div class="section-head">
              <h2 id="speed-detail-heading">${escapeHtml(t.speedDetailTitle)}</h2>
              <span class="section-count">${escapeHtml(t.speedLiveSession)}</span>
            </div>
            <dl class="spec-list">
              <div class="spec-row"><dt>${escapeHtml(t.speedEdgeDc)}</dt><dd><span class="spec-value">${escapeHtml(colo)} (${escapeHtml(displayValue(data.city))}, ${escapeHtml(displayValue(data.country))})</span></dd></div>
              <div class="spec-row"><dt>${escapeHtml(t.speedTransport)}</dt><dd><span class="spec-value">${escapeHtml(protocol)} · ${escapeHtml(tls)}</span></dd></div>
              <div class="spec-row"><dt>${escapeHtml(t.speedMinRtt)}</dt><dd><span class="spec-value" id="s-min">—</span></dd></div>
              <div class="spec-row"><dt>${escapeHtml(t.speedMedianRtt)}</dt><dd><span class="spec-value" id="s-med">—</span></dd></div>
              <div class="spec-row"><dt>${escapeHtml(t.speedP95Rtt)}</dt><dd><span class="spec-value" id="s-p95">—</span></dd></div>
              <div class="spec-row"><dt>${escapeHtml(t.speedJitter)}</dt><dd><span class="spec-value" id="s-jit">—</span></dd></div>
              <div class="spec-row"><dt>${escapeHtml(t.speedDownThroughput)}</dt><dd><span class="spec-value" id="s-down">—</span></dd></div>
              <div class="spec-row"><dt>${escapeHtml(t.speedUpThroughput)}</dt><dd><span class="spec-value" id="s-up">—</span></dd></div>
            </dl>
          </section>
        </div>

        <aside class="side-rail" aria-label="CLI speed test commands">
          ${renderCliCommandsCard(
            origin,
            [
              `curl -o /dev/null -s -w "TTFB: %{time_starttransfer}s\\n" ${origin}/ping`,
              `curl -o /dev/null -s -w "Down: %{speed_download} B/s\\n" "${origin}/down?bytes=10485760"`,
              `dd if=/dev/zero bs=1M count=4 2>/dev/null | curl -s -X POST --data-binary @- ${origin}/up`,
            ],
            '/speed?format=json',
            t,
            false
          )}
        </aside>
      </div>`;

  return renderPageShell({
    lang,
    t,
    title: `${t.speedTitle} · ${host}`,
    description: t.speedDesc,
    host,
    activeRoute: '/speed',
    statusText: getStatusText(data, t),
    jsonHref: '/speed?format=json',
    mainHtml,
    snapshotObj: {
      colo,
      httpProtocol: protocol,
      tlsVersion: tls,
      endpoints: {
        ping: `${origin}/ping`,
        down: `${origin}/down?bytes=10485760`,
        up: `${origin}/up`,
      },
    },
    footerEndpoint: '/speed?format=json',
  });
}

function createHeadersHtmlResponse(headersObj, data, urlObj, lang) {
  const t = I18N[lang] || I18N.en;
  const origin = urlObj.origin;
  const host = urlObj.host || 'ip';
  const entries = Object.entries(headersObj);
  const jsonHref = '/headers?format=json';
  const mainHtml = `
      <section class="specimen" aria-labelledby="headers-heading">
        <div class="specimen-meta">
          <div class="specimen-tag">
            <span class="micro-label" id="headers-heading">${escapeHtml(t.headersMeta)}</span>
            <span class="family-badge">${escapeHtml(t.headersCount(entries.length))}</span>
          </div>
          <span class="micro-label">${escapeHtml(displayValue(data.ip))}</span>
        </div>
        <div class="specimen-row">
          <div>
            <h1 class="page-title">/headers</h1>
            <p class="page-sub">${escapeHtml(t.headersSub)}</p>
          </div>
          <div class="specimen-actions">
            <button class="btn btn-primary" type="button" id="copy-json-btn">${COPY_ICON}<span>${escapeHtml(t.copyJson)}</span></button>
            <a class="btn btn-secondary" href="/">${escapeHtml(t.overview)}</a>
          </div>
        </div>
      </section>

      <div class="workspace">
        <div class="spec-column">
          <section class="spec-section" aria-labelledby="hdr-list-heading">
            <div class="section-head">
              <h2 id="hdr-list-heading">${escapeHtml(t.headersListTitle)}</h2>
              <span class="section-count">${escapeHtml(t.headersCount(entries.length))}</span>
            </div>
            ${entries.length ? `<dl class="spec-list">${renderKeyValueRows(entries, t)}</dl>` : `<p class="empty-note">${escapeHtml(t.headersEmpty)}</p>`}
          </section>
        </div>

        <aside class="side-rail" aria-label="Headers CLI usage">
          ${renderCliCommandsCard(origin, [`curl ${origin}/headers`, `curl "${origin}/headers?format=text"`], jsonHref, t, false)}
          <div>
            <details class="disclosure" open>
              <summary>
                <span>${escapeHtml(t.inspectJson)}</span>
                <span class="disclosure-caret" aria-hidden="true">▸</span>
              </summary>
              <pre class="json-pre" id="json-preview"></pre>
            </details>
          </div>
        </aside>
      </div>`;

  return renderPageShell({
    lang,
    t,
    title: `${t.headersTitle} · ${host}`,
    description: t.headersDesc,
    host,
    activeRoute: '/headers',
    statusText: getStatusText(data, t),
    jsonHref,
    mainHtml,
    snapshotObj: headersObj,
    footerEndpoint: '/headers?format=json',
  });
}

function createEchoHtmlResponse(echoPayload, data, urlObj, lang) {
  const t = I18N[lang] || I18N.en;
  const el = t.echoLabels;
  const origin = urlObj.origin;
  const host = urlObj.host || 'ip';
  const queryEntries = Object.entries(echoPayload.query).map(([k, v]) => [k, Array.isArray(v) ? v.join(', ') : v]);
  const headerEntries = Object.entries(echoPayload.headers);
  const metaEntries = [
    [el.method, echoPayload.method],
    [el.path, echoPayload.path],
    [el.clientIp, echoPayload.edge.ip],
    [el.edgeNode, `${echoPayload.edge.colo} · ${echoPayload.edge.httpProtocol}`],
    [el.timestamp, echoPayload.timestamp],
  ];
  const jsonHref = `${urlObj.pathname}${urlObj.search ? urlObj.search + '&format=json' : '?format=json'}`;

  const mainHtml = `
      <section class="specimen" aria-labelledby="echo-heading">
        <div class="specimen-meta">
          <div class="specimen-tag">
            <span class="micro-label" id="echo-heading">${escapeHtml(t.echoMeta)}</span>
            <span class="family-badge">${escapeHtml(echoPayload.method)}</span>
          </div>
          <span class="micro-label">GET · POST · PUT · PATCH · DELETE</span>
        </div>
        <div class="specimen-row">
          <div>
            <h1 class="page-title">${escapeHtml(echoPayload.path)}</h1>
            <p class="page-sub">${escapeHtml(t.echoSub)}</p>
          </div>
          <div class="specimen-actions">
            <button class="btn btn-primary" type="button" id="copy-json-btn">${COPY_ICON}<span>${escapeHtml(t.copyJson)}</span></button>
            <a class="btn btn-secondary" href="/">${escapeHtml(t.overview)}</a>
          </div>
        </div>
      </section>

      <div class="workspace">
        <div class="spec-column">
          <section class="spec-section" aria-labelledby="echo-meta-heading">
            <div class="section-head">
              <h2 id="echo-meta-heading">${escapeHtml(t.echoSummaryTitle)}</h2>
              <span class="section-count">${escapeHtml(t.fields(metaEntries.length))}</span>
            </div>
            <dl class="spec-list">${renderKeyValueRows(metaEntries, t)}</dl>
          </section>

          <section class="spec-section" aria-labelledby="echo-query-heading">
            <div class="section-head">
              <h2 id="echo-query-heading">${escapeHtml(t.echoQueryTitle)}</h2>
              <span class="section-count">${escapeHtml(t.paramsCount(queryEntries.length))}</span>
            </div>
            ${queryEntries.length ? `<dl class="spec-list">${renderKeyValueRows(queryEntries, t)}</dl>` : `<p class="empty-note">${escapeHtml(t.echoQueryEmpty)}</p>`}
          </section>

          <section class="spec-section" aria-labelledby="echo-headers-heading">
            <div class="section-head">
              <h2 id="echo-headers-heading">${escapeHtml(t.echoHeadersTitle)}</h2>
              <span class="section-count">${escapeHtml(t.headersCount(headerEntries.length))}</span>
            </div>
            <dl class="spec-list">${renderKeyValueRows(headerEntries, t)}</dl>
          </section>
        </div>

        <aside class="side-rail" aria-label="Echo CLI examples">
          ${renderCliCommandsCard(
            origin,
            [
              `curl "${origin}/echo?debug=1"`,
              `curl -X POST -H "Content-Type: application/json" -d '{"ok":true}' ${origin}/echo`,
            ],
            jsonHref,
            t,
            false
          )}
          <div>
            <details class="disclosure" open>
              <summary>
                <span>${escapeHtml(t.inspectJson)}</span>
                <span class="disclosure-caret" aria-hidden="true">▸</span>
              </summary>
              <pre class="json-pre" id="json-preview"></pre>
            </details>
          </div>
        </aside>
      </div>`;

  return renderPageShell({
    lang,
    t,
    title: `${t.echoTitle} · ${host}`,
    description: t.echoDesc,
    host,
    activeRoute: '/echo',
    statusText: getStatusText(data, t),
    jsonHref,
    mainHtml,
    snapshotObj: echoPayload,
    footerEndpoint: jsonHref,
  });
}

function wantsApiJson(request, urlObj) {
  const acceptHeader = (request.headers.get('accept') || '').toLowerCase();
  const userAgent = request.headers.get('user-agent') || '';
  const format = (urlObj.searchParams.get('format') || '').toLowerCase();
  if (format === 'json') return true;
  if (format === 'html' || format === 'text' || format === 'ansi') return false;
  const isApiClient = /curl|wget|httpie|postman|insomnia|xh\/|python-requests|go-http-client/i.test(userAgent);
  return isApiClient || acceptHeader.includes('application/json') || acceptHeader.includes('text/json');
}

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

async function handleRequest(request) {
  const urlObj = new URL(request.url);
  const path = normalizePath(urlObj.pathname);
  const isEchoRoute = path === '/echo' || path.startsWith('/echo/');
  const isUploadRoute = path === '/up';
  const allowedMethods = isEchoRoute
    ? 'GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS'
    : isUploadRoute
    ? 'POST, OPTIONS'
    : 'GET, HEAD, OPTIONS';

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders(allowedMethods) });
  }

  // Favicons
  if (path === '/favicon.svg') {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD, OPTIONS' } });
    }
    return new Response(FAVICON_SVG, {
      headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
    });
  }
  if (path === '/favicon.ico') {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD, OPTIONS' } });
    }
    return new Response(decodeBase64Bytes(FAVICON_ICO_B64), {
      headers: { 'Content-Type': 'image/x-icon', 'Cache-Control': 'public, max-age=86400' },
    });
  }

  const data = gatherRequestData(request);
  const lang = detectLang(request, urlObj);
  const format = (urlObj.searchParams.get('format') || '').toLowerCase();
  const noColor = urlObj.searchParams.has('no-color');

  // Speed upload sink: POST /up
  if (isUploadRoute) {
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'POST, OPTIONS', 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    const t0 = Date.now();
    let receivedBytes = 0;
    if (request.body) {
      const reader = request.body.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) receivedBytes += value.byteLength;
          if (receivedBytes > MAX_SPEED_BYTES) {
            await reader.cancel();
            return createJsonResponse({ error: 'Payload Too Large', maxBytes: MAX_SPEED_BYTES }, 413, 'POST, OPTIONS');
          }
        }
      } catch {}
    }
    const durationMs = Math.max(1, Date.now() - t0);
    const mbps = Number(((receivedBytes * 8) / ((durationMs / 1000) * 1e6)).toFixed(2));
    return createJsonResponse(
      { receivedBytes, durationMs, mbps, colo: data.colo, httpProtocol: data.httpProtocol },
      200,
      'POST, OPTIONS'
    );
  }

  // /echo and /echo/*
  if (isEchoRoute) {
    if (!['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'].includes(request.method)) {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: allowedMethods, 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    const headersObj = getSortedHeaders(request.headers);
    const bodyInfo = await readBoundedBody(request);
    const echoPayload = {
      method: request.method,
      url: request.url,
      path: urlObj.pathname,
      query: getQueryObject(urlObj.searchParams),
      headers: headersObj,
      body: bodyInfo.body,
      bodyBytes: bodyInfo.bodyBytes,
      ...(bodyInfo.bodyTruncated ? { bodyTruncated: true } : {}),
      ...(bodyInfo.json !== null ? { json: bodyInfo.json } : {}),
      ...(bodyInfo.form !== null ? { form: bodyInfo.form } : {}),
      edge: {
        ip: data.ip,
        colo: data.colo,
        country: data.country,
        city: data.city,
        asn: data.asn,
        httpProtocol: data.httpProtocol,
        tlsVersion: data.tlsVersion,
        cfRay: data.cfRay,
      },
      timestamp: new Date().toISOString(),
    };

    if (format === 'text' || format === 'ansi') {
      return createTextResponse(
        renderEchoTerminal(echoPayload, { ansi: format === 'ansi' && !noColor }),
        200,
        allowedMethods
      );
    }
    if (request.method !== 'GET' || wantsApiJson(request, urlObj)) {
      return createJsonResponse(echoPayload, 200, allowedMethods);
    }
    return createEchoHtmlResponse(echoPayload, data, urlObj, lang);
  }

  // Remaining routes only allow GET / HEAD
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: { Allow: allowedMethods, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // Speed ping: GET /ping
  if (path === '/ping') {
    return createTextResponse('ok', 200, allowedMethods, {
      'Server-Timing': `edge;desc="${data.colo}"`,
      'X-CF-Colo': data.colo,
    });
  }

  // Speed streaming download: GET /down?bytes=10485760
  if (path === '/down') {
    const rawBytes = Number(urlObj.searchParams.get('bytes'));
    const totalBytes = Number.isFinite(rawBytes)
      ? Math.min(MAX_SPEED_BYTES, Math.max(1024, Math.floor(rawBytes)))
      : DEFAULT_DOWN_BYTES;

    let sent = 0;
    const chunk = new Uint8Array(STREAM_CHUNK_SIZE);
    const stream = new ReadableStream({
      pull(controller) {
        const remaining = totalBytes - sent;
        if (remaining <= 0) {
          controller.close();
          return;
        }
        const slice = remaining >= STREAM_CHUNK_SIZE ? chunk : chunk.subarray(0, remaining);
        sent += slice.byteLength;
        controller.enqueue(slice);
      },
    });
    return new Response(stream, {
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Length': String(totalBytes),
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        'X-CF-Colo': data.colo,
        ...corsHeaders(allowedMethods),
      },
    });
  }

  // Speed workbench page: GET /speed
  if (path === '/speed') {
    if (wantsApiJson(request, urlObj)) {
      return createJsonResponse({
        colo: data.colo,
        httpProtocol: data.httpProtocol,
        tlsVersion: data.tlsVersion,
        endpoints: {
          ping: `${urlObj.origin}/ping`,
          down: `${urlObj.origin}/down?bytes=10485760`,
          up: `${urlObj.origin}/up`,
        },
      });
    }
    return createSpeedHtmlResponse(data, urlObj, lang);
  }

  // Dynamic visitor SVG badge: GET /badge.svg
  if (path === '/badge.svg') {
    return new Response(renderBadgeSvg(data, urlObj), {
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        ...corsHeaders(allowedMethods),
      },
    });
  }

  // Reverse DNS endpoint: GET /rdns or /rdns/<ip>
  if (path === '/rdns' || path.startsWith('/rdns/')) {
    let targetIp = data.ip;
    if (path !== '/rdns') {
      const decoded = safeDecodeURIComponent(path.slice('/rdns/'.length));
      if (!decoded.ok) {
        return wantsApiJson(request, urlObj)
          ? createJsonResponse({ error: 'Invalid URL encoding', ip: decoded.value }, 400)
          : createTextResponse('Invalid URL encoding', 400);
      }
      targetIp = decoded.value;
    }
    if (!isValidIp(targetIp)) {
      return wantsApiJson(request, urlObj)
        ? createJsonResponse({ error: 'Invalid IP address', ip: targetIp }, 400)
        : createTextResponse('Unknown', 400);
    }
    const mappedIpv4 = extractMappedIpv4(targetIp);
    const ptr = (await lookupPtr(targetIp, 2000)) || (mappedIpv4 ? await lookupPtr(mappedIpv4, 2000) : null);
    if (format === 'json' || (path !== '/rdns' && wantsApiJson(request, urlObj))) {
      return createJsonResponse({ ip: targetIp, ...(mappedIpv4 ? { mappedIpv4 } : {}), rdns: ptr || 'Unknown' });
    }
    return createTextResponse(ptr || 'Unknown');
  }

  // Plain-text single-field endpoints
  const plainKey = PLAIN_FIELD_ROUTES[path];
  if (plainKey) {
    const val = data[plainKey];
    if (format === 'json') {
      return createJsonResponse({ [plainKey]: val });
    }
    return createTextResponse(displayValue(val));
  }

  // /headers
  if (path === '/headers') {
    const headersObj = getSortedHeaders(request.headers);
    if (format === 'text' || format === 'ansi') {
      return createTextResponse(renderHeadersTerminal(headersObj, { ansi: format === 'ansi' && !noColor }));
    }
    if (wantsApiJson(request, urlObj)) {
      return createJsonResponse(headersObj);
    }
    return createHeadersHtmlResponse(headersObj, data, urlObj, lang);
  }

  // /lookup and /lookup/<target>
  if (path === '/lookup' || path.startsWith('/lookup/')) {
    let rawTarget = '';
    if (path.startsWith('/lookup/')) {
      const decoded = safeDecodeURIComponent(path.slice('/lookup/'.length));
      if (!decoded.ok) {
        if (wantsApiJson(request, urlObj)) {
          return createJsonResponse({ error: 'Invalid URL encoding', query: decoded.value }, 400);
        }
        if (format === 'text' || format === 'ansi') {
          return createTextResponse('Invalid URL encoding', 400);
        }
        return createLookupHtmlResponse(null, data, urlObj, lang, I18N[lang].lookupBadEncoding, 400);
      }
      rawTarget = decoded.value;
    } else {
      rawTarget = (urlObj.searchParams.get('q') || '').trim();
    }

    if (!rawTarget) {
      if (wantsApiJson(request, urlObj)) {
        return createJsonResponse({ usage: `GET ${urlObj.origin}/<ip> or ${urlObj.origin}/lookup/<ip-or-domain>` });
      }
      return createLookupHtmlResponse(null, data, urlObj, lang);
    }

    const result = await performLookup(rawTarget);
    if (!result) {
      if (wantsApiJson(request, urlObj)) {
        return createJsonResponse({ error: 'Invalid IP address or domain', query: rawTarget }, 400);
      }
      return createLookupHtmlResponse(null, data, urlObj, lang, I18N[lang].lookupInvalid(rawTarget), 400);
    }
    if (format === 'text' || format === 'ansi') {
      return createTextResponse(renderLookupTerminal(result, { ansi: format === 'ansi' && !noColor }));
    }
    if (wantsApiJson(request, urlObj)) {
      return createJsonResponse(result);
    }
    return createLookupHtmlResponse(result, data, urlObj, lang);
  }

  // Direct IP lookup shorthand: GET /1.1.1.1 or /2606:4700::1111
  const decodedSegment = safeDecodeURIComponent(path.slice(1));
  if (!decodedSegment.ok) {
    if (wantsApiJson(request, urlObj)) {
      return createJsonResponse({ error: 'Invalid URL encoding', path }, 400);
    }
    return createTextResponse(`400 Bad Request: Invalid URL encoding`, 400);
  }
  if (!decodedSegment.value.includes('/') && isValidIp(decodedSegment.value)) {
    const result = await performLookup(decodedSegment.value);
    if (format === 'text' || format === 'ansi') {
      return createTextResponse(renderLookupTerminal(result, { ansi: format === 'ansi' && !noColor }));
    }
    if (wantsApiJson(request, urlObj)) {
      return createJsonResponse(result);
    }
    return createLookupHtmlResponse(result, data, urlObj, lang);
  }

  const fieldsParam = urlObj.searchParams.get('fields');
  const fields = fieldsParam
    ? fieldsParam.toLowerCase().split(',').map((s) => s.trim()).filter(Boolean)
    : null;

  // /cli (formatted terminal sheet)
  if (path === '/cli') {
    if (isValidIp(data.ip)) {
      const ptr = await lookupPtr(data.ip, 1200);
      if (ptr) data.rdns = ptr;
    }
    const useAnsi = format !== 'text' && !noColor;
    return createTextResponse(renderTerminalSnapshot(data, urlObj.origin, { ansi: useAnsi, fields }));
  }

  // Root /
  if (path === '/') {
    if (isValidIp(data.ip) && (!fields || fields.includes('rdns'))) {
      const ptr = await lookupPtr(data.ip, 1200);
      if (ptr) data.rdns = ptr;
    }
    if (format === 'text' || format === 'ansi') {
      return createTextResponse(
        renderTerminalSnapshot(data, urlObj.origin, { ansi: format === 'ansi' && !noColor, fields })
      );
    }
    if (wantsApiJson(request, urlObj)) {
      return createJsonResponse(toPublicSnapshot(filterFields(data, fields)));
    }
    return createOverviewHtmlResponse(data, urlObj, lang);
  }

  // 404
  const available = [
    '/', '/ip', '/colo', '/asn', '/country', '/city', '/ua', '/timezone', '/tls', '/protocol', '/rdns',
    '/cli', '/lookup', '/1.1.1.1', '/speed', '/ping', '/down', '/up', '/headers', '/echo', '/badge.svg',
  ];
  if (wantsApiJson(request, urlObj)) {
    return createJsonResponse({ error: 'Not Found', path, endpoints: available }, 404);
  }
  return createTextResponse(`404 Not Found: ${path}\nAvailable: ${available.join(', ')}`, 404);
}

export default {
  async fetch(request, env, ctx) {
    const response = await handleRequest(request);
    if (request.method === 'HEAD') {
      return new Response(null, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    }
    return response;
  },
};
