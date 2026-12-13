# 模型接口 v2.0

Node.js 18 及以上可调用 [`readLoveTarot(request, generateText)`](../scripts/reading.mjs)。应用负责抽牌、展示、用户数据和调用授权。模型接到已经解析的来信和三张牌，返回固定 JSON。库本身不发网络请求。

## 输入

| 字段 | 规则 |
| --- | --- |
| `spread` | 可选 `relationship` 或 `reflection`。Node 默认 `reflection`。 |
| `story` | 原始来信，30–600 个非空白 Unicode 字符。保留否定、标点与说话人标识。 |
| `picks` | 按抽取顺序传入三个不同的 `{ index, reversed }`。`index` 是随附牌义快照的零基下标，0–77；`reversed` 为布尔值。其他牌库先按牌名映射。 |
| `language` | `en` 或 `zh`，默认 `en`，与应用现有接口一致。 |
| `focus` | 可选重点原句，须为来信中连续的逐字片段，最多 1200 个字符。 |

## 爱情走势接入

```js
const reply = await readLoveTarot({
  spread: 'relationship',
  language: 'zh',
  story: '分开两个月了，他还会发以前一起听的歌。可我提了两次见面，他都没接话。我们还有可能吗？',
  picks: [41, 51, 43].map(index => ({ index, reversed: false })),
}, generateText);
```

回调收到本次请求专用的 `responseSchema`。爱情走势模式用 `sourceLines` 的编号表示模型返回的 `focus` 和三项 `evidence`，编号从 1 开始，0 代表无摘录。`synthesis.kind` 依次用 1、2、3、4 表示呼应、拉扯、递进、转折。适配器检查编号和合读牌位后，向调用方返回摘录原文和英文关系类型。调用方指定的重点原句优先。独立导出的 `responseSchema` 仍为旧接口定义。两套模型原始返回样例见 [爱情走势](relationship-examples.json) 和 [自我梳理](contract-example.json)。

## 输出

| 字段 | 内容 |
| --- | --- |
| `summary` | 回答写信人真正问的问题。 |
| `paragraphs` | 三个字符串，按实际方向和牌序解读。爱情走势版可在正文自然穿插牌名，自我梳理版要求逐段点名。 |
| `synthesis` | 两个递增且不同的牌位序号 `positions`（1–3），关系类型 `kind`，点明这两张牌并解释它们如何相互影响的 `text`。 |
| `step` | 爱情走势版给一条可验证的信号。自我梳理版给一个可选行动。直接询问措辞时提供一句话。 |
| `focus` | 本次重点的连续摘录或空字符串。调用者明示的重点优先。 |
| `evidence` | 三个字符串，与牌位一一对应。只保留来信中真实摘录，证据不足时填 `""`。用于校验或编辑场景。 |

`summary`、`paragraphs`、`step` 与现有回信字段兼容。新增的 `synthesis.text` 可放在逐牌之后。公开的回复正文可以只呈现解读和行动。模型输出多余字段、结构不全、虚构引文或者非法牌位时，接入层会报错。结构校验能验证摘录是否实际存在；重心、人物指向与牌义贴合仍由案例验收判断。

## 接入回调

```js
import { readLoveTarot } from './skills/love-tarot-reflection/scripts/reading.mjs';

async function makeReply(request, modelClient) {
  return readLoveTarot(request, async ({ messages, responseSchema }) => {
    // Map this call to the selected provider. Return a raw JSON string.
    return modelClient.generateText({ messages, responseSchema });
  });
}
```

`messages` 已包含系统规则、实际合读方法、JSON 约定和单独编码的来信。模型支持结构化输出时由适配器传入 `responseSchema`。只支持文本时可使用 `messages`，接口同样会解析并校验。小红书容器接入时，按实际开通的官方 SDK 适配；本示例使用 Node 文件加载，移植到容器时需在构建阶段把规则及数据打包为本地脚本可读的资源。[小红书官方容器说明](https://miniapp-sandbox.xiaohongshu.com/minitool/doc)

调用失败时可原样复用 `request` 重试，已选牌序保持不变。玩家所选语言与安全中止由宿主处理。包内 [固定来信和模型响应](contract-example.json) 可用于接入层的无网络冒烟测试。
