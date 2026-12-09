import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { ReducerProps } from '@store/index/index.props.ts';
import COLORS from '@constants/COLORS.ts';
import { useThemeSelectStyle } from '@components/profile/ThemeSelect/ThemeSelect.style.ts';
import { useTheme } from '@hooks/useTheme.ts';
import { FormIntro } from '@components/profile/FormIntro/FormIntro';
import { AppearanceService } from '@utils/general/AppearanceService';
import { APPEARANCES } from '@constants/APPEARANCES';

export const ThemeSelect = () => {
  const ThemeSelectStyle = useThemeSelectStyle();
  const { theme, isDark } = useTheme();
  const { colors } = theme;

  const { appearance } = useSelector((state: ReducerProps) => state.user);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={ThemeSelectStyle.container}
    >
      <View>
        <FormIntro
          emoji="🎨"
          emojiBackgroundColor={COLORS.PASTEL_PURPLE}
          title="Choose your theme"
        />
        <Text style={ThemeSelectStyle.sectionTitle}>Appearance</Text>
        <View
          style={[
            ThemeSelectStyle.appearanceCard,
            {
              backgroundColor: isDark ? colors.surface : colors.surface_200
            }
          ]}
        >
          {APPEARANCES.map((item, index) => (
            <TouchableOpacity
              key={item.value}
              activeOpacity={0.7}
              onPress={() => AppearanceService.set(item.value)}
              style={[
                ThemeSelectStyle.appearanceRow,
                index === APPEARANCES.length - 1 && ThemeSelectStyle.noBorder
              ]}
            >
              <Text style={ThemeSelectStyle.appearanceName}>{item.name}</Text>
              {item.value === appearance && (
                <Text style={ThemeSelectStyle.appearanceCheck}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};
