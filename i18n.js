// ============================================================
// MOLD 13485 - 多言語辞書（日本語 JA / 英語 EN / ベトナム語 VI）
// ============================================================

const UI_TEXT = {
  ja: {
    titleBadge: 'MEDICAL INJECTION MOLDING SIM',
    titleJp: '射出成形工場長サバイバル',
    titleSub: '〜いいかげん現場と医療機器ISOのはざまで〜',
    rule1: '▶ <strong>操作は2択（スワイプ / ボタン / ←→キー）だけ！</strong>',
    rule2: '▶ <strong>品質・納期・利益・士気</strong>を守って30日生き残れ！',
    rule3: '▶ 甘い手抜きは<strong>時限爆弾</strong>になり、数日後や審査で炸裂するぞ！',
    btnStart: '▶ 工場長に就任する（START）',
    btnChars: '👥 社員ファイル',
    btnEndings: '💀 やらかし図鑑',
    btnIso: '📘 ISOメモ',
    btnCustom: '📝 実話追加',
    navChars: '👥 社員',
    navEndings: '💀 図鑑',
    navIso: '📘 ISOメモ',
    navCustom: '📝 実話',
    navHome: '🏠 タイトル',
    statsLine: (best, eGot, eTot, cGot, cTot, customCnt) =>
      `最高記録: DAY ${best} ｜ 図鑑: ${eGot}/${eTot} ｜ ISOメモ: ${cGot}/${cTot} ｜ 実話: ${customCnt}件`,
    bombLabel: '💣 潜在リスク:',
    bombTitleAttr: '過去のヤバい手抜きが時限爆弾として潜んでいます',
    statQuality: '品質',
    statDelivery: '納期',
    statProfit: '利益',
    statMorale: '士気',
    auditBanner: '⚡ ISO 13485 定期審査 ⚡',
    swipeHint: '← 左へスワイプ ／ 右へスワイプ →',
    tipHead: '💡 現場メモ',
    btnNextDay: '次の日へ進む ▶（Space / Enter）',
    resBadgeOk: '▶ 判断完了',
    resBadgeSuspect: '⚠ ひとまず通過…？（何やらイヤな予感）',
    bombAlertBar: '🚨 EMERGENCY RECALL / AUDIT ALERT 🚨',
    bombTitle: '過去のツケが今、炸裂した！！',
    bombPrefix: '💥 発覚：',
    bombDescAudit: '審査員へのごまかしが完全にバレた！重大な不適合が認定され、工場は大パニックに陥った！',
    bombDescDelay: '「バレなかったラッキー！」と思っていた数日前の手抜きが、ついに病院クレーム＆緊急監査で発覚した！',
    bombLesson: '📌 教訓',
    btnBombOk: 'うわあああ！（現実を受け入れる）',
    endingIsoHead: '📘 今回のISO 13485ポイント',
    endingDays: '生存日数',
    btnEndless: '🔥 エンドレスモードで続行！',
    btnRetry: '🔄 もう1回工場長をやる！',
    btnSeeEndings: '💀 やらかし図鑑を見る',
    btnEndingTitle: '🏠 タイトルへ',
    modalCharsTitle: '👥 社員＆審査員ファイル',
    modalEndingsTitle: (got, tot) => `💀 やらかし＆クリア図鑑（${got}/${tot}）`,
    modalIsoTitle: (got, tot) => `📘 現場で覚えたISO 13485メモ（${got}/${tot}）`,
    modalCustomTitle: '📝 実話エピソード管理（追加・一覧）',
    charBadLabel: '▼ ダメなとこ：',
    charGoodLabel: '▲ いいとこ：',
    lockedTitle: '？？？？？？',
    lockedEndingDesc: 'まだ未発見の結末です。いろんな判断を試してみよう！',
    lockedIsoDesc: 'ゲーム内で関連イベントに出会うと解放されます！',
    realBadge: '📌 実話',
    customIntro: '現場や審査で実際にあった「ISO 13485あるある」をゲームに追加できます！（ブラウザに自動保存され、次のプレイから登場します）',
    customFormTitle: '＋ 新しい実話エピソードを追加',
    fChar: '登場キャラ',
    fLoc: '場所（背景）',
    fTag: 'タグ（例：実話・校正）',
    fClause: '関連ISO条項',
    fText: 'セリフ・状況（必須）',
    fLeftLabel: '左の選択肢（止める・対策など）',
    fLeftResult: '左を選んだときの結果',
    fLeftTip: '左のISOひとことメモ',
    fRightLabel: '右の選択肢（そのまま・手抜きなど）',
    fRightResult: '右を選んだときの結果',
    fRightTip: '右のISOひとことメモ',
    fRightBomb: '右を選ぶと「時限爆弾」にする（数日後に発覚！）',
    fBombTitle: '爆弾発覚時の見出し（任意）',
    btnSaveCustom: '💾 この実話をゲームに追加する',
    customListTitle: '登録済みの実話エピソード',
    customBuiltIn: '初期収録の実話',
    customUserAdded: 'あなたが追加した実話',
    btnDelete: '削除',
    btnExportJson: '📋 追加分をJSONコピー',
    msgSaved: '追加しました！次のゲームから登場します！',
    msgCopied: 'JSONをクリップボードにコピーしました！custom_episodes.js に貼って共有できます。',
    msgRequired: 'セリフと左右の選択肢ラベルは入力してください！'
  },
  en: {
    titleBadge: 'MEDICAL INJECTION MOLDING SIM',
    titleJp: 'Injection Molding Factory Survival',
    titleSub: '~ Between a Chaotic Shop Floor and ISO 13485 ~',
    rule1: '▶ <strong>Just 2 choices (Swipe / Buttons / ←→ Keys)!</strong>',
    rule2: '▶ Protect <strong>Quality, Delivery, Profit & Morale</strong> for 30 days!',
    rule3: '▶ Risky shortcuts plant <strong>Time Bombs</strong> that blow up days later or during audits!',
    btnStart: '▶ Become Plant Manager (START)',
    btnChars: '👥 Staff Files',
    btnEndings: '💀 Disaster Dex',
    btnIso: '📘 ISO Notes',
    btnCustom: '📝 Add Story',
    navChars: '👥 Staff',
    navEndings: '💀 Dex',
    navIso: '📘 ISO',
    navCustom: '📝 Story',
    navHome: '🏠 Title',
    statsLine: (best, eGot, eTot, cGot, cTot, customCnt) =>
      `Best: DAY ${best} | Endings: ${eGot}/${eTot} | ISO: ${cGot}/${cTot} | Real Stories: ${customCnt}`,
    bombLabel: '💣 Latent Risks:',
    bombTitleAttr: 'Past risky shortcuts are ticking like time bombs',
    statQuality: 'Quality',
    statDelivery: 'Delivery',
    statProfit: 'Profit',
    statMorale: 'Morale',
    auditBanner: '⚡ ISO 13485 EXTERNAL AUDIT ⚡',
    swipeHint: '← Swipe Left / Swipe Right →',
    tipHead: '💡 Shop Floor Tip',
    btnNextDay: 'Next Day ▶ (Space / Enter)',
    resBadgeOk: '▶ Decision Made',
    resBadgeSuspect: '⚠ Passed for now...? (Bad feeling...)',
    bombAlertBar: '🚨 EMERGENCY RECALL / AUDIT ALERT 🚨',
    bombTitle: 'A Past Shortcut Just Blew Up!!',
    bombPrefix: '💥 Exposed: ',
    bombDescAudit: 'Your cover-up was caught red-handed by the auditor! A Major Nonconformity threw the plant into panic!',
    bombDescDelay: 'That shortcut you thought nobody noticed just blew up via a hospital complaint & emergency audit!',
    bombLesson: '📌 Lesson Learned',
    btnBombOk: 'Noooo!! (Face Reality)',
    endingIsoHead: '📘 Key ISO 13485 Takeaway',
    endingDays: 'Days Survived',
    btnEndless: '🔥 Continue Endless Mode!',
    btnRetry: '🔄 Play Again as Plant Manager!',
    btnSeeEndings: '💀 View Disaster Dex',
    btnEndingTitle: '🏠 Back to Title',
    modalCharsTitle: '👥 Staff & Auditor Files',
    modalEndingsTitle: (got, tot) => `💀 Disaster & Clear Dex (${got}/${tot})`,
    modalIsoTitle: (got, tot) => `📘 ISO 13485 Field Notes (${got}/${tot})`,
    modalCustomTitle: '📝 Real-Life Episodes (Add / List)',
    charBadLabel: '▼ Flaw: ',
    charGoodLabel: '▲ Strength: ',
    lockedTitle: '??????',
    lockedEndingDesc: 'Undiscovered ending. Try making different choices!',
    lockedIsoDesc: 'Unlocks automatically when you encounter this topic in-game!',
    realBadge: '📌 Real Story',
    customIntro: 'Add real-life ISO 13485 / molding episodes from your own factory! Saved in your browser and immediately added to the deck.',
    customFormTitle: '+ Add a New Real-Life Episode',
    fChar: 'Character',
    fLoc: 'Location (BG)',
    fTag: 'Tag (e.g., Real: Caliper)',
    fClause: 'Related ISO Clause',
    fText: 'Dialogue / Situation (Required)',
    fLeftLabel: 'Left Choice (Stop / Comply)',
    fLeftResult: 'Left Choice Result',
    fLeftTip: 'Left ISO Tip',
    fRightLabel: 'Right Choice (Allow / Shortcut)',
    fRightResult: 'Right Choice Result',
    fRightTip: 'Right ISO Tip',
    fRightBomb: 'Make Right Choice plant a Time Bomb (explodes days later!)',
    fBombTitle: 'Explosion Headline (Optional)',
    btnSaveCustom: '💾 Save Episode to Game',
    customListTitle: 'Registered Real-Life Episodes',
    customBuiltIn: 'Built-in Real Story',
    customUserAdded: 'Your Custom Story',
    btnDelete: 'Delete',
    btnExportJson: '📋 Copy Custom JSON',
    msgSaved: 'Saved! Your episode will appear in the next game!',
    msgCopied: 'Copied JSON to clipboard! You can share it via custom_episodes.js.',
    msgRequired: 'Please enter the dialogue and both choice labels!'
  },
  vi: {
    titleBadge: 'MÔ PHỎNG ÉP NHỰA Y TẾ ISO 13485',
    titleJp: 'Sinh Tồn Quản Đốc Ép Nhựa',
    titleSub: '~ Giữa xưởng sản xuất bất ổn và tiêu chuẩn ISO 13485 ~',
    rule1: '▶ <strong>Chỉ cần chọn 2 phương án (Vuốt / Nút / Phím ←→)!</strong>',
    rule2: '▶ Giữ vững <strong>Chất lượng, Tiến độ, Lợi nhuận & Tinh thần</strong> đủ 30 ngày!',
    rule3: '▶ Làm ẩu sẽ đặt <strong>Bom Hẹn Giờ</strong> — vài ngày sau hoặc khi đánh giá ISO sẽ nổ tung!',
    btnStart: '▶ Nhận Chức Quản Đốc (BẮT ĐẦU)',
    btnChars: '👥 Hồ Sơ Nhân Sự',
    btnEndings: '💀 Bộ Sưu Tập Tai Nạn',
    btnIso: '📘 Sổ Tay ISO',
    btnCustom: '📝 Thêm Chuyện Thật',
    navChars: '👥 Nhân sự',
    navEndings: '💀 Tai nạn',
    navIso: '📘 ISO',
    navCustom: '📝 Thực tế',
    navHome: '🏠 Trang chủ',
    statsLine: (best, eGot, eTot, cGot, cTot, customCnt) =>
      `Kỷ lục: NGÀY ${best} | Kết cục: ${eGot}/${eTot} | ISO: ${cGot}/${cTot} | Chuyện thật: ${customCnt}`,
    bombLabel: '💣 Rủi ro ẩn:',
    bombTitleAttr: 'Các pha làm tắt trước đó đang chực chờ phát nổ',
    statQuality: 'Chất lượng',
    statDelivery: 'Tiến độ',
    statProfit: 'Lợi nhuận',
    statMorale: 'Tinh thần',
    auditBanner: '⚡ ĐÁNH GIÁ ĐỊNH KỲ ISO 13485 ⚡',
    swipeHint: '← Vuốt Trái / Vuốt Phải →',
    tipHead: '💡 Ghi chú hiện trường',
    btnNextDay: 'Sang ngày tiếp theo ▶ (Space / Enter)',
    resBadgeOk: '▶ Đã quyết định',
    resBadgeSuspect: '⚠ Tạm qua cửa...? (Có điềm không lành!)',
    bombAlertBar: '🚨 CẢNH BÁO THU HỒI / ĐÁNH GIÁ KHẨN 🚨',
    bombTitle: 'Hậu Quả Làm Ẩu Đã Phát Nổ!!',
    bombPrefix: '💥 Bị phát hiện: ',
    bombDescAudit: 'Chuyên gia đánh giá đã vạch trần lời nói dối! Lỗi không phù hợp nặng khiến cả xưởng hoảng loạn!',
    bombDescDelay: 'Pha làm tắt tưởng trót lọt vài ngày trước nay đã bị bệnh viện khiếu nại và đánh giá khẩn cấp!',
    bombLesson: '📌 Bài học rút ra',
    btnBombOk: 'Trời ơi!! (Chấp nhận sự thật)',
    endingIsoHead: '📘 Điểm cốt lõi ISO 13485',
    endingDays: 'Số ngày trụ vững',
    btnEndless: '🔥 Chơi tiếp chế độ Vô Tận!',
    btnRetry: '🔄 Làm Quản Đốc Lại Từ Đầu!',
    btnSeeEndings: '💀 Xem Bộ Sưu Tập Tai Nạn',
    btnEndingTitle: '🏠 Về Trang Chủ',
    modalCharsTitle: '👥 Hồ Sơ Nhân Viên & Chuyên Gia',
    modalEndingsTitle: (got, tot) => `💀 Bộ Sưu Tập Tai Nạn & Chiến Thắng (${got}/${tot})`,
    modalIsoTitle: (got, tot) => `📘 Sổ Tay ISO 13485 Đã Học (${got}/${tot})`,
    modalCustomTitle: '📝 Quản Lý Chuyện Thật Tại Xưởng',
    charBadLabel: '▼ Điểm yếu: ',
    charGoodLabel: '▲ Điểm mạnh: ',
    lockedTitle: '??????',
    lockedEndingDesc: 'Kết cục chưa mở khóa. Hãy thử nhiều quyết định khác nhau!',
    lockedIsoDesc: 'Sẽ tự động mở khóa khi bạn gặp tình huống tương ứng trong game!',
    realBadge: '📌 Chuyện thật',
    customIntro: 'Bạn có thể thêm các tình huống thực tế về ISO 13485 & ép nhựa tại công ty vào game! Tự động lưu trên trình duyệt.',
    customFormTitle: '+ Thêm tình huống thực tế mới',
    fChar: 'Nhân vật',
    fLoc: 'Địa điểm (Nền)',
    fTag: 'Nhãn (VD: Thực tế · Thước cặp)',
    fClause: 'Điều khoản ISO liên quan',
    fText: 'Lời thoại / Tình huống (Bắt buộc)',
    fLeftLabel: 'Lựa chọn Trái (Dừng / Tuân thủ)',
    fLeftResult: 'Kết quả khi chọn Trái',
    fLeftTip: 'Ghi chú ISO (Trái)',
    fRightLabel: 'Lựa chọn Phải (Cho qua / Làm tắt)',
    fRightResult: 'Kết quả khi chọn Phải',
    fRightTip: 'Ghi chú ISO (Phải)',
    fRightBomb: 'Chọn Phải sẽ đặt Bom Hẹn Giờ (vài ngày sau phát nổ!)',
    fBombTitle: 'Tiêu đề khi bom nổ (Tùy chọn)',
    btnSaveCustom: '💾 Lưu tình huống vào game',
    customListTitle: 'Danh sách chuyện thật đã lưu',
    customBuiltIn: 'Chuyện thật có sẵn',
    customUserAdded: 'Chuyện bạn tự thêm',
    btnDelete: 'Xóa',
    btnExportJson: '📋 Sao chép JSON',
    msgSaved: 'Đã lưu! Tình huống mới sẽ xuất hiện từ lượt chơi tới!',
    msgCopied: 'Đã sao chép JSON! Bạn có thể dán vào file custom_episodes.js để chia sẻ.',
    msgRequired: 'Vui lòng nhập lời thoại và tên 2 lựa chọn!'
  }
};

// キャラクター多言語プロフィール
const CHARACTERS = {
  gen: {
    id: 'gen',
    img: 'assets/gen.jpg',
    color: '#3b82f6',
    name: { ja: 'ゲンさん', en: 'Gen-san', vi: 'Anh Gen' },
    role: {
      ja: '現場のベテラン先輩（成形歴25年）',
      en: 'Veteran Molding Senior (25 yrs exp)',
      vi: 'Tiền bối kỳ cựu xưởng ép (25 năm KN)'
    },
    badPoint: {
      ja: '「だいたいでいいっしょ」が口癖。勘で成形条件を変えがち＆記録を後回しにする。',
      en: 'Says "Close enough!" Tweaks molding parameters by gut feeling and puts off logs.',
      vi: 'Cửa miệng "Tầm tầm là được!". Hay tự chỉnh thông số máy theo cảm tính & lười ghi chép.'
    },
    goodPoint: {
      ja: '成形機と金型の音だけで異変に気づく神スキル。ピンチの段取り替えは誰より速い。',
      en: 'Can diagnose mold trouble by sound alone. Fastest die changeover in a pinch.',
      vi: 'Nghe tiếng máy & khuôn là biết lỗi ngay. Thay khuôn cực nhanh lúc gấp.'
    }
  },
  charada: {
    id: 'charada',
    img: 'assets/charada.jpg',
    color: '#f59e0b',
    name: { ja: 'チャラ田', en: 'Charada', vi: 'Anh Charada' },
    role: {
      ja: '調子いい営業担当',
      en: 'Smooth-Talking Sales Rep',
      vi: 'Nhân viên Kinh doanh dẻo miệng'
    },
    badPoint: {
      ja: '安く・短納期で受注することしか考えてない。仕様書を読まずに「できます！」と言う。',
      en: 'Only cares about cheap, rush orders. Promises "Yes!" without reading specs.',
      vi: 'Chỉ ham nhận đơn giá rẻ, giao gấp. Chưa đọc bản vẽ đã gật đầu "Làm được tuốt!".'
    },
    goodPoint: {
      ja: '謎のコミュ力で大型案件をバンバン取ってくる。クレーム客への土下座も鉄壁。',
      en: 'Insane people skills that bring in huge deals. Unshakeable steel mentality.',
      vi: 'Khéo giao tiếp nên kéo về rất nhiều đơn hàng lớn. Tinh thần thép khi thương lượng.'
    }
  },
  todoroki: {
    id: 'todoroki',
    img: 'assets/todoroki.jpg',
    color: '#ef4444',
    name: { ja: '轟 社長', en: 'CEO Todoroki', vi: 'Giám đốc Todoroki' },
    role: {
      ja: '怒ってばかりの雷オヤジ経営者',
      en: 'Hot-Tempered Old-School CEO',
      vi: 'Giám đốc nóng tính hay quát tháo'
    },
    badPoint: {
      ja: '口を開けば「売上！コスト！なんで止めてんだ！」とすぐ怒鳴る昭和気質。',
      en: 'Always yelling about sales, costs, and why the molding machine stopped.',
      vi: 'Mở miệng là quát: "Doanh số! Chi phí! Sao lại dừng máy ép?!"'
    },
    goodPoint: {
      ja: '「患者の命を守る」と腹落ちすると、一転してポケットマネーでも設備投資する男気。',
      en: 'Once convinced patient lives are at stake, he invests boldly without hesitation.',
      vi: 'Khi hiểu chuyện liên quan đến tính mạng bệnh nhân, sẵn sàng chi mạnh tay đầu tư thiết bị.'
    }
  },
  yurui: {
    id: 'yurui',
    img: 'assets/yurui.jpg',
    color: '#10b981',
    name: { ja: 'ユル井', en: 'Yurui', vi: 'Cậu Yurui' },
    role: {
      ja: '責任感ゼロのゆるふわ後輩',
      en: 'Carefree Zero-Responsibility Junior',
      vi: 'Hậu bối vô tư thiếu trách nhiệm'
    },
    badPoint: {
      ja: '床に落とした部品をフッと吹いて戻す天然地雷。「僕のせいじゃないっすよ〜」。',
      en: 'Blows dust off dropped parts and puts them back. "Not my fault, boss~"',
      vi: 'Làm rơi linh kiện xuống sàn rồi thổi phù cho vào thùng hàng đạt. "Không phải lỗi em~"'
    },
    goodPoint: {
      ja: 'IT・デジタル化が妙に得意。変なプライドがないので理由が分かると誰より正確に動く。',
      en: 'Surprisingly great at IT/digital tools. No ego—once he gets "why", he follows rules strictly.',
      vi: 'Rất giỏi công nghệ & số hóa. Không bảo thủ—hiểu lý do rồi là làm chuẩn hơn ai hết.'
    }
  },
  himuro: {
    id: 'himuro',
    img: 'assets/himuro.jpg',
    color: '#8b5cf6',
    name: { ja: '氷室 審査員', en: 'Auditor Himuro', vi: 'Chuyên gia Himuro' },
    role: {
      ja: '無表情な外部審査員（ISO 13485）',
      en: 'Stoic ISO 13485 External Auditor',
      vi: 'Chuyên gia Đánh giá ISO 13485 lạnh lùng'
    },
    badPoint: {
      ja: '冷徹な目つきで記録の矛盾を1ミリも見逃さない。眼鏡が光るときは大抵ヤバい。',
      en: 'Never misses a single discrepancy in logs. When his glasses glint, trouble is coming.',
      vi: 'Ánh mắt sắc lạnh, không bỏ sót dù 1 lỗi nhỏ trong hồ sơ. Kính lóe sáng là sắp toang.'
    },
    goodPoint: {
      ja: '実は「現場が安全に回る仕組み」を愛している。誠実な改善には静かに賛辞を贈る。',
      en: 'Genuinely cares about safe systems. Quietly praises honest, solid improvements.',
      vi: 'Thực tâm muốn hệ thống vận hành an toàn. Luôn ghi nhận những cải tiến trung thực.'
    }
  }
};

// 場所（背景シーン）定義（3言語）
const LOCATIONS = {
  molding: {
    id: 'molding',
    icon: '🏭',
    img: 'assets/bg_molding.jpg',
    name: {
      ja: '射出成形現場',
      en: 'Molding Floor',
      vi: 'Xưởng Ép Nhựa'
    }
  },
  cleanroom: {
    id: 'cleanroom',
    icon: '🧪',
    img: 'assets/bg_cleanroom.jpg',
    name: {
      ja: 'クリーンルーム',
      en: 'Cleanroom',
      vi: 'Phòng Sạch'
    }
  },
  office: {
    id: 'office',
    icon: '🏢',
    img: 'assets/bg_office.jpg',
    name: {
      ja: '工場事務所',
      en: 'Plant Office',
      vi: 'Văn Phòng Xưởng'
    }
  },
  sales: {
    id: 'sales',
    icon: '💼',
    img: 'assets/bg_sales.jpg',
    name: {
      ja: '営業所',
      en: 'Sales Office',
      vi: 'Phòng Kinh Doanh'
    }
  },
  warehouse: {
    id: 'warehouse',
    icon: '📦',
    img: 'assets/bg_warehouse.jpg',
    name: {
      ja: '倉庫・検査室',
      en: 'Warehouse / QC',
      vi: 'Kho & Phòng QC'
    }
  }
};

// ISO 13485 現場メモ図鑑（3言語）
const ISO_CLAUSES = {
  '6.4': {
    code: 'ISO 13485: 6.4',
    title: {
      ja: '作業環境・汚染管理（ISO以前の基本！）',
      en: 'Work Environment & Contamination Basics',
      vi: 'Môi trường làm việc & Cơ bản chống nhiễm bẩn'
    },
    summary: {
      ja: '現場での喫煙・電子タバコ、クリーンルームへの土足・普段着入場はISO 13485以前の絶対NG！白衣・帽子・専用靴の着用と禁煙・衛生管理が医療機器工場の最低ライン。',
      en: 'Vaping/smoking on the floor or entering a cleanroom in street clothes/shoes fails even BEFORE ISO 13485! Proper gowning (coat, cap, clean shoes) and hygiene are baseline rules.',
      vi: 'Hút thuốc lá điện tử tại xưởng hay mặc đồ thường/đi giày ngoài vào phòng sạch sai ngay từ quy tắc cơ bản! Áo choàng, mũ, giày phòng sạch và cấm hút thuốc là yêu cầu tối thiểu.'
    }
  },
  '7.5.1': {
    code: 'ISO 13485: 7.5.1',
    title: {
      ja: '製造管理（設備保全・作業手順）',
      en: 'Production Control (Maintenance & SOPs)',
      vi: 'Kiểm soát sản xuất (Bảo trì & Quy trình)'
    },
    summary: {
      ja: '成形機や金型の定期保全・異常時の予防処置、決められた手順どおりの段取り替えを守ることで、安定した医療機器の量産を維持する！',
      en: 'Maintain stable medical device molding through preventive mold maintenance and following validated setup procedures.',
      vi: 'Duy trì ép nhựa y tế ổn định bằng bảo trì phòng ngừa khuôn/máy và tuân thủ đúng quy trình thay khuôn.'
    }
  },
  '7.5.6': {
    code: 'ISO 13485: 7.5.6',
    title: {
      ja: 'プロセスのバリデーション',
      en: 'Validation of Processes (IQ/OQ/PQ)',
      vi: 'Thẩm định quá trình (IQ/OQ/PQ)'
    },
    summary: {
      ja: '射出成形のように「後から全数壊して検査できない工程」は、事前に条件範囲（IQ/OQ/PQ）を証明し、その範囲外へ勝手に変更してはならない！',
      en: 'Processes like injection molding cannot be 100% destructively tested later—you must validate the parameter window (IQ/OQ/PQ) and never drift outside it!',
      vi: 'Quá trình ép nhựa không thể phá hủy 100% để kiểm tra sau cùng, nên phải thẩm định dải thông số (IQ/OQ/PQ) trước và cấm tự ý chỉnh ra ngoài!'
    }
  },
  '7.5.9': {
    code: 'ISO 13485: 7.5.9',
    title: {
      ja: 'トレーサビリティ（追跡性）',
      en: 'Traceability',
      vi: 'Truy xuất nguồn gốc'
    },
    summary: {
      ja: 'どの樹脂ロットで、いつ、どの成形機で作った製品かを最後まで追えるようにする。粉砕材の無断混入やロット混載は追跡不能になり致命傷！',
      en: 'You must trace resin lot, machine, and date through to delivery. Unauthorized regrind mixing destroys traceability!',
      vi: 'Phải truy xuất được lô hạt nhựa, máy ép, ngày sản xuất đến tận sản phẩm cuối. Trộn nhựa xay tự ý sẽ phá hỏng truy xuất!'
    }
  },
  '7.6': {
    code: 'ISO 13485: 7.6',
    title: {
      ja: '監視及び測定機器の管理（校正・使用記録）',
      en: 'Control of Monitoring & Measuring Equipment',
      vi: 'Kiểm soát thiết bị theo dõi & đo lường'
    },
    summary: {
      ja: 'ノギスや温度計は「正しく測れている証拠（校正）」と「どの管理番号の機器で測ったか」の記録が命！後で狂いが判明した際の影響範囲を特定するため必須。',
      en: 'Calipers & gauges need valid calibration AND a record of which exact gauge ID was used—so if a gauge fails calibration later, you know which lots are affected!',
      vi: 'Thước cặp, nhiệt kế phải còn hạn hiệu chuẩn VÀ phải ghi rõ mã thiết bị nào đã dùng—để nếu sau này thiết bị bị sai lệch còn biết lô hàng nào bị ảnh hưởng!'
    }
  },
  '8.2.6': {
    code: 'ISO 13485: 8.2.6',
    title: {
      ja: '製品の監視・測定（出荷判定・リリース）',
      en: 'Monitoring & Release of Product',
      vi: 'Kiểm tra & Phê duyệt xuất xưởng (Release)'
    },
    summary: {
      ja: 'すべての検査・製造記録（DHR）が完了し、権限を持つ担当者が出荷判定（リリース承認）のサインをするまで、1個たりとも工場から出荷してはならない！',
      en: 'Not a single part may leave the factory until all inspections & DHR records are complete and formally signed off by an authorized release person!',
      vi: 'Không một sản phẩm nào được phép xuất xưởng khi chưa hoàn tất toàn bộ kiểm tra/hồ sơ DHR và chưa có chữ ký phê duyệt xuất xưởng của người có thẩm quyền!'
    }
  },
  '8.3': {
    code: 'ISO 13485: 8.3',
    title: {
      ja: '不適合製品の管理',
      en: 'Control of Nonconforming Product',
      vi: 'Kiểm soát sản phẩm không phù hợp'
    },
    summary: {
      ja: '不良品や怪しい製品は「赤箱」などで明確に識別・隔離し、絶対に良品と混ざらないようにする。勝手な手直し（リワーク）や特採もNG！',
      en: 'Clearly label and segregate suspect/NG parts (e.g., red bins) so they never mix with good lots. Never rework or ship at a discount without formal approval!',
      vi: 'Phân biệt rõ và cách ly hàng lỗi/nghi ngờ (thùng đỏ) để không bao giờ lẫn với hàng đạt. Cấm tự ý sửa lại hoặc bán giảm giá không có phê duyệt!'
    }
  },
  '4.1.6': {
    code: 'ISO 13485: 4.1.6',
    title: {
      ja: 'ソフトウェアのバリデーション（Excel等も対象！）',
      en: 'Software Validation (Yes, Even Excel!)',
      vi: 'Thẩm định phần mềm (Kể cả file Excel!)'
    },
    summary: {
      ja: '検査の合否判定や記録管理に使う自作Excelの数式・マクロやアプリも「計算ミスしない証明（バリデーション）」が必要！検証せずに現場投入するのはNG。',
      en: 'Custom Excel formulas/macros and apps used for QC pass/fail or records MUST be validated to prove they calculate accurately before use!',
      vi: 'Ngay cả file Excel công thức/macro hay app tự viết dùng để phán định đạt/lỗi hoặc ghi hồ sơ cũng PHẢI thẩm định độ chính xác trước khi dùng!'
    }
  },
  '4.2.4': {
    code: 'ISO 13485: 4.2.4',
    title: {
      ja: '文書管理（最新版の徹底・旧版撤去）',
      en: 'Control of Documents (Latest Revision Only)',
      vi: 'Kiểm soát tài liệu (Chỉ dùng bản mới nhất)'
    },
    summary: {
      ja: '現場で使う図面や手順書は必ず「承認された最新版」のみ！古い図面（旧版）を放置すると、設計変更前の不良品を大量生産する大事故になる。',
      en: 'Only the latest approved drawings & SOPs are allowed on the floor! Leaving obsolete revisions lying around leads to mass-producing outdated parts.',
      vi: 'Tại xưởng chỉ được phép dùng bản vẽ & SOP phiên bản mới nhất đã phê duyệt! Để sót bản cũ sẽ dẫn đến sản xuất hàng loạt theo thiết kế cũ!'
    }
  },
  '4.2.5': {
    code: 'ISO 13485: 4.2.5',
    title: {
      ja: '記録の管理（DHR・ALCOA+）',
      en: 'Control of Records (DHR / ALCOA+)',
      vi: 'Kiểm soát hồ sơ (DHR / ALCOA+)'
    },
    summary: {
      ja: '「記録にないことは、やっていないのと同じ」。修正液や後追いまとめて記入は改ざん扱い！訂正は二重線＋サイン＋日付が鉄則。',
      en: '"If it isn\'t written down, it didn\'t happen." White-out or backfilling logs looks like falsification! Correct errors with a single/double line + signature + date.',
      vi: '"Không ghi chép = chưa từng làm". Dùng bút xóa hoặc ghi bù cuối tuần bị coi là giả mạo! Sửa sai phải gạch ngang + ký tên + ghi ngày.'
    }
  },
  '7.5.2': {
    code: 'ISO 13485: 7.5.2',
    title: {
      ja: '製品の清浄性（クリーンルーム・汚染管理）',
      en: 'Cleanliness of Product (Contamination Control)',
      vi: 'Độ sạch của sản phẩm (Kiểm soát nhiễm bẩn)'
    },
    summary: {
      ja: '医療機器の異物・毛髪・油汚れは患者の命に直結する。クリーンルームへの飲食持ち込み、床落ち品の再利用、帽子の着崩しは厳禁！',
      en: 'Foreign particles, hair, or oil on medical devices endanger patients. No food/drinks, never reuse dropped parts, and tuck all hair inside caps!',
      vi: 'Dị vật, tóc, vết dầu trên thiết bị y tế đe dọa tính mạng bệnh nhân. Cấm ăn uống, cấm dùng lại hàng rơi sàn, phải đội mũ che kín tóc!'
    }
  },
  '7.2': {
    code: 'ISO 13485: 7.2',
    title: {
      ja: '顧客関連プロセス（要求事項のレビュー）',
      en: 'Customer-Related Processes (Order Review)',
      vi: 'Quá trình liên quan khách hàng (Xem xét yêu cầu)'
    },
    summary: {
      ja: '受注前に「本当にその規格・納期・品質で作れるか」を必ず確認し、仕様変更も口約束でなく文書で合意を残すこと！',
      en: 'Before accepting an order, verify you can meet specs & schedule. All spec changes must be documented and agreed—never rely on verbal promises!',
      vi: 'Trước khi nhận đơn phải xem xét khả năng đáp ứng quy cách & tiến độ. Mọi thay đổi quy cách phải có văn bản, cấm hứa miệng!'
    }
  },
  '5.1': {
    code: 'ISO 13485: 5.1',
    title: {
      ja: '経営者のコミットメント',
      en: 'Management Commitment',
      vi: 'Cam kết của lãnh đạo'
    },
    summary: {
      ja: '品質は現場任せでは守れない。社長（トップマネジメント）が方針を示し、必要な設備や人員（資源）を本気で投じることが不可欠！',
      en: 'Quality cannot rely on the shop floor alone. Top management must back quality policy with real resources, equipment, and support!',
      vi: 'Chất lượng không thể khoán trắng cho công nhân. Giám đốc phải cam kết thực sự bằng nguồn lực, thiết bị và ngân sách!'
    }
  },
  '6.2': {
    code: 'ISO 13485: 6.2',
    title: {
      ja: '人的資源（力量・教育訓練）',
      en: 'Human Resources (Competence & Training)',
      vi: 'Nguồn nhân lực (Năng lực & Đào tạo)'
    },
    summary: {
      ja: '「なんとなく見て覚えろ」は通用しない。必要な教育訓練を行い、力量を確認して記録を残した作業員だけが重要工程を担当する！',
      en: '"Just watch and learn" doesn\'t fly. Train staff properly, verify competence, and keep training records before assigning critical molding tasks!',
      vi: 'Không thể kiểu "cứ nhìn rồi tự học". Phải đào tạo bài bản, đánh giá năng lực và lưu hồ sơ trước khi giao đứng máy ép y tế!'
    }
  },
  '8.5.2': {
    code: 'ISO 13485: 8.5.2',
    title: {
      ja: '是正処置（CAPA）',
      en: 'Corrective Action (CAPA)',
      vi: 'Hành động khắc phục (CAPA)'
    },
    summary: {
      ja: '「次から気をつけます！」は対策じゃない。なぜ起きたかの真因を突き止め、仕組みで二度と起きないようにするのが本物のCAPA！',
      en: '"Tell operators to be more careful" is NOT a root-cause fix. True CAPA eliminates the underlying cause through poka-yoke or system changes!',
      vi: '"Nhắc nhở công nhân chú ý hơn" KHÔNG phải biện pháp khắc phục! CAPA thực sự phải tìm nguyên nhân gốc và chống tái diễn bằng hệ thống/gá kiểm!'
    }
  },
  '7.4': {
    code: 'ISO 13485: 7.4',
    title: {
      ja: '購買管理（サプライヤー管理）',
      en: 'Purchasing (Supplier Control)',
      vi: 'Mua hàng (Kiểm soát nhà cung cấp)'
    },
    summary: {
      ja: '医療用樹脂は「安いから」で勝手に別メーカーへ変えられない。評価・承認したサプライヤーから、材料証明書付きで調達すること！',
      en: 'Never switch medical resin to an unapproved cheap vendor. Buy only from approved suppliers (ASL) with material certificates (COA)!',
      vi: 'Cấm tự ý đổi hạt nhựa y tế sang nhà cung cấp rẻ chưa phê duyệt. Chỉ mua từ nhà cung cấp được đánh giá (ASL) có chứng chỉ vật liệu (COA)!'
    }
  },
  '8.2.2': {
    code: 'ISO 13485: 8.2.2',
    title: {
      ja: '苦情処理・規制当局への報告',
      en: 'Complaint Handling & Regulatory Reporting',
      vi: 'Xử lý khiếu nại & Báo cáo cơ quan quản lý'
    },
    summary: {
      ja: '病院や顧客からのクレームは「たった1個」でも必ず記録・調査する！こっそり交換して揉み消すと、重大事故（リコール・行政報告）のサインを見逃し致命傷になる。',
      en: 'Log and investigate EVERY customer/hospital complaint—even just 1 piece! Quietly swapping parts hides early warning signs of recalls and mandatory regulatory reports.',
      vi: 'Mọi khiếu nại từ bệnh viện/khách hàng—dù chỉ 1 sản phẩm—đều phải ghi nhận & điều tra! Lén đổi hàng để ỉm đi sẽ bỏ lỡ dấu hiệu thu hồi và báo cáo pháp lý!'
    }
  },
  '8.2.4': {
    code: 'ISO 13485: 8.2.4',
    title: {
      ja: '監査への誠実な対応',
      en: 'Honest Audit Response & QMS Integrity',
      vi: 'Trung thực khi đánh giá nội bộ & bên ngoài'
    },
    summary: {
      ja: '審査や内部監査で不備を隠すのが一番の罪。問題を見つけたら正直に記録し、是正処置へ繋げる工場こそが一流の認定工場！',
      en: 'Hiding flaws during an audit is the worst sin. Top certified plants admit issues honestly and turn them into strong CAPA improvements!',
      vi: 'Che giấu lỗi khi đánh giá là tội nặng nhất. Nhà máy đẳng cấp là nơi nhận lỗi trung thực và khắc phục triệt để bằng CAPA!'
    }
  }
};

// やらかし＆クリア図鑑（3言語）
const ENDINGS = {
  bomb_validation: {
    id: 'bomb_validation',
    badge: { ja: '💀 炎上No.01', en: '💀 Disaster #01', vi: '💀 Thảm họa #01' },
    title: {
      ja: '俺の勘が外れた日',
      en: 'The Day Gut Feeling Failed',
      vi: 'Ngày Cảm Tính Phản Chủ'
    },
    desc: {
      ja: '無断で変えた成形条件のせいで、医療用コネクタに微細なクラックが発生！病院から緊急連絡が殺到し、全数リコールで会社が吹っ飛んだ。',
      en: 'Unvalidated parameter tweaks caused micro-cracks in medical connectors! Hospitals flooded the phone lines and a full recall wiped out the company.',
      vi: 'Tự ý chỉnh thông số máy làm đầu nối y tế bị nứt vi mô! Bệnh viện gọi báo khẩn cấp và lệnh thu hồi toàn bộ đã đánh sập công ty.'
    },
    clause: '7.5.6',
    isVictory: false
  },
  bomb_traceability: {
    id: 'bomb_traceability',
    badge: { ja: '💀 炎上No.02', en: '💀 Disaster #02', vi: '💀 Thảm họa #02' },
    title: {
      ja: '混ぜるな危険（ロット迷宮）',
      en: 'Lot Labyrinth (Untraceable Mix)',
      vi: 'Mê Cung Lô Hàng (Mất Truy Xuất)'
    },
    desc: {
      ja: '粉砕材や謎ロットが混入したせいで、不良品の追跡範囲が特定不能に！半年分の全出荷ロットを回収する羽目になり、賠償金で一発KO。',
      en: 'Mixed regrind and unlabeled bins made it impossible to isolate bad lots! You had to recall 6 months of shipments—instant bankruptcy.',
      vi: 'Trộn nhựa xay và để lẫn hàng lỗi khiến không thể khoanh vùng lô bị ảnh hưởng! Phải thu hồi 6 tháng hàng đã xuất—phá sản ngay lập tức.'
    },
    clause: '7.5.9',
    isVictory: false
  },
  bomb_calibration: {
    id: 'bomb_calibration',
    badge: { ja: '💀 炎上No.03', en: '💀 Disaster #03', vi: '💀 Thảm họa #03' },
    title: {
      ja: '嘘つきノギスの悲劇',
      en: 'Tragedy of the Lying Caliper',
      vi: 'Bi Kịch Chiếc Thước Cặp Nói Dối'
    },
    desc: {
      ja: '校正切れや使用ノギス未記録のせいで、狂った寸法の製品範囲が特定不能に！出荷済みの注射器パーツが全部ハマらず即取引停止を食らった。',
      en: 'An uncalibrated or untracked caliper drifted by 0.2mm—and without gauge ID logs, you couldn\'t prove which lots were safe. Contract terminated!',
      vi: 'Thước cặp quá hạn hoặc không ghi mã thiết bị đo bị lệch 0.2mm—không chứng minh được lô nào an toàn! Khách hàng cắt hợp đồng ngay lập tức.'
    },
    clause: '7.6',
    isVictory: false
  },
  bomb_record: {
    id: 'bomb_record',
    badge: { ja: '💀 炎上No.04', en: '💀 Disaster #04', vi: '💀 Thảm họa #04' },
    title: {
      ja: '修正液の魔術師',
      en: 'The White-Out Magician',
      vi: 'Phù Thủy Bút Xóa'
    },
    desc: {
      ja: '抜き打ち審査で「修正液の跡」と「まとめて後書きした記録」を氷室審査員に完全論破された！データ改ざん認定でISO 13485認証を一発剥奪！',
      en: 'Auditor Himuro caught the white-out smudges and backfilled logs! Ruled as data falsification—ISO 13485 certificate revoked on the spot!',
      vi: 'Chuyên gia Himuro phát hiện vết bút xóa và hồ sơ ghi bù! Bị kết luận giả mạo dữ liệu và tước chứng nhận ISO 13485 ngay tại chỗ!'
    },
    clause: '4.2.5',
    isVictory: false
  },
  bomb_clean: {
    id: 'bomb_clean',
    badge: { ja: '💀 炎上No.05', en: '💀 Disaster #05', vi: '💀 Thảm họa #05' },
    title: {
      ja: '床落ち部品の呪い',
      en: 'Curse of the Dropped Part',
      vi: 'Lời Nguyền Linh Kiện Rơi Sàn'
    },
    desc: {
      ja: '病院の手術室で開封したパーツに「黒い異物と謎の毛髪」が混入！SNSとニュースで大炎上し、工場の看板を下ろすことになった。',
      en: 'A surgeon opened a sterile pack to find a black speck and a stray hair! The scandal went viral and forced your factory to shut down.',
      vi: 'Bác sĩ mở túi linh kiện trong phòng mổ phát hiện đốm đen và sợi tóc! Vụ việc lên báo ầm ĩ khiến xưởng phải đóng cửa.'
    },
    clause: '7.5.2',
    isVictory: false
  },
  bomb_supplier: {
    id: 'bomb_supplier',
    badge: { ja: '💀 炎上No.06', en: '💀 Disaster #06', vi: '💀 Thảm họa #06' },
    title: {
      ja: '激安樹脂の生体適合性ショック',
      en: 'Cheap Resin Biocompatibility Shock',
      vi: 'Cú Sốc Nhựa Giá Rẻ Không Tương Thích Sinh Học'
    },
    desc: {
      ja: '未承認業者から買った激安ペレットや勝手な着色変更に医療NGの添加剤が入っていた！薬機法違反レベルの大問題となり業務停止。',
      en: 'Unapproved cheap resin or unauthorized colorants contained non-medical additives! Regulators ordered an immediate suspension of operations.',
      vi: 'Hạt nhựa giá rẻ chưa duyệt hoặc chất tạo màu đổi tự ý chứa phụ gia cấm trong y tế! Cơ quan quản lý đình chỉ hoạt động ngay lập tức.'
    },
    clause: '7.4',
    isVictory: false
  },
  zero_quality: {
    id: 'zero_quality',
    badge: { ja: '📉 崩壊No.07', en: '📉 Collapse #07', vi: '📉 Sụp đổ #07' },
    title: {
      ja: '品質崩壊・ISO認証はく奪',
      en: 'QMS Collapse & Certification Revoked',
      vi: 'Sụp Đổ Chất Lượng & Mất Chứng Nhận ISO'
    },
    desc: {
      ja: '日々の小さな手抜きが積み重なり、ついに品質体制が完全に崩壊。審査機関から「認証一時停止」の通知が届き、医療案件はすべて消滅した。',
      en: 'Small daily compromises piled up until the QMS collapsed. Your ISO 13485 certificate was suspended and every medical client walked away.',
      vi: 'Những lần châm chước nhỏ cộng dồn làm hệ thống chất lượng sụp đổ. Chứng nhận ISO 13485 bị đình chỉ, toàn bộ đơn hàng y tế bốc hơi.'
    },
    clause: '8.2.4',
    isVictory: false
  },
  zero_delivery: {
    id: 'zero_delivery',
    badge: { ja: '⏱️ 崩壊No.08', en: '⏱️ Collapse #08', vi: '⏱️ Sụp đổ #08' },
    title: {
      ja: '出荷ストップ地獄',
      en: 'Shipment Freeze Hell',
      vi: 'Địa Ngục Chậm Giao Hàng'
    },
    desc: {
      ja: '納期遅れが連発し、ついに病院の手術スケジュールに穴を開けてしまった！大手医療メーカーから違約金を請求され、信頼は地に落ちた。',
      en: 'Repeated late deliveries disrupted hospital surgery schedules! Massive penalty fees destroyed your reputation.',
      vi: 'Giao hàng trễ liên miên làm ảnh hưởng lịch phẫu thuật tại bệnh viện! Tiền phạt hợp đồng khổng lồ đánh gục nhà máy.'
    },
    clause: '7.2',
    isVictory: false
  },
  zero_profit: {
    id: 'zero_profit',
    badge: { ja: '💸 崩壊No.09', en: '💸 Collapse #09', vi: '💸 Sụp đổ #09' },
    title: {
      ja: 'キレイすぎて赤字倒産',
      en: 'Too Squeaky-Clean Bankruptcy',
      vi: 'Phá Sản Vì Cạn Tiền'
    },
    desc: {
      ja: '過剰品質や安請け合いのしわ寄せでキャッシュが枯渇。社長の「金がねえんだよ！」という絶叫を最後に、工場のシャッターが閉まった。',
      en: 'Between overkill costs and lowball orders, cash hit zero. CEO Todoroki screamed "We\'re broke!" as the factory shutters rolled down.',
      vi: 'Do chi phí quá tay và đơn hàng giá bèo, dòng tiền cạn sạch. Tiếng hét "Hết tiền rồi!" của Giám đốc khép lại cánh cửa xưởng.'
    },
    clause: '5.1',
    isVictory: false
  },
  zero_morale: {
    id: 'zero_morale',
    badge: { ja: '🔥 崩壊No.10', en: '🔥 Collapse #10', vi: '🔥 Sụp đổ #10' },
    title: {
      ja: 'ガチガチ聖人の孤独',
      en: 'The Lonely Rigid Saint',
      vi: 'Nỗi Cô Đơn Của Quản Đốc Quá Cứng Nhắc'
    },
    desc: {
      ja: '厳しすぎる指導と無茶な負担に現場が限界突破！ゲンさんもユル井も一斉に退職届を叩きつけ、成形機を動かせる人間がゼロになった。',
      en: 'Pushed too hard with zero empathy, Gen-san and Yurui all quit on the same morning! Nobody is left who can run the molding machines.',
      vi: 'Quá khắt khe và áp lực khiến anh Gen lẫn Yurui đồng loạt nộp đơn nghỉ việc! Không còn ai vận hành máy ép nhựa nữa.'
    },
    clause: '6.2',
    isVictory: false
  },
  victory_s: {
    id: 'victory_s',
    badge: { ja: '🏆 伝説クリア', en: '🏆 Legendary Clear', vi: '🏆 Chiến Thắng Huyền Thoại' },
    title: {
      ja: '伝説の医療成形工場長（Sランク）',
      en: 'Legendary Medical Molding Manager (Rank S)',
      vi: 'Quản Đốc Ép Nhựa Y Tế Huyền Thoại (Hạng S)'
    },
    desc: {
      ja: '30日間を無事故＆高水準で駆け抜けた！氷室審査員も「模範的な医療機器工場です」と脱帽。ゲンさんもユル井も社長も、今や最強のチームだ！',
      en: '30 days with zero bombs and top metrics! Even Auditor Himuro praised your plant as a model facility. Gen, Yurui, Charada, and the CEO are now an unstoppable team!',
      vi: '30 ngày không bom ẩn với chỉ số xuất sắc! Chuyên gia Himuro cũng phải khen ngợi là nhà máy kiểu mẫu. Cả đội nay đã trở thành tập thể bất khả chiến bại!'
    },
    clause: '5.1',
    isVictory: true
  },
  victory_normal: {
    id: 'victory_normal',
    badge: { ja: '🎉 認定更新クリア', en: '🎉 Renewal Clear', vi: '🎉 Gia Hạn ISO Thành Công' },
    title: {
      ja: '綱渡りのISO 13485更新達成！',
      en: 'Tightrope ISO 13485 Renewal!',
      vi: 'Vượt Cạn Gia Hạn ISO 13485 Thành Công!'
    },
    desc: {
      ja: '幾多の現場トラブルと無茶振りを乗り越え、なんとか30日間を生き延びてISO 13485の認定を更新！明日からもドタバタな成形現場は続く……。',
      en: 'Against all shop-floor chaos, you survived 30 days and renewed your ISO 13485 certificate! Tomorrow the hectic molding adventures continue...',
      vi: 'Vượt qua muôn vàn sóng gió hiện trường, bạn đã trụ vững 30 ngày và gia hạn thành công chứng nhận ISO 13485! Ngày mai xưởng lại tiếp tục rộn ràng...'
    },
    clause: '8.2.4',
    isVictory: true
  }
};

// 言語取得ヘルパー（日本語・英語・ベトナム語、未設定ならフォールバック）
function pickLang(val, lang) {
  if (val == null) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.ja || val.en || val.vi || '';
}
