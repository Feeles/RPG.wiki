// アセットを定義した YAML ファイルから, アセットの詳細とリンクリストを自動生成する
// もしもすでにファイルが存在する場合、 - - - 以降は上書きせずそのまま利用する. (編集可能領域)

const main = require('./main');

main()
  .then(() => console.log('end'))
  .catch(e => console.error('Error was occured', e));
