// スクロール時にヘッダー（画像）の見た目を変える例
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');

    if (window.scrollY > 50) {
    // 50px以上スクロールしたら「scrolled」クラスを追加
    header.classList.add('scrolled');
    } else {
    // 元の位置に戻ったらクラスを削除
    header.classList.remove('scrolled');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const newsItems = document.querySelectorAll('.news-item');

    newsItems.forEach(item => {
        const header = item.querySelector('.news-header');
        const detail = item.querySelector('.news-detail');
        const inner = item.querySelector('.news-detail-inner');

        header.addEventListener('click', () => {
            // 他の開いているお知らせを閉じたい場合は、以下の3行を有効にします
            newsItems.forEach(otherItem => {
            if (otherItem !== item) otherItem.classList.remove('active');
            });

            // activeクラスの付け外し
            const isActive = item.classList.toggle('active');

            if (isActive) {
                // 中身（inner）の実際の高さを計算し、それを親（detail）の高さに代入する
                const contentHeight = inner.scrollHeight;
                // padding分などのズレを防ぐため、innerの高さをそのまま適用
                detail.style.height = `${inner.offsetHeight}px`;
            } else {
                // 閉じる時は高さを0にする
                detail.style.height = '0';
            }
        });
    });
});