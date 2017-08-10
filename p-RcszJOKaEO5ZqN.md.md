# [HackforVERSUS ver.0.3](https://www.feeles.com/p/RcszJOKaEO5ZqN)

![](https://assets.feeles.com/thumbnail/3d86c89319942f2248153b28930be66a.jpg)

作成者：スーパーカリオ

# どんなゲーム？

これは、二人プレイ可能な対戦ゲームです。バトル中の BGM には、 YouTube を使っています

YouTube の URL をたくさん用意して、ランダムに再生することで、毎回ちがう BGM でプレイできます！

# ランダムに BGM を再生する方法

## 使うもの

- `random()` ランダムにひとつえらぶ
- `feeles.openMedia()` YouTube を表示する

## コード

```javascript
const mod = random([
	'https://youtu.be/zJS7OnLFciE?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/iU-CTluzNVA?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/ghQQqOCZKu0?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/gy4x5t0jtws?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/70dWt4Wrbgw?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/_X1Rivj9Htw?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/4zL3_Nwo7cY?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/ULrDa8RNIME?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/hOgqbMNXHWs?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/V3SJsJbRK4E?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/VVsHImSKifI?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/-byP-9zHgRM?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/pqWHbpkDIK0?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/Ak05qgD732Q?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/kZHQdoqo4Kk?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/E3Cp7aXT5pA?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/ex_edidTnvI?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/B0nUX8GDZYw?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/EaKTNDgXyog?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/G_vRbjTZCro?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/gH5-DXEkrVE?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/pAYUDZED48k?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/D0rYp8V69BM?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/mg4_Fc2U2_8?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/qlyUXbjqINs?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/h5j0X6dLxwA?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/y98YPPJt_J4?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/qRteZzoy0k0?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/UPB-BKmH5Xw?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/W9cgmAovxHw?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/5olkbWTXUds?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/ncRQwpqVx28?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/F4ahs2A_kk4?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
	'https://youtu.be/sPzxd3htYJ4?list=PLqtPtQQPLJ8QyljhSQQqqL2ki-dbzBny7',
]);

feeles.openMedia({
	url: mod,
	playing: true
});
```


