// =====================================================================
//  広告の設定(書きかえるのは、この ADS の中だけです)
// =====================================================================
const ADS = {
  client: 'ca-pub-3570998701784696',

  // ▼▼▼ 審査通過後、広告ユニットID(数字だけ)に差し替えてください ▼▼▼
  //  例: howto: '1234567890',
  //  数字以外が入っているあいだは、広告枠ごと表示されません。
  slots: {
    howto: 'ここに広告ユニットID_遊び方の下',
    zukan: 'ここに広告ユニットID_図鑑の下'
  },
  // ▲▲▲ 差し替えはここまで ▲▲▲

  // 結末のあとの全画面広告(H5 Games Ads)。
  // Googleの承認が出たら false を true に変えてください。
  h5: false
};

// =====================================================================
//  ここから下は変更不要です
// =====================================================================
window.adsbygoogle = window.adsbygoogle || [];

// ゲーム画面(play.html)では、h5 が true のときだけ広告コードを読み込む
if (ADS.h5 === true && /\/play(\.html)?$/.test(location.pathname)) {
  const s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADS.client;
  document.head.append(s);
}

// 入口ページの広告枠。ユニットIDが数字のときだけ表示する
addEventListener('DOMContentLoaded', () => {
  for (const box of document.querySelectorAll('.ad')) {
    const slot = String(ADS.slots[box.dataset.slot] || '').trim();
    if (!/^\d+$/.test(slot)) { box.remove(); continue; }
    box.hidden = false;
    box.insertAdjacentHTML('beforeend', `<ins class="adsbygoogle" style="display:block" data-ad-client="${ADS.client}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`);
    adsbygoogle.push({});
  }
});

// 結末のあと「もう一度旅する」を押したときに呼ばれる。
// 広告がオフ、または出せる広告がないときは、そのまま次へ進む
window.adThen = (name, pause, next) => {
  if (ADS.h5 !== true) return next();
  let done = false, shown = false;
  const go = () => { if (!done) { done = true; next(); } };
  adsbygoogle.push({
    type: 'next', name,
    beforeAd() { shown = true; pause(true); },
    afterAd() { pause(false); },
    adBreakDone: go
  });
  setTimeout(() => { if (!shown) go(); }, 2500);
};
