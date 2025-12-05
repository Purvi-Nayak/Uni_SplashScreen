import React from 'react';
import { View, Pressable, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation } from '@react-navigation/native';

import { FlatList, StatusBar, Text, TextInputBrowser } from '@components';
import { colors, Icon, strings } from '@assets';
import { responsive } from '@utils';

import useStyles from './styles';
import { Props } from './types';
import useCustomBrowser from './useCustomBrowser';

const CustomBrowser = ({ route }: Props) => {
  const initialUrl = route?.params?.url || 'https://airbnb.com';
  const styles = useStyles();
  const { height } = responsive;
  const navigation = useNavigation();

  const {
    states,
    addNewTab,
    allHistory,
    closeTab,
    currentTab,
    goBack,
    goForward,
    goHome,
    handleCopy,
    handleSearch,
    handleShare,
    updateTabUrl,
    isWhitelisted,
  } = useCustomBrowser(initialUrl);

  return (
    <View style={styles.container}>
      <StatusBar />
      <View style={styles.searchContainer}>
        <Pressable
          onPress={() =>
            states?.showHistory
              ? states?.setShowHistory(prev => !prev)
              : navigation.goBack()
          }
        >
          <Icon.BackBrowserIcon
            height={height(2.4)}
            width={height(2.4)}
            fill={colors.white}
          />
        </Pressable>

        <TextInputBrowser
          value={states?.input}
          onChangeText={states?.setInput}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          placeholder={strings.searchEnterUrl}
          hanldeRefresh={() =>
            !states?.showHistory && states?.webviewRef.current?.reload()
          }
        />

        <Pressable onPress={() => addNewTab()}>
          <Icon.PlusIcon height={height(2.4)} width={height(2.4)} />
        </Pressable>
      </View>

      {states?.showHistory && (
        <View style={styles.historyContainer}>
          <FlatList
            data={allHistory}
            renderItem={({ item }) => (
              <Pressable
                style={styles.historyItem}
                onPress={() => addNewTab(item)}
              >
                <Text label={item} numberOfLines={2} />
              </Pressable>
            )}
          />
        </View>
      )}

      {!states?.showHistory && currentTab && (
        <WebView
          ref={states?.webviewRef}
          key={currentTab?.id}
          source={{ uri: currentTab?.currentUrl }}
          style={{ flex: 1 }}
          javaScriptEnabled
          domStorageEnabled
          startInLoadingState
          onShouldStartLoadWithRequest={request => {
            const { url } = request;

            if (!isWhitelisted(url)) {
              Alert.alert('Blocked', 'This site is not allowed.');
              return false;
            }

            if (url !== currentTab?.currentUrl) {
              updateTabUrl(url);
            }

            return true;
          }}
        />
      )}

      {currentTab && (
        <View style={styles.controls}>
          <Pressable onPress={goBack} disabled={currentTab?.historyIndex === 0}>
            <Icon.BackBrowserIcon height={height(2.4)} width={height(2.4)} />
          </Pressable>

          <Pressable
            onPress={goForward}
            disabled={
              currentTab?.historyIndex >= currentTab?.history?.length - 1
            }
          >
            <Icon.RightBrowserIcon height={height(2.4)} width={height(2.4)} />
          </Pressable>

          <Pressable onPress={handleShare}>
            <Icon.ShareIcon height={height(2.8)} width={height(2.8)} />
          </Pressable>

          <Pressable onPress={() => states?.setShowHistory(prev => !prev)}>
            <Icon.HistoryIcon height={height(2.8)} width={height(2.8)} />
          </Pressable>

          <Pressable onPress={handleCopy}>
            <Icon.Copy height={height(2.8)} width={height(2.8)} />
          </Pressable>

          {/* <Pressable onPress={goHome}>
            <IconVector name="home" size={24} color="#fff" />
          </Pressable> */}
        </View>
      )}

      {/* {!showHistory && (
        <View style={styles.tabBar}>
          <FlatList
            data={tabs}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <TouchableOpacity
                style={[
                  styles.tab,
                  index === activeTab && { backgroundColor: colors.darkGray },
                ]}
                onPress={() => setActiveTab(index)}
                onLongPress={() => closeTab(index)}
              >
                <Text
                  label={item.currentUrl.replace(/^https?:\/\//, '')}
                  style={styles.tabText}
                  numberOfLines={1}
                />
              </TouchableOpacity>
            )}
          />
        </View>
      )} */}
    </View>
  );
};

export default CustomBrowser;
