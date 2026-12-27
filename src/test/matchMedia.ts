// oxlint-disable local/file-named-after-export -- Install, switch and reset work on the same fake lists, so they stay in one module.
// jsdom has no matchMedia. This fake answers only the color-scheme query and can switch it.
const DARK_QUERY = '(prefers-color-scheme: dark)';
const lists = new Set<FakeMediaQueryList>();
let prefersDark = false;

class FakeMediaQueryList extends EventTarget implements MediaQueryList {
  readonly media: string;
  onchange: MediaQueryList['onchange'] = null;

  constructor(media: string) {
    super();
    this.media = media;
    lists.add(this);
  }

  get matches() {
    return this.media === DARK_QUERY && prefersDark;
  }

  addListener(): void {
    throw new Error('Deprecated: use addEventListener');
  }

  removeListener(): void {
    throw new Error('Deprecated: use removeEventListener');
  }
}

export function installMatchMedia() {
  window.matchMedia = (query) => new FakeMediaQueryList(query);
}

export function setSystemPrefersDark(value: boolean) {
  prefersDark = value;
  for (const list of lists) list.dispatchEvent(new Event('change'));
}

export function resetMatchMedia() {
  prefersDark = false;
  lists.clear();
}
