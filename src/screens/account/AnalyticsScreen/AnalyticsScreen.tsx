import React, { JSX, useCallback, useMemo, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { FlatList, Pressable, RefreshControl, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useSharedEmotions } from '@hooks/useSharedEmotions';
import { useNavigation } from '@hooks/useNavigation';
import { SharedEmotionInterface } from '@interfaces/general.interface';
import { SharedEmotionsPeriod } from '@enums/SharedEmotionsPeriod';
import {
  getSharedEmotionsBucketTitle,
  getSharedEmotionsBuckets,
  getSharedEmotionsCounts,
  getSharedEmotionsInBucket,
  getSharedEmotionsTitle
} from '@functions/getSharedEmotionsStats';
import { useTabBarSpace } from '@hooks/useTabBarSpace';
import { Loader } from '@components/general/Loader/Loader';
import { PeriodSelector } from '@components/emotions/PeriodSelector/PeriodSelector';
import { EmotionsChart } from '@components/emotions/EmotionsChart/EmotionsChart';
import { EmotionsBreakdown } from '@components/emotions/EmotionsBreakdown/EmotionsBreakdown';
import { SharedEmotionItem } from '@components/emotions/SharedEmotionItem/SharedEmotionItem';
import { AccountStackNavigatorEnum } from '@navigation/StackNavigators/account/AccountStackNavigator.enum';
import { useAnalyticsScreenStyle } from '@screens/account/AnalyticsScreen/AnalyticsScreen.style';

const TOTAL_LABELS: Record<SharedEmotionsPeriod, string> = {
  [SharedEmotionsPeriod.Week]: 'this week',
  [SharedEmotionsPeriod.Month]: 'this month',
  [SharedEmotionsPeriod.Year]: 'this year'
};

export const AnalyticsScreen = (): JSX.Element => {
  const AnalyticsScreenStyle = useAnalyticsScreenStyle();
  const { top } = useSafeAreaInsets();
  const tabBarSpace = useTabBarSpace();
  const { colors } = useTheme().theme;
  const { navigateTo } = useNavigation();

  const [period, setPeriod] = useState<SharedEmotionsPeriod>(
    SharedEmotionsPeriod.Week
  );
  // 0 is the current period, -1 the previous one and so on
  const [offset, setOffset] = useState<number>(0);
  // Start of the chart bar the list is filtered to, a day or a month
  const [selectedKey, setSelectedKey] = useState<number>();
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const { data, range, loading, loadEmotions } = useSharedEmotions(
    period,
    offset
  );

  // A tab stays mounted, so the shown range loads again each time it opens.
  // The first focus is skipped, the hook loads on mount. Through a ref, so
  // changing the period doesn't count as a focus
  const loadEmotionsRef = useRef(loadEmotions);
  loadEmotionsRef.current = loadEmotions;
  const focused = useRef<boolean>(false);
  useFocusEffect(
    useCallback(() => {
      if (focused.current) {
        loadEmotionsRef.current();
      }
      focused.current = true;
    }, [])
  );

  // While the next range loads, the previous one stays visible (dimmed)
  const emotions = data?.emotions ?? [];

  const buckets = useMemo(
    () =>
      data
        ? getSharedEmotionsBuckets(data.emotions, data.period, data.range.start)
        : [],
    [data]
  );

  // Ignored once the bar is no longer in the chart, e.g. after a refresh
  const selectedBucket = buckets.find((bucket) => bucket.key === selectedKey);

  const filteredEmotions = useMemo(
    () =>
      data && selectedBucket
        ? getSharedEmotionsInBucket(emotions, data.period, selectedBucket.key)
        : emotions,
    [data, emotions, selectedBucket]
  );
  const counts = useMemo(
    () => getSharedEmotionsCounts(filteredEmotions),
    [filteredEmotions]
  );

  const onPeriodChange = useCallback((value: SharedEmotionsPeriod) => {
    setPeriod(value);
    setOffset(0);
    setSelectedKey(undefined);
  }, []);

  const onChangeOffset = useCallback((value: number) => {
    setOffset((current: number) => Math.min(current + value, 0));
    setSelectedKey(undefined);
  }, []);

  // Pressing the selected bar again shows the whole period
  const onPressBucket = useCallback((key: number) => {
    setSelectedKey((current?: number) => (current === key ? undefined : key));
  }, []);

  const onPressEmotion = useCallback(
    (item: SharedEmotionInterface) =>
      navigateTo(AccountStackNavigatorEnum.SharedEmotionScreen, { item }),
    [navigateTo]
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const start = Date.now();
    loadEmotions(() =>
      setTimeout(
        () => setRefreshing(false),
        Math.max(0, 750 - (Date.now() - start))
      )
    );
  }, [loadEmotions]);

  let totalLabel = '';
  if (data && selectedBucket) {
    totalLabel = `shared ${getSharedEmotionsBucketTitle(
      data.period,
      selectedBucket.key
    )}`;
  } else if (data) {
    totalLabel = data.offset
      ? `shared in ${getSharedEmotionsTitle(data.period, data.range)}`
      : `shared ${TOTAL_LABELS[data.period]}`;
  }

  const header = (
    <>
      <PeriodSelector
        period={period}
        title={getSharedEmotionsTitle(period, range)}
        canGoNext={offset < 0}
        onPeriodChange={onPeriodChange}
        onPrevious={() => onChangeOffset(-1)}
        onNext={() => onChangeOffset(1)}
      />
      {data ? (
        <View style={loading && AnalyticsScreenStyle.stale}>
          {/* Pressing the card outside of the bars shows the whole period */}
          <Pressable
            accessible={false}
            disabled={!selectedBucket}
            onPress={() => setSelectedKey(undefined)}
            style={AnalyticsScreenStyle.card}
          >
            <Text
              style={[AnalyticsScreenStyle.totalText, { color: colors.text }]}
            >
              {filteredEmotions.length}
            </Text>
            <Text style={AnalyticsScreenStyle.totalLabelText}>
              {filteredEmotions.length === 1 ? 'emotion' : 'emotions'}{' '}
              {totalLabel}
            </Text>
            <EmotionsChart
              buckets={buckets}
              selectedKey={selectedBucket?.key}
              onPressBucket={onPressBucket}
            />
          </Pressable>
          <View style={AnalyticsScreenStyle.card}>
            <EmotionsBreakdown
              counts={counts}
              total={filteredEmotions.length}
            />
          </View>
          {!!filteredEmotions.length && (
            <Text style={AnalyticsScreenStyle.sectionTitle}>History</Text>
          )}
        </View>
      ) : null}
    </>
  );

  return (
    <View style={[AnalyticsScreenStyle.container, { paddingTop: top + 10 }]}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={filteredEmotions}
        extraData={loading}
        keyExtractor={(item: SharedEmotionInterface) => String(item.id)}
        renderItem={({ item }) => (
          <View style={loading && AnalyticsScreenStyle.stale}>
            <SharedEmotionItem
              item={item}
              onPress={() => onPressEmotion(item)}
            />
          </View>
        )}
        ListHeaderComponent={header}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={[
          AnalyticsScreenStyle.contentContainer,
          { paddingBottom: 30 + tabBarSpace }
        ]}
      />
      {!data && <Loader />}
    </View>
  );
};
