# ZZ 的成長網頁

這是一個純靜態網頁，不需要安裝套件。直接用瀏覽器打開 `index.html` 就可以看。

## 放每月照片

把照片放進：

```text
assets/photos/
```

每個月份預設可放 50 張照片，檔名格式如下：

```text
assets/photos/年份-月份-01.jpg
assets/photos/年份-月份-02.jpg
...
assets/photos/年份-月份-50.jpg
```

例如：

```text
assets/photos/2026-03-01.jpg
assets/photos/2026-03-02.jpg
assets/photos/2026-03-50.jpg
```

如果檔案還沒放進去，網頁會顯示「放入照片」的占位區。

## 放每月影片

把影片放進：

```text
assets/videos/
```

每個月份預設會讀取一支 MP4 影片，檔名格式如下：

```text
assets/videos/年份-月份.mp4
```

例如：

```text
assets/videos/2026-03.mp4
```

## 寫每月故事

打開 `script.js`，找到 `memoryStories`，依照年份和月份填入故事。

範例：

```js
const memoryStories = {
  2026: {
    3: "三月第一次去公園玩溜滑梯，笑得很開心。",
  },
};
```

沒有填故事的月份，網頁會顯示預設提示文字。

## 目前年份

網頁目前已建立 2021 到 2026 年，每一年都有 1 月到 12 月的專區。

## 新增年份

1. 在 `index.html` 複製一整段 `<article class="year-card" data-year="2026">...</article>`。
2. 把 `data-year`、年份文字、標題和 `data-months-for` 改成新的年份。
3. 在年份按鈕區新增一個按鈕，例如：

```html
<button class="year-chip" type="button" data-year="2027">2027</button>
```
