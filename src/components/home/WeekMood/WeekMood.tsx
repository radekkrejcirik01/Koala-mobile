import React, { JSX, useCallback, useEffect, useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import { getRequest } from '@utils/Axios/Axios.service';
import { ResponseEmotionsGetInterface } from '@interfaces/response/Response.interface';
import { SharedEmotionInterface } from '@interfaces/general.interface';
import { SharedEmotionsPeriod } from '@enums/SharedEmotionsPeriod';
import { getSharedEmotionsBuckets } from '@functions/getSharedEmotionsStats';
import { MoodDays } from '@components/emotions/MoodDays/MoodDays';
import { WeekMoodProps } from '@components/home/WeekMood/WeekMood.props';
import { useWeekMoodStyle } from '@components/home/WeekMood/WeekMood.style';

// Monday to Sunday, like the Mood tracker's week
const getStart = () => moment().startOf('isoWeek');

// Your moods this week, tapping anywhere opens the Mood tracker
export const WeekMood = ({
  reloadKey,
  onPress
}: WeekMoodProps): JSX.Element => {
  const WeekMoodStyle = useWeekMoodStyle();

  // Undefined until loaded
  const [emotions, setEmotions] = useState<SharedEmotionInterface[]>();
  // The week moves on, so the start is taken on each load
  const [start, setStart] = useState(getStart);

  const loadEmotions = useCallback(() => {
    const from = getStart();
    const to = from.clone().endOf('isoWeek');

    const subscription = getRequest<ResponseEmotionsGetInterface>(
      `emotions?from=${from.unix()}&to=${to.unix()}`
    ).subscribe((response: ResponseEmotionsGetInterface) => {
      // A failed request keeps the last shown week
      if (response?.status) {
        setStart(from);
        setEmotions(response.data ?? []);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Sharing happens on top of Home, coming back shows the new emotion
  useFocusEffect(loadEmotions);

  useEffect(() => {
    if (reloadKey) {
      return loadEmotions();
    }
  }, [reloadKey, loadEmotions]);

  const buckets = useMemo(
    () =>
      getSharedEmotionsBuckets(
        emotions ?? [],
        SharedEmotionsPeriod.Week,
        start
      ),
    [emotions, start]
  );

  const total = emotions?.length ?? 0;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={WeekMoodStyle.card}
    >
      <View style={WeekMoodStyle.titleRow}>
        <Text style={WeekMoodStyle.titleText}>This week</Text>
        {!!emotions && (
          <Text style={WeekMoodStyle.countText}>
            {total} {total === 1 ? 'emotion' : 'emotions'}
          </Text>
        )}
      </View>
      <MoodDays buckets={buckets} emotions={emotions ?? []} />
    </TouchableOpacity>
  );
};
