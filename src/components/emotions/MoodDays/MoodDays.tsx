import React, { JSX, useMemo } from 'react';
import { Text, View } from 'react-native';
import moment from 'moment';
import { SharedEmotionsBucket } from '@functions/getSharedEmotionsStats';
import { SharedEmotionInterface } from '@interfaces/general.interface';
import { MoodDaysProps } from '@components/emotions/MoodDays/MoodDays.props';
import { useMoodDaysStyle } from '@components/emotions/MoodDays/MoodDays.style';

// The day's last shared emotion, keyed by the start of its day. Ones
// without an emoji, from before emojis were recorded, are skipped
const getLastEmotions = (
  emotions: SharedEmotionInterface[]
): Map<number, SharedEmotionInterface> => {
  const last = new Map<number, SharedEmotionInterface>();
  emotions.forEach((item: SharedEmotionInterface) => {
    if (!item.emotion) {
      return;
    }
    const day = moment.unix(item.time).startOf('day').valueOf();
    const current = last.get(day);
    if (!current || item.time > current.time) {
      last.set(day, item);
    }
  });
  return last;
};

export const MoodDays = ({ buckets, emotions }: MoodDaysProps): JSX.Element => {
  const MoodDaysStyle = useMoodDaysStyle();
  const today = moment().startOf('day').valueOf();

  const lastEmotions = useMemo(() => getLastEmotions(emotions), [emotions]);

  return (
    <View style={MoodDaysStyle.container}>
      {buckets.map((bucket: SharedEmotionsBucket) => {
        const emotion = lastEmotions.get(bucket.key)?.emotion;
        return (
          <View key={bucket.key} style={MoodDaysStyle.day}>
            <View style={MoodDaysStyle.moodView}>
              {emotion ? (
                <Text style={MoodDaysStyle.emojiText}>{emotion}</Text>
              ) : (
                <View style={MoodDaysStyle.emptyCircle} />
              )}
            </View>
            <Text
              numberOfLines={1}
              style={[
                MoodDaysStyle.labelText,
                bucket.key === today && MoodDaysStyle.todayText
              ]}
            >
              {bucket.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
};
