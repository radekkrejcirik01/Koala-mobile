import AddFriend from '@assets/webp/AddFriend.webp';
import Back from '@assets/webp/Back.webp';
import Clean from '@assets/webp/Clean.webp';
import Send from '@assets/webp/Send.webp';
import Stats from '@assets/webp/Stats.webp';

export enum IconEnum {
  ADD_FRIEND = 'AddFriend',
  BACK = 'Back',
  CLEAN = 'Clean',
  SEND = 'Send',
  STATS = 'Stats'
}

export const ICONS = {
  [IconEnum.ADD_FRIEND]: AddFriend,
  [IconEnum.BACK]: Back,
  [IconEnum.CLEAN]: Clean,
  [IconEnum.SEND]: Send,
  [IconEnum.STATS]: Stats
};
