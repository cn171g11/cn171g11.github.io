---
title: Markdown 写作速查
date: 2026-12-20
description: 在这个博客里写文章能用到的 Markdown 语法速查表。
tags: [教程, Markdown]
---

写博客用 Markdown，下面是常用语法速查。

## 标题

```markdown
## 二级标题
### 三级标题
```

## 文字样式

```markdown
**加粗**、*斜体*、~~删除线~~、`行内代码`
```

## 列表

```markdown
- 无序列表项
- 另一项

1. 有序列表项
2. 另一项
```

## 链接与图片

```markdown
[链接文字](https://example.com)
![图片说明](/assets/img/xxx.png)
```

> 图片放到仓库的 `assets/img/` 目录里，然后这样引用即可。

## 代码块

用三个反引号包起来，开头可以写语言名：

````markdown
```js
console.log("hello");
```
````

## 引用

```markdown
> 这是一段引用。
```

## 表格

```markdown
| 列一 | 列二 |
|------|------|
| 内容 | 内容 |
```

## 分割线

```markdown
---
```
