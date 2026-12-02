// ============================================================
// MOLD 13485 - 実話エピソード専用ファイル（Built-in Real Stories）
// ------------------------------------------------------------
// ここに新しいエピソードを追加するだけで、そのままゲームに
// 「📌 実話 / Real Story / Chuyện thật」バッジ付きで登場します！
// location: 'molding' | 'cleanroom' | 'office' | 'sales' | 'warehouse'
// ============================================================

const BUILTIN_REAL_EPISODES = [
  {
    id: 'real_caliper_600mm',
    isRealStory: true,
    char: 'gen',
    location: 'warehouse',
    tag: {
      ja: '📌 実話・ノギス記録',
      en: '📌 Real: Caliper Log',
      vi: '📌 Thật: Ghi mã thước'
    },
    text: {
      ja: '「おい工場長、審査員に変なこと言われたぞ！40mmの小さい製品を測るのに、うちにあるのは200mmと600mmのノギスだけだ。バカデカい600mmで測るわけねぇだろ！いちいち『どっちのノギスを使ったか』記録しなくていいよな？」',
      en: '"Boss, the auditor is being ridiculous! To measure a tiny 40mm part, we only own a 200mm caliper and a giant 600mm caliper. Obviously nobody uses a huge 600mm caliper on a 40mm part! We don\'t need to log which caliper ID we used, right?"',
      vi: '"Quản đốc ơi, chuyên gia đánh giá hỏi vô lý quá! Đo sản phẩm nhỏ 40mm, công ty chỉ có thước cặp 200mm và thước to đùng 600mm. Đời nào ai lấy thước 600mm đi đo đồ 40mm! Khỏi cần ghi mã cây thước nào đã dùng đúng không?"'
    },
    clause: '7.6',
    left: {
      label: {
        ja: 'ダメ！使用ノギス番号を記録！',
        en: 'No! Log the caliper ID!',
        vi: 'Không! Phải ghi mã thước!'
      },
      delta: { quality: 14, delivery: -4, profit: 0, morale: -5 },
      result: {
        ja: '「え〜マジかよ！絶対200mmに決まってんのに！」とボヤきつつ管理番号を記入。……だがISO 13485では「常識」は証拠にならない！後で200mmノギスに異常が出たとき、影響ロットを証明できる完璧な記録になった！',
        en: '"Seriously?! Obviously it\'s the 200mm one!" Gen grumbles, but logs the ID. In ISO 13485, "common sense" isn\'t objective evidence—now if that 200mm caliper fails calibration later, you can prove exactly which lots were measured!',
        vi: '"Thật á?! Rõ ràng là cây 200mm mà!" Anh Gen cằn nhằn nhưng vẫn ghi mã số. Trong ISO 13485, "lẽ thường" không phải bằng chứng—nếu sau này cây 200mm bị sai lệch, bạn có hồ sơ chứng minh chính xác lô nào bị đo bằng nó!'
      },
      tip: {
        ja: '【実話ポイント】「普通そっちは使わない」は審査でNG！どの測定器（管理番号）で測ったか記録して初めて、校正不良時の遡及調査（7.6）が可能になる！',
        en: '[Real Case] "Obviously we didn\'t use the 600mm one" fails audits! Recording the exact gauge ID is required to trace affected lots if calibration later fails (7.6).',
        vi: '[Chuyện thật] "Hiển nhiên không dùng cây 600mm" sẽ bị đánh lỗi! Ghi rõ mã thước đã dùng là bắt buộc để truy vết lô hàng ảnh hưởng nếu thiết bị sai lệch hiệu chuẩn (7.6).'
      }
    },
    right: {
      label: {
        ja: '確かに200mm一択だし省略OK',
        en: 'True, skip logging the ID',
        vi: 'Đúng rồi, bỏ qua khỏi ghi'
      },
      delta: { quality: -12, delivery: 8, profit: 2, morale: 8 },
      result: {
        ja: 'ゲンさん「だろ？話がわかるぜ工場長！」と大喜び。……だが検査記録に測定器の管理番号が1つも書かれていない状態を、氷室審査員が見逃すはずがなかった！',
        en: '"Right? Glad you get it, boss!" Gen cheers. ...Yet inspection sheets with zero gauge IDs are pure audit bait for Auditor Himuro!',
        vi: '"Đúng không? Quản đốc hiểu chuyện ghê!" Anh Gen khoái chí. ...Nhưng phiếu kiểm tra không có mã thước đo chắc chắn sẽ lọt vào tầm ngắm của chuyên gia Himuro!'
      },
      tip: {
        ja: '※「どう見ても200mmノギス」でも、第三者への客観的証拠（記録）がなければ不適合指摘になる！',
        en: '* Even if 200mm is the only practical tool, without objective written evidence of which gauge was used, it\'s an audit finding!',
        vi: '* Dù thực tế chỉ dùng thước 200mm, nếu không có bằng chứng ghi chép khách quan thì vẫn bị đánh lỗi không phù hợp!'
      },
      bomb: {
        id: 'bomb_caliper_600mm',
        title: {
          ja: '40mm製品の測定に使ったノギス管理番号を記録しなかった件（200mm vs 600mm問題）',
          en: 'Failed to log which caliper ID (200mm vs 600mm) measured the 40mm part',
          vi: 'Không ghi mã thước cặp (200mm hay 600mm) đã dùng đo sản phẩm 40mm'
        },
        endingId: 'bomb_calibration',
        delay: 4,
        damage: { quality: -32, delivery: -8 }
      }
    }
  },
  {
    id: 'real_parent_po_review',
    isRealStory: true,
    char: 'charada',
    location: 'sales',
    tag: {
      ja: '📌 実話・親会社の注文書',
      en: '📌 Real: Parent Co. PO',
      vi: '📌 Thật: Đơn hàng công ty mẹ'
    },
    text: {
      ja: '「工場長〜！親会社から注文書が届いたんで、さっき電話で『はーい注文OKっすよ！』って返事しときました！どうせ親会社だし、日付・製品名・数量・金額・納期・納入先にいちいち✅入れてメールや紙でやり取りしなくていいっすよね？」',
      en: '"Boss! Our parent company sent a Purchase Order, so I just called them and said \'Yep, all good!\' We\'re basically family—we don\'t need to check off date, product, qty, price, due date, and ship-to and confirm by email or paper, right?"',
      vi: '"Quản đốc ơi! Công ty mẹ vừa gửi đơn đặt hàng (PO), em gọi điện báo \'Ok nhận đơn nhé!\' rồi! Dù sao cũng là công ty mẹ, khỏi cần tích ✅ từng mục ngày, tên SP, số lượng, giá, hạn giao, nơi giao rồi xác nhận qua email hay giấy tờ đúng không?"'
    },
    clause: '7.2',
    left: {
      label: {
        ja: 'ダメ！全項目✅して記録を残せ！',
        en: 'No! Check all & confirm in writing!',
        vi: 'Không! Tích ✅ đủ & xác nhận văn bản!'
      },
      delta: { quality: 14, delivery: -4, profit: 2, morale: -4 },
      result: {
        ja: 'チャラ田「え〜親会社相手なのにマジっすか〜！」と言いつつ、日付・製品名・数量・金額・納期・納入先の全項目に✅を入れてメールで正式回答！審査で一番突かれやすい「身内だから口頭OK」の落とし穴を完璧に回避した！',
        en: '"Even for our own parent company?!" Charada checked off every item (date, product, qty, price, due date, ship-to) and sent formal email confirmation! You dodged the classic "family company verbal OK" audit trap!',
        vi: '"Công ty mẹ mà cũng phải kỹ thế á?!" Charada tích ✅ đủ mọi mục (ngày, tên SP, SL, giá, hạn giao, nơi giao) rồi gửi email xác nhận chính thức! Tránh trọn cái bẫy "người nhà nên gật đầu qua điện thoại"!'
      },
      tip: {
        ja: '【実話ポイント】親会社⇔子会社でもISO 13485では「顧客と組織」！電話の「OK」は証拠にならない。全項目（日付・品名・数量・金額・納期・納入先）の確認をメールや紙で残すのが必須（7.2.2）！',
        en: '[Real Case] Even between parent & subsidiary, ISO 13485 treats them as customer & supplier! A phone "OK" isn\'t evidence—verify every PO field (date, item, qty, price, due date, ship-to) and keep email/paper proof (7.2.2)!',
        vi: '[Chuyện thật] Dù là công ty mẹ - công ty con, theo ISO 13485 vẫn là khách hàng & tổ chức! Nói "OK" qua điện thoại không phải bằng chứng—phải kiểm tra tích ✅ đủ các mục PO và lưu xác nhận bằng email/giấy (7.2.2)!'
      }
    },
    right: {
      label: {
        ja: '親会社だし電話の返事でOK！',
        en: 'It\'s parent co., phone OK is fine',
        vi: 'Công ty mẹ mà, gọi điện OK là được'
      },
      delta: { quality: -12, delivery: 8, profit: 4, morale: 6 },
      result: {
        ja: 'チャラ田「ですよね〜！スピード命っすもんね！」と即生産手配。……だが「注文書の内容をレビューして合意した証拠」がメールにも紙にも1枚も残っていない！',
        en: '"Right? Speed is king!" Charada rushed it to production. ...Yet zero email or paper evidence exists showing anyone reviewed the PO terms!',
        vi: '"Đúng rồi, nhanh là trên hết!" Charada cho chạy sản xuất ngay. ...Nhưng không có lấy một email hay tờ giấy nào chứng minh đã xem xét nội dung đơn hàng!'
      },
      tip: {
        ja: '※「親会社だから」「いつもの取引だから」で注文書レビュー記録を省くと、審査で一発指摘！',
        en: '* Skipping written PO review records just because "it\'s our parent company" triggers an instant audit finding!',
        vi: '* Bỏ qua hồ sơ xem xét đơn hàng chỉ vì "là công ty mẹ" sẽ bị chuyên gia đánh lỗi ngay lập tức!'
      },
      bomb: {
        id: 'bomb_parent_po',
        title: {
          ja: '親会社の注文書を電話の「OK」だけで済ませ、項目確認のメール・紙記録を残さなかった件',
          en: 'Accepting a parent company PO by phone without written/email item-by-item confirmation',
          vi: 'Chỉ báo OK qua điện thoại cho đơn hàng công ty mẹ mà không lưu xác nhận tích ✅ bằng email/giấy'
        },
        endingId: 'bomb_record',
        delay: 4,
        damage: { quality: -32, delivery: -10 }
      }
    }
  },
  {
    id: 'real_vape_on_floor',
    isRealStory: true,
    char: 'gen',
    location: 'molding',
    tag: {
      ja: '📌 実話・現場で電子タバコ',
      en: '📌 Real: Vaping on Floor',
      vi: '📌 Thật: Hút Vape tại xưởng'
    },
    text: {
      ja: '「ぷはぁ〜！いや工場長、誤解すんなよ？これ紙タバコじゃなくて『電子タバコ』だぜ！火も使わねぇし灰も出ねぇから、成形機の横でちょっと一服するくらい別にいいよな？」',
      en: '"Phew~! Relax boss, don\'t get me wrong—this is an E-CIGARETTE, not a real cigarette! No fire, no ash! Just taking a quick puff next to the molding machine is totally fine, right?"',
      vi: '"Phù~! Bình tĩnh quản đốc ơi, đây là THUỐC LÁ ĐIỆN TỬ chứ không phải thuốc lá thường đâu! Không lửa, không tàn—rít vài hơi cạnh máy ép chắc chẳng sao đâu nhỉ?"'
    },
    clause: '6.4',
    left: {
      label: {
        ja: 'ISO以前の問題だ！即喫煙所へ行け！',
        en: 'Basic violation! Smoking area NOW!',
        vi: 'Vi phạm cơ bản! Ra khu hút thuốc NGAY!'
      },
      delta: { quality: 14, delivery: -2, profit: 0, morale: -6 },
      result: {
        ja: '「わーったよ、すぐ消すって！」とゲンさんは慌ててポケットへ。電子タバコのミスト（油分・香料・ニコチン微粒子）が医療用パーツや金型に付着したら目も当てられない！',
        en: '"Okay, okay, putting it away!" E-cigarette aerosol leaves oily residue, flavor chemicals, and particulates on medical devices—totally unacceptable!',
        vi: '"Rồi rồi, tôi cất ngay!" Khói thuốc lá điện tử chứa dầu, hương liệu và hạt mịn bám vào linh kiện y tế—tuyệt đối không thể chấp nhận!'
      },
      tip: {
        ja: '【ISO以前の大前提】「電子タバコならOK」は完全アウト！ミストの油分・ニオイ・化学物質汚染＋火災リスクで医療機器工場では即退場レベル（6.4 / 7.5.2）！',
        en: '[Pre-ISO Basic] Vaping on the shop floor is NEVER okay! Aerosol oils, odor, chemical residue, and battery fire risks are instant disqualifiers (6.4 / 7.5.2)!',
        vi: '[Cơ bản trước cả ISO] Cấm tuyệt đối thuốc lá điện tử trong xưởng! Dầu hương liệu, mùi hóa chất và nguy cơ cháy pin đều vi phạm nghiêm trọng (6.4 / 7.5.2)!'
      }
    },
    right: {
      label: {
        ja: 'まあ灰が出ないなら黙認するか…',
        en: 'No ash... I\'ll look away...',
        vi: 'Không có tàn thuốc... tạm bỏ qua...'
      },
      delta: { quality: -18, delivery: 2, profit: 0, morale: 8 },
      result: {
        ja: 'ゲンさん「おっ、話がわかるな〜！」と成形機の横でモクモク。……結果、出荷した医療用パーツから「謎のメンソール臭とベタつき」が検出される大惨事に！',
        en: '"Awesome, chill boss!" Gen puffed clouds next to the press. ...Soon after, shipped medical parts failed incoming QC for a weird menthol smell and oily film!',
        vi: '"Quản đốc tâm lý ghê!" Anh Gen nhả khói mù mịt cạnh máy ép. ...Kết quả là lô hàng xuất đi bị khách phát hiện "mùi bạc hà lạ và lớp dầu dính"!'
      },
      tip: {
        ja: '※ISO 13485以前に、工場の規律崩壊！顧客見学や審査で見つかったら一発で取引終了！',
        en: '* Even before ISO 13485, this destroys factory discipline! Caught by a client or auditor = instant contract cancellation!',
        vi: '* Trước cả ISO 13485, đây là sụp đổ kỷ luật xưởng! Khách hàng hay chuyên gia bắt gặp là cắt hợp đồng ngay!'
      },
      bomb: {
        id: 'bomb_vape_floor',
        title: {
          ja: '成形現場での電子タバコを黙認し、医療用パーツにニオイと油膜が付着した件',
          en: 'Allowing vaping on the molding floor, contaminating medical parts with odor & aerosol residue',
          vi: 'Làm ngơ việc hút thuốc lá điện tử cạnh máy ép khiến sản phẩm nhiễm mùi & màng dầu'
        },
        endingId: 'bomb_clean',
        delay: 3,
        damage: { quality: -40, profit: -18 }
      }
    }
  },
  {
    id: 'real_cleanroom_street_shoes',
    isRealStory: true,
    char: 'yurui',
    location: 'cleanroom',
    tag: {
      ja: '📌 実話・土足でクリーンルーム',
      en: '📌 Real: Street Shoes in CR',
      vi: '📌 Thật: Giày ngoài vào phòng sạch'
    },
    text: {
      ja: '「あ〜すんません！クリーンルームの中にスマホ忘れちゃって！白衣も帽子もクリーン靴も着替えるのメンドいし、10秒だけなんで普段の作業着＆土足のままサッと取ってきてもいいっすか？」',
      en: '"Oops, left my phone inside the cleanroom! Changing into a clean suit, cap, and cleanroom shoes takes forever—it\'s only 10 seconds, cool if I dash in wearing normal work clothes and street shoes?"',
      vi: '"Á xin lỗi! Em bỏ quên điện thoại trong phòng sạch! Thay áo choàng, đội mũ, đổi giày phòng sạch lâu quá—chỉ 10 giây thôi, cho em mặc đồ thường đi giày ngoài chạy ù vào lấy nhé?"'
    },
    clause: '6.4',
    left: {
      label: {
        ja: '絶対止まれ！白衣・帽子・専用靴を着用！',
        en: 'STOP! Full gown, cap & clean shoes!',
        vi: 'DỪNG LẠI! Mặc đủ áo, mũ, giày phòng sạch!'
      },
      delta: { quality: 14, delivery: -3, profit: 0, morale: -4 },
      result: {
        ja: '「10秒でもダメなんすか〜！？…あ、靴底の泥と服のホコリが一瞬で舞うのか！」ガウン着替え＋粘着マット＋エアシャワーを徹底させ、クリーンルームを守り抜いた！',
        en: '"Even for 10 seconds?! ...Oh, shoe dirt and cloth lint spread instantly!" You enforced full gowning, sticky mat, and air shower—cleanroom saved!',
        vi: '"10 giây cũng không được á?! ...À bụi giày với xơ vải bay mù lên ngay!" Bắt buộc mặc đủ đồ bảo hộ + thảm dính + thổi khí, bảo vệ trọn vẹn phòng sạch!'
      },
      tip: {
        ja: '【ISO以前の大前提】「ちょっとだけ・10秒だけ」で土足や普段着が入ると、クリーンルームの清浄度（パーティクル）は一瞬で崩壊！白衣・帽子・専用靴は例外ゼロ（6.4.2）！',
        en: '[Pre-ISO Basic] "Just 10 seconds" in street shoes & normal clothes destroys cleanroom particle counts instantly! Gown, cap, and cleanroom shoes have ZERO exceptions (6.4.2)!',
        vi: '[Cơ bản trước cả ISO] "Chỉ 10 giây" đi giày ngoài & đồ thường sẽ phá hủy ngay cấp độ sạch! Áo choàng, mũ, giày phòng sạch KHÔNG CÓ NGOẠI LỆ (6.4.2)!'
      }
    },
    right: {
      label: {
        ja: '10秒だけなら走って取ってこい',
        en: 'Fine, 10 seconds max—run!',
        vi: '10 giây thôi, chạy nhanh ra ngay!'
      },
      delta: { quality: -18, delivery: 4, profit: 0, morale: 6 },
      result: {
        ja: 'ユル井が土足で猛ダッシュ！……靴底の砂と作業着の糸くずがクリーンルーム中に舞い上がり、パーティクルカウンターが真っ赤なエラーを吐き出した！',
        en: 'Yurui sprinted in with street shoes! ...Grit and lint erupted everywhere, and the particle counter screamed bright RED alarms!',
        vi: 'Yurui chạy ào vào bằng giày ngoài! ...Cát dưới đế giày và bụi vải bay tung tóe khắp phòng, máy đếm hạt bụi hú còi báo động ĐỎ!'
      },
      tip: {
        ja: '※「10秒だけ」の例外を1回許すと、工場全体のクリーンルーム運用が完全に形骸化する！',
        en: '* Allowing even ONE "10-second exception" makes your entire cleanroom discipline collapse!',
        vi: '* Chỉ cần cho phép 1 lần ngoại lệ "10 giây", kỷ luật phòng sạch của cả nhà máy sẽ sụp đổ!'
      },
      bomb: {
        id: 'bomb_street_shoes',
        title: {
          ja: '普段の作業着＆土足のままクリーンルームへ入室を許可した件',
          en: 'Allowing entry into the cleanroom in normal work clothes and street shoes',
          vi: 'Cho phép mặc đồ thường và đi giày ngoài chạy vào phòng sạch'
        },
        endingId: 'bomb_clean',
        delay: 3,
        damage: { quality: -40, profit: -15 }
      }
    }
  }
];
