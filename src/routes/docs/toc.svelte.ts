export interface TocItem {
  id: string;
  label: string;
}

class TocState {
  items = $state<TocItem[]>([]);

  set(next: TocItem[]) {
    this.items = next;
  }
}

export const tocState = new TocState();
