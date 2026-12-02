// ============================================================
// MOLD 13485 〜射出成形工場長サバイバル〜
// 通常シナリオカード（全27本・日/英/越 3言語完全対応）＋定期審査カード
// ============================================================

const SCENARIO_CARDS = [
  // --- ゲンさん（現場の先輩） ---
  {
    id: 'gen_pressure',
    char: 'gen',
    location: 'molding',
    tag: { ja: '成形条件', en: 'Molding Params', vi: 'Thông số ép' },
    text: {
      ja: '「おつかれ〜。さっきバリが出たから、俺の勘で射出圧力を5MPa下げといたよ！綺麗に抜けてるし、このまま量産続けていいよな？」',
      en: '"Hey boss! Saw some flash, so I dropped the injection pressure by 5 MPa by gut feeling! Looks super clean now—okay to keep mass-producing, right?"',
      vi: '"Chào quản đốc! Thấy có bavia nên tôi tự giảm áp suất phun 5 MPa theo cảm tính rồi! Ra hàng đẹp lắm, cứ chạy hàng loạt tiếp nhé?"'
    },
    clause: '7.5.6',
    left: {
      label: { ja: 'ダメ！止めて戻せ！', en: 'No! Stop & revert!', vi: 'Cấm! Dừng & chỉnh lại!' },
      delta: { quality: 10, delivery: -10, profit: -5, morale: -8 },
      result: {
        ja: 'ゲンさん「ちっ、堅ぇなぁ！」とブツブツ言いながらも条件を戻し、金型点検へ。納期は押したが大事故は防いだ！',
        en: '"Tch, so strict!" Gen grumbles, reverts the parameter, and inspects the mold. Delivery slipped, but you prevented a major failure!',
        vi: '"Chậc, cứng nhắc ghê!" Anh Gen cằn nhằn chỉnh lại thông số rồi kiểm tra khuôn. Chậm tiến độ chút nhưng tránh được tai họa!'
      },
      tip: {
        ja: 'バリデーション済み条件（OQ/PQ）の外へ勝手に変更するのは厳禁！',
        en: 'Never drift outside your validated parameter window (OQ/PQ) without re-validation!',
        vi: 'Cấm tự ý chỉnh ra ngoài dải thông số đã thẩm định (OQ/PQ)!'
      }
    },
    right: {
      label: { ja: 'さすが！そのまま続行', en: 'Nice! Keep running', vi: 'Giỏi lắm! Chạy tiếp đi' },
      delta: { quality: -12, delivery: 12, profit: 8, morale: 10 },
      result: {
        ja: 'ゲンさん「だろ？俺の勘に任せときゃ間違いねぇんだ！」……見た目だけは綺麗に仕上がっているが、内部の強度が怪しい。',
        en: '"See? Trust my instincts!" ...The parts look glossy outside, but internal density and strength are compromised.',
        vi: '"Thấy chưa, cứ tin cảm tính của tôi!" ...Bên ngoài nhìn bóng đẹp nhưng độ bền bên trong đang có vấn đề.'
      },
      tip: {
        ja: '※一見うまくいったように見えても、未検証条件での量産は超危険な時限爆弾！',
        en: '* Even if parts look good visually, running unvalidated settings is a ticking time bomb!',
        vi: '* Dù nhìn bên ngoài đẹp, chạy máy ngoài thông số thẩm định là quả bom hẹn giờ!'
      },
      bomb: {
        id: 'bomb_pressure',
        title: {
          ja: '無断で射出圧力を5MPa下げた件',
          en: 'Unauthorized 5 MPa drop in injection pressure',
          vi: 'Tự ý giảm 5 MPa áp suất phun không thẩm định'
        },
        endingId: 'bomb_validation',
        delay: 4,
        damage: { quality: -35, profit: -20 }
      }
    }
  },
  {
    id: 'gen_mold_sound',
    char: 'gen',
    location: 'molding',
    tag: { ja: '★職人の勘', en: '★Craftsman Ear', vi: '★Tai Thợ Lành Nghề' },
    text: {
      ja: '「おい工場長！3号機の金型、さっきから変な『キィ…』って音がすんだよ。まだ不良は出てねぇが、今すぐ止めてメンテしていいか？」',
      en: '"Boss! Mold #3 just started making a weird high-pitched squeak. No defects yet, but let me stop the press right now for maintenance?"',
      vi: '"Quản đốc ơi! Khuôn máy số 3 vừa phát ra tiếng \'kít...\' lạ lắm. Chưa có hàng lỗi đâu, cho tôi dừng máy bảo trì ngay nhé?"'
    },
    clause: '7.5.1',
    left: {
      label: { ja: '不良出てないなら続行', en: 'No defects? Keep going', vi: 'Chưa lỗi thì cứ chạy' },
      delta: { quality: -15, delivery: -12, profit: -15, morale: -12 },
      result: {
        ja: '2時間後、ガシャン！！エジェクタピンが焼き付いて金型破損！ゲンさん「だから言ったじゃねぇか！」……職人の耳を信じるべきだった。',
        en: '2 hours later—CRACK!! An ejector pin seized and wrecked the mold! "I told you so!" ...Always trust a veteran\'s ears.',
        vi: '2 tiếng sau—RẮC!! Ty đẩy bị bó kẹt làm hỏng luôn khuôn! "Tôi đã bảo mà!" ...Đáng lẽ phải tin kinh nghiệm của anh Gen.'
      },
      tip: {
        ja: '設備の予防保全は超重要！ゲンさんの「音で気づく腕」はガチ。',
        en: 'Preventive maintenance saves molds and schedules! Gen\'s ear for trouble is the real deal.',
        vi: 'Bảo trì phòng ngừa cực kỳ quan trọng! Tài nghe tiếng máy của anh Gen là hàng thật.'
      }
    },
    right: {
      label: { ja: '今すぐ止めて点検頼む！', en: 'Stop & inspect now!', vi: 'Dừng máy kiểm tra ngay!' },
      delta: { quality: 14, delivery: -4, profit: 5, morale: 14 },
      result: {
        ja: 'ゲンさんが神速でピンのかじりを発見・処置！「おっ、分かってるじゃねぇか工場長！」とゴキゲンでライン復帰。大損害を回避した！',
        en: 'Gen caught and fixed a galling pin in minutes! "Now you\'re talking, boss!" Disaster averted and morale soared!',
        vi: 'Anh Gen phát hiện và xử lý ty đẩy bị xước cực nhanh! "Quản đốc hiểu việc đấy!" Tránh được thiệt hại lớn!'
      },
      tip: {
        ja: '現場の違和感に即対応する予防保全は、品質もコストも救う！',
        en: 'Acting immediately on abnormal machine signs protects both quality and cost!',
        vi: 'Phản ứng ngay trước dấu hiệu bất thường giúp cứu cả chất lượng lẫn chi phí!'
      }
    }
  },
  {
    id: 'gen_log_later',
    char: 'gen',
    location: 'office',
    tag: { ja: '製造記録', en: 'Production Logs', vi: 'Hồ sơ sản xuất' },
    text: {
      ja: '「なぁ、1時間ごとの温度チェック表、作業しながら書くのメンドくせぇんだよ。金曜の夕方にまとめて書いといていいか？」',
      en: '"Man, filling out this hourly temperature log while working is a pain. Mind if I just fill the whole week\'s sheet on Friday evening?"',
      vi: '"Này, bảng kiểm tra nhiệt độ mỗi giờ ghi lúc đang làm phiền quá. Để chiều thứ Sáu tôi ghi dồn cả tuần luôn nhé?"'
    },
    clause: '4.2.5',
    left: {
      label: { ja: 'ダメ！その場で記入して', en: 'No! Log in real time', vi: 'Không! Ghi ngay tại chỗ' },
      delta: { quality: 10, delivery: -5, profit: 0, morale: -8 },
      result: {
        ja: 'ゲンさん「え〜、細かいなぁ…」と言いつつペンを握った。リアルタイム記録は医療機器DHR（機器履歴記録）の命だ。',
        en: '"Ugh, so picky..." Gen sighs and grabs his pen. Real-time logging is the lifeblood of a medical Device History Record (DHR).',
        vi: '"Hừ, kỹ tính quá..." Anh Gen cằn nhằn nhưng vẫn cầm bút ghi. Ghi chép tức thời là sinh mệnh của hồ sơ DHR.'
      },
      tip: {
        ja: 'ALCOA+の原則：記録は必ず「同時性（作業したその場）」で書く！',
        en: 'ALCOA+ principle: Records must be Contemporaneous (recorded right as the work happens)!',
        vi: 'Nguyên tắc ALCOA+: Hồ sơ phải có tính Tức thời (ghi ngay lúc đo/làm)!'
      }
    },
    right: {
      label: { ja: '金曜に忘れず頼むよ', en: 'Sure, just don\'t forget', vi: 'Ừ, thứ Sáu nhớ ghi đủ nhé' },
      delta: { quality: -10, delivery: 10, profit: 5, morale: 10 },
      result: {
        ja: 'ゲンさん「ありがてぇ！作業はかどるわ〜！」……しかし金曜に書いた数字は全部うろ覚えのコピペになってしまった。',
        en: '"Sweet! Work flies by!" ...Come Friday, every single number was guessed from memory and identical.',
        vi: '"Tuyệt vời! Làm nhanh hẳn!" ...Nhưng đến thứ Sáu toàn bộ số liệu đều bị chép đại theo trí nhớ.'
      },
      tip: {
        ja: '後からまとめて書く記録は、審査では「改ざん・捏造」と見なされる！',
        en: 'Backfilling logs later is treated as data falsification in an ISO 13485 audit!',
        vi: 'Ghi bù hồ sơ sau đó bị coi là giả mạo dữ liệu trong đánh giá ISO 13485!'
      },
      bomb: {
        id: 'bomb_log_later',
        title: {
          ja: '温度チェック表を金曜にまとめて後書きした件',
          en: 'Backfilling the entire week\'s temperature logs on Friday',
          vi: 'Ghi bù toàn bộ bảng nhiệt độ cả tuần vào chiều thứ Sáu'
        },
        endingId: 'bomb_record',
        delay: 4,
        damage: { quality: -32, morale: -10 }
      }
    }
  },
  {
    id: 'gen_startup_shots',
    char: 'gen',
    location: 'molding',
    tag: { ja: '立ち上げ品', en: 'Startup Shots', vi: 'Hàng chạy thử đầu ca' },
    text: {
      ja: '「朝イチの立ち上げ10ショット、温度がまだ安定してねぇけど見た目はピッカピカだぜ。もったいねぇし良品箱に入れといていいよな？」',
      en: '"The first 10 morning startup shots before barrel temp stabilized look shiny and spotless! Seems wasteful to scrap—toss \'em in the good bin?"',
      vi: '"10 shot khởi động sáng nay tuy nhiệt độ máy chưa ổn định nhưng nhìn bóng đẹp lắm! Bỏ thì phí, cho vào thùng hàng đạt nhé?"'
    },
    clause: '8.3',
    left: {
      label: { ja: '絶対NG！捨てて隔離！', en: 'Hard NO! Scrap them!', vi: 'Tuyệt đối KHÔNG! Loại bỏ!' },
      delta: { quality: 10, delivery: -4, profit: -6, morale: -5 },
      result: {
        ja: '「ちぇっ、医療用は贅沢だなぁ」と言いつつパージ箱へ廃棄。立ち上げ不安定品を混ぜないのがプロの現場だ。',
        en: '"Medical parts sure are fancy..." Gen tosses them in the purge bin. Never mix unstable startup shots with good lots!',
        vi: '"Hàng y tế sang chảnh thật..." Anh Gen bỏ vào thùng phế. Không trộn hàng chưa ổn định mới là xưởng chuyên nghiệp.'
      },
      tip: {
        ja: '条件安定前の立ち上げショットは寸法・残留応力が不安定。必ず除外する！',
        en: 'Startup shots before thermal stability have hidden internal stress & dimension drift—always purge!',
        vi: 'Sản phẩm trước khi máy ổn định nhiệt dễ bị ứng suất dư và sai kích thước—bắt buộc loại bỏ!'
      }
    },
    right: {
      label: { ja: '綺麗なら混ぜちゃえ！', en: 'Looks good, mix them in!', vi: 'Đẹp thì trộn vào luôn!' },
      delta: { quality: -12, delivery: 8, profit: 8, morale: 6 },
      result: {
        ja: '歩留まりが上がってゲンさんもニッコリ。……だがその10個の中に、微細なヒケと内部歪みのある地雷が紛れ込んだ！',
        en: 'Yield went up and Gen smiled. ...Hidden among those 10 pieces were sink marks and brittle residual stress!',
        vi: 'Tỷ lệ hàng đạt tăng lên làm anh Gen cười tít mắt. ...Nhưng trong 10 cái đó lẫn đầy lỗi co ngót và nứt ngầm!'
      },
      tip: {
        ja: '見た目OKでも成形安定前の製品は不適合リスク大！',
        en: 'Visual shine doesn\'t guarantee structural stability during startup!',
        vi: 'Đẹp bề ngoài không đảm bảo chất lượng bên trong lúc mới khởi động máy!'
      },
      bomb: {
        id: 'bomb_startup',
        title: {
          ja: '朝イチの不安定ショットを良品に混ぜた件',
          en: 'Mixing unstable morning startup shots into good product',
          vi: 'Trộn 10 shot khởi động chưa ổn định vào thùng hàng đạt'
        },
        endingId: 'bomb_validation',
        delay: 3,
        damage: { quality: -30, delivery: -10 }
      }
    }
  },
  {
    id: 'gen_validation_plan',
    char: 'gen',
    location: 'office',
    tag: { ja: '★正しい改善', en: '★Proper Validation', vi: '★Cải Tiến Chuẩn ISO' },
    text: {
      ja: '「おっ、驚くなよ！新金型の条件、ユル井に手伝わせてちゃんとIQ/OQ/PQのバリデーション計画書を作ってみたぜ！テスト回していいか？」',
      en: '"Don\'t faint, boss! I had Yurui help me write a proper IQ/OQ/PQ validation protocol for the new mold! Can we run the trials?"',
      vi: '"Đừng bất ngờ nhé quản đốc! Tôi nhờ Yurui viết hẳn kế hoạch thẩm định IQ/OQ/PQ chuẩn chỉnh cho khuôn mới rồi! Cho chạy thử nhé?"'
    },
    clause: '7.5.6',
    left: {
      label: { ja: '時間かかるから却下！', en: 'Too slow—reject it!', vi: 'Tốn thời gian quá, hủy!' },
      delta: { quality: -10, delivery: 6, profit: 4, morale: -16 },
      result: {
        ja: 'ゲンさん「おいおい、俺がせっかく真面目に書類書いたのにそりゃねぇだろ！！」と大激怒。せっかくの成長チャンスを潰してしまった…。',
        en: '"Are you kidding me?! I finally did the paperwork properly!" Gen stormed off. You crushed a huge growth moment...',
        vi: '"Đùa nhau à?! Hiếm khi tôi chịu khó làm hồ sơ đàng hoàng mà!" Anh Gen nổi nóng. Bạn đã dập tắt tinh thần cải tiến...'
      },
      tip: {
        ja: '正しい手続き（バリデーション計画）の提案は全力で承認すべき！',
        en: 'Always back proper validation protocols—don\'t blindly say NO to everything!',
        vi: 'Đừng nhắm mắt từ chối mọi thứ—hãy ủng hộ hết mình những đề xuất thẩm định đúng chuẩn!'
      }
    },
    right: {
      label: { ja: '最高だ！テスト承認！', en: 'Awesome! Approved!', vi: 'Tuyệt vời! Duyệt chạy thử!' },
      delta: { quality: 16, delivery: -6, profit: -5, morale: 16 },
      result: {
        ja: 'ゲンさん「へへっ、俺だってやるときゃやるんだよ！」データ裏付けバッチリの最強成形条件が確立された！',
        en: '"Heh, I\'ve got this when I get serious!" You established a rock-solid, data-backed molding process!',
        vi: '"Hê hê, tôi nghiêm túc lên cũng đỉnh lắm đấy!" Thông số ép khuôn mới cực kỳ vững chắc với đầy đủ dữ liệu!'
      },
      tip: {
        ja: 'IQ（据付）→OQ（稼働）→PQ（性能）の3ステップで盤石な工程になる！',
        en: 'IQ (Installation) → OQ (Operational) → PQ (Performance) builds a bulletproof molding process!',
        vi: '3 bước IQ (Lắp đặt) → OQ (Vận hành) → PQ (Hiệu năng) tạo nên quy trình ép chuẩn mực!'
      }
    }
  },
  {
    id: 'gen_bread_cleanroom',
    char: 'gen',
    location: 'molding',
    tag: { ja: '汚染管理', en: 'Contamination', vi: 'Kiểm soát tạp chất' },
    text: {
      ja: '「腹減った〜。ちょっと成形機の操作盤の横に、食べかけのあんパンと缶コーヒー置いとくだけならバレねぇよな？」',
      en: '"Starving~ Mind if I just set my half-eaten sweet bun and canned coffee next to the molding machine control panel? Nobody will notice!"',
      vi: '"Đói bụng quá~ Tôi để tạm ổ bánh mì ăn dở với lon cà phê cạnh bảng điều khiển máy ép chút thôi, không ai thấy đâu nhỉ?"'
    },
    clause: '7.5.2',
    left: {
      label: { ja: '即退場！休憩室で食え！', en: 'Out! Eat in break room!', vi: 'Ra ngoài! Vào phòng nghỉ ăn!' },
      delta: { quality: 10, delivery: -3, profit: 0, morale: -6 },
      result: {
        ja: 'ゲンさん「わーったよ、鬼工場長〜！」と笑いながら休憩室へ。パンくずや虫の混入を未然に防いだ！',
        en: '"Alright, alright, strict boss!" Gen laughs and heads to the break room. No crumbs or pests near medical parts!',
        vi: '"Rồi rồi, quản đốc khó tính quá!" Anh Gen cười rồi ra phòng nghỉ. Ngăn được nguy cơ vụn bánh và côn trùng!'
      },
      tip: {
        ja: '製造エリアへの飲食持ち込みは異物・虫・微生物汚染の原因になり絶対NG！',
        en: 'Food & drinks in production attract pests and cause particulate/microbial contamination—strictly forbidden!',
        vi: 'Mang đồ ăn thức uống vào khu sản xuất gây dị vật, côn trùng và vi sinh—tuyệt đối cấm!'
      }
    },
    right: {
      label: { ja: 'こっそりならいいよ', en: 'Fine, keep it hidden', vi: 'Lén lén thôi nhé' },
      delta: { quality: -12, delivery: 4, profit: 0, morale: 10 },
      result: {
        ja: 'ゲンさんは上機嫌であんパンを頬張った。……しかしポロッと落ちたゴマ粒が、運悪く製品トレイに紛れ込んでしまった！',
        en: 'Gen happily munched his bun. ...One tiny sesame seed dropped right into a tray of medical parts!',
        vi: 'Anh Gen vui vẻ ăn bánh mì. ...Thế nhưng một hạt mè nhỏ xíu lại rơi trúng khay linh kiện y tế!'
      },
      tip: {
        ja: '医療機器の異物クレームで「食品カス」が出たら一発で信用終了！',
        en: 'Finding food crumbs in a medical device is an instant reputation killer!',
        vi: 'Khiếu nại dị vật là "vụn thức ăn" trong thiết bị y tế sẽ hủy hoại uy tín ngay lập tức!'
      },
      bomb: {
        id: 'bomb_bread',
        title: {
          ja: '成形機の横で食べたあんパンのゴマ混入',
          en: 'Sesame seed from Gen\'s snack found in medical parts',
          vi: 'Hạt mè từ ổ bánh mì cạnh máy ép rơi vào khay sản phẩm'
        },
        endingId: 'bomb_clean',
        delay: 3,
        damage: { quality: -32, profit: -15 }
      }
    }
  },
  {
    id: 'gen_quick_changeover',
    char: 'gen',
    location: 'molding',
    tag: { ja: '★神ワザ', en: '★Pro Skill', vi: '★Tuyệt Chiêu Thợ Già' },
    text: {
      ja: '「ヤバい、急ぎの追加オーダー来たな！手順書どおりの清掃と確認は一切省かず、俺の神速段取り替えで2時間巻いてみせるぜ！任せるか？」',
      en: '"Rush add-on order just hit! I won\'t skip a single SOP cleaning or check—let me use my lightning mold changeover to save 2 hours!"',
      vi: '"Có đơn bổ sung gấp! Tôi cam kết không bỏ sót bất kỳ bước vệ sinh hay kiểm tra nào trong SOP, để tôi thay khuôn siêu tốc rút ngắn 2 tiếng nhé?"'
    },
    clause: '7.5.1',
    left: {
      label: { ja: '危ないから普通にやれ', en: 'Too risky, go slow', vi: 'Nguy hiểm lắm, cứ làm chậm' },
      delta: { quality: 4, delivery: -10, profit: -4, morale: -10 },
      result: {
        ja: 'ゲンさん「チェッ、信用ねぇなぁ…」と意気消沈。納期はギリギリに押し込まれた。',
        en: '"Tch, zero trust..." Gen deflated, and the delivery schedule got squeezed to the brink.',
        vi: '"Chậc, chẳng tin tưởng nhau gì cả..." Anh Gen chán nản, tiến độ giao hàng bị ép sát nút.'
      },
      tip: {
        ja: 'ルールを守った上での熟練スキルは現場の宝。頭ごなしに止めないのも大事！',
        en: 'Veteran efficiency WITHIN SOP rules is priceless—support skilled craftsmanship!',
        vi: 'Tay nghề cao mà vẫn tuân thủ đúng SOP là báu vật của nhà máy!'
      }
    },
    right: {
      label: { ja: 'ルール厳守で頼んだぞ！', en: 'Stick to SOP & go!', vi: 'Đúng quy trình nhé, giao anh!' },
      delta: { quality: 6, delivery: 16, profit: 8, morale: 14 },
      result: {
        ja: '無駄ゼロの動きで清掃・切替チェックまで完璧に完了！ユル井も「ゲンさんカッケー！」と尊敬のまなざし！',
        en: 'Zero wasted motion—cleaning and line-clearance checks completed flawlessly! Even Yurui stared in awe!',
        vi: 'Thao tác không một động tác thừa—vệ sinh và kiểm tra chuyển đổi hoàn hảo! Yurui trầm trồ thán phục!'
      },
      tip: {
        ja: '手順を守りながら生産性を上げるのが、本物のベテランの腕前！',
        en: 'Boosting productivity WITHOUT cutting compliance corners is true mastery!',
        vi: 'Tăng năng suất mà không cắt xén quy trình mới là đẳng cấp thực thụ!'
      }
    }
  },

  // --- チャラ田（営業） ---
  {
    id: 'charada_skip_first_check',
    char: 'charada',
    location: 'molding',
    tag: { ja: '短納期ゴリ押し', en: 'Rush Order', vi: 'Đơn gấp ép tiến độ' },
    text: {
      ja: '「工場長〜お願いっす！競合より3割安く・明日納品で取っちゃったんすよ！時間ないんで、初品検査すっ飛ばして即量産＆出荷していいっすか？」',
      en: '"Boss, huge favor! I beat competitors by 30% and promised delivery TOMORROW! No time—can we skip first-article inspection and ship straight off the press?"',
      vi: '"Quản đốc cứu em! Em nhận giá rẻ hơn đối thủ 30% và hứa MAI GIAO rồi! Gấp quá, mình bỏ qua kiểm tra sản phẩm đầu ca rồi xuất luôn nhé?"'
    },
    clause: '7.2',
    left: {
      label: { ja: '却下！検査なしは無理！', en: 'No! Never skip FAI!', vi: 'Từ chối! Cấm bỏ kiểm tra!' },
      delta: { quality: 12, delivery: -10, profit: -6, morale: 4 },
      result: {
        ja: 'チャラ田「うわマジっすか〜！客先に納期調整の電話してきまーす！」と走っていった。検査抜きの出荷なんて自殺行為だ。',
        en: '"Whoa, for real?! Fine, I\'ll call the client to adjust delivery!" Shipping without first-article inspection is corporate suicide.',
        vi: '"Hả, thật luôn á?! Thôi để em gọi khách xin dời lịch vậy!" Xuất hàng không kiểm tra đầu ca là tự sát.'
      },
      tip: {
        ja: '受注前の実現性レビュー（7.2.2）と、規定の検査省略禁止は鉄則！',
        en: 'Order review (7.2.2) before promising dates, and NEVER skip required inspections!',
        vi: 'Phải xem xét khả năng đáp ứng trước khi nhận đơn (7.2.2) và cấm bỏ bước kiểm tra!'
      }
    },
    right: {
      label: { ja: '今回だけ特別にOK！', en: 'Just this once, OK!', vi: 'Chỉ lần này thôi nhé!' },
      delta: { quality: -14, delivery: 14, profit: 10, morale: -6 },
      result: {
        ja: 'チャラ田「神〜！あざーっす！」とガッツポーズ。……だが初品を見なかったせいで、金型の刻印違いに誰も気づかず出荷された！',
        en: '"You\'re a lifesaver, boss!" ...Without first-article checks, nobody noticed the wrong cavity stamp before shipping!',
        vi: '"Quản đốc đỉnh quá!" ...Vì không kiểm tra mẫu đầu, cả lô hàng bị sai mã khắc khuôn mà không ai hay biết!'
      },
      tip: {
        ja: '検査を飛ばした出荷は、そのまま市場へのロシアンルーレット！',
        en: 'Shipping without inspection is playing Russian roulette with patients!',
        vi: 'Xuất hàng bỏ qua kiểm tra chẳng khác nào đánh bạc với sức khỏe bệnh nhân!'
      },
      bomb: {
        id: 'bomb_skip_check',
        title: {
          ja: '初品検査をすっ飛ばして出荷した件',
          en: 'Shipping a rush lot while skipping first-article inspection',
          vi: 'Bỏ qua kiểm tra sản phẩm đầu ca để kịp xuất đơn gấp'
        },
        endingId: 'bomb_calibration',
        delay: 4,
        damage: { quality: -34, delivery: -12 }
      }
    }
  },
  {
    id: 'charada_oral_spec',
    char: 'charada',
    location: 'sales',
    tag: { ja: '仕様変更', en: 'Spec Change', vi: 'Thay đổi quy cách' },
    text: {
      ja: '「あ、さっき客先の担当者から電話あって『色味ちょっと変えて』って口頭で言われたっす！図面も契約書もそのままだけど、もう変えちゃっていいっすよね？」',
      en: '"Oh, the client\'s buyer just called and verbally asked to tweak the plastic tint a bit! Drawings aren\'t updated yet, but we can change it right now, right?"',
      vi: '"À, bên khách vừa gọi điện dặn miệng \'đổi tông màu nhựa chút nhé\'! Bản vẽ với hợp đồng chưa sửa nhưng mình cứ đổi luôn cho nhanh nhỉ?"'
    },
    clause: '7.2',
    left: {
      label: { ja: '書面の変更指示をもらえ！', en: 'Get written change order!', vi: 'Phải có văn bản xác nhận!' },
      delta: { quality: 10, delivery: -6, profit: 2, morale: 2 },
      result: {
        ja: 'チャラ田「え〜固いっすね〜」と言いつつ正式な変更依頼書を回収。後で客先の上司が「そんな変更聞いてない！」と揉める事故を防いだ！',
        en: '"So formal~" Charada grumbled, then got an official ECR. Saved you from a massive dispute when the client\'s QA manager knew nothing about it!',
        vi: '"Cầu kỳ quá anh ơi~" nhưng vẫn xin được văn bản đổi quy cách. Tránh được cảnh sếp bên khách nổi đóa vì không biết vụ đổi màu!'
      },
      tip: {
        ja: '医療機器の仕様変更は口約束NG！必ず文書で変更記録とレビューを残す（7.2.2）。',
        en: 'Never accept verbal spec changes! Always document and review amendments (7.2.2).',
        vi: 'Cấm đổi quy cách thiết bị y tế qua lời hứa miệng! Bắt buộc có văn bản & xem xét lại (7.2.2).'
      }
    },
    right: {
      label: { ja: '客の言う通り変えちゃえ', en: 'Sure, change it now', vi: 'Khách bảo sao làm vậy' },
      delta: { quality: -10, delivery: 10, profit: 6, morale: -4 },
      result: {
        ja: 'チャラ田「スピード対応サイコー！」……しかし着色の添加剤が変わったことで生体適合性データが無効になり、後で大炎上することに！',
        en: '"Speedy service rocks!" ...Turns out the new colorant invalidated the biocompatibility certification!',
        vi: '"Phản ứng nhanh quá đỉnh!" ...Nào ngờ chất tạo màu mới làm mất hiệu lực chứng nhận tương thích sinh học!'
      },
      tip: {
        ja: '着色剤の変更ひとつでも、医療機器では安全性再評価が必要になる！',
        en: 'Even a tiny colorant tweak in medical plastics can require biocompatibility re-evaluation!',
        vi: 'Chỉ đổi chất tạo màu trong nhựa y tế cũng có thể phải đánh giá lại độ tương thích sinh học!'
      },
      bomb: {
        id: 'bomb_oral_spec',
        title: {
          ja: '口約束だけで勝手に着色剤を変えた件',
          en: 'Changing resin colorant based only on a verbal phone call',
          vi: 'Tự ý đổi chất tạo màu chỉ dựa vào cuộc gọi miệng'
        },
        endingId: 'bomb_supplier',
        delay: 4,
        damage: { quality: -32, profit: -18 }
      }
    }
  },
  {
    id: 'charada_big_good_deal',
    char: 'charada',
    location: 'office',
    tag: { ja: '★営業の底力', en: '★Sales Magic', vi: '★Tài Năng Kinh Doanh' },
    text: {
      ja: '「見てくださいよ工場長！俺のコミュ力で大手医療機器メーカーの優良案件、適正価格＆納期も余裕バッチリで取ってきたっす！ちゃんと技術レビュー通して受注していいっすか？」',
      en: '"Check this out, boss! My charm landed a huge major-brand medical contract—fair margin AND generous lead time! Can we run technical review and sign it?"',
      vi: '"Nhìn này quản đốc! Em vừa chốt được đơn hàng lớn từ hãng y tế hàng đầu—giá tốt, tiến độ dư dả! Cho xem xét kỹ thuật rồi ký nhé?"'
    },
    clause: '7.2',
    left: {
      label: { ja: '怪しいから断れ！', en: 'Sounds fishy—decline!', vi: 'Nghi lắm, từ chối đi!' },
      delta: { quality: 2, delivery: 4, profit: -16, morale: -10 },
      result: {
        ja: 'チャラ田「えええ！？今回マジでちゃんと仕様書も確認したのに〜！」……せっかくの稼ぎ頭を逃し、轟社長から雷が落ちた。',
        en: '"Whaaat?! I actually read the entire spec sheet this time!" You blew a golden contract and got chewed out by the CEO.',
        vi: '"Hả?! Lần này em đọc kỹ bản vẽ thật mà!" Bỏ lỡ đơn hàng vàng, bị Giám đốc mắng té tát.'
      },
      tip: {
        ja: 'チャラ田でも、適正価格＆技術レビュー済みの案件は神案件！しっかり見極めよう。',
        en: 'Fair margin + proper technical review = dream deal! Don\'t reject good opportunities out of habit.',
        vi: 'Giá tốt + có xem xét kỹ thuật đàng hoàng là đơn hàng vàng! Hãy biết chọn lọc.'
      }
    },
    right: {
      label: { ja: 'よくやった！受注承認！', en: 'Great job! Approved!', vi: 'Làm tốt lắm! Duyệt nhận!' },
      delta: { quality: 6, delivery: -4, profit: 20, morale: 12 },
      result: {
        ja: 'チャラ田「イェーイ！俺だってやるときゃやるんすよ！」会社に潤沢な利益が入り、社長も珍しくニヤけている！',
        en: '"Wooo! Told you I deliver when it counts!" Healthy profits poured in and even CEO Todoroki cracked a grin!',
        vi: '"Yeah! Em đã bảo lúc cần em cũng đỉnh lắm mà!" Lợi nhuận dồi dào, ngay cả Giám đốc cũng tủm tỉm cười!'
      },
      tip: {
        ja: '要求事項レビューを通した適正受注こそ、品質と利益を両立する王道！',
        en: 'Properly reviewed, fairly priced contracts are the key to balancing quality and profit!',
        vi: 'Nhận đơn đúng giá sau khi xem xét yêu cầu kỹ lưỡng là chìa khóa cân bằng chất lượng & lợi nhuận!'
      }
    }
  },
  {
    id: 'charada_cheap_resin',
    char: 'charada',
    location: 'warehouse',
    tag: { ja: '購買・材料', en: 'Purchasing', vi: 'Mua hàng & Vật liệu' },
    text: {
      ja: '「利益ヤバいんで俺が見つけてきました！ネットで見つけた激安の謎業者から同じっぽい樹脂ペレット買えば材料費が半額っす！乗り換えちゃいましょうよ！」',
      en: '"Margins are tight, so I found a mystery online vendor selling similar-looking resin pellets at HALF price! Let\'s switch suppliers today!"',
      vi: '"Lợi nhuận căng quá nên em tìm được chỗ bán online hạt nhựa nhìn giống hệt mà GIÁ RẺ MỘT NỬA! Đổi sang mua chỗ đó luôn nhé?"'
    },
    clause: '7.4',
    left: {
      label: { ja: '却下！認定業者のみ！', en: 'No! Approved vendors only!', vi: 'Không! Chỉ mua NCC đã duyệt!' },
      delta: { quality: 12, delivery: 0, profit: -6, morale: 2 },
      result: {
        ja: 'チャラ田「ちぇっ、半額なのに〜」。だが医療用グレードの証明書（COA）がない謎樹脂を使ったら一発で薬機法違反だ。ナイス判断！',
        en: '"Aww, it was half off~" Good call—using unverified resin without a medical-grade COA violates regulations!',
        vi: '"Tiếc thế, rẻ một nửa cơ mà~" Quyết định chuẩn—dùng nhựa trôi nổi không chứng chỉ COA y tế là vi phạm pháp luật!'
      },
      tip: {
        ja: '購買管理（7.4）：評価・承認済みのサプライヤーから証明書付きで調達するのが絶対！',
        en: 'Purchasing (7.4): Only source from evaluated, approved suppliers with proper Certificates of Analysis!',
        vi: 'Mua hàng (7.4): Chỉ mua từ nhà cung cấp đã đánh giá phê duyệt kèm chứng chỉ COA!'
      }
    },
    right: {
      label: { ja: '半額は熱い！乗り換えだ', en: 'Half price?! Switch now!', vi: 'Rẻ nửa giá à? Chốt luôn!' },
      delta: { quality: -15, delivery: 4, profit: 16, morale: -2 },
      result: {
        ja: '材料費が劇的に浮いて帳簿は黒字！……だがそのペレット、医療用ではなく一般工業用の再生材だった！',
        en: 'Material costs plunged and the ledger turned green! ...Turns out those pellets were recycled industrial-grade scrap!',
        vi: 'Chi phí vật liệu giảm mạnh, sổ sách lãi to! ...Hóa ra đó là nhựa tái chế công nghiệp chứ không phải nhựa y tế!'
      },
      tip: {
        ja: '医療機器の材料変更はサプライヤー評価と生体適合性の確認が必須！',
        en: 'Switching medical resin requires supplier qualification and biocompatibility verification!',
        vi: 'Đổi nguyên liệu nhựa y tế bắt buộc phải đánh giá nhà cung cấp và độ tương thích sinh học!'
      },
      bomb: {
        id: 'bomb_cheap_resin',
        title: {
          ja: '未承認の激安謎ペレットを使った件',
          en: 'Using unapproved bargain-bin industrial resin pellets',
          vi: 'Sử dụng hạt nhựa giá rẻ trôi nổi chưa phê duyệt'
        },
        endingId: 'bomb_supplier',
        delay: 4,
        damage: { quality: -38, profit: -20 }
      }
    }
  },
  {
    id: 'charada_discount_defect',
    char: 'charada',
    location: 'warehouse',
    tag: { ja: '不適合品', en: 'NG Parts', vi: 'Hàng không phù hợp' },
    text: {
      ja: '「ちょっと外観に黒点がある不良品が500個出ちゃったんすけど、客先に『半額にしますんで！』ってお願いして出荷しちゃっていいっすか？」',
      en: '"We got 500 parts with tiny black specks, so I\'ll just offer the client a 50% discount and ship \'em anyway—cool?"',
      vi: '"Có 500 sản phẩm bị chấm đen nhỏ xíu, em xin khách giảm giá 50% rồi xuất luôn để gỡ vốn nhé?"'
    },
    clause: '8.3',
    left: {
      label: { ja: 'ダメ！正式な不適合処置を', en: 'No! Formal NG control!', vi: 'Cấm! Xử lý hàng lỗi đúng quy trình!' },
      delta: { quality: 12, delivery: -6, profit: -8, morale: 4 },
      result: {
        ja: '黒点異物は絶対に勝手な値引き出荷NG！隔離して原因調査へ回した。チャラ田「ですよね〜、俺ちょっと攻めすぎたっすｗ」。',
        en: 'Never bargain away black-speck contamination! You quarantined the lot for investigation. "Haha, okay I pushed my luck~"',
        vi: 'Tuyệt đối không mặc cả xuất hàng dính dị vật chấm đen! Cách ly ngay để điều tra nguyên nhân.'
      },
      tip: {
        ja: '不適合品の特採（譲歩）には厳格なリスク評価と正式承認が必要。口先の値引きは厳禁！',
        en: 'Concessions on nonconforming medical devices require strict risk assessment & formal authorization—never casual discounts!',
        vi: 'Nhượng bộ hàng không phù hợp cần đánh giá rủi ro nghiêm ngặt & phê duyệt chính thức—cấm tự ý giảm giá xuất hàng!'
      }
    },
    right: {
      label: { ja: '半額で買ってくれるならOK', en: 'If they pay 50%, ship it', vi: 'Khách chịu mua nửa giá thì xuất' },
      delta: { quality: -14, delivery: 8, profit: 10, morale: -6 },
      result: {
        ja: 'チャラ田「よっしゃ交渉成功〜！」……だが医療現場でその黒点が「異物混入インシデント」として大問題に発展する！',
        en: '"Boom, deal closed!" ...Until a hospital flagged those black specks as a serious foreign-matter incident!',
        vi: '"Chốt đơn thành công!" ...Cho đến khi bệnh viện báo cáo các chấm đen đó là sự cố dị vật nghiêm trọng!'
      },
      tip: {
        ja: '安くても「不適合な医療機器」を市場に出す言い訳には一切ならない！',
        en: 'A lower price is NEVER an excuse to ship nonconforming medical devices!',
        vi: 'Giá rẻ KHÔNG BAO GIỜ là lý do để đưa thiết bị y tế lỗi ra thị trường!'
      },
      bomb: {
        id: 'bomb_discount_defect',
        title: {
          ja: '黒点不良品を半額値引きで無理やり出荷した件',
          en: 'Shipping black-speck NG parts at a 50% discount',
          vi: 'Giảm giá 50% để xuất hàng lỗi chấm đen'
        },
        endingId: 'bomb_clean',
        delay: 3,
        damage: { quality: -34, profit: -15 }
      }
    }
  },
  {
    id: 'charada_apology_save',
    char: 'charada',
    location: 'sales',
    tag: { ja: '★鋼のメンタル', en: '★Steel Nerves', vi: '★Tinh Thần Thép' },
    text: {
      ja: '「納期ちょっとヤバい客先、俺が菓子折り持って笑顔で説明＆調整してきていいっすか？正式な変更合意書もちゃんとサイン貰ってきますよ！」',
      en: '"That tight-deadline client—let me visit with a gift box, explain honestly, and bring back a signed formal schedule amendment!"',
      vi: '"Khách hàng sắp trễ tiến độ ấy, để em mang hộp bánh sang cười tươi giải thích và xin hẳn văn bản ký xác nhận dời lịch giao hàng nhé?"'
    },
    clause: '7.2',
    left: {
      label: { ja: 'お前に任せると不安だ', en: 'Too risky to send you', vi: 'Giao cho cậu không yên tâm' },
      delta: { quality: 0, delivery: -12, profit: -6, morale: -8 },
      result: {
        ja: '連絡が遅れて客先が激怒！チャラ田「俺に任せてくれれば丸く収めたのに〜」とシュンとしている。',
        en: 'Delayed notice made the client furious! "I could\'ve smoothed it right over..." Charada drooped.',
        vi: 'Báo trễ khiến khách hàng nổi giận! "Để em đi là êm xuôi rồi..." Charada ỉu xìu.'
      },
      tip: {
        ja: 'チャラ田の顧客折衝力とメンタルの強さは本物。書類を条件に任せよう！',
        en: 'Charada\'s client negotiation skills are genuinely elite—just make sure he gets it in writing!',
        vi: 'Tài đàm phán của Charada là thật—cứ giao miễn là có văn bản ký kết đàng hoàng!'
      }
    },
    right: {
      label: { ja: '文書合意を条件に頼んだ！', en: 'Go! Get written sign-off!', vi: 'Đi đi! Nhớ lấy văn bản ký!' },
      delta: { quality: 4, delivery: 16, profit: 6, morale: 10 },
      result: {
        ja: '2時間後、チャラ田が「納期3日延長＆正式サイン貰ってきました☆」と凱旋！さすがのコミュ力に現場から拍手が起きた！',
        en: '2 hours later, Charada returned triumphant with a signed 3-day extension! The entire shop floor applauded!',
        vi: '2 tiếng sau, Charada mang về văn bản gia hạn 3 ngày có chữ ký đàng hoàng! Cả xưởng vỗ tay rần rần!'
      },
      tip: {
        ja: '顧客コミュニケーションと文書での合意形成、両方揃えば完璧！',
        en: 'Strong customer communication + documented agreement = textbook ISO 13485!',
        vi: 'Giao tiếp khách hàng khéo léo + xác nhận bằng văn bản = chuẩn ISO 13485!'
      }
    }
  },

  // --- 轟社長（経営者） ---
  {
    id: 'todoroki_cut_calibration',
    char: 'todoroki',
    location: 'office',
    tag: { ja: 'コスト削減', en: 'Cost Cutting', vi: 'Cắt giảm chi phí' },
    text: {
      ja: '「おい工場長！今月の見積もりを見たが、ノギスや温度計の外部校正に何十万もかかるだと！？測れりゃいいんだよ！今年の校正は全部カットしろ！」',
      en: '"Hey Manager! External calibration for calipers and thermometers costs thousands?! If it measures, it\'s fine! Cut ALL calibration this year!"',
      vi: '"Này Quản đốc! Hiệu chuẩn thước cặp với nhiệt kế bên ngoài tốn cả đống tiền thế à?! Đo được là được rồi! Cắt hết phí hiệu chuẩn năm nay đi!"'
    },
    clause: '7.6',
    left: {
      label: { ja: 'ダメです！医療機器の命です', en: 'No! Calibration is vital!', vi: 'Không được! Đó là gốc y tế!' },
      delta: { quality: 12, delivery: 0, profit: -10, morale: 8 },
      result: {
        ja: '社長「ぐぬぬ…！お前がそこまで言うなら仕方ねぇ！」と渋々ハンコを押した。校正のない測定器はただの鉄クズだ！',
        en: '"Grrr... fine, if you insist!" The CEO reluctantly stamped the budget. Uncalibrated gauges are worthless metal in medical molding!',
        vi: '"Hừ... cậu đã nói thế thì đành vậy!" Giám đốc miễn cưỡng ký duyệt. Dụng cụ đo không hiệu chuẩn chỉ là sắt vụn!'
      },
      tip: {
        ja: '監視・測定機器の校正（7.6）はISO 13485で最優先にチェックされる項目！',
        en: 'Equipment calibration (7.6) is one of the very first things every ISO 13485 auditor checks!',
        vi: 'Hiệu chuẩn thiết bị đo (7.6) là mục đầu tiên chuyên gia ISO 13485 kiểm tra!'
      }
    },
    right: {
      label: { ja: '分かりました、今年は節約で', en: 'Understood, we\'ll skip it', vi: 'Vâng, năm nay tiết kiệm ạ' },
      delta: { quality: -14, delivery: 4, profit: 14, morale: -6 },
      result: {
        ja: '社長「おう、それでいいんだよ！」と大満足。……だが気づかぬうちに測定器が狂い、不良寸法のパーツが大量生産され始めた！',
        en: '"That\'s the spirit!" CEO beamed. ...Meanwhile, drifted calipers silently passed thousands of out-of-spec parts!',
        vi: '"Thế mới phải chứ!" Giám đốc hài lòng. ...Trong khi đó thước đo bị lệch âm thầm cho qua hàng nghìn sản phẩm sai kích thước!'
      },
      tip: {
        ja: '校正費をケチった結果、リコールで100倍の損失を出すのが工場あるある！',
        en: 'Saving a little on calibration often leads to recalls costing 100x more!',
        vi: 'Tiết kiệm chút tiền hiệu chuẩn có thể dẫn đến thu hồi tốn gấp 100 lần!'
      },
      bomb: {
        id: 'bomb_cut_cal',
        title: {
          ja: '社長命令で測定器の外部校正をカットした件',
          en: 'Canceling annual external gauge calibration to save costs',
          vi: 'Cắt bỏ hiệu chuẩn định kỳ thiết bị đo theo lệnh Giám đốc'
        },
        endingId: 'bomb_calibration',
        delay: 4,
        damage: { quality: -36, profit: -20 }
      }
    }
  },
  {
    id: 'todoroki_cleanbooth_invest',
    char: 'todoroki',
    location: 'cleanroom',
    tag: { ja: '★社長の男気', en: '★CEO Commitment', vi: '★Khí Phách Giám Đốc' },
    text: {
      ja: '「……おい。こないだお前が言った『患者の命に関わる異物リスク』の話、ずっと頭から離れねぇんだ。最新クリーンブース、俺の決裁で導入するぞ！進めていいな！？」',
      en: '"...Hey. What you said about foreign particles endangering patients stuck in my head. I\'m approving a brand-new clean booth on my authority! Green light it?!"',
      vi: '"...Này. Chuyện cậu nói về dị vật đe dọa tính mạng bệnh nhân làm tôi suy nghĩ mãi. Tôi quyết định chi tiền lắp phòng sạch Clean Booth mới! Triển khai nhé?!"'
    },
    clause: '5.1',
    left: {
      label: { ja: '高いので今は我慢します', en: 'Too pricey, hold off', vi: 'Đắt quá, để sau đi ạ' },
      delta: { quality: -8, delivery: 0, profit: 10, morale: -14 },
      result: {
        ja: '社長「なんだ、せっかく俺が腹をくくったのに！」とムスッ。現場も「新しいクリーンブース欲しかったのに…」とガッカリ。',
        en: '"What?! Here I was ready to step up!" CEO sulked, and the shop floor sighed in disappointment.',
        vi: '"Gì thế, hiếm khi tôi chịu chi mà!" Giám đốc hụt hẫng, công nhân cũng tiếc hùi hụi.'
      },
      tip: {
        ja: 'トップのコミットメント（5.1）が発動した瞬間は最大のチャンス！',
        en: 'When top management commitment (5.1) kicks in, seize the opportunity!',
        vi: 'Khi cam kết lãnh đạo (5.1) được kích hoạt, hãy nắm bắt ngay cơ hội vàng!'
      }
    },
    right: {
      label: { ja: 'ありがとうございます！導入！', en: 'Thank you! Let\'s build it!', vi: 'Cảm ơn Sếp! Triển khai ngay!' },
      delta: { quality: 20, delivery: 4, profit: -10, morale: 16 },
      result: {
        ja: '社長「ガハハ！やるとなったら日本一の工場にしてやるぜ！」クリーン度が劇的に向上し、現場の誇りもMAXに！',
        en: '"Bwaha! If we do it, we\'ll be the #1 plant in the country!" Cleanliness and pride skyrocketed!',
        vi: '"Ha ha! Đã làm là phải thành nhà máy số 1!" Độ sạch tăng vọt và cả xưởng tràn đầy tự hào!'
      },
      tip: {
        ja: '経営者が品質のために資源（設備・資金）を投じることこそISO 13485の理想！',
        en: 'Top management providing real resources for quality is the heart of ISO 13485 (5.1)!',
        vi: 'Lãnh đạo đầu tư nguồn lực thực sự cho chất lượng chính là cốt lõi của ISO 13485 (5.1)!'
      }
    }
  },
  {
    id: 'todoroki_no_training',
    char: 'todoroki',
    location: 'molding',
    tag: { ja: '教育訓練', en: 'Training', vi: 'Đào tạo nhân lực' },
    text: {
      ja: '「おい！新人のユル井に『教育訓練』だと！？ラインを止めて座学なんざやってる暇があるか！先輩の背中を見て覚えさせろ！」',
      en: '"What?! Formal training for rookie Yurui?! We don\'t have time for classroom sessions! Just make him watch the veterans and learn on the job!"',
      vi: '"Cái gì?! Đào tạo bài bản cho lính mới Yurui á?! Thời gian đâu mà ngồi học lý thuyết! Cứ cho nó nhìn mấy anh đi trước rồi tự học đi!"'
    },
    clause: '6.2',
    left: {
      label: { ja: '教育と記録がないとNGです', en: 'Training & logs required!', vi: 'Phải đào tạo & có hồ sơ!' },
      delta: { quality: 12, delivery: -6, profit: -4, morale: 10 },
      result: {
        ja: '社長「チッ、最近の規格はうるせぇな…」と引き下がった。しっかり訓練を受けたユル井の作業ミスが激減！',
        en: '"Tch, modern standards are so fussy..." CEO backed down. Properly trained, Yurui\'s mistakes dropped sharply!',
        vi: '"Hừ, tiêu chuẩn thời nay lắm chuyện..." Giám đốc nhượng bộ. Được đào tạo bài bản, Yurui giảm lỗi hẳn!'
      },
      tip: {
        ja: '力量管理（6.2）：教育訓練を実施し、その有効性評価と記録を残すのが必須！',
        en: 'Competence (6.2): Provide training, evaluate effectiveness, and maintain training records!',
        vi: 'Năng lực (6.2): Phải đào tạo, đánh giá hiệu quả đào tạo và lưu hồ sơ đầy đủ!'
      }
    },
    right: {
      label: { ja: '確かに！現場でOJT丸投げで', en: 'Right, throw him on press', vi: 'Vâng, cứ cho đứng máy luôn' },
      delta: { quality: -12, delivery: 8, profit: 6, morale: -10 },
      result: {
        ja: '未教育のままユル井を1人で成形機に立たせた結果、異物混入と条件ミスのオンパレードに！',
        en: 'Leaving untrained Yurui solo on a medical press resulted in a festival of contamination and setup errors!',
        vi: 'Để Yurui chưa đào tạo tự đứng máy ép y tế dẫn đến hàng loạt lỗi dị vật và sai thao tác!'
      },
      tip: {
        ja: '「見て覚えろ」は力量の証拠が残らず、審査でも現場でも即アウト！',
        en: '"Watch and learn" leaves zero competence records and fails both audits and reality!',
        vi: '"Tự nhìn mà học" không có bằng chứng năng lực—trượt cả đánh giá lẫn thực tế!'
      },
      bomb: {
        id: 'bomb_no_training',
        title: {
          ja: '未教育の新人に単独で医療用成形を任せた件',
          en: 'Putting an untrained rookie solo on a medical press',
          vi: 'Giao máy ép y tế cho nhân viên mới chưa qua đào tạo'
        },
        endingId: 'bomb_clean',
        delay: 4,
        damage: { quality: -30, morale: -14 }
      }
    }
  },
  {
    id: 'todoroki_overkill_clean',
    char: 'todoroki',
    location: 'molding',
    tag: { ja: '⚠やりすぎワナ', en: '⚠Overkill Trap', vi: '⚠Bẫy Làm Quá Tay' },
    text: {
      ja: '「お前が『清浄性、清浄性』ってうるせぇからな！よし、これから1時間ごとに成形機を全分解して丸洗いさせろ！文句ねぇだろ！？」',
      en: '"Since you keep nagging about cleanliness—fine! From now on, completely disassemble and deep-clean every molding machine ONCE AN HOUR! Happy now?!"',
      vi: '"Cậu cứ cằn nhằn sạch với chả sạch suốt! Được rồi, từ nay cứ MỖI TIẾNG tháo tung toàn bộ máy ép ra rửa sạch một lần! Hài lòng chưa?!"'
    },
    clause: '7.5.2',
    left: {
      label: { ja: 'やりすぎです！適正周期で！', en: 'Overkill! Use risk-based!', vi: 'Quá tay rồi! Theo chu kỳ hợp lý!' },
      delta: { quality: 6, delivery: 8, profit: 8, morale: 10 },
      result: {
        ja: '「リスク評価に基づいた適切な清掃周期」を説明すると、社長も「おう、なるほどな！」と納得。ゲンさんも「助かった〜！」と大喜び！',
        en: 'You explained risk-based cleaning intervals. "Oh, makes sense!" CEO nodded, and Gen sighed in huge relief!',
        vi: 'Bạn giải thích chu kỳ vệ sinh theo đánh giá rủi ro. Giám đốc gật gù đồng ý, anh Gen thở phào nhẹ nhõm!'
      },
      tip: {
        ja: 'ISO 13485は「リスクベース」。過剰品質で現場を潰すのは本末転倒！',
        en: 'ISO 13485 is risk-based! Overkill rules that paralyze production defeat the whole purpose!',
        vi: 'ISO 13485 dựa trên đánh giá rủi ro! Quy định quá đà làm tê liệt xưởng là phản tác dụng!'
      }
    },
    right: {
      label: { ja: '徹底しましょう！1時間ごと！', en: 'Yes sir! Every hour!', vi: 'Triệt để luôn! Mỗi tiếng 1 lần!' },
      delta: { quality: 4, delivery: -20, profit: -18, morale: -18 },
      result: {
        ja: '1日中、成形機をバラして洗うだけで製品が1個も作れない地獄絵図に！ゲンさんが白目を剥いて倒れた！',
        en: 'The crew spent all day dismantling presses and produced ZERO parts! Gen fainted from exhaustion!',
        vi: 'Cả ngày chỉ tháo máy ra rửa mà không ép nổi 1 sản phẩm nào! Anh Gen kiệt sức ngất xỉu!'
      },
      tip: {
        ja: 'やりすぎ（過剰管理）は納期・利益・士気を一気に殺すワナ！',
        en: 'Over-engineering compliance crushes delivery, profit, and morale all at once!',
        vi: 'Quản lý thái quá sẽ giết chết tiến độ, lợi nhuận và tinh thần cùng lúc!'
      }
    }
  },
  {
    id: 'todoroki_bonus',
    char: 'todoroki',
    location: 'office',
    tag: { ja: '★社長のデレ', en: '★CEO Soft Side', vi: '★Giám Đốc Thưởng Nóng' },
    text: {
      ja: '「……ふん。なんだかんだお前ら、毎日うるせぇISOを守ってよくやってるじゃねぇか。今月は現場のみんなに特別手当を出してやろうと思うが、どうだ？」',
      en: '"...Hmph. Guess you lot have been working hard keeping up with all that fussy ISO stuff. Thinking of giving the shop floor a special bonus this month. Thoughts?"',
      vi: '"...Hừm. Kể ra mấy đứa ngày nào cũng tuân thủ ISO vất vả thật. Tháng này tôi tính thưởng nóng đặc biệt cho anh em xưởng, cậu thấy sao?"'
    },
    clause: '5.1',
    left: {
      label: { ja: 'いえ、貯蓄に回しましょう', en: 'Save the cash instead', vi: 'Thôi để tiết kiệm cho công ty' },
      delta: { quality: 0, delivery: 0, profit: 12, morale: -14 },
      result: {
        ja: '社長「堅実なヤツだな…」と財布を閉じた。噂を聞きつけた現場からは「えーっ！」とため息が漏れた。',
        en: '"Prudent guy..." CEO pocketed his wallet. Word leaked out and the shop floor groaned in unison.',
        vi: '"Cậu chắc chắn đấy..." Giám đốc cất ví. Nghe tin, cả xưởng thở dài thườn thượt.'
      },
      tip: {
        ja: '利益を守る判断もアリだが、現場のモチベーションとのバランスが鍵！',
        en: 'Saving cash is valid, but balancing morale with profit is the manager\'s art!',
        vi: 'Giữ tiền cũng có lý, nhưng cân bằng giữa lợi nhuận và tinh thần anh em là nghệ thuật!'
      }
    },
    right: {
      label: { ja: '現場が喜びます！ぜひ！', en: 'Yes! The team deserves it!', vi: 'Tuyệt quá! Anh em sẽ rất vui!' },
      delta: { quality: 6, delivery: 8, profit: -10, morale: 22 },
      result: {
        ja: 'ゲンさん「社長、一生ついていきます！」ユル井「焼肉っすね！」現場の士気が爆発的に回復した！',
        en: '"Boss, I\'ll follow you forever!" "BBQ tonight!!" Shop-floor morale exploded upward!',
        vi: '"Sếp ơi tôi theo sếp cả đời!" "Tối nay đi nướng thịt nhé!" Tinh thần toàn xưởng bùng nổ!'
      },
      tip: {
        ja: '品質を守る現場を経営者がちゃんと評価すると、最強の組織になる！',
        en: 'When leadership rewards quality discipline, you build an unstoppable quality culture!',
        vi: 'Khi lãnh đạo ghi nhận công sức giữ chất lượng của xưởng, tập thể sẽ cực kỳ vững mạnh!'
      }
    }
  },
  {
    id: 'todoroki_fake_capa',
    char: 'todoroki',
    location: 'sales',
    tag: { ja: '是正処置', en: 'CAPA Report', vi: 'Báo cáo CAPA' },
    text: {
      ja: '「客先からのクレーム報告書、さっさと出して終わらせろ！原因は『作業員の不注意』、対策は『次から気をつけるよう厳重注意』でいいだろ！」',
      en: '"Just finish that customer complaint report fast! Put Root Cause: \'Operator carelessness\', Action: \'Told operator to be more careful\'—done!"',
      vi: '"Báo cáo khiếu nại khách hàng làm nhanh lên! Ghi Nguyên nhân: \'Công nhân bất cẩn\', Khắc phục: \'Nhắc nhở chú ý hơn lần sau\' là xong chứ gì!"'
    },
    clause: '8.5.2',
    left: {
      label: { ja: 'ダメです！真因と仕組みで対策', en: 'No! Fix root cause & poka-yoke', vi: 'Không! Tìm nguyên nhân gốc!' },
      delta: { quality: 14, delivery: -6, profit: -4, morale: 6 },
      result: {
        ja: '「『気をつける』は対策にならないんです！」と粘り強く説明し、ポカヨケ治具を導入。同種クレームがピタッと止まった！',
        en: '"Telling people to be careful isn\'t CAPA!" You built a poka-yoke jig and the defect vanished for good!',
        vi: '"Nhắc nhở không phải biện pháp khắc phục!" Bạn làm gá chống nhầm (Poka-yoke) và lỗi biến mất hoàn toàn!'
      },
      tip: {
        ja: 'CAPA（8.5.2）：「注意喚起」で終わらせず、システム・治具で再発を構造的に防ぐ！',
        en: 'CAPA (8.5.2): Never stop at "re-train / be careful"—fix the root cause structurally!',
        vi: 'CAPA (8.5.2): Đừng dừng ở "nhắc nhở"—hãy xử lý nguyên nhân gốc bằng hệ thống/đồ gá!'
      }
    },
    right: {
      label: { ja: 'はい、すぐその内容で出します', en: 'Yes sir, sending it now', vi: 'Vâng, em gửi ngay ạ' },
      delta: { quality: -12, delivery: 10, profit: 4, morale: -8 },
      result: {
        ja: '報告書は30分で終わったが、翌日また全く同じミスが再発！客先から「なめてんのか！」と大目玉を食らった！',
        en: 'Report sent in 30 minutes—and the EXACT same defect recurred the next day! The client exploded!',
        vi: 'Gửi báo cáo xong trong 30 phút—hôm sau lỗi y hệt lại tái diễn! Khách hàng nổi trận lôi đình!'
      },
      tip: {
        ja: '「作業員の不注意・再教育」だけで済ませるCAPAは、審査でも一発指摘！',
        en: 'Lazy "human error / be careful" CAPAs get instantly flagged by auditors and customers!',
        vi: 'Báo cáo CAPA qua loa kiểu "lỗi con người / nhắc nhở" sẽ bị đánh lỗi ngay lập tức!'
      },
      bomb: {
        id: 'bomb_fake_capa',
        title: {
          ja: '「気をつける」だけの薄っぺらいCAPA報告書を出した件',
          en: 'Submitting a hollow "be more careful" CAPA report',
          vi: 'Nộp báo cáo CAPA đối phó kiểu "nhắc nhở chú ý hơn"'
        },
        endingId: 'bomb_record',
        delay: 4,
        damage: { quality: -30, delivery: -12 }
      }
    }
  },

  // --- ユル井（後輩） ---
  {
    id: 'yurui_floor_drop',
    char: 'yurui',
    location: 'cleanroom',
    tag: { ja: '異物・汚染', en: 'Dropped Part', vi: 'Rơi sàn / Dị vật' },
    text: {
      ja: '「あ〜工場長！さっき医療用コネクタを床に落としちゃったんすけど、床めっちゃ綺麗だったしフッて息かけて拭いたんで、良品箱に戻していいっすよね？」',
      en: '"Uh, boss! I dropped a medical connector on the floor, but the floor looked super clean and I blew the dust off! Cool to toss it back in the good box?"',
      vi: '"À quản đốc ơi! Em lỡ làm rơi đầu nối y tế xuống sàn, mà sàn sạch lắm, em thổi phù cái rồi—cho lại vào thùng hàng đạt nhé?"'
    },
    clause: '7.5.2',
    left: {
      label: { ja: '即NG！赤箱（不適合）へ！', en: 'Hard NO! Red NG bin!', vi: 'KHÔNG! Bỏ thùng đỏ ngay!' },
      delta: { quality: 12, delivery: -2, profit: -4, morale: 4 },
      result: {
        ja: '「えっ、フッてしたのにダメなんすか！？…あ、唾液とか菌がつくのか！なるほどっす！」ユル井がまた1つ賢くなった！',
        en: '"Wait, blowing on it makes it WORSE?! Oh—saliva and bacteria! Got it!" Yurui leveled up!',
        vi: '"Hả, thổi vào lại bẩn hơn á?! À nước bọt với vi khuẩn! Em hiểu rồi!" Yurui thông minh thêm 1 bậc!'
      },
      tip: {
        ja: '床に落ちた医療機器パーツは理由を問わず即不適合隔離！息を吹きかけるのも汚染源！',
        en: 'Any medical part touching the floor goes straight to quarantine—and blowing on it adds microbes!',
        vi: 'Linh kiện y tế rơi xuống sàn phải loại bỏ ngay lập tức—thổi miệng vào càng gây nhiễm khuẩn!'
      }
    },
    right: {
      label: { ja: '綺麗なら戻しちゃっていいよ', en: 'If it looks clean, fine', vi: 'Sạch thì cứ bỏ lại đi' },
      delta: { quality: -15, delivery: 4, profit: 4, morale: 4 },
      result: {
        ja: 'ユル井「わーい、ラッキーっす！」……だが床の微細な油汚れと髪の毛がバッチリ付着したまま滅菌工程へ送られてしまった！',
        en: '"Yay, lucky!" ...Invisible floor oil and a stray hair hitchhiked straight into packaging!',
        vi: '"May quá!" ...Nhưng vết dầu mờ dưới sàn và sợi tóc đã bám chặt theo vào túi đóng gói!'
      },
      tip: {
        ja: '「見た目が綺麗」は医療機器の清潔さの根拠にならない！',
        en: '"Looks clean to the naked eye" means nothing for medical cleanliness!',
        vi: '"Nhìn bằng mắt thấy sạch" không có giá trị gì với độ sạch thiết bị y tế!'
      },
      bomb: {
        id: 'bomb_floor_drop',
        title: {
          ja: '床に落としてフッと吹いた部品を良品に戻した件',
          en: 'Blowing on a floor-dropped connector and putting it back',
          vi: 'Thổi phù linh kiện rơi sàn rồi bỏ lại vào thùng hàng đạt'
        },
        endingId: 'bomb_clean',
        delay: 3,
        damage: { quality: -35, profit: -15 }
      }
    }
  },
  {
    id: 'yurui_correction_fluid',
    char: 'yurui',
    location: 'office',
    tag: { ja: '記録の訂正', en: 'Log Correction', vi: 'Sửa sai hồ sơ' },
    text: {
      ja: '「製造記録のロット番号、うっかり書き間違えちゃったんすけど、俺きれいに修正液で白く塗りつぶして書き直しておいていいっすか？見た目がスッキリするんで！」',
      en: '"Oops, wrote the wrong lot number on the DHR! Can I neatly cover it with white-out correction fluid and rewrite it? It\'ll look super tidy!"',
      vi: '"Á, em ghi nhầm số lô trên hồ sơ sản xuất! Để em lấy bút xóa bôi trắng tinh rồi viết lại cho đẹp nhé?"'
    },
    clause: '4.2.5',
    left: {
      label: { ja: '絶対NG！二重線＋サインだ！', en: 'NO! Strike-through + sign!', vi: 'Cấm! Gạch ngang + ký tên!' },
      delta: { quality: 12, delivery: -2, profit: 0, morale: 4 },
      result: {
        ja: '「えっ、わざと汚く残すんすか？…あ、改ざんしてない証拠になるのか！すげー！」ユル井は修正液をそっと引き出しにしまった。',
        en: '"Wait, keep the mistake visible?! Oh—to prove it\'s not falsification! Cool!" Yurui put the white-out away.',
        vi: '"Ơ, cố tình để lộ chỗ sai á?! À để chứng minh không giả mạo! Hay phết!" Yurui cất ngay cây bút xóa.'
      },
      tip: {
        ja: '記録の訂正は「元の文字が読める二重線＋訂正印(サイン)＋日付」。修正液・鉛筆は厳禁！',
        en: 'Correct errors with a single/double line leaving original text readable + initials + date. Never white-out!',
        vi: 'Sửa hồ sơ phải gạch ngang vẫn đọc được chữ cũ + ký tên + ghi ngày. Cấm tuyệt đối bút xóa & bút chì!'
      }
    },
    right: {
      label: { ja: '綺麗に直してくれるならOK', en: 'Sure, make it neat', vi: 'Sửa cho đẹp thì ok' },
      delta: { quality: -14, delivery: 4, profit: 0, morale: 6 },
      result: {
        ja: 'ユル井「バッチリ真っ白に消しました〜！」……その真っ白な修正液の跡、審査員が見たら一発で「データ改ざん」認定だ！',
        en: '"All snowy white and clean!" ...To any auditor, white-out on a DHR screams DATA FALSIFICATION!',
        vi: '"Trắng tinh không tì vết luôn!" ...Trong mắt chuyên gia đánh giá, vết bút xóa là bằng chứng GIẢ MẠO DỮ LIỆU!'
      },
      tip: {
        ja: '修正液で元のデータを消すと、意図的な改ざんと区別がつかなくなる！',
        en: 'Obscuring original entries makes honest typos indistinguishable from fraud!',
        vi: 'Che mất số liệu gốc khiến không thể phân biệt lỗi ghi nhầm với hành vi gian lận!'
      },
      bomb: {
        id: 'bomb_whiteout',
        title: {
          ja: '製造記録を修正液で真っ白に消した件',
          en: 'Using white-out correction fluid on manufacturing records',
          vi: 'Dùng bút xóa bôi trắng hồ sơ sản xuất'
        },
        endingId: 'bomb_record',
        delay: 3,
        damage: { quality: -36, morale: -8 }
      }
    }
  },
  {
    id: 'yurui_regrind_mix',
    char: 'yurui',
    location: 'molding',
    tag: { ja: '粉砕材混入', en: 'Regrind Mix', vi: 'Trộn nhựa xay' },
    text: {
      ja: '「成形のときに出るランナー（端材）、捨てるのもったいないっすよね！昨日出たやつ粉砕して、今日の医療用バージン材に2割くらい混ぜちゃっていいっすか？」',
      en: '"Tossing all these plastic runners seems so wasteful! Can I grind up yesterday\'s runners and mix 20% into today\'s virgin medical resin?"',
      vi: '"Cuống nhựa (runner) bỏ đi phí quá anh ơi! Em xay cuống nhựa hôm qua trộn 20% vào hạt nhựa nguyên sinh y tế hôm nay nhé?"'
    },
    clause: '7.5.9',
    left: {
      label: { ja: '絶対ダメ！バージン材のみ！', en: 'NO! Virgin resin only!', vi: 'Cấm! Chỉ dùng nhựa nguyên sinh!' },
      delta: { quality: 12, delivery: 0, profit: -6, morale: 2 },
      result: {
        ja: '「エコじゃないっすね〜…あ、熱劣化とロット追跡ができなくなるからか！」材料のトレーサビリティと物性を守った！',
        en: '"Not very eco~ ...Oh, thermal degradation and broken lot traceability!" You protected material integrity!',
        vi: '"Không xanh lắm nhỉ~ ...À vì suy giảm cơ tính và mất truy xuất lô!" Bạn đã bảo vệ chuẩn vật liệu!'
      },
      tip: {
        ja: '医療機器成形では原則バージン材のみ。無断リグラインドは物性劣化＆ロット崩壊！',
        en: 'Medical molding generally requires 100% virgin resin—unauthorized regrind degrades strength and breaks lot tracking!',
        vi: 'Ép nhựa y tế thường bắt buộc 100% nhựa nguyên sinh—trộn nhựa xay tự ý làm giảm độ bền và hỏng truy xuất!'
      }
    },
    right: {
      label: { ja: 'エコで節約になるしOK！', en: 'Eco & cheap—go ahead!', vi: 'Tiết kiệm lại xanh, trộn đi!' },
      delta: { quality: -16, delivery: 4, profit: 12, morale: 6 },
      result: {
        ja: 'ユル井「SDGsっすね〜！」とドヤ顔でホッパーへ投入。……しかし昨日の別ロットが混ざり、トレーサビリティが完全に破壊された！',
        en: '"So sustainable!" Yurui dumped it in the hopper. ...Yesterday\'s lot mixed with today\'s, obliterating traceability!',
        vi: '"Bảo vệ môi trường quá!" Yurui đổ thẳng vào phễu máy. ...Lô hôm qua trộn lẫn hôm nay, phá hủy hoàn toàn truy xuất!'
      },
      tip: {
        ja: '別ロットの粉砕材を混ぜた瞬間、どこまでが不良か追跡不能になる！',
        en: 'The second you mix regrind from another lot, recall scoping becomes impossible!',
        vi: 'Ngay khi trộn nhựa xay khác lô, bạn không thể khoanh vùng lô lỗi được nữa!'
      },
      bomb: {
        id: 'bomb_regrind',
        title: {
          ja: '昨日の端材を粉砕して医療用バージン材に混ぜた件',
          en: 'Mixing yesterday\'s ground runners into virgin medical resin',
          vi: 'Xay cuống nhựa hôm qua trộn vào hạt nhựa y tế nguyên sinh'
        },
        endingId: 'bomb_traceability',
        delay: 4,
        damage: { quality: -38, profit: -18 }
      }
    }
  },
  {
    id: 'yurui_cal_sticker',
    char: 'yurui',
    location: 'warehouse',
    tag: { ja: '校正ラベル', en: 'Cal Sticker', vi: 'Tem hiệu chuẩn' },
    text: {
      ja: '「あ〜工場長、このデジタルノギスに貼ってあった『校正期限』のシール、端っこがペラペラして邪魔だったんで剥がして捨てちゃいました！このまま使っていいっすよね？」',
      en: '"Hey boss, the calibration due-date sticker on this digital caliper was peeling and annoying, so I peeled it off and tossed it! Still okay to use, right?"',
      vi: '"Quản đốc ơi, cái tem hạn hiệu chuẩn trên thước cặp điện tử bị bong góc vướng tay quá nên em bóc vứt rồi! Cứ dùng tiếp được nhỉ?"'
    },
    clause: '7.6',
    left: {
      label: { ja: '使用禁止！校正状況を確認！', en: 'Quarantine & verify cal!', vi: 'Cấm dùng! Kiểm tra sổ hiệu chuẩn!' },
      delta: { quality: 10, delivery: -5, profit: -2, morale: 2 },
      result: {
        ja: '即座にノギスを隔離し、台帳と照合して再ラベル発行！ユル井「あのシールそんなに偉かったんすね…すんません！」',
        en: 'You immediately quarantined the caliper, verified the master log, and re-labeled it! "Whoa, that sticker is a VIP..."',
        vi: 'Cách ly thước cặp ngay, đối chiếu sổ gốc rồi cấp lại tem! "Hóa ra cái tem đó quyền lực vậy à... em xin lỗi!"'
      },
      tip: {
        ja: '測定器は「校正状態が一目で分かる識別」が必須。ラベルのない測定器は使用禁止！',
        en: 'Calibration status must be identifiable at a glance (7.6). Never use an unlabeled gauge!',
        vi: 'Thiết bị đo bắt buộc phải nhận diện được trạng thái hiệu chuẩn (7.6). Không tem = cấm dùng!'
      }
    },
    right: {
      label: { ja: 'まあ測れるしそのまま使え', en: 'It still measures, use it', vi: 'Đo được thì cứ dùng đi' },
      delta: { quality: -12, delivery: 6, profit: 2, morale: 4 },
      result: {
        ja: 'ラベルなしのノギスが現場に出回り、実は去年で期限切れだった個体で全ロットを検査してしまった！',
        en: 'The unlabeled caliper circulated on the floor—and turned out to be expired since last year!',
        vi: 'Cây thước mất tem xoay vòng khắp xưởng—hóa ra nó đã hết hạn hiệu chuẩn từ năm ngoái!'
      },
      tip: {
        ja: '校正識別がないと、期限切れ測定器の誤使用を絶対に防げない！',
        en: 'Without calibration labels, expired instruments will inevitably slip into inspection!',
        vi: 'Không có tem nhận diện, chắc chắn sẽ dùng nhầm thiết bị hết hạn!'
      },
      bomb: {
        id: 'bomb_cal_sticker',
        title: {
          ja: '校正シールを剥がしたノギスを使い続けた件',
          en: 'Continuing to use a caliper after peeling off its calibration sticker',
          vi: 'Tiếp tục dùng thước cặp đã bị bóc mất tem hiệu chuẩn'
        },
        endingId: 'bomb_calibration',
        delay: 3,
        damage: { quality: -32, delivery: -8 }
      }
    }
  },
  {
    id: 'yurui_red_box_full',
    char: 'yurui',
    location: 'warehouse',
    tag: { ja: '不適合隔離', en: 'NG Segregation', vi: 'Cách ly hàng lỗi' },
    text: {
      ja: '「不良品を入れる『赤箱』がいっぱいになっちゃったんすよ〜。とりあえず隣の白い良品箱の横に、メモ貼らずに仮置きしておいていいっすか？」',
      en: '"The red NG bin is totally full~ Mind if I temporarily stack the rejects right next to the white good-product bin without a label?"',
      vi: '"Thùng đỏ đựng hàng lỗi đầy mất rồi anh ơi~ Cho em để tạm hàng lỗi ngay cạnh thùng trắng đựng hàng đạt mà khỏi dán nhãn nhé?"'
    },
    clause: '8.3',
    left: {
      label: { ja: 'ダメ！識別して隔離エリアへ', en: 'NO! Label & segregate!', vi: 'Cấm! Dán nhãn & đưa khu cách ly!' },
      delta: { quality: 10, delivery: -4, profit: 0, morale: 2 },
      result: {
        ja: '予備の赤箱と「不適合品・使用禁止」の識別札を貼って隔離エリアへ移動！混入ミスを未然にシャットアウト！',
        en: 'You grabbed a spare red bin, slapped a HOLD/NG tag on it, and moved it to quarantine! Zero mix-up risk!',
        vi: 'Lấy thùng đỏ dự phòng, dán thẻ "HÀNG LỖI - CẤM DÙNG" và chuyển vào khu cách ly! Chặn đứng nguy cơ lẫn hàng!'
      },
      tip: {
        ja: '不適合品の誤出荷原因No.1は「識別なしの仮置き」！必ず赤札・隔離を徹底。',
        en: '#1 cause of shipping NG parts: unlabeled "temporary" piles! Always tag and segregate!',
        vi: 'Nguyên nhân số 1 gây xuất nhầm hàng lỗi là "để tạm không nhãn"! Luôn dán thẻ đỏ & cách ly!'
      }
    },
    right: {
      label: { ja: '今日だけなら横に置いていいよ', en: 'Just for today, fine', vi: 'Hôm nay thôi thì để tạm đi' },
      delta: { quality: -12, delivery: 6, profit: 0, morale: 6 },
      result: {
        ja: '……30分後、事情を知らない夜勤スタッフが「おっ、良品だ！」とそのまま梱包ラインへ流してしまった！',
        en: '...30 minutes later, the night shift saw the unlabeled parts, thought "Oh, good parts!", and packed them for shipment!',
        vi: '...30 phút sau, công nhân ca đêm không biết gì tưởng hàng đạt nên mang đi đóng gói xuất luôn!'
      },
      tip: {
        ja: '「自分だけは分かってる」は工場で一番危険なフラグ！',
        en: '"I\'ll remember it\'s NG" is the most dangerous sentence on any shop floor!',
        vi: '"Mình tự nhớ là được" là câu nói nguy hiểm nhất trong mọi nhà máy!'
      },
      bomb: {
        id: 'bomb_red_box',
        title: {
          ja: '識別なしで仮置きした不良品が良品に混入した件',
          en: 'Unlabeled temporary NG parts getting packed as good product',
          vi: 'Hàng lỗi để tạm không nhãn bị ca đêm đóng gói nhầm thành hàng đạt'
        },
        endingId: 'bomb_traceability',
        delay: 3,
        damage: { quality: -34, delivery: -10 }
      }
    }
  },
  {
    id: 'yurui_tablet_app',
    char: 'yurui',
    location: 'office',
    tag: { ja: '★IT神提案', en: '★Tech Genius', vi: '★Ý Tưởng Số Hóa Đỉnh' },
    text: {
      ja: '「工場長！紙のロット記録ミス多くてダルいんで、タブレットでバーコード読むだけで材料ロットと成形条件を自動照合するアプリ作っちゃいました！検証して導入していいっすか？」',
      en: '"Boss! Paper lot logs are super error-prone, so I coded a tablet barcode app that auto-verifies resin lot + mold settings with audit trails! Can we validate and deploy it?"',
      vi: '"Quản đốc ơi! Ghi giấy hay nhầm quá nên em tự viết app quét mã vạch trên tablet tự đối chiếu lô nhựa + thông số máy kèm lịch sử chỉnh sửa! Cho thẩm định rồi áp dụng nhé?"'
    },
    clause: '4.2.5',
    left: {
      label: { ja: 'どうせ遊んでるだけだろ却下', en: 'Stop playing—reject!', vi: 'Lại bày trò nghịch à, hủy!' },
      delta: { quality: -4, delivery: -6, profit: 0, morale: -14 },
      result: {
        ja: 'ユル井「ええ〜！ちゃんとアクセス権限と変更履歴（監査証跡）も組んだのに〜！」と激しく凹んだ。才能を潰してしまった…。',
        en: '"Whaat?! I even built user permissions and audit trails!" Yurui looked crushed. You wasted serious talent...',
        vi: '"Ơ kìa! Em làm hẳn phân quyền người dùng với dấu vết kiểm toán mà!" Yurui hụt hẫng. Bạn đã bỏ phí nhân tài...'
      },
      tip: {
        ja: 'ユル井のITスキルはガチ！ソフトウェア検証（CSV）を条件に採用すれば最強の武器！',
        en: 'Yurui\'s IT skills are legit! Approve with Computer Software Validation (CSV) for a massive upgrade!',
        vi: 'Trình IT của Yurui là thật! Duyệt kèm Thẩm định phần mềm (CSV) sẽ thành vũ khí cực mạnh!'
      }
    },
    right: {
      label: { ja: 'すげぇ！検証して導入しよう！', en: 'Genius! Validate & launch!', vi: 'Đỉnh quá! Thẩm định & dùng ngay!' },
      delta: { quality: 18, delivery: 12, profit: 6, morale: 16 },
      result: {
        ja: 'ソフトウェアのバリデーション（CSV）もバッチリ通して導入！入力ミスがゼロになり、ゲンさんも「こいつ天才かよ！」と大絶賛！',
        en: 'You passed software validation (CSV) and rolled it out! Typo errors dropped to ZERO, and even Gen called Yurui a genius!',
        vi: 'Hoàn tất thẩm định phần mềm (CSV) và đưa vào sử dụng! Lỗi ghi chép về 0, anh Gen cũng khen Yurui thiên tài!'
      },
      tip: {
        ja: 'デジタル化＋ソフトウェアバリデーションは、現代ISO 13485の最強トレンド！',
        en: 'Digital logs + software validation (4.1.6) is the ultimate modern ISO 13485 superpower!',
        vi: 'Số hóa hồ sơ + thẩm định phần mềm (4.1.6) là xu hướng đỉnh cao của ISO 13485 hiện đại!'
      }
    }
  },
  {
    id: 'yurui_cap_hair',
    char: 'yurui',
    location: 'cleanroom',
    tag: { ja: 'クリーンルーム', en: 'Cleanroom', vi: 'Phòng sạch' },
    text: {
      ja: '「いや〜、防塵帽を深くかぶると前髪がペチャンコになっちゃうんですよね〜。ちょっとおでこ出して髪の毛見えてるくらいならセーフっすよね？」',
      en: '"Ugh, pulling the cleanroom cap all the way down flattens my bangs~ Leaving a tiny bit of hair peeking out in front is totally fine, right?"',
      vi: '"Hic, đội mũ phòng sạch kín quá bị xẹp hết tóc mái đẹp trai của em~ Để hở chút tóc mái phía trước chắc không sao đâu nhỉ?"'
    },
    clause: '7.5.2',
    left: {
      label: { ja: 'アウト！前髪全部しまえ！', en: 'OUT! Tuck ALL hair in!', vi: 'KHÔNG! Nhét hết tóc vào!' },
      delta: { quality: 10, delivery: 0, profit: 0, morale: -4 },
      result: {
        ja: 'ユル井「うぅ、俺のイケメン前髪が〜！」と言いつつネット＆帽子を完璧に装着。毛髪混入リスクをゼロにした！',
        en: '"Nooo, my handsome bangs!" Yurui sighed, but tucked every hair cleanly under his net & cap!',
        vi: '"Hu hu, mái tóc đẹp trai của em!" Yurui mếu máo nhưng vẫn nhét kín tóc vào mũ. Chặn đứng nguy cơ rơi tóc!'
      },
      tip: {
        ja: 'クリーンルームの毛髪1本は重大異物クレーム！前髪・もみあげ・襟足まで完全収納！',
        en: 'A single stray hair causes a major medical complaint! Tuck bangs, sideburns, and neck hair completely!',
        vi: 'Chỉ 1 sợi tóc cũng gây khiếu nại dị vật nghiêm trọng! Phải che kín tóc mái, tóc mai và gáy!'
      }
    },
    right: {
      label: { ja: 'まあ少しならカッコつけろ', en: 'A little bit is fine', vi: 'Hở tí cho đẹp trai cũng được' },
      delta: { quality: -12, delivery: 0, profit: 0, morale: 8 },
      result: {
        ja: 'ユル井「工場長わかってる〜！」とニッコリ。……しかし検査中にサラサラの前髪が1本、製品袋の中へダイブした！',
        en: '"You get me, boss!" ...Minutes later, one silky strand dove straight into a sterile bag!',
        vi: '"Quản đốc tâm lý ghê!" ...Ngay lúc kiểm hàng, 1 sợi tóc mái bay thẳng vào túi đựng sản phẩm!'
      },
      tip: {
        ja: '毛髪混入は最も多くて最も言い訳が効かない汚染トラブル！',
        en: 'Hair contamination is the most common—and most indefensible—cleanroom failure!',
        vi: 'Lẫn tóc là lỗi nhiễm bẩn phổ biến nhất và không bao giờ bào chữa được!'
      },
      bomb: {
        id: 'bomb_hair',
        title: {
          ja: 'ユル井のイケメン前髪が製品袋に混入した件',
          en: 'Yurui\'s stray hair diving into a medical product bag',
          vi: 'Sợi tóc mái của Yurui rơi vào túi đóng gói sản phẩm y tế'
        },
        endingId: 'bomb_clean',
        delay: 3,
        damage: { quality: -32, profit: -12 }
      }
    }
  },
  {
    id: 'yurui_label_hero',
    char: 'yurui',
    location: 'warehouse',
    tag: { ja: '★素直な成長', en: '★Rookie Growth', vi: '★Hậu Bối Trưởng Thành' },
    text: {
      ja: '「こないだ教えてもらったトレーサビリティ、意味わかったら超スッキリしました！全材料棚にロット番号と有効期限の色分けカード作ったんで、貼り替えていいっすか？」',
      en: '"Once you explained WHY traceability matters, it clicked! I made color-coded lot & expiry cards for every resin rack—can I put them up?"',
      vi: '"Hôm bữa nghe anh giải thích ý nghĩa truy xuất nguồn gốc, em thông suốt luôn! Em làm thẻ phân màu số lô & hạn dùng cho toàn bộ kệ nhựa rồi, cho em dán lên nhé?"'
    },
    clause: '7.5.9',
    left: {
      label: { ja: '余計なことしなくていい', en: 'Don\'t bother, leave it', vi: 'Khỏi vẽ chuyện, để yên đi' },
      delta: { quality: -6, delivery: 0, profit: 0, morale: -14 },
      result: {
        ja: 'ユル井「え〜、せっかくやる気出したのに〜…じゃあもう定時で帰りますね」と元の無気力モードに戻ってしまった！',
        en: '"Aww, I was actually motivated for once... guess I\'ll clock out on the dot." Back to slacker mode!',
        vi: '"Ơ, hiếm khi em có hứng làm việc mà... thôi em về đúng giờ đây." Lại quay về chế độ lười biếng!'
      },
      tip: {
        ja: '理由を理解した若手のやる気は全力で伸ばすべし！',
        en: 'When a junior finally understands "why" and takes initiative, back them 100%!',
        vi: 'Khi nhân viên trẻ hiểu lý do và chủ động cải tiến, hãy ủng hộ hết mình!'
      }
    },
    right: {
      label: { ja: 'めちゃくちゃ助かる！頼む！', en: 'Huge help! Go for it!', vi: 'Quá tuyệt vời! Làm ngay đi!' },
      delta: { quality: 16, delivery: 10, profit: 4, morale: 16 },
      result: {
        ja: '材料倉庫が見違えるほどスッキリ！先入れ先出し（FIFO）も完璧になり、誰でも一目で有効期限が分かる神倉庫になった！',
        en: 'The resin warehouse transformed! FIFO and expiry checks became effortless at a single glance!',
        vi: 'Kho nguyên liệu gọn gàng hẳn! Nhập trước xuất trước (FIFO) và hạn sử dụng nhìn phát biết ngay!'
      },
      tip: {
        ja: '「なぜ必要か」が腹落ちすると、現場の識別管理は一気にレベルアップする！',
        en: 'Once staff truly grasp "why", visual identification & traceability level up overnight!',
        vi: 'Khi nhân viên hiểu rõ "tại sao cần làm", quản lý nhận diện tại xưởng sẽ lên một tầm cao mới!'
      }
    }
  },

  // --- ISO 13485の「キモ」直撃エピソード6本 ---
  {
    id: 'core_obsolete_drawing',
    char: 'gen',
    location: 'molding',
    tag: { ja: '文書管理・旧版', en: 'Obsolete Drawing', vi: 'Bản vẽ cũ hết hạn' },
    text: {
      ja: '「最新版の図面？字がちっちゃくて見づれぇんだよ！俺の手書きメモがびっしり書いてある『去年の古い図面』の方が使いやすいから、こっち見ながら成形していいよな？」',
      en: '"The latest revision drawing? Font\'s way too tiny! My old drawing from last year has all my handwritten notes on it—way easier to read. Cool if I keep using that one?"',
      vi: '"Bản vẽ phiên bản mới nhất á? Chữ nhỏ khó nhìn quá! Bản vẽ cũ năm ngoái có đầy ghi chú viết tay của tôi dễ đọc hơn nhiều—dùng bản cũ đó ép nhé?"'
    },
    clause: '4.2.4',
    left: {
      label: { ja: '即回収！最新版のみ使用！', en: 'Confiscate! Latest rev only!', vi: 'Thu hồi ngay! Chỉ dùng bản mới!' },
      delta: { quality: 12, delivery: -3, profit: 0, morale: -6 },
      result: {
        ja: '古い図面にデカく「廃止」スタンプを押して回収！最新の改訂版（公差変更済み）に差し替えたことで、設計変更前の不良ロット量産を食い止めた！',
        en: 'You stamped "OBSOLETE" on the old sheet and swapped in the latest revision—stopping you from mass-producing parts with outdated tolerances!',
        vi: 'Đóng dấu "HỦY BỎ" lên bản cũ và thay bằng bản mới nhất đã cập nhật dung sai—chặn đứng nguy cơ sản xuất hàng loạt theo thiết kế cũ!'
      },
      tip: {
        ja: '文書管理（4.2.4）：現場には承認済みの最新版だけを配置！旧版の放置・使用は審査でも一発アウト！',
        en: 'Document Control (4.2.4): Only approved latest revisions belong on the floor—remove obsolete copies immediately!',
        vi: 'Kiểm soát tài liệu (4.2.4): Chỉ đặt bản mới nhất đã duyệt tại xưởng—thu hồi bản cũ ngay lập tức!'
      }
    },
    right: {
      label: { ja: '見やすいなら古い図面でいいよ', en: 'Use the old one if easier', vi: 'Dễ nhìn thì cứ dùng bản cũ' },
      delta: { quality: -14, delivery: 6, profit: 2, morale: 8 },
      result: {
        ja: 'ゲンさん「やっぱこれが一番だな！」……だが先月の設計変更で肉厚の規格が変わっていたことに誰も気づかず、旧仕様のまま5,000個を成形してしまった！',
        en: '"Nothing beats my trusty old sheet!" ...Nobody realized wall thickness changed last month—5,000 obsolete parts molded!',
        vi: '"Vẫn là bản cũ quen tay nhất!" ...Không ai biết tháng trước đã đổi độ dày thành nhựa—ép liền 5.000 cái sai quy cách!'
      },
      tip: {
        ja: '※「慣れている古い図面・手順書」の使い回しは、医療機器工場で最も多い設計逸脱の原因！',
        en: '* Using familiar obsolete drawings/SOPs is one of the top causes of nonconforming medical lots!',
        vi: '* Quen tay dùng bản vẽ/SOP cũ là nguyên nhân hàng đầu gây sản xuất hàng sai thiết kế!'
      },
      bomb: {
        id: 'bomb_obsolete_drawing',
        title: {
          ja: '去年の旧版図面を使い続けて設計変更前の規格で量産した件',
          en: 'Mass-producing parts using an obsolete drawing from last year',
          vi: 'Dùng bản vẽ cũ từ năm ngoái khiến sản xuất hàng loạt sai thiết kế mới'
        },
        endingId: 'bomb_validation',
        delay: 4,
        damage: { quality: -35, profit: -18 }
      }
    }
  },
  {
    id: 'core_mold_gate_tweak',
    char: 'gen',
    location: 'molding',
    tag: { ja: '無断の金型改造', en: 'Mold Modification', vi: 'Tự ý sửa khuôn' },
    text: {
      ja: '「おっ工場長、いいニュースだぜ！樹脂の流れが少し渋かったから、良かれと思って俺が金型のゲートを0.3mm削って広げといたよ！品質が良くなったんだから客先連絡も再テストもいらねぇよな？」',
      en: '"Good news, boss! Resin flow felt tight, so I did you a favor and ground the mold gate 0.3mm wider! Since it\'s an IMPROVEMENT, we don\'t need client notice or re-validation, right?"',
      vi: '"Tin vui quản đốc ơi! Nhựa chảy hơi gắt nên tôi tiện tay mài rộng cổng phun khuôn thêm 0.3mm cho đẹp hơn rồi! Cải tiến tốt lên thì khỏi cần báo khách hay thẩm định lại nhé?"'
    },
    clause: '7.5.6',
    left: {
      label: { ja: '待った！改善でも変更管理＆再検証！', en: 'HOLD! Change control & re-PQ!', vi: 'DỪNG! Phải quản lý thay đổi & thẩm định lại!' },
      delta: { quality: 14, delivery: -10, profit: -6, morale: -6 },
      result: {
        ja: 'ゲンさん「えっ、良くなったのに怒られんの！？」とビックリ。だが医療機器では「良くなる変更」でも客先への事前通知・影響評価・再バリデーションが絶対ルールだ！',
        en: '"Wait, I\'m in trouble for making it BETTER?!" Yes—in medical devices, even "improvements" require change control, customer notice, and re-validation!',
        vi: '"Hả, làm tốt hơn cũng bị nhắc á?!" Đúng—trong thiết bị y tế, ngay cả "cải tiến" cũng bắt buộc quản lý thay đổi, báo khách và thẩm định lại!'
      },
      tip: {
        ja: '変更管理のキモ：「良くなる変更」でも勝手に金型を削るのはNG！ゲート変更は収縮率・残留応力・滅菌耐性を変える！',
        en: 'Key rule of Change Control: Even "improvements" to a mold gate alter shrinkage, stress & sterilization behavior—never do silent changes!',
        vi: 'Cốt lõi quản lý thay đổi: Sửa cổng khuôn dù "tốt hơn" vẫn đổi độ co ngót & ứng suất—cấm thay đổi âm thầm!'
      }
    },
    right: {
      label: { ja: '品質良くなったなら報告なしでOK', en: 'If it\'s better, skip the paperwork', vi: 'Đẹp hơn rồi thì khỏi cần báo cáo' },
      delta: { quality: -14, delivery: 10, profit: 6, morale: 10 },
      result: {
        ja: 'ゲンさん「だろ？腕の見せ所よ！」とニヤリ。……だがゲート跡（ゲート残り）の形状が微妙に変わり、客先の自動組立ラインで全部詰まる大惨事に！',
        en: '"Right? Pure skill!" ...The slightly larger gate vestige jammed the customer\'s automated medical assembly line!',
        vi: '"Đúng không, tay nghề tôi mà!" ...Nhưng vết cắt cổng phun to hơn xíu làm kẹt toàn bộ dây chuyền lắp ráp tự động của khách!'
      },
      tip: {
        ja: '※「サイレントチェンジ（無断変更）」は医療機器メーカーから最も嫌われ、即取引停止になる禁じ手！',
        en: '* "Silent changes" without notification are the #1 sin for medical device OEMs—instant supplier ban!',
        vi: '* "Thay đổi âm thầm" không báo trước là điều cấm kỵ số 1 với các hãng y tế—bị loại khỏi danh sách NCC ngay!'
      },
      bomb: {
        id: 'bomb_silent_mold',
        title: {
          ja: '良かれと思って無断で金型ゲートを削った（サイレントチェンジ）件',
          en: 'Silent change: grinding the mold gate 0.3mm wider without notice or re-validation',
          vi: 'Thay đổi âm thầm: tự ý mài rộng cổng khuôn 0.3mm không báo khách và không thẩm định lại'
        },
        endingId: 'bomb_validation',
        delay: 4,
        damage: { quality: -36, profit: -20 }
      }
    }
  },
  {
    id: 'core_hide_complaint',
    char: 'charada',
    location: 'sales',
    tag: { ja: '苦情揉み消し', en: 'Hidden Complaint', vi: 'Giấu khiếu nại' },
    text: {
      ja: '「工場長、ヒミツのファインプレーっす！病院から『コネクタが1個だけ割れてた』って連絡きたんすけど、たった1個だし、俺がこっそり良品1個送って丸く収めといたっす☆ 苦情報告書とか書かなくていいっすよね？」',
      en: '"Boss, secret pro move! A hospital said ONE connector arrived cracked—just 1 piece! So I quietly mailed a free replacement to smooth it over. We can skip that annoying complaint log, right?"',
      vi: '"Quản đốc ơi, em vừa xử lý cực khéo! Bệnh viện báo có ĐÚNG 1 cái đầu nối bị nứt—em lén gửi bù 1 cái mới cho êm chuyện rồi! Khỏi cần lập hồ sơ khiếu nại phiền phức nhé?"'
    },
    clause: '8.2.2',
    left: {
      label: { ja: '絶対ダメ！1個でも苦情記録＆調査！', en: 'NO! Log & investigate even 1 pc!', vi: 'Cấm! Dù 1 cái cũng ghi & điều tra!' },
      delta: { quality: 15, delivery: -4, profit: -4, morale: 2 },
      result: {
        ja: '直ちに苦情受付票を起票し、該当ロットの保管サンプルを調査！すると同ロット全体にクラックの兆候を発見し、大事故になる前に自主回収で患者を守った！',
        en: 'You logged the complaint immediately and checked retain samples—uncovering a hidden crack risk across the whole lot before any patient was hurt!',
        vi: 'Lập phiếu khiếu nại và kiểm tra mẫu lưu ngay lập tức—phát hiện nguy cơ nứt ngầm ở cả lô hàng và chặn kịp trước khi hại bệnh nhân!'
      },
      tip: {
        ja: '苦情処理（8.2.2）：医療機器では「たった1個の苦情」が重大事故・リコール・規制当局報告の最初のアラート！',
        en: 'Complaint Handling (8.2.2): Even ONE complaint can be the early warning sign of a systemic safety recall or regulatory report!',
        vi: 'Xử lý khiếu nại (8.2.2): Dù chỉ 1 khiếu nại cũng có thể là dấu hiệu đầu tiên của lỗi hệ thống cần thu hồi hoặc báo cáo cơ quan quản lý!'
      }
    },
    right: {
      label: { ja: '1個だけだし内密に済ませておこう', en: 'Just 1 piece—keep it quiet', vi: 'Chỉ 1 cái thôi, cho chìm xuồng đi' },
      delta: { quality: -16, delivery: 6, profit: 6, morale: 4 },
      result: {
        ja: 'チャラ田「いや〜俺の機転サイコーっすね！」……だが翌週、同じロットの製品が別の病院の手術中に破損！「苦情隠蔽」として大ニュースになった！',
        en: '"My quick thinking rules!" ...Next week, another part from the same lot snapped during surgery—turning into a massive complaint cover-up scandal!',
        vi: '"Em nhanh trí quá đỉnh!" ...Tuần sau, linh kiện cùng lô bị gãy ngay trong ca mổ ở bệnh viện khác—bùng nổ bê bối che giấu khiếu nại!'
      },
      tip: {
        ja: '※苦情の記録漏れ・隠蔽は、ISO 13485だけでなく各国の薬機法・FDA査察でも最も重い違反！',
        en: '* Hiding complaints isn\'t just an ISO 13485 failure—it\'s a severe legal/regulatory violation!',
        vi: '* Giấu giếm khiếu nại không chỉ vi phạm ISO 13485 mà còn vi phạm pháp luật y tế nghiêm trọng!'
      },
      bomb: {
        id: 'bomb_hide_complaint',
        title: {
          ja: '病院からの破損クレーム1件を苦情記録せず内密に交換して揉み消した件',
          en: 'Quietly swapping a cracked hospital part without logging a formal complaint',
          vi: 'Lén đổi 1 sản phẩm nứt cho bệnh viện mà không lập hồ sơ khiếu nại & điều tra'
        },
        endingId: 'bomb_record',
        delay: 3,
        damage: { quality: -40, profit: -20 }
      }
    }
  },
  {
    id: 'core_excel_validation',
    char: 'yurui',
    location: 'office',
    tag: { ja: 'Excel検証(CSV)', en: 'Excel Validation', vi: 'Thẩm định Excel' },
    text: {
      ja: '「工場長、見てください！ノギスの測定値を入れるだけで自動で『合格／不合格』が出る超便利なExcelシート作りました！数式？たぶん合ってるっす！テストせずに今日から全検査に使っていいっすよね？」',
      en: '"Boss, look! I built an awesome Excel sheet that auto-judges PASS/FAIL when you type caliper numbers! Formulas? Pretty sure they work! Cool to use it for all QC starting today without testing?"',
      vi: '"Quản đốc xem này! Em làm file Excel nhập số đo thước cặp là tự động báo ĐẠT/LỖI cực tiện! Công thức à? Chắc đúng rồi đấy! Khỏi cần test, áp dụng kiểm tra từ hôm nay luôn nhé?"'
    },
    clause: '4.1.6',
    left: {
      label: { ja: '便利だが先に検証（テスト）＆ロック！', en: 'Nice, but validate & lock first!', vi: 'Hay đấy, nhưng phải test & khóa trước!' },
      delta: { quality: 14, delivery: -4, profit: 4, morale: 10 },
      result: {
        ja: '境界値テストをやってみたら、なんと「上限値ジャストをNGと判定する数式ミス」を発見！修正＋パスワード保護＋検証記録を残し、最強の検査ツールが完成した！',
        en: 'Boundary testing caught a formula bug right at the upper spec limit! After fixing, password-locking, and logging validation, it became a rock-solid QC tool!',
        vi: 'Test thử giá trị biên thì phát hiện ngay lỗi công thức ở mức giới hạn trên! Sửa xong + khóa mật khẩu + lưu hồ sơ thẩm định thành công cụ QC cực đỉnh!'
      },
      tip: {
        ja: 'ソフトウェアバリデーション（4.1.6）：検査や合否判定に使うExcelの数式・マクロも「正しく動くテスト記録＋改変防止」が必須！',
        en: 'Software Validation (4.1.6): Even Excel spreadsheets used for QC decisions need documented test evidence and cell protection!',
        vi: 'Thẩm định phần mềm (4.1.6): File Excel dùng để phán định chất lượng bắt buộc phải có hồ sơ kiểm thử công thức và khóa bảo vệ!'
      }
    },
    right: {
      label: { ja: 'おっ便利！すぐ本番投入しよう！', en: 'Awesome! Deploy right now!', vi: 'Tiện quá! Đưa vào dùng luôn đi!' },
      delta: { quality: -12, delivery: 10, profit: 4, morale: 8 },
      result: {
        ja: 'ユル井「俺のExcel神っすね！」……ところがセルの参照が1行ズレており、寸法オーバーの不良品まで全部『合格』と緑色で表示されていた！',
        en: '"My Excel skills are god-tier!" ...Except one cell reference was shifted by a row, stamping out-of-spec parts bright green PASS!',
        vi: '"Trình Excel của em đỉnh thật!" ...Nào ngờ công thức bị lệch 1 dòng khiến hàng sai kích thước vẫn hiện chữ ĐẠT màu xanh rực rỡ!'
      },
      tip: {
        ja: '※ISO 13485審査で「このExcelシート、バリデーション記録ありますか？」は超定番のキラー質問！',
        en: '* "Do you have validation records for this QC Excel sheet?" is a classic ISO 13485 auditor knockout question!',
        vi: '* "File Excel kiểm tra này có hồ sơ thẩm định không?" là câu hỏi sát thủ kinh điển của chuyên gia ISO 13485!'
      },
      bomb: {
        id: 'bomb_excel_bug',
        title: {
          ja: '検証せずに本番投入した自作Excelの数式ズレで不良品を全数合格にしてしまった件',
          en: 'Unvalidated QC Excel spreadsheet bug marking out-of-spec parts as PASS',
          vi: 'File Excel kiểm tra chưa thẩm định bị lệch công thức báo ĐẠT cho toàn bộ hàng lỗi'
        },
        endingId: 'bomb_calibration',
        delay: 4,
        damage: { quality: -34, profit: -14 }
      }
    }
  },
  {
    id: 'core_secret_outsource',
    char: 'todoroki',
    location: 'office',
    tag: { ja: '無断の外注委託', en: 'Unapproved Outsource', vi: 'Gia công ngoài chui' },
    text: {
      ja: '「今月パンクしそうだからな！仕上げのバリ取りだけ、俺の昔なじみの近所の町工場に内緒で丸投げしといたぞ！腕は確かだから品質協定も監査もいらねぇよな！？」',
      en: '"We\'re swamped this month! So I quietly outsourced final deburring to my old buddy\'s local workshop down the street! He\'s got great hands—no quality agreement or audit needed, right?!"',
      vi: '"Tháng này quá tải rồi! Phần gọt bavia hoàn thiện tôi lén giao khoán hết cho xưởng quen của ông bạn gần đây rồi! Tay nghề ông ấy giỏi lắm, khỏi cần hợp đồng chất lượng hay đánh giá nhé?!"'
    },
    clause: '7.4',
    left: {
      label: { ja: 'ダメです！未承認の外注先は厳禁！', en: 'NO! Unapproved vendors are forbidden!', vi: 'Không được! Cấm giao NCC chưa duyệt!' },
      delta: { quality: 14, delivery: -10, profit: -6, morale: 4 },
      result: {
        ja: '社長「ぐぬっ、昔からの付き合いなのに…」と渋々ストップ。未評価の外注先で一般工業品と同じ机に医療パーツを広げられたら、一発で汚染＆契約違反だ！',
        en: '"Grrr, we go way back..." CEO reluctantly halted it. Imagine medical parts sitting next to oily car parts in an unapproved shop!',
        vi: '"Hừ, chỗ quen biết lâu năm mà..." Giám đốc miễn cưỡng dừng lại. Để linh kiện y tế chung bàn với đồ cơ khí đầy dầu mỡ ở xưởng ngoài là toang ngay!'
      },
      tip: {
        ja: '外注管理（7.4 / 4.1.5）：工程を外注しても最終責任は自社！事前評価・品質協定書・必要に応じた監査が必須！',
        en: 'Outsourced Processes (7.4 / 4.1.5): You retain full responsibility! Must evaluate, sign quality agreements, and approve vendors first!',
        vi: 'Gia công ngoài (7.4 / 4.1.5): Dù thuê ngoài, trách nhiệm cuối vẫn thuộc công ty! Phải đánh giá, ký thỏa thuận chất lượng & phê duyệt trước!'
      }
    },
    right: {
      label: { ja: '助かります！お任せしましょう！', en: 'Huge help! Let him handle it!', vi: 'May quá! Nhờ chú ấy làm giúp đi ạ!' },
      delta: { quality: -16, delivery: 14, profit: 8, morale: 6 },
      result: {
        ja: '納期は一気に楽になった！……だがその町工場、喫煙OK・金属切削油まみれの作業台で医療用プラスチックのバリ取りを行っていた！',
        en: 'Schedule pressure vanished! ...Meanwhile, the buddy\'s workshop deburred your sterile-bound parts on an oily metal-lathe bench!',
        vi: 'Áp lực tiến độ tan biến! ...Trong khi đó xưởng ông bạn gọt bavia linh kiện y tế ngay trên bàn tiện kim loại đầy dầu nhớt và khói thuốc!'
      },
      tip: {
        ja: '※客先への無断再委託（丸投げ）は、品質問題だけでなく重大な契約違反になる！',
        en: '* Secret subcontracting without supplier qualification is both an ISO violation and a breach of contract!',
        vi: '* Tự ý giao thầu phụ chui vừa vi phạm ISO 13485 vừa vi phạm hợp đồng nghiêm trọng!'
      },
      bomb: {
        id: 'bomb_secret_outsource',
        title: {
          ja: '未承認の知り合いの町工場へ無断で医療パーツのバリ取りを外注した件',
          en: 'Secretly outsourcing medical deburring to an unapproved local workshop',
          vi: 'Lén giao gia công gọt bavia linh kiện y tế cho xưởng quen chưa được phê duyệt'
        },
        endingId: 'bomb_supplier',
        delay: 4,
        damage: { quality: -38, profit: -18 }
      }
    }
  },
  {
    id: 'core_ship_before_release',
    char: 'charada',
    location: 'warehouse',
    tag: { ja: '出荷判定フライング', en: 'Early Shipment', vi: 'Xuất hàng chưa duyệt' },
    text: {
      ja: '「ヤバい、運送会社のトラックもう来ちゃったんすよ！品証の『最終出荷OK（リリース）サイン』がまだ終わってないんすけど、どうせ良品だし先に積んで出しちゃっていいっすよね！？」',
      en: '"Uh oh, the delivery truck is already at the dock! QA hasn\'t signed the final Release Approval yet, but they\'re obviously good parts—can I load \'em up and ship now?!"',
      vi: '"Nguy rồi, xe tải giao hàng tới cổng rồi anh ơi! QA chưa kịp ký phiếu \'Phê duyệt xuất xưởng (Release)\' nhưng chắc chắn hàng đạt mà—cho bốc lên xe chạy trước nhé?!"'
    },
    clause: '8.2.6',
    left: {
      label: { ja: 'トラック待たせろ！サイン後に出荷！', en: 'Hold the truck! Wait for QA sign-off!', vi: 'Giữ xe lại! Chờ QA ký duyệt xong mới xuất!' },
      delta: { quality: 14, delivery: -8, profit: -2, morale: 4 },
      result: {
        ja: 'トラックを30分待たせて品証がDHRを最終チェック！なんとラベルのロット番号に1桁の印字ミスを発見し、誤出荷をギリギリで阻止した！',
        en: 'You held the truck 30 minutes for final DHR review—and QA caught a 1-digit typo on the box lot label just in time!',
        vi: 'Giữ xe chờ 30 phút để QA rà soát DHR lần cuối—phát hiện ngay lỗi in sai 1 chữ số lô trên nhãn thùng ngay phút chót!'
      },
      tip: {
        ja: '出荷判定（8.2.6）：全記録の照合と権限者のリリース承認サインが終わるまで、絶対に工場から出さない！',
        en: 'Product Release (8.2.6): Never ship until all DHR records are verified and formally signed off by authorized personnel!',
        vi: 'Phê duyệt xuất xưởng (8.2.6): Tuyệt đối không xuất hàng trước khi rà soát đủ hồ sơ DHR và có chữ ký người có thẩm quyền!'
      }
    },
    right: {
      label: { ja: 'トラック待たせられない、出しちゃえ！', en: 'Can\'t delay the truck—ship it!', vi: 'Không để xe chờ được, xuất luôn!' },
      delta: { quality: -14, delivery: 12, profit: 6, morale: -4 },
      result: {
        ja: 'チャラ田「ナイス決断〜！」とトラックを見送った。……だが10分後、品証から「そのロット、まだ異物検査の結果が出てないぞ！！」と絶叫が上がった！',
        en: '"Awesome call!" Charada waved goodbye to the truck. ...10 minutes later QA screamed: "Wait, that lot hadn\'t even finished inspection!!"',
        vi: '"Quyết đoán quá!" Charada vẫy tay tiễn xe. ...10 phút sau QA hét toáng lên: "Lô đó còn chưa kiểm xong dị vật mà sao xuất rồi?!"'
      },
      tip: {
        ja: '※「出荷判定前のフライング出荷」は、不適合品流出の王道パターン＆記録の日付矛盾で審査即バレ！',
        en: '* Shipping before formal QA release causes recalls AND leaves mismatched shipment/approval timestamps in audits!',
        vi: '* Xuất hàng trước khi QA ký duyệt vừa dễ lọt hàng lỗi vừa để lại ngày giờ mâu thuẫn rành rành trong hồ sơ!'
      },
      bomb: {
        id: 'bomb_early_release',
        title: {
          ja: '品証の最終出荷承認サイン前にトラックへ積んでフライング出荷した件',
          en: 'Loading and shipping product before QA signed final release approval',
          vi: 'Bốc hàng xuất xưởng trước khi QA ký phiếu phê duyệt xuất xưởng (Release)'
        },
        endingId: 'bomb_traceability',
        delay: 3,
        damage: { quality: -36, delivery: -12 }
      }
    }
  }
];

// 氷室審査員の定期監査カード生成（3言語対応）
function createAuditorCard(day, activeBombs) {
  if (activeBombs.length > 0) {
    const targetBomb = activeBombs[0];
    const bombTitleObj = typeof targetBomb.title === 'string'
      ? { ja: targetBomb.title, en: targetBomb.title, vi: targetBomb.title }
      : targetBomb.title;

    const bombLocMap = {
      bomb_validation: 'molding',
      bomb_clean: 'cleanroom',
      bomb_calibration: 'warehouse',
      bomb_traceability: 'warehouse',
      bomb_supplier: 'warehouse',
      bomb_record: 'office'
    };

    return {
      id: `audit_bomb_${day}`,
      char: 'himuro',
      location: bombLocMap[targetBomb.endingId] || 'office',
      isAudit: true,
      tag: {
        ja: '⚡ 外部審査（ピンチ）',
        en: '⚡ Audit (Trouble!)',
        vi: '⚡ Đánh giá (Nguy!)'
      },
      text: {
        ja: `「……失礼します。記録を拝見しましたが、『${bombTitleObj.ja}』について整合性が取れていませんね。これは一体どういうことでしょうか？」`,
        en: `"...Excuse me. Reviewing your records, something doesn't add up regarding '${bombTitleObj.en || bombTitleObj.ja}'. Care to explain?"`,
        vi: `"...Xin lỗi. Xem hồ sơ của quý công ty, có điểm bất hợp lý liên quan đến '${bombTitleObj.vi || bombTitleObj.ja}'. Anh giải thích thế nào đây?"`
      },
      clause: '8.2.4',
      left: {
        label: {
          ja: '正直に認めCAPAを提出',
          en: 'Admit & submit CAPA',
          vi: 'Nhận lỗi & nộp CAPA'
        },
        delta: { quality: -8, delivery: -10, profit: -10, morale: -4 },
        defuseBombId: targetBomb.id,
        result: {
          ja: '氷室「……なるほど。軽微な不適合として指摘しますが、隠蔽せず即座に是正処置（CAPA）へ移る姿勢は評価します。」致命傷は免れた！',
          en: 'Himuro: "...Understood. I\'ll log a Minor Nonconformity, but I respect your honesty and immediate CAPA." You dodged a fatal blow!',
          vi: 'Himuro: "...Hiểu rồi. Tôi ghi nhận lỗi nhẹ, nhưng đánh giá cao sự trung thực và hành động CAPA ngay lập tức." Thoát chết trong gang tấc!'
        },
        tip: {
          ja: '審査で不備が見つかったら、絶対に隠さず正直に不適合処理＆CAPAへ繋げるのが正解！',
          en: 'When an audit uncovers a flaw, NEVER hide it—admit honestly and launch a solid CAPA!',
          vi: 'Khi đánh giá phát hiện lỗi, tuyệt đối không giấu—hãy trung thực xử lý và lập CAPA!'
        }
      },
      right: {
        label: {
          ja: '問題ないとごまかす！',
          en: 'Bluff & cover it up!',
          vi: 'Chối quanh cho qua!'
        },
        delta: { quality: -25, delivery: -5, profit: -15, morale: -10 },
        triggerBombNow: targetBomb,
        result: {
          ja: '氷室「……嘘はいけませんね。裏付けデータも現場の証言もすべて食い違っています。これは『重大な不適合』です！」眼鏡がギラリと光った！',
          en: 'Himuro: "...Never lie to an auditor. The data and floor interviews completely contradict you. Major Nonconformity!" His glasses glinted!',
          vi: 'Himuro: "...Đừng bao giờ nói dối chuyên gia đánh giá. Dữ liệu và lời khai hoàn toàn mâu thuẫn. Lỗi KHÔNG PHÙ HỢP NẶNG!" Kính anh ta lóe sáng!'
        },
        tip: {
          ja: '審査員への虚偽説明・隠蔽はISO 13485で最も重い一発アウト行為！',
          en: 'Deception or cover-ups during an audit are the fastest way to lose ISO 13485 certification!',
          vi: 'Gian dối, che giấu khi đánh giá là con đường nhanh nhất dẫn tới mất chứng nhận ISO 13485!'
        }
      }
    };
  }

  const cleanQuestions = [
    {
      text: {
        ja: '「定期審査です。成形条件のバリデーション記録、ノギスの校正・使用履歴、不適合品の隔離状況……すべて確認しました。見事な管理体制ですね。さらに予防処置を強化しますか？」',
        en: '"Surveillance audit complete. Validation logs, caliper ID/calibration records, NG segregation... all spotless. Impressive QMS. Ready to push preventive actions even further?"',
        vi: '"Đánh giá định kỳ hoàn tất. Hồ sơ thẩm định, hiệu chuẩn & mã thước cặp, cách ly hàng lỗi... tất cả đều chuẩn mực. Anh muốn tăng cường phòng ngừa thêm không?"'
      },
      clause: '8.2.4',
      left: {
        label: {
          ja: '現状維持で確実に回す',
          en: 'Keep steady & solid',
          vi: 'Duy trì ổn định chắc chắn'
        },
        delta: { quality: 10, delivery: 8, profit: 8, morale: 8 },
        result: {
          ja: '氷室「堅実ですね。指摘事項ゼロで今回の審査を終了します。……よい工場です。」全ゲージが回復した！',
          en: 'Himuro: "Solid discipline. Zero findings for this audit. ...A fine factory." All gauges recovered!',
          vi: 'Himuro: "Rất vững vàng. Kết thúc đánh giá với 0 điểm không phù hợp. ...Nhà máy rất tốt." Toàn bộ chỉ số hồi phục!'
        },
        tip: {
          ja: '日々の小さなルール遵守が、審査の日に最強の安心感を生む！',
          en: 'Small daily habits create total peace of mind on audit day!',
          vi: 'Tuân thủ những quy tắc nhỏ hàng ngày mang lại sự an tâm tuyệt đối vào ngày đánh giá!'
        }
      },
      right: {
        label: {
          ja: 'さらなる改善提案を聞く',
          en: 'Ask for pro insights',
          vi: 'Xin thêm góp ý cải tiến'
        },
        delta: { quality: 16, delivery: -4, profit: 4, morale: 10 },
        result: {
          ja: '氷室「ほう、向上心がありますね。それではリスク管理のベストプラクティスを共有しましょう。」審査員とガッチリ握手を交わした！',
          en: 'Himuro: "Admirable ambition. Let me share some risk-management best practices." You shook hands warmly!',
          vi: 'Himuro: "Tinh thần cầu tiến rất tốt. Để tôi chia sẻ thêm kinh nghiệm quản lý rủi ro." Hai người bắt tay đầy tin cậy!'
        },
        tip: {
          ja: '審査は「アラ探し」ではなく、工場を強くする「健康診断」として活かすのが一流！',
          en: 'Great plants treat audits not as fault-finding, but as a health check to grow stronger!',
          vi: 'Nhà máy đẳng cấp coi đánh giá là buổi "khám sức khỏe" để hoàn thiện chứ không phải bới móc!'
        }
      }
    },
    {
      text: {
        ja: '「抜き打ちで現場を巡回しました。記録の訂正も二重線＋サイン、材料のロット識別も完璧です。……現場の皆さんへの教育が行き届いていますね。」',
        en: '"I did a surprise floor walk. Double-line log corrections with signatures, crisp resin lot labels... your team\'s training truly shows."',
        vi: '"Tôi vừa đi kiểm tra đột xuất dưới xưởng. Sửa hồ sơ gạch ngang + ký tên chuẩn, thẻ lô nhựa rõ ràng... Đào tạo nhân sự rất tốt."'
      },
      clause: '6.2',
      left: {
        label: {
          ja: '現場のみんなのおかげです',
          en: 'Credit the shop floor!',
          vi: 'Nhờ công anh em xưởng cả!'
        },
        delta: { quality: 10, delivery: 6, profit: 6, morale: 16 },
        result: {
          ja: '氷室「……少しだけ口角が上がりました。素晴らしいチームワークです。」影で聞いていたゲンさんとユル井が大喜び！',
          en: 'Himuro: "...You almost made me smile. Wonderful teamwork." Gen and Yurui overheard and cheered!',
          vi: 'Himuro: "...Anh làm tôi hơi mỉm cười rồi đấy. Tinh thần đồng đội tuyệt vời." Anh Gen và Yurui nghe trộm mừng rơn!'
        },
        tip: {
          ja: '審査で褒められたことを現場に還元すると、品質文化が一気に根付く！',
          en: 'Sharing audit praise back with operators cements a positive quality culture!',
          vi: 'Chia sẻ lời khen đánh giá với anh em xưởng giúp văn hóa chất lượng bám rễ sâu!'
        }
      },
      right: {
        label: {
          ja: '社長にも報告しておきます',
          en: 'Report to CEO Todoroki',
          vi: 'Báo cáo ngay với Giám đốc'
        },
        delta: { quality: 12, delivery: 4, profit: 14, morale: 8 },
        result: {
          ja: '氷室「マネジメントレビューの良いインプットになりますね。」轟社長も「ガハハ！俺の工場すげぇだろ！」と上機嫌！',
          en: 'Himuro: "Excellent input for Management Review." CEO Todoroki roared, "Bwaha! My plant rocks!"',
          vi: 'Himuro: "Đầu vào rất tốt cho Xem xét của lãnh đạo." Giám đốc cười vang: "Ha ha! Xưởng tôi đỉnh chưa!"'
        },
        tip: {
          ja: '監査結果を経営者に報告する「マネジメントレビュー（5.6）」も超重要！',
          en: 'Feeding audit results to top leadership (Management Review, 5.6) is essential!',
          vi: 'Báo cáo kết quả đánh giá lên lãnh đạo (Xem xét của lãnh đạo 5.6) rất quan trọng!'
        }
      }
    }
  ];

  const picked = cleanQuestions[Math.floor(day / 5) % cleanQuestions.length];
  const patrolLocs = ['office', 'cleanroom', 'molding', 'warehouse', 'sales'];
  return {
    id: `audit_clean_${day}`,
    char: 'himuro',
    location: patrolLocs[Math.floor(day / 5) % patrolLocs.length],
    isAudit: true,
    tag: {
      ja: '✨ 外部審査（良好）',
      en: '✨ Audit (Clean!)',
      vi: '✨ Đánh giá (Tốt!)'
    },
    text: picked.text,
    clause: picked.clause,
    left: picked.left,
    right: picked.right
  };
}
