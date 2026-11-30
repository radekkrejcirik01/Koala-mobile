import React, { JSX, useCallback, useState } from 'react';
import { Text } from 'react-native';
import moment from 'moment';
import { useAppState } from '@hooks/useAppState';
import { TodayDateProps } from '@components/home/TodayDate/TodayDate.props';
import { useTodayDateStyle } from '@components/home/TodayDate/TodayDate.style';

// Like "Monday, 30. 11."
const getDate = () => moment().format('dddd, DD. MM.');

export const TodayDate = ({ style }: TodayDateProps): JSX.Element => {
  const TodayDateStyle = useTodayDateStyle();
  const [date, setDate] = useState<string>(getDate);

  // The day may change while the app is in the background
  useAppState(useCallback(() => setDate(getDate()), []));

  return (
    <Text style={[TodayDateStyle.text, style]} numberOfLines={1}>
      {date}
    </Text>
  );
};
