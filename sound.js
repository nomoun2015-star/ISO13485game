// ============================================================
// 16-bit レトロゲーム風 効果音エンジン（Web Audio API）
// 外部音声ファイル不要で即鳴る！
// ============================================================

class RetroSound {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, duration, type = 'square', volume = 0.08, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  // カード選択・ハンコ「ポンッ！」
  playStamp(isRight) {
    if (isRight) {
      this.playTone(523.25, 0.07, 'square', 0.07, 0);
      this.playTone(659.25, 0.11, 'square', 0.07, 0.06);
    } else {
      this.playTone(440, 0.07, 'triangle', 0.09, 0);
      this.playTone(349.23, 0.11, 'triangle', 0.08, 0.06);
    }
  }

  // いい結果（キラリン）
  playGood() {
    this.playTone(587.33, 0.08, 'square', 0.06, 0);
    this.playTone(783.99, 0.08, 'square', 0.06, 0.07);
    this.playTone(1046.5, 0.16, 'square', 0.06, 0.14);
  }

  // ヤバい・時限爆弾セット音
  playSuspect() {
    this.playTone(220, 0.12, 'sawtooth', 0.06, 0);
    this.playTone(196, 0.18, 'sawtooth', 0.06, 0.11);
  }

  // 審査員登場（緊張アラート）
  playAudit() {
    this.playTone(440, 0.12, 'square', 0.07, 0);
    this.playTone(415.3, 0.12, 'square', 0.07, 0.14);
    this.playTone(392, 0.25, 'square', 0.07, 0.28);
  }

  // 爆弾炸裂・警告サイレン
  playAlarm() {
    for (let i = 0; i < 3; i++) {
      this.playTone(880, 0.1, 'sawtooth', 0.09, i * 0.2);
      this.playTone(440, 0.1, 'sawtooth', 0.09, i * 0.2 + 0.1);
    }
  }

  // ゲームオーバー
  playGameOver() {
    const notes = [392, 369.99, 349.23, 329.63, 261.63];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.45 : 0.14, 'sawtooth', 0.07, idx * 0.14);
    });
  }

  // クリアファンファーレ
  playVictory() {
    const seq = [
      [523.25, 0.1, 0],
      [659.25, 0.1, 0.11],
      [783.99, 0.1, 0.22],
      [1046.5, 0.35, 0.34]
    ];
    seq.forEach(([f, d, t]) => this.playTone(f, d, 'square', 0.08, t));
  }

  // UIクリック
  playClick() {
    this.playTone(700, 0.04, 'square', 0.04, 0);
  }
}

const sfx = new RetroSound();
