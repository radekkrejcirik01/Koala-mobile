import { SharedEmotionsBucket } from '@functions/getSharedEmotionsStats';
import { SharedEmotionInterface } from '@interfaces/general.interface';

export interface MoodDaysProps {
  // One per day, oldest first
  buckets: SharedEmotionsBucket[];
  // The shared emotions in those days
  emotions: SharedEmotionInterface[];
}
