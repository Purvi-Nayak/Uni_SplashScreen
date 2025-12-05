import { useEffect, useMemo, useRef, useState } from 'react';
import WebView from 'react-native-webview';
import { Alert, Share, Clipboard } from 'react-native';

import { helpers } from '@utils';
import { Tab } from './types';

const useCustomBrowser = (initialUrl: string) => {
  const [tabs, setTabs] = useState<Tab[]>([
    {
      id: Date.now(),
      homeUrl: initialUrl,
      url: initialUrl,
      currentUrl: initialUrl,
      history: [initialUrl],
      historyIndex: 0,
    },
  ]);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [input, setInput] = useState(initialUrl);
  const [showHistory, setShowHistory] = useState(false);

  const webviewRef = useRef<WebView>(null);

  const { isWhitelisted } = helpers;

  const states = {
    webviewRef,

    tabs,
    setTabs,
    activeTab,
    setActiveTab,
    input,
    setInput,
    showHistory,
    setShowHistory,
  };

  const currentTab = tabs[activeTab];

  const updateTabUrl = (newUrl: string, tabIndex: number = activeTab) => {
    if (!isWhitelisted(newUrl)) {
      Alert.alert('Blocked', `This site is not allowed:\n${newUrl}`);
      return;
    }

    setTabs(prev => {
      const updated = [...prev];
      const t = { ...updated[tabIndex] };
      const newHistory = t.history.slice(0, t.historyIndex + 1);
      newHistory.push(newUrl);

      t.currentUrl = newUrl;
      t.url = newUrl;
      t.history = newHistory;
      t.historyIndex = newHistory.length - 1;

      updated[tabIndex] = t;
      return updated;
    });
  };

  const handleSearch = () => {
    const formattedUrl = input.startsWith('http')
      ? input
      : `https://${encodeURIComponent(input)}`;
    updateTabUrl(formattedUrl);
  };

  const addNewTab = (url: string = 'https://google.com') => {
    const newTab: Tab = {
      id: Date.now(),
      homeUrl: url,
      url,
      currentUrl: url,
      history: [url],
      historyIndex: 0,
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTab(tabs.length);
    setShowHistory(false);
  };

  const closeTab = (index: number) => {
    if (tabs.length === 1) {
      Alert.alert("Can't close", 'At least 1 tab required');
      return;
    }
    const newTabs = tabs.filter((_, i) => i !== index);
    setTabs(newTabs);
    setActiveTab(index === activeTab ? 0 : Math.max(0, activeTab - 1));
  };

  const goHome = () => {
    const homeUrl = currentTab.homeUrl;
    setTabs(prev => {
      const updated = [...prev];
      const t = { ...updated[activeTab] };
      t.currentUrl = homeUrl;
      t.history = [homeUrl];
      t.historyIndex = 0;
      updated[activeTab] = t;
      return updated;
    });
  };

  const goBack = () => {
    if (currentTab?.historyIndex > 0) {
      setTabs(prev => {
        const updated = [...prev];
        const t = { ...updated[activeTab] };
        t.historyIndex -= 1;
        t.currentUrl = t.history[t.historyIndex];
        updated[activeTab] = t;
        return updated;
      });
    }
  };

  const goForward = () => {
    if (currentTab?.historyIndex < currentTab?.history?.length - 1) {
      setTabs(prev => {
        const updated = [...prev];
        const t = { ...updated[activeTab] };
        t.historyIndex += 1;
        t.currentUrl = t.history[t.historyIndex];
        updated[activeTab] = t;
        return updated;
      });
    }
  };

  useEffect(() => {
    if (currentTab) setInput(currentTab?.currentUrl);
  }, [currentTab]);

  const allHistory = useMemo(() => {
    const allUrls = tabs.flatMap(tab => tab.history);
    return Array.from(new Set(allUrls)).reverse();
  }, [tabs]);

  const handleCopy = () => {
    Clipboard.setString(currentTab?.currentUrl);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check this out:${currentTab?.currentUrl}`,
        url: currentTab?.currentUrl,
      });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };
  return {
    states,
    currentTab,
    updateTabUrl,
    handleSearch,
    addNewTab,
    closeTab,
    goHome,
    goBack,
    goForward,
    allHistory,
    handleCopy,
    handleShare,
    isWhitelisted,
  };
};

export default useCustomBrowser;
