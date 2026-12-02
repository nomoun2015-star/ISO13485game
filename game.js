// ============================================================
// MOLD 13485 〜射出成形工場長サバイバル〜
// メインゲームロジック（JA/EN/VI切替・実話エピソード追加・スワイプ・時限爆弾）
// ============================================================

const STORAGE_KEY = 'mold_13485_save_v1';
const CUSTOM_STORAGE_KEY = 'mold_13485_custom_episodes_v1';
const LANG_STORAGE_KEY = 'mold_13485_lang_v1';
const GOAL_DAYS = 30;

class MoldGame {
  constructor() {
    this.lang = this.loadLang();
    this.saveData = this.loadSave();
    this.userEpisodes = this.loadUserEpisodes();
    this.state = null;
    this.currentCard = null;
    this.lastResultContext = null;
    this.lastBombContext = null;
    this.lastEndingId = null;
    this.activeModalType = null;
    this.awaitingNext = false;
    this.pendingEndingId = null;

    this.drag = { active: false, startX: 0, dx: 0 };

    this.bindElements();
    this.bindEvents();
    this.applyLanguage(this.lang, false);
  }

  loadLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && UI_TEXT[saved]) return saved;
    } catch (_) {}
    return 'ja';
  }

  saveLang(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {}
  }

  loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          bestDay: parsed.bestDay || 0,
          clears: parsed.clears || 0,
          endings: Array.isArray(parsed.endings) ? parsed.endings : [],
          clauses: Array.isArray(parsed.clauses) ? parsed.clauses : []
        };
      }
    } catch (_) {}
    return { bestDay: 0, clears: 0, endings: [], clauses: [] };
  }

  persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.saveData));
    } catch (_) {}
  }

  loadUserEpisodes() {
    try {
      const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }

  persistUserEpisodes() {
    try {
      localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(this.userEpisodes));
    } catch (_) {}
  }

  getAllRealEpisodes() {
    const builtIn = typeof BUILTIN_REAL_EPISODES !== 'undefined' ? BUILTIN_REAL_EPISODES : [];
    return [...builtIn, ...this.userEpisodes];
  }

  t() {
    return UI_TEXT[this.lang] || UI_TEXT.ja;
  }

  L(val) {
    return pickLang(val, this.lang);
  }

  unlockClause(code) {
    if (code && ISO_CLAUSES[code] && !this.saveData.clauses.includes(code)) {
      this.saveData.clauses.push(code);
      this.persistSave();
    }
  }

  unlockEnding(endingId) {
    if (endingId && ENDINGS[endingId] && !this.saveData.endings.includes(endingId)) {
      this.saveData.endings.push(endingId);
      this.persistSave();
    }
  }

  bindElements() {
    this.els = {
      titleScreen: document.getElementById('title-screen'),
      gameScreen: document.getElementById('game-screen'),
      titleStats: document.getElementById('title-stats'),
      btnStart: document.getElementById('btn-start'),
      btnHome: document.getElementById('btn-home'),
      btnMute: document.getElementById('btn-mute'),

      dayNum: document.getElementById('day-num'),
      dayGoal: document.getElementById('day-goal'),
      bombIndicator: document.getElementById('bomb-indicator'),
      bombCount: document.getElementById('bomb-count'),

      cardWrapper: document.getElementById('card-wrapper'),
      decisionCard: document.getElementById('decision-card'),
      stampLeft: document.getElementById('stamp-left'),
      stampRight: document.getElementById('stamp-right'),
      cardCharName: document.getElementById('card-char-name'),
      cardCharRole: document.getElementById('card-char-role'),
      cardLocationBadge: document.getElementById('card-location-badge'),
      cardBg: document.getElementById('card-bg'),
      cardTag: document.getElementById('card-tag'),
      cardPortrait: document.getElementById('card-portrait'),
      realBanner: document.getElementById('real-banner'),
      auditBanner: document.getElementById('audit-banner'),
      cardText: document.getElementById('card-text'),

      choiceButtons: document.getElementById('choice-buttons'),
      btnLeft: document.getElementById('btn-left'),
      btnRight: document.getElementById('btn-right'),
      labelLeft: document.getElementById('label-left'),
      labelRight: document.getElementById('label-right'),

      resultPanel: document.getElementById('result-panel'),
      resultBadge: document.getElementById('result-badge'),
      resultDeltas: document.getElementById('result-deltas'),
      resultText: document.getElementById('result-text'),
      resultClause: document.getElementById('result-clause'),
      resultTip: document.getElementById('result-tip'),
      btnNextDay: document.getElementById('btn-next-day'),

      bombOverlay: document.getElementById('bomb-overlay'),
      bombEventName: document.getElementById('bomb-event-name'),
      bombEventDesc: document.getElementById('bomb-event-desc'),
      bombDeltas: document.getElementById('bomb-deltas'),
      bombClause: document.getElementById('bomb-clause'),
      bombTip: document.getElementById('bomb-tip'),
      btnBombOk: document.getElementById('btn-bomb-ok'),

      endingOverlay: document.getElementById('ending-overlay'),
      endingBadge: document.getElementById('ending-badge'),
      endingTitle: document.getElementById('ending-title'),
      endingScoreRow: document.getElementById('ending-score-row'),
      endingDesc: document.getElementById('ending-desc'),
      endingClause: document.getElementById('ending-clause'),
      endingClauseDesc: document.getElementById('ending-clause-desc'),
      btnEndless: document.getElementById('btn-endless'),
      btnRetry: document.getElementById('btn-retry'),
      btnEndingTitle: document.getElementById('btn-ending-title'),

      infoModal: document.getElementById('info-modal'),
      modalTitle: document.getElementById('modal-title'),
      modalBody: document.getElementById('modal-body'),
      btnCloseModal: document.getElementById('btn-close-modal')
    };
  }

  bindEvents() {
    // 言語切替ボタン（タイトル＆ゲーム中どちらでも即切替）
    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.playClick();
        this.applyLanguage(btn.dataset.langSwitch, true);
      });
    });

    this.els.btnStart.addEventListener('click', () => {
      sfx.playClick();
      this.startNewGame();
    });

    this.els.btnHome.addEventListener('click', () => {
      sfx.playClick();
      this.showTitle();
    });

    this.els.btnMute.addEventListener('click', () => {
      const muted = sfx.toggleMute();
      this.els.btnMute.textContent = muted ? '🔇' : '🔊';
      if (!muted) sfx.playClick();
    });

    this.els.btnLeft.addEventListener('click', () => this.choose('left'));
    this.els.btnRight.addEventListener('click', () => this.choose('right'));
    this.els.btnNextDay.addEventListener('click', () => this.advanceTurn());

    this.els.btnBombOk.addEventListener('click', () => {
      sfx.playClick();
      this.els.bombOverlay.classList.add('hidden');
      this.lastBombContext = null;
      if (this.pendingEndingId) {
        const endId = this.pendingEndingId;
        this.pendingEndingId = null;
        this.showEnding(endId);
      } else {
        this.presentNextCard();
      }
    });

    this.els.btnRetry.addEventListener('click', () => {
      sfx.playClick();
      this.els.endingOverlay.classList.add('hidden');
      this.lastEndingId = null;
      this.startNewGame();
    });

    this.els.btnEndless.addEventListener('click', () => {
      sfx.playClick();
      this.els.endingOverlay.classList.add('hidden');
      this.lastEndingId = null;
      this.state.endless = true;
      this.els.dayGoal.textContent = '∞';
      this.presentNextCard();
    });

    this.els.btnEndingTitle.addEventListener('click', () => {
      sfx.playClick();
      this.els.endingOverlay.classList.add('hidden');
      this.lastEndingId = null;
      this.showTitle();
    });

    document.querySelectorAll('[data-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.playClick();
        this.openModal(btn.dataset.modal);
      });
    });

    this.els.btnCloseModal.addEventListener('click', () => {
      sfx.playClick();
      this.closeModal();
    });

    this.els.infoModal.addEventListener('click', (e) => {
      if (e.target === this.els.infoModal) this.closeModal();
    });

    // キーボード操作（モーダル入力中は無効化）
    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (!this.els.infoModal.classList.contains('hidden')) {
        if (e.key === 'Escape') this.closeModal();
        return;
      }
      if (!this.els.bombOverlay.classList.contains('hidden')) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.els.btnBombOk.click();
        }
        return;
      }
      if (!this.els.endingOverlay.classList.contains('hidden')) return;
      if (!this.els.gameScreen.classList.contains('active')) return;

      if (this.awaitingNext) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.advanceTurn();
        }
      } else {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.choose('left');
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.choose('right');
        }
      }
    });

    // カードのドラッグ＆スワイプ
    const card = this.els.decisionCard;
    card.addEventListener('pointerdown', (e) => {
      if (this.awaitingNext) return;
      this.drag.active = true;
      this.drag.startX = e.clientX;
      this.drag.dx = 0;
      card.classList.add('dragging');
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener('pointermove', (e) => {
      if (!this.drag.active) return;
      this.drag.dx = e.clientX - this.drag.startX;
      const rot = Math.max(-16, Math.min(16, this.drag.dx * 0.08));
      card.style.transform = `translateX(${this.drag.dx}px) rotate(${rot}deg)`;

      const ratio = Math.min(1, Math.abs(this.drag.dx) / 85);
      if (this.drag.dx < -15) {
        this.els.stampLeft.style.opacity = ratio;
        this.els.stampRight.style.opacity = 0;
      } else if (this.drag.dx > 15) {
        this.els.stampRight.style.opacity = ratio;
        this.els.stampLeft.style.opacity = 0;
      } else {
        this.els.stampLeft.style.opacity = 0;
        this.els.stampRight.style.opacity = 0;
      }
    });

    const endDrag = (e) => {
      if (!this.drag.active) return;
      this.drag.active = false;
      card.classList.remove('dragging');
      try { card.releasePointerCapture(e.pointerId); } catch (_) {}

      const threshold = 78;
      if (this.drag.dx < -threshold) {
        this.choose('left');
      } else if (this.drag.dx > threshold) {
        this.choose('right');
      } else {
        this.resetCardTransform();
      }
    };

    card.addEventListener('pointerup', endDrag);
    card.addEventListener('pointercancel', endDrag);
  }

  applyLanguage(lang, persist = true) {
    if (!UI_TEXT[lang]) return;
    this.lang = lang;
    if (persist) this.saveLang(lang);

    document.documentElement.lang = lang;
    document.body.dataset.lang = lang;

    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.langSwitch === lang);
    });

    const tr = this.t();
    document.getElementById('ui-title-badge').textContent = tr.titleBadge;
    document.getElementById('ui-title-jp').textContent = tr.titleJp;
    document.getElementById('ui-title-sub').textContent = tr.titleSub;
    document.getElementById('ui-rule-1').innerHTML = tr.rule1;
    document.getElementById('ui-rule-2').innerHTML = tr.rule2;
    document.getElementById('ui-rule-3').innerHTML = tr.rule3;
    this.els.btnStart.textContent = tr.btnStart;
    document.getElementById('ui-btn-chars').textContent = tr.btnChars;
    document.getElementById('ui-btn-endings').textContent = tr.btnEndings;
    document.getElementById('ui-btn-iso').textContent = tr.btnIso;
    document.getElementById('ui-btn-custom').textContent = tr.btnCustom;

    document.querySelectorAll('[data-cast-name]').forEach((el) => {
      const c = CHARACTERS[el.dataset.castName];
      if (c) el.textContent = this.L(c.name);
    });

    document.getElementById('ui-bomb-label').textContent = tr.bombLabel;
    this.els.bombIndicator.title = tr.bombTitleAttr;
    document.getElementById('ui-stat-quality').textContent = tr.statQuality;
    document.getElementById('ui-stat-delivery').textContent = tr.statDelivery;
    document.getElementById('ui-stat-profit').textContent = tr.statProfit;
    document.getElementById('ui-stat-morale').textContent = tr.statMorale;
    this.els.auditBanner.textContent = tr.auditBanner;
    this.els.realBanner.textContent = tr.realBadge;
    document.getElementById('ui-swipe-hint').textContent = tr.swipeHint;
    document.getElementById('ui-tip-head').textContent = tr.tipHead;
    this.els.btnNextDay.textContent = tr.btnNextDay;

    document.getElementById('ui-nav-chars').textContent = tr.navChars;
    document.getElementById('ui-nav-endings').textContent = tr.navEndings;
    document.getElementById('ui-nav-iso').textContent = tr.navIso;
    document.getElementById('ui-nav-custom').textContent = tr.navCustom;
    this.els.btnHome.textContent = tr.navHome;

    document.getElementById('ui-bomb-alert-bar').textContent = tr.bombAlertBar;
    document.getElementById('ui-bomb-title').textContent = tr.bombTitle;
    document.getElementById('ui-bomb-lesson').textContent = tr.bombLesson;
    this.els.btnBombOk.textContent = tr.btnBombOk;

    document.getElementById('ui-ending-iso-head').textContent = tr.endingIsoHead;
    this.els.btnEndless.textContent = tr.btnEndless;
    this.els.btnRetry.textContent = tr.btnRetry;
    document.getElementById('ui-btn-see-endings').textContent = tr.btnSeeEndings;
    this.els.btnEndingTitle.textContent = tr.btnEndingTitle;

    this.updateTitleStats();

    // 表示中のカード・結果・爆弾・エンディング・モーダルも即座に再翻訳！
    if (this.state && this.currentCard && !this.awaitingNext) {
      this.renderCurrentCardContent();
    }
    if (this.lastResultContext && this.awaitingNext && !this.els.resultPanel.classList.contains('hidden')) {
      this.renderResultContent(this.lastResultContext.option, this.lastResultContext.plantedBomb);
    }
    if (this.lastBombContext && !this.els.bombOverlay.classList.contains('hidden')) {
      this.renderBombOverlayContent(this.lastBombContext.bomb, this.lastBombContext.fromAuditCoverup);
    }
    if (this.lastEndingId && !this.els.endingOverlay.classList.contains('hidden')) {
      this.renderEndingContent(this.lastEndingId);
    }
    if (this.activeModalType && !this.els.infoModal.classList.contains('hidden')) {
      this.openModal(this.activeModalType);
    }
  }

  resetCardTransform() {
    this.els.decisionCard.style.transform = '';
    this.els.decisionCard.style.opacity = '1';
    this.els.stampLeft.style.opacity = 0;
    this.els.stampRight.style.opacity = 0;
  }

  updateTitleStats() {
    const totalEndings = Object.keys(ENDINGS).length;
    const totalClauses = Object.keys(ISO_CLAUSES).length;
    const realCount = this.getAllRealEpisodes().length;
    this.els.titleStats.textContent = this.t().statsLine(
      this.saveData.bestDay,
      this.saveData.endings.length,
      totalEndings,
      this.saveData.clauses.length,
      totalClauses,
      realCount
    );
  }

  showTitle() {
    this.els.gameScreen.classList.remove('active');
    this.els.titleScreen.classList.add('active');
    this.updateTitleStats();
  }

  startNewGame() {
    this.state = {
      day: 1,
      stats: { quality: 55, delivery: 55, profit: 55, morale: 55 },
      bombs: [],
      deck: this.buildShuffledDeck(true),
      lastChar: null,
      endless: false,
      bombCountTotal: 0
    };
    this.awaitingNext = false;
    this.pendingEndingId = null;
    this.lastResultContext = null;
    this.lastBombContext = null;
    this.lastEndingId = null;

    this.els.titleScreen.classList.remove('active');
    this.els.gameScreen.classList.add('active');
    this.els.dayGoal.textContent = `/ ${GOAL_DAYS}`;

    this.renderHUD();
    this.presentNextCard();
  }

  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  buildShuffledDeck(prioritizeRealStories = false) {
    const normals = this.shuffleArray(SCENARIO_CARDS);
    const reals = this.shuffleArray(this.getAllRealEpisodes());

    if (prioritizeRealStories && reals.length > 0) {
      // 実話エピソードはDay 1〜4の早い段階で必ず1つ出会えるように先頭寄りに混ぜる！
      const deck = [...normals];
      reals.forEach((ep, idx) => {
        const insertPos = Math.min(deck.length, 1 + idx * 3);
        deck.splice(insertPos, 0, ep);
      });
      return deck;
    }

    return this.shuffleArray([...normals, ...reals]);
  }

  renderHUD(deltas = null) {
    this.els.dayNum.textContent = this.state.day;
    this.els.bombCount.textContent = this.state.bombs.length;

    this.els.bombIndicator.classList.toggle('danger', this.state.bombs.length > 0);
    this.els.bombIndicator.classList.toggle('safe', this.state.bombs.length === 0);

    ['quality', 'delivery', 'profit', 'morale'].forEach((key) => {
      const val = this.state.stats[key];
      const bar = document.getElementById(`bar-${key}`);
      const valEl = document.getElementById(`val-${key}`);
      const item = document.querySelector(`.gauge-item[data-stat="${key}"]`);
      const deltaEl = document.getElementById(`delta-${key}`);

      bar.style.width = `${val}%`;
      valEl.textContent = val;
      item.classList.toggle('low', val <= 25);

      if (deltas && deltas[key]) {
        const d = deltas[key];
        deltaEl.textContent = d > 0 ? `+${d}` : `${d}`;
        deltaEl.className = `gauge-delta ${d > 0 ? 'pop-up' : 'pop-down'}`;
        void deltaEl.offsetWidth;
      }
    });
  }

  drawCard() {
    if (this.state.day % 5 === 0) {
      return createAuditorCard(this.state.day, this.state.bombs);
    }

    if (this.state.deck.length === 0) {
      this.state.deck = this.buildShuffledDeck(false);
    }

    let idx = this.state.deck.findIndex((c) => c.char !== this.state.lastChar);
    if (idx === -1) idx = 0;
    const [card] = this.state.deck.splice(idx, 1);
    return card;
  }

  presentNextCard() {
    this.awaitingNext = false;
    this.lastResultContext = null;
    this.currentCard = this.drawCard();
    this.state.lastChar = this.currentCard.char;

    this.resetCardTransform();
    this.els.resultPanel.classList.add('hidden');
    this.els.cardWrapper.classList.remove('hidden');
    this.els.choiceButtons.classList.remove('hidden');

    if (this.currentCard.isAudit) {
      sfx.playAudit();
    }

    this.renderCurrentCardContent();
  }

  renderCurrentCardContent() {
    const card = this.currentCard;
    if (!card) return;
    const char = CHARACTERS[card.char] || CHARACTERS.gen;
    const defaultLocByChar = {
      gen: 'molding',
      charada: 'sales',
      todoroki: 'office',
      yurui: 'cleanroom',
      himuro: 'office'
    };
    const locKey = card.location || defaultLocByChar[card.char] || 'molding';
    const loc = LOCATIONS[locKey] || LOCATIONS.molding;

    this.els.cardLocationBadge.textContent = `${loc.icon} ${this.L(loc.name)}`;
    this.els.cardBg.src = loc.img;
    this.els.cardBg.alt = this.L(loc.name);

    this.els.cardCharName.textContent = this.L(char.name);
    this.els.cardCharRole.textContent = this.L(char.role);
    this.els.cardPortrait.src = char.img;
    this.els.cardPortrait.alt = this.L(char.name);
    this.els.cardText.textContent = this.L(card.text);

    const tagText = this.L(card.tag);
    this.els.cardTag.textContent = tagText;
    this.els.cardTag.className = 'card-tag';
    this.els.decisionCard.classList.remove('audit-mode', 'real-mode');
    this.els.auditBanner.classList.add('hidden');
    this.els.realBanner.classList.add('hidden');

    if (card.isAudit) {
      this.els.cardTag.classList.add('audit-tag');
      this.els.decisionCard.classList.add('audit-mode');
      this.els.auditBanner.classList.remove('hidden');
    } else if (card.isRealStory) {
      this.els.cardTag.classList.add('real-tag');
      this.els.decisionCard.classList.add('real-mode');
      this.els.realBanner.textContent = this.t().realBadge;
      this.els.realBanner.classList.remove('hidden');
    } else if (tagText.includes('★')) {
      this.els.cardTag.classList.add('good-tag');
    } else if (tagText.includes('⚠')) {
      this.els.cardTag.classList.add('warn-tag');
    }

    const leftLbl = this.L(card.left.label);
    const rightLbl = this.L(card.right.label);
    this.els.labelLeft.textContent = leftLbl;
    this.els.labelRight.textContent = rightLbl;
    this.els.stampLeft.textContent = `◀ ${leftLbl.slice(0, 12)}`;
    this.els.stampRight.textContent = `${rightLbl.slice(0, 12)} ▶`;
  }

  choose(side) {
    if (this.awaitingNext || !this.currentCard) return;
    this.awaitingNext = true;

    const option = this.currentCard[side];
    sfx.playStamp(side === 'right');

    const dir = side === 'right' ? 1 : -1;
    this.els.decisionCard.style.transform = `translateX(${dir * 260}px) rotate(${dir * 18}deg)`;
    this.els.decisionCard.style.opacity = '0';

    this.applyDelta(option.delta);
    this.unlockClause(this.currentCard.clause);

    if (option.defuseBombId) {
      this.state.bombs = this.state.bombs.filter((b) => b.id !== option.defuseBombId);
    }

    let plantedBomb = false;
    if (option.bomb) {
      const exists = this.state.bombs.some((b) => b.id === option.bomb.id);
      if (!exists) {
        this.state.bombs.push({
          ...option.bomb,
          triggerDay: this.state.day + (option.bomb.delay || 3)
        });
        this.state.bombCountTotal++;
      }
      plantedBomb = true;
    }

    const immediateBomb = option.triggerBombNow || null;

    setTimeout(() => {
      this.renderHUD(option.delta);
      if (immediateBomb) {
        this.triggerBombExplosion(immediateBomb, true);
        return;
      }
      this.showResultPanel(option, plantedBomb);
    }, 180);
  }

  applyDelta(delta) {
    if (!delta) return;
    ['quality', 'delivery', 'profit', 'morale'].forEach((k) => {
      if (typeof delta[k] === 'number') {
        this.state.stats[k] = Math.max(0, Math.min(100, this.state.stats[k] + delta[k]));
      }
    });
  }

  showResultPanel(option, plantedBomb) {
    this.lastResultContext = { option, plantedBomb };
    this.els.cardWrapper.classList.add('hidden');
    this.els.choiceButtons.classList.add('hidden');
    this.els.resultPanel.classList.remove('hidden');

    if (plantedBomb) {
      sfx.playSuspect();
    } else {
      const sum = Object.values(option.delta || {}).reduce((a, b) => a + b, 0);
      if (sum >= 10) sfx.playGood();
    }

    this.renderResultContent(option, plantedBomb);
  }

  renderResultContent(option, plantedBomb) {
    const tr = this.t();
    if (plantedBomb) {
      this.els.resultBadge.textContent = tr.resBadgeSuspect;
      this.els.resultBadge.className = 'result-badge suspect';
    } else {
      this.els.resultBadge.textContent = tr.resBadgeOk;
      this.els.resultBadge.className = 'result-badge';
    }

    this.els.resultDeltas.innerHTML = this.renderDeltaChips(option.delta);
    this.els.resultText.textContent = this.L(option.result);

    const clauseObj = ISO_CLAUSES[this.currentCard.clause];
    this.els.resultClause.textContent = clauseObj ? clauseObj.code : 'ISO 13485';
    this.els.resultTip.textContent = this.L(option.tip);
  }

  getStatLabel(key) {
    const tr = this.t();
    const map = {
      quality: { icon: '🛡️', label: tr.statQuality },
      delivery: { icon: '⏱️', label: tr.statDelivery },
      profit: { icon: '💰', label: tr.statProfit },
      morale: { icon: '🔥', label: tr.statMorale }
    };
    return map[key];
  }

  renderDeltaChips(delta) {
    if (!delta) return '';
    return ['quality', 'delivery', 'profit', 'morale']
      .filter((k) => delta[k] && delta[k] !== 0)
      .map((k) => {
        const d = delta[k];
        const cls = d > 0 ? 'pos' : 'neg';
        const sign = d > 0 ? '+' : '';
        const meta = this.getStatLabel(k);
        return `<span class="delta-chip ${cls}">${meta.icon}${meta.label} ${sign}${d}</span>`;
      })
      .join('');
  }

  advanceTurn() {
    sfx.playClick();

    const zeroEnd = this.checkZeroGameOver();
    if (zeroEnd) {
      this.showEnding(zeroEnd);
      return;
    }

    if (this.state.day > this.saveData.bestDay) {
      this.saveData.bestDay = this.state.day;
      this.persistSave();
    }

    if (!this.state.endless && this.state.day >= GOAL_DAYS) {
      const avg =
        (this.state.stats.quality +
          this.state.stats.delivery +
          this.state.stats.profit +
          this.state.stats.morale) / 4;
      const victoryId = avg >= 60 && this.state.bombs.length === 0 ? 'victory_s' : 'victory_normal';
      this.saveData.clears++;
      this.persistSave();
      this.showEnding(victoryId);
      return;
    }

    this.state.day++;
    this.renderHUD();

    const explodedIdx = this.state.bombs.findIndex((b) => this.state.day >= b.triggerDay);
    if (explodedIdx !== -1) {
      const [bomb] = this.state.bombs.splice(explodedIdx, 1);
      this.triggerBombExplosion(bomb, false);
      return;
    }

    this.presentNextCard();
  }

  triggerBombExplosion(bomb, fromAuditCoverup) {
    sfx.playAlarm();
    this.state.bombs = this.state.bombs.filter((b) => b.id !== bomb.id);

    const dmg = bomb.damage || { quality: -35, profit: -15 };
    this.applyDelta(dmg);
    this.renderHUD(dmg);

    const endDef = ENDINGS[bomb.endingId] || ENDINGS.zero_quality;
    this.unlockClause(endDef.clause);

    const zeroEnd = this.checkZeroGameOver();
    if (fromAuditCoverup || this.state.stats.quality <= 0) {
      this.pendingEndingId = bomb.endingId;
    } else if (zeroEnd) {
      this.pendingEndingId = zeroEnd;
    } else {
      this.pendingEndingId = null;
    }

    this.lastBombContext = { bomb, fromAuditCoverup };
    this.renderBombOverlayContent(bomb, fromAuditCoverup);
    this.els.bombOverlay.classList.remove('hidden');
  }

  renderBombOverlayContent(bomb, fromAuditCoverup) {
    const tr = this.t();
    const dmg = bomb.damage || { quality: -35, profit: -15 };
    const endDef = ENDINGS[bomb.endingId] || ENDINGS.zero_quality;
    const clauseObj = ISO_CLAUSES[endDef.clause];

    this.els.bombEventName.textContent = `${tr.bombPrefix}${this.L(bomb.title)}`;
    this.els.bombEventDesc.textContent = fromAuditCoverup ? tr.bombDescAudit : tr.bombDescDelay;
    this.els.bombDeltas.innerHTML = this.renderDeltaChips(dmg);
    this.els.bombClause.textContent = clauseObj ? clauseObj.code : 'ISO 13485';
    this.els.bombTip.textContent = clauseObj ? this.L(clauseObj.summary) : '';
  }

  checkZeroGameOver() {
    if (this.state.stats.quality <= 0) return 'zero_quality';
    if (this.state.stats.delivery <= 0) return 'zero_delivery';
    if (this.state.stats.profit <= 0) return 'zero_profit';
    if (this.state.stats.morale <= 0) return 'zero_morale';
    return null;
  }

  showEnding(endingId) {
    const end = ENDINGS[endingId] || ENDINGS.zero_quality;
    this.lastEndingId = end.id;
    this.unlockEnding(end.id);
    this.unlockClause(end.clause);

    if (this.state.day > this.saveData.bestDay) {
      this.saveData.bestDay = this.state.day;
      this.persistSave();
    }

    if (end.isVictory) {
      sfx.playVictory();
    } else {
      sfx.playGameOver();
    }

    this.renderEndingContent(end.id);
    this.els.endingOverlay.classList.remove('hidden');
  }

  renderEndingContent(endingId) {
    const end = ENDINGS[endingId] || ENDINGS.zero_quality;
    const tr = this.t();

    this.els.endingBadge.textContent = this.L(end.badge);
    this.els.endingBadge.className = `ending-badge ${end.isVictory ? 'victory' : ''}`;
    this.els.endingTitle.textContent = this.L(end.title);
    this.els.endingDesc.textContent = this.L(end.desc);

    this.els.endingScoreRow.innerHTML = `
      <span>${tr.endingDays}: <strong>DAY ${this.state.day}</strong></span>
      <span>${tr.statQuality}:${this.state.stats.quality} ${tr.statDelivery}:${this.state.stats.delivery} ${tr.statProfit}:${this.state.stats.profit} ${tr.statMorale}:${this.state.stats.morale}</span>
    `;

    const clauseObj = ISO_CLAUSES[end.clause];
    this.els.endingClause.textContent = clauseObj ? `${clauseObj.code} ${this.L(clauseObj.title)}` : 'ISO 13485';
    this.els.endingClauseDesc.textContent = clauseObj ? this.L(clauseObj.summary) : '';

    if (end.isVictory && !this.state.endless) {
      this.els.btnEndless.classList.remove('hidden');
    } else {
      this.els.btnEndless.classList.add('hidden');
    }
  }

  closeModal() {
    this.activeModalType = null;
    this.els.infoModal.classList.add('hidden');
  }

  openModal(type) {
    this.activeModalType = type;
    const body = this.els.modalBody;
    const tr = this.t();
    body.innerHTML = '';

    if (type === 'chars') {
      this.els.modalTitle.textContent = tr.modalCharsTitle;
      Object.values(CHARACTERS).forEach((c) => {
        const div = document.createElement('div');
        div.className = 'dex-card unlocked';
        div.innerHTML = `
          <div class="dex-char-row">
            <img src="${c.img}" alt="${this.L(c.name)}" />
            <div class="dex-char-info">
              <strong>${this.L(c.name)}</strong>
              <span style="color:#94a3b8">${this.L(c.role)}</span>
              <div class="point-bad">${tr.charBadLabel}${this.L(c.badPoint)}</div>
              <div class="point-good">${tr.charGoodLabel}${this.L(c.goodPoint)}</div>
            </div>
          </div>
        `;
        body.appendChild(div);
      });
    } else if (type === 'endings') {
      const total = Object.keys(ENDINGS).length;
      this.els.modalTitle.textContent = tr.modalEndingsTitle(this.saveData.endings.length, total);
      Object.values(ENDINGS).forEach((e) => {
        const unlocked = this.saveData.endings.includes(e.id);
        const div = document.createElement('div');
        div.className = `dex-card ${unlocked ? 'unlocked' : 'locked'}`;
        div.innerHTML = unlocked
          ? `
            <div class="dex-title-row">
              <strong>${this.L(e.badge)} ${this.L(e.title)}</strong>
              <span class="tip-clause">ISO ${e.clause}</span>
            </div>
            <p class="dex-desc">${this.L(e.desc)}</p>
          `
          : `
            <div class="dex-title-row">
              <strong>${this.L(e.badge)} ${tr.lockedTitle}</strong>
            </div>
            <p class="dex-desc">${tr.lockedEndingDesc}</p>
          `;
        body.appendChild(div);
      });
    } else if (type === 'iso') {
      const total = Object.keys(ISO_CLAUSES).length;
      this.els.modalTitle.textContent = tr.modalIsoTitle(this.saveData.clauses.length, total);
      Object.entries(ISO_CLAUSES).forEach(([code, item]) => {
        const unlocked = this.saveData.clauses.includes(code);
        const div = document.createElement('div');
        div.className = `dex-card ${unlocked ? 'unlocked' : 'locked'}`;
        div.innerHTML = unlocked
          ? `
            <div class="dex-title-row">
              <strong>${this.L(item.title)}</strong>
              <span class="tip-clause">${item.code}</span>
            </div>
            <p class="dex-desc">${this.L(item.summary)}</p>
          `
          : `
            <div class="dex-title-row">
              <strong>？？？</strong>
              <span class="tip-clause">${item.code}</span>
            </div>
            <p class="dex-desc">${tr.lockedIsoDesc}</p>
          `;
        body.appendChild(div);
      });
    } else if (type === 'custom') {
      this.renderCustomModal(body);
    }

    this.els.infoModal.classList.remove('hidden');
  }

  renderCustomModal(body) {
    const tr = this.t();
    this.els.modalTitle.textContent = tr.modalCustomTitle;

    const intro = document.createElement('p');
    intro.className = 'dex-desc';
    intro.textContent = tr.customIntro;
    body.appendChild(intro);

    // 新規追加フォーム
    const charOptions = Object.values(CHARACTERS)
      .filter((c) => c.id !== 'himuro')
      .map((c) => `<option value="${c.id}">${this.L(c.name)} (${this.L(c.role)})</option>`)
      .join('');

    const clauseOptions = Object.entries(ISO_CLAUSES)
      .map(([code, item]) => `<option value="${code}">${item.code} - ${this.L(item.title)}</option>`)
      .join('');

    const locOptions = Object.values(LOCATIONS)
      .map((loc) => `<option value="${loc.id}">${loc.icon} ${this.L(loc.name)}</option>`)
      .join('');

    const form = document.createElement('div');
    form.className = 'custom-form';
    form.innerHTML = `
      <h3>${tr.customFormTitle}</h3>
      <div class="form-grid-2">
        <div class="form-field">
          <label>${tr.fChar}</label>
          <select id="cf-char">${charOptions}</select>
        </div>
        <div class="form-field">
          <label>${tr.fLoc}</label>
          <select id="cf-loc">${locOptions}</select>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-field">
          <label>${tr.fClause}</label>
          <select id="cf-clause">${clauseOptions}</select>
        </div>
        <div class="form-field">
          <label>${tr.fTag}</label>
          <input id="cf-tag" type="text" placeholder="${tr.realBadge}" />
        </div>
      </div>
      <div class="form-field">
        <label>${tr.fText}</label>
        <textarea id="cf-text"></textarea>
      </div>
      <div class="form-grid-2">
        <div class="form-field">
          <label>${tr.fLeftLabel}</label>
          <input id="cf-left-label" type="text" />
        </div>
        <div class="form-field">
          <label>${tr.fRightLabel}</label>
          <input id="cf-right-label" type="text" />
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-field">
          <label>${tr.fLeftResult}</label>
          <input id="cf-left-res" type="text" />
        </div>
        <div class="form-field">
          <label>${tr.fRightResult}</label>
          <input id="cf-right-res" type="text" />
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-field">
          <label>${tr.fLeftTip}</label>
          <input id="cf-left-tip" type="text" />
        </div>
        <div class="form-field">
          <label>${tr.fRightTip}</label>
          <input id="cf-right-tip" type="text" />
        </div>
      </div>
      <label class="form-check">
        <input id="cf-bomb" type="checkbox" checked />
        <span>${tr.fRightBomb}</span>
      </label>
      <div class="form-field">
        <label>${tr.fBombTitle}</label>
        <input id="cf-bomb-title" type="text" />
      </div>
      <div id="cf-msg" class="form-msg"></div>
      <button id="cf-save" class="pixel-btn primary full">${tr.btnSaveCustom}</button>
    `;
    body.appendChild(form);

    form.querySelector('#cf-save').addEventListener('click', () => {
      const text = form.querySelector('#cf-text').value.trim();
      const leftLabel = form.querySelector('#cf-left-label').value.trim();
      const rightLabel = form.querySelector('#cf-right-label').value.trim();
      const msgEl = form.querySelector('#cf-msg');

      if (!text || !leftLabel || !rightLabel) {
        msgEl.textContent = tr.msgRequired;
        msgEl.className = 'form-msg err';
        return;
      }

      const char = form.querySelector('#cf-char').value;
      const location = form.querySelector('#cf-loc').value;
      const clause = form.querySelector('#cf-clause').value;
      const rawTag = form.querySelector('#cf-tag').value.trim() || tr.realBadge;
      const tag = rawTag.startsWith('📌') ? rawTag : `📌 ${rawTag}`;
      const leftRes = form.querySelector('#cf-left-res').value.trim() || leftLabel;
      const rightRes = form.querySelector('#cf-right-res').value.trim() || rightLabel;
      const leftTip = form.querySelector('#cf-left-tip').value.trim() || this.L(ISO_CLAUSES[clause]?.summary);
      const rightTip = form.querySelector('#cf-right-tip').value.trim() || this.L(ISO_CLAUSES[clause]?.summary);
      const isBomb = form.querySelector('#cf-bomb').checked;
      const bombTitle = form.querySelector('#cf-bomb-title').value.trim() || tag;

      const endingMap = {
        '4.1.6': 'bomb_record',
        '4.2.4': 'bomb_validation',
        '6.4': 'bomb_clean',
        '7.6': 'bomb_calibration',
        '7.5.6': 'bomb_validation',
        '7.5.9': 'bomb_traceability',
        '4.2.5': 'bomb_record',
        '7.5.2': 'bomb_clean',
        '7.4': 'bomb_supplier',
        '8.2.2': 'bomb_record',
        '8.2.6': 'bomb_calibration'
      };

      const newEp = {
        id: `user_real_${Date.now()}`,
        isRealStory: true,
        isUserAdded: true,
        char,
        location,
        tag,
        text,
        clause,
        left: {
          label: leftLabel,
          delta: { quality: 12, delivery: -4, profit: 0, morale: -4 },
          result: leftRes,
          tip: leftTip
        },
        right: {
          label: rightLabel,
          delta: isBomb
            ? { quality: -12, delivery: 8, profit: 4, morale: 6 }
            : { quality: 8, delivery: 6, profit: 4, morale: 6 },
          result: rightRes,
          tip: rightTip,
          ...(isBomb
            ? {
                bomb: {
                  id: `bomb_user_${Date.now()}`,
                  title: bombTitle,
                  endingId: endingMap[clause] || 'bomb_record',
                  delay: 3,
                  damage: { quality: -32, profit: -12 }
                }
              }
            : {})
        }
      };

      this.userEpisodes.unshift(newEp);
      this.persistUserEpisodes();
      this.updateTitleStats();
      sfx.playGood();

      // プレイ中なら現在のデッキの先頭にも即差し込む！
      if (this.state && Array.isArray(this.state.deck)) {
        this.state.deck.unshift(newEp);
      }

      this.openModal('custom');
      const newMsg = this.els.modalBody.querySelector('#cf-msg');
      if (newMsg) {
        newMsg.textContent = tr.msgSaved;
        newMsg.className = 'form-msg';
      }
    });

    // 登録済み実話リスト
    const listHead = document.createElement('div');
    listHead.className = 'custom-list-head';
    listHead.innerHTML = `<h3>${tr.customListTitle} (${this.getAllRealEpisodes().length})</h3>`;

    if (this.userEpisodes.length > 0) {
      const expBtn = document.createElement('button');
      expBtn.className = 'mini-btn';
      expBtn.textContent = tr.btnExportJson;
      expBtn.addEventListener('click', () => {
        const jsonStr = JSON.stringify(this.userEpisodes, null, 2);
        navigator.clipboard?.writeText(jsonStr).then(() => {
          const msgEl = this.els.modalBody.querySelector('#cf-msg');
          if (msgEl) {
            msgEl.textContent = tr.msgCopied;
            msgEl.className = 'form-msg';
          }
          sfx.playClick();
        }).catch(() => {});
      });
      listHead.appendChild(expBtn);
    }
    body.appendChild(listHead);

    this.getAllRealEpisodes().forEach((ep) => {
      const card = document.createElement('div');
      card.className = 'dex-card real-card-item';
      const char = CHARACTERS[ep.char] || CHARACTERS.gen;
      const loc = LOCATIONS[ep.location] || LOCATIONS.molding;
      const originLabel = ep.isUserAdded ? tr.customUserAdded : tr.customBuiltIn;

      card.innerHTML = `
        <div class="dex-title-row">
          <strong>${this.L(ep.tag)}（${this.L(char.name)} / ${loc.icon}${this.L(loc.name)}）</strong>
          <span class="tip-clause">${originLabel} / ISO ${ep.clause}</span>
        </div>
        <p class="dex-desc">${this.L(ep.text)}</p>
      `;

      if (ep.isUserAdded) {
        const delBtn = document.createElement('button');
        delBtn.className = 'mini-btn del';
        delBtn.style.alignSelf = 'flex-end';
        delBtn.textContent = tr.btnDelete;
        delBtn.addEventListener('click', () => {
          sfx.playClick();
          this.userEpisodes = this.userEpisodes.filter((u) => u.id !== ep.id);
          this.persistUserEpisodes();
          this.updateTitleStats();
          this.openModal('custom');
        });
        card.appendChild(delBtn);
      }

      body.appendChild(card);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new MoldGame();
});
