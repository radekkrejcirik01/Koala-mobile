import React, { JSX } from 'react';
import { Text, View } from 'react-native';
import { TabHeaderProps } from '@components/general/TabHeader/TabHeader.props';
import { useTabHeaderStyle } from '@components/general/TabHeader/TabHeader.style';

// The header of every tab screen, the title in the middle
export const TabHeader = ({
  title,
  leftComponent,
  rightComponent
}: TabHeaderProps): JSX.Element => {
  const TabHeaderStyle = useTabHeaderStyle();

  return (
    <View style={TabHeaderStyle.container}>
      <View style={TabHeaderStyle.side}>{leftComponent}</View>
      <Text style={TabHeaderStyle.titleText}>{title}</Text>
      <View style={[TabHeaderStyle.side, TabHeaderStyle.rightSide]}>
        {rightComponent}
      </View>
    </View>
  );
};
