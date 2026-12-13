# Love Tarot Reflection

An open-source skill for writing a relationship-focused tarot reply from a personal letter and three cards already drawn by the reader. It combines card positions, upright or reversed meanings, and a short synthesis. The rules and evaluation cases are written in Chinese. Replies support Chinese and English.

**Quick start.** Install [`skills/love-tarot-reflection`](skills/love-tarot-reflection) in your agent, or call `readLoveTarot(request, generateText)` from Node.js 18+. Pass the letter, the three picks in order, and `language` (`en` or `zh`). The adapter supplies the card meanings and checks the model's JSON reply. See the [model interface](skills/love-tarot-reflection/references/integration.md) and [complete JSON example](skills/love-tarot-reflection/references/contract-example.json).

## 中文介绍

《Letters from the Heart》的爱情三牌解读 Skill 和模型接口。用一封感情来信、三张已抽出的牌与正逆位，生成逐牌解读、两牌合读和一个可选行动。

三个牌位依次回答「发生了什么」「我的内心」「我要怎么做」。例如，来信里室友说「小周给你留座肯定是喜欢你」，月亮正位可以提示线索仍有不同解释，节制正位可以把下一步缩小到一次留有余地的邀请。回信需要同时保留人物指向、牌义和实际能做的事。

## 使用

- **Codex**。安装完整的 [`skills/love-tarot-reflection`](skills/love-tarot-reflection) 目录，以 `$love-tarot-reflection` 调用，提供来信与三张牌。
- **应用**。在 Node.js 18 及以上引入 `readLoveTarot(request, generateText)`，用已有抽牌结果构造输入，把 `generateText` 接到所选模型。[请求、响应和接入示例](skills/love-tarot-reflection/references/integration.md)

## 质量检验

[虚构案例与评分](skills/love-tarot-reflection/references/examples.md)覆盖人物指代、同一来信换牌、逆位、明确界限和英文来信。[接口样例](skills/love-tarot-reflection/references/contract-example.json)提供可直接使用的请求和预期格式，用于验证接线及 JSON 校验。

## 来源与授权

[来源与使用范围](SOURCES.md)记录 Tarotap 的逐牌解读流程、Daman 的多牌合读和 Deckaura 牌义快照。爱情规则、接口和合成案例按 [MIT License](LICENSE) 分发。Deckaura 数据附其原始 MIT 许可。
