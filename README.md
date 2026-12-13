# Love Tarot Reflection · v2.0

An open-source skill for writing a relationship-focused tarot reply from a personal letter and three cards already drawn by the reader. It combines card positions, upright or reversed meanings, and a short synthesis. The rules and evaluation cases are written in Chinese. Replies support Chinese and English.

Use `spread: 'relationship'` for their feelings, the turning point, and the near-term outlook. The Node adapter defaults to `reflection` for existing callers. Both modes return the same public fields. [Bilingual examples](skills/love-tarot-reflection/references/relationship-examples.json)

**Quick start.** Install [`skills/love-tarot-reflection`](skills/love-tarot-reflection) in your agent, or call `readLoveTarot(request, generateText)` from Node.js 18+. Pass the letter, the three picks in order, and `language` (`en` or `zh`). The adapter supplies the card meanings and checks the model's JSON reply. See the [model interface](skills/love-tarot-reflection/references/integration.md) and [complete JSON example](skills/love-tarot-reflection/references/contract-example.json).

## 中文介绍

《Letters from the Heart》的爱情三牌解读 Skill 和模型接口。用一封感情来信、三张已抽出的牌与正逆位，生成逐牌解读、两牌合读和一个可选行动。

| 牌阵 | 第一张 | 第二张 | 第三张 |
| --- | --- | --- | --- |
| `relationship` | 对方的心意 | 关系的关键 | 近期走向 |
| `reflection` | 发生了什么 | 我的内心 | 我要怎么做 |

问「还有可能吗」时，可以区分怀念和愿意复合。比如「圣杯六往回看，圣杯八却往外走。所以我会把这份留恋算进去，也会把复合的机会看低一些。」[回信写法](skills/love-tarot-reflection/references/reading-voice.md)

直接调用 Skill 会按问题选牌阵。Node 接口省略 `spread` 时沿用原有的自我梳理版。

## 使用

- **Codex**。安装完整的 [`skills/love-tarot-reflection`](skills/love-tarot-reflection) 目录，以 `$love-tarot-reflection` 调用，提供来信与三张牌。
- **应用**。在 Node.js 18 及以上引入 `readLoveTarot(request, generateText)`，用已有抽牌结果构造输入，把 `generateText` 接到所选模型。[请求、响应和接入示例](skills/love-tarot-reflection/references/integration.md)

## 质量检验

运行 `node --test skills/love-tarot-reflection/scripts/reading.test.mjs` 可离线检查两套接口。测试使用固定模型输出，实际文风需结合下方案例另行评估。

[虚构案例与评分](skills/love-tarot-reflection/references/examples.md)覆盖人物指代、同一来信换牌、逆位、明确界限和英文来信。[接口样例](skills/love-tarot-reflection/references/contract-example.json)提供可直接使用的请求和预期格式，用于验证接线及 JSON 校验。

## 来源与授权

[来源与使用范围](SOURCES.md)记录 Tarotap 的逐牌解读流程、Daman 的多牌合读和 Deckaura 牌义快照。爱情规则、接口和合成案例按 [MIT License](LICENSE) 分发。Deckaura 数据附其原始 MIT 许可。
