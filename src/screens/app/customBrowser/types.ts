interface Props {
  route: any;
}

interface Tab {
  id: number;
  homeUrl: string;
  url: string;
  currentUrl: string;
  history: string[];
  historyIndex: number;
}

export type { Props, Tab };
