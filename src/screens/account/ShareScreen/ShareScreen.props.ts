import { RouteProp } from '@react-navigation/native';

export interface ShareScreenProps {
  route: RouteProp<
    {
      params:
        | {
            // Opened from a chat, the emotion goes straight to this friend
            friend?: { id: number; name: string };
          }
        | undefined;
    },
    'params'
  >;
}
