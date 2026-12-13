# 上游来源与使用范围

| 来源 | 本包采用的内容 | 分发方式 |
| --- | --- | --- |
| [Tarotap `ai-tarot-reading`](https://github.com/tarotap/skills/blob/main/ai-tarot-reading/SKILL.md) | 以问题和牌位定位单张、再读方向与象征；以牌义资料约束宫廷牌和大小阿卡纳解释。 | 依据上游方法重新编写本包执行规范，附原入口。上游 [README](https://github.com/tarotap/skills#license) 标记 MIT。 |
| [Daman `tarot-skill`](https://github.com/daman-ovo-0404/tarot-skill) | 逐牌观察角度、花色分布线索、牌间关联和综合解读。 | 改编为三牌的四类关系及可证实边界，附 [Daman MIT 许可](https://github.com/daman-ovo-0404/tarot-skill/blob/main/LICENSE)。 |
| [Deckaura Tarot Agent Skill](https://github.com/gokimedia/claude-skill-tarot) | 应用现有的 78 张牌序、正位、逆位及爱情主题快照。 | [本地 JSON](skills/love-tarot-reflection/references/deckaura-cards.json) 保留本包所需字段和卡牌指南链接，附 [Deckaura MIT 许可](skills/love-tarot-reflection/references/LICENSE-Deckaura.txt)。 |

上线应用的本地模型分支会加载 Tarotap 的判读原则与 Daman 的解读段，再叠加《回信写作指南》和服务端爱情规则。这个独立包使用两者的判读方法和同一套牌义快照，另外给出自己的模型输入和输出约定。人物区分、对转述与猜测的处理、行动对象约束、回信语气和虚构案例来自本项目的爱情场景适配。
