export interface WeekMoodProps {
  // Changing it loads the week again, for pull to refresh
  reloadKey: number;
  onPress: () => void;
}
