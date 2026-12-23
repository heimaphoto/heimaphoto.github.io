---
title: 在这里填写文章标题
date: 2026-06-11
category: 生活随想
summary: 在这里填写首页文章卡片使用的摘要，建议一到两句话。
# summary_en: english summary。
# 文章页中此分类会自动链接到对应的分类归档页。
# category_slug: prose
# lead: 在这里填写文章页开头导言；不需要时删除这一行。
# lead_en: English lead shown directly below lead; delete when unused.
# issue: ISSUE 001 · 2026 (optional Journal issue label, shown below the title)
# location: 地点；不需要时删除这一行。
# camera: 相机或器材；不需要时删除这一行。
# lens:
# film:
# thumbnail: ../img/example.jpg
# 七种武器 / Gear 文章：
# category: 七种武器
# thumbnail: ../images/gear/xxx.jpg
# gear_note: 照片墙 hover 里显示的简短描述；不写则使用 summary。
# related:
#   - title: 相关文章标题
#     url: ../article/example.html
---

## 在这里填写文章标题

正文从这里开始。

可以直接写普通段落。段落之间空一行。

如果需要在指定位置插入图片，写：

{{ image: ../img/example-01.jpg | 图片说明可选 }}

Journal 文章可选填写 `issue`，发布后显示在文章标题下方：

```yaml
issue: ISSUE 001 · 2026
```

Journal 文章使用现有 `thumbnail` 字段填写封面。它会继续用于首页文章卡片，并在 Journal 文章页最上方显示；文章页桌面端最大宽度 380px，手机端 280px，保持原始比例。请同时指定 `category_slug: journal`：

```yaml
category: 影像志
category_slug: journal
thumbnail: ../images/journal/issue-001/cover.webp
```

Journal 文章中的 Preview 图片可用区块标记，让发布器生成响应式图片网格。每组固定放三张图片，每行一张图片 shortcode；桌面和平板端三列，手机端两列，窄屏单列，图片可点击查看大图。Preview 专用图片应由摄影师在导出时完成构图裁切，并统一导出为 1600 × 1067 px WebP：

```markdown
:::preview

{{ image: ../images/journal/issue-001/preview-01.webp | 预览图片说明 }}
{{ image: ../images/journal/issue-001/preview-02.webp | 预览图片说明 }}
{{ image: ../images/journal/issue-001/preview-03.webp | 预览图片说明 }}

:::
```

`:::preview` 与 `:::english` 区块不可互相嵌套。普通文章图片不放入 Preview 区块时，继续使用原有正文图片布局。

双语图片说明可写为：

{{ image: ../img/example-01.jpg | 中文图片说明 | English caption }}

英文正文区块可以插在正文任意位置，也可以重复使用：

:::english

English text here.

:::

如果需要小标题，可以这样写：

## 小标题

继续写正文。

## 支持格式速记

段落：普通文字即可，段落之间空一行。

链接：[链接文字](https://example.com)

引用：每一行引用前都加 `>`，例如：

> 这是引用第一行
> 这是引用第二行

图片：

{{ image: ../img/example-01.jpg | 图片说明可选 }}

- 一级项目
- 一级项目
  - 二级项目

## 七种武器 / Gear 文章速记

分类写 `category: 七种武器`，发布后会进入归档页；归档里的“七种武器”链接会指向 `gear.html` 照片墙，不生成单独的 `category/gear.html`。

缩略图建议放在 `../images/gear/xxx.jpg`，并在 front matter 写：

```yaml
thumbnail: ../images/gear/xxx.jpg
gear_note: A quiet daily camera.
```

同一张 `thumbnail` 可能同时出现在首页文章卡片和 Gear 照片墙。首页按 4:3 显示，Gear 照片墙按 1:1 显示，都会用 `object-fit: cover` 裁切；选图时尽量让主体居中并留一点边。

发布 Gear 文章后，`gear.html` 的照片墙会自动读取真实 Gear 文章的链接、标题和 `thumbnail`。只要存在至少一篇真实 Gear 文章，照片墙就不再显示占位符。hover 第二行优先使用 `gear_note`；如果没有写 `gear_note`，就使用 `summary`。

## 文章图片尺寸建议

普通文章正文图片：长边约 1400px。横图可用 1400px 宽，竖图可用 1200-1400px 高。

文章详情页图片会自动支持点击全屏查看；小图标或不想放大的图片，可用原始 HTML 写 `<img class="no-lightbox" src="../img/icon.png" alt="">` 或 `<img data-no-lightbox src="../img/icon.png" alt="">` 排除。

Gear 缩略图建议用 1200 × 1200px，放在 `../images/gear/xxx.jpg`。这张图会用于首页文章卡片和 Gear 照片墙，主体尽量居中。

JPG 导出质量 80-85 通常够用。

### Journal 出版物图片

Journal 图片放在 `../images/journal/issue-001/` 等对应刊物目录中，使用 WebP 格式并转换到 sRGB 色彩空间，WebP lossy Quality 85。封面长边 1200px，主预览长边 2400px，辅助预览长边 1600px；所有图片保留原始比例，不裁切。原始 JPG 文件保留。图片由 Affinity Photo 手动导出；Codex 不负责自动转码或压缩 Journal 图片。

也可以写普通 HTML；以 `<` 开头的行会原样输出。
