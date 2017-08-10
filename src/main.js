const fs = require('fs');
const jsyaml = require('js-yaml');
const fetch = require('node-fetch');

const configs = require('./configs');

module.exports = async function main() {
  const listPageLines = [];

  for (const fileName of configs.assets) {
    const response = await fetch(configs.baseUrl + fileName);
    const text = await response.text();
    const assetDefinisitions = jsyaml.safeLoad(text);

    for (const [key, assets] of Object.entries(assetDefinisitions)) {
      // Heading
      listPageLines.push('', `# ${key}`);

      for (const item of assets) {
        const pageTitle = item.label.replace(/\s/g, '');
        // List
        listPageLines.push(`- [[${pageTitle}]]`);

        // Page
        const page = pageTemplate(item);
        fs.writeFileSync(`reference/${pageTitle}.md`, page);
      }
    }
  }

  // Templates
  listPageLines.unshift(indexTemplate());
  listPageLines.push(lastIndexTemplate());

  // Home.md を生成
  fs.writeFileSync('Home.md', listPageLines.join('\n'));
  console.log('Home.md is created');
};

const indexTemplate = () =>
  `# HackforPlay RPGキット Wiki

Feeles（あたらしいHackforPlay）で動くRPGキットの詳しい説明をするページです。

- [[プログラミングの基本]]
`;

const lastIndexTemplate = () => `
# Feeles API
- [[SoundCloudの曲を再生する]]
- [YouTube, Vimeo, SoundCloud or HTML5 video/audio の埋め込み](https://github.com/Feeles/RPG/wiki/openMedia)

# マップ関連
- [マップ](https://github.com/Feeles/RPG/wiki/マップ)
- [マップチップ](https://github.com/Feeles/RPG/wiki/マップチップ)

# イベント
- [[止まったとき]]
- [[歩くとき]]
- [[攻撃するとき]]
- [[倒れたとき]]
- [[攻撃されたとき]]
- [[触れたとき]]
- [[ぶつかったとき]]
- [[HPが変わったとき]]
- [[スコアが変わったとき]]
- [[ゲームクリアしたとき]]
- [[ゲームオーバーになったとき]]

# その他
- このWikiの [[テンプレート]]
`;

const pageTemplate = item =>
  // image
  (item.image ? `![${item.label}](${configs.baseUrl + item.image})` : '') +
  // description
  `
- ${item.description || 'せつめいは まだありません。あなたが 書いてみませんか？'}` +
  // code
  `
- コード
\`\`\`javascript
${item.code}
\`\`\`
`;
