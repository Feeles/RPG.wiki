音楽投稿サイト [SoundCloud](https://soundcloud.com) (サウンドクラウド) の曲を、あなたの作品の中で再生できるよ  
すてきな BGM (ビージーエム) でクオリティをアップしよう！

![SoundCloud](https://i.gyazo.com/2e73fa8e0232f88ba35e2d52a1f65831.png)

## アセット

1. まずは、 `+ ゲーム` のボタンをクリックしてね
1. つぎに、 `YouTube` のアセットを中に入れよう  
```javascript
feeles.openMedia({
  // YouTube などの URL
  url: 'https://www.youtube.com/watch?v=B_jHOwhoAzY&t=2s',
  // オートプレイ
  playing: ('▼ フラグ', true),
  // ボタンとバーを表示
  controls: ('▼ フラグ', false)
});
```

HackforPlay PV が再生されたらOKだよ！ 🙆

## コード

1. プログラムの `url: 'https://www.youtube.com/watch?v=B_jHOwhoAzY&t=2s',` の中の `https://www.youtube.com/watch?v=B_jHOwhoAzY&t=2s` の部分を消そう  
**まちがって `'` (クォーテーション) の記号を消さないようにきをつけて！🚨**
1. `url: '',` になったかな？ よーくかくにんしよう 👀

## 曲さがし

1. <https://soundcloud.com> にアクセスしてみよう！
1. たくさん曲があるね。じゃあその中から、再生したい曲をえらぼう

> 検索 (けんさく) をして曲をさがしてみよう 🔍

## コピー

1. 曲が決まったら、画面の上にある URL (ユーアールエル) をクリックして、コピーしよう

![🔍 [ https://soundcloud.com ... ]](https://i.gyazo.com/5d11487be8022e941826a9adb601807d.png)

**http からはじまるのが、 URL だよ**

> コピーするには、マウスで右クリックして、コピーをおすよ✌️

## ペースト

1. `url: '',` の中の `''` の間にカーソルをおいて、ペースト (貼り付けのこと) しよう
1. `url: '(あなたがコピーした URL)',` になったかな？ よーくかくにんしよう 👀

> `(あなたがコピーした URL)` に、 `https://soundcloud.com` からはじまる文字が入っていればOK!🙆

## コントロール

プレイヤーが曲を止めたりまきもどしたりできるよう、コントロールを表示することができるよ  
コントロールさせたくないときは、次の太文字までスキップしよう

1. `// ボタンとバーを表示` のすぐ下にある `▼ フラグ` をクリックしよう
1. `true オン` をクリックして、エンターキーをおそう

> 曲の下にバーが表示されていればOK!🙆

## けっか

1. `▶️ プレイ` ボタンを押そう

> 曲が再生されれば OK!🙆

## 曲を消す

1. `すべてのメニューを表示` のチェックを入れて、 `×` ボタンで消そう

## 他のプロパティ

### 🚨 注意: このセクションは、 JavaScript のオブジェクトを理解している必要があります

Prop | Description | Default
---- | ----------- | -------
`url` | The url of a video or song to play
`playing` | Set to `true` or `false` to pause or play the media | `false`
`loop` | Set to `true` or `false` to loop the media | `false`
`controls` | Set to `true` or `false` to display native player controls<br />*Note: Vimeo player controls are not configurable and will always display* | `false`
`volume` | Sets the volume of the appropriate player | `0.8`
`playbackRate` | Sets the playback rate of the appropriate player | `1`
`width` | Sets the width of the player | `640`
`height` | Sets the height of the player | `360`
`style` | Add [inline styles](https://facebook.github.io/react/tips/inline-styles.html) to the root element
`progressFrequency` | The time between `onProgress` callbacks, in milliseconds | `1000`
`playsinline` | Applies the `playsinline` attribute where supported | `false`

> 引用元: <https://github.com/CookPete/react-player/blob/master/README.md#props>
