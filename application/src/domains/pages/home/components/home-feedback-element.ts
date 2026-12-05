import { AppClock } from '~/shared/time/app-clock';

export class HomeFeedbackElement extends HTMLElement {
  private timer: number | null = null;

  connectedCallback() {
    this.refresh();
    window.addEventListener(AppClock.changeEvent, this.refresh);
    document.addEventListener('visibilitychange', this.refresh);
  }

  disconnectedCallback() {
    this.stopTimer();
    window.removeEventListener(AppClock.changeEvent, this.refresh);
    document.removeEventListener('visibilitychange', this.refresh);
  }

  private stopTimer() {
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
  }

  private refresh = () => {
    this.stopTimer();
    if (this.dataset.enabled !== 'true') return;
    const now = AppClock.timestamp();
    const start = Number(this.dataset.startsAt);
    const end = Number(this.dataset.endsAt);
    this.dataset.phase = now < start ? 'before' : now < end ? 'during' : 'after';
    const next = now < start ? start : end;
    if (!document.hidden && next > now) {
      this.timer = window.setTimeout(this.refresh, Math.min(86_400_000, next - now + 50));
    }
  };
}

if (!customElements.get('home-feedback')) customElements.define('home-feedback', HomeFeedbackElement);
