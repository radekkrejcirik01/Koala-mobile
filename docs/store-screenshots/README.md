# Store screenshots

How to produce the App Store and Google Play screenshots with mock data.

The app runs against a fake backend (`src/utils/Axios/Axios.mock.ts`), a small
dev-only driver switches screens, `capture.sh` grabs the raw screens, and the
`compose_*.py` scripts frame them into the final store images.

| File | What it does |
| --- | --- |
| `src/utils/Axios/Axios.mock.ts` | Fake API responses: user, friends, chats, moods |
| `capture.sh` | Captures the raw screens on iOS and/or Android |
| `slides.py` | Order, headline and subtitle of every screenshot |
| `compose_ios.py` | Builds the App Store images |
| `compose_android.py` | Builds the Google Play images and the feature graphic |

## Output

| Store | Folder | Size |
| --- | --- | --- |
| App Store, iPhone 6.9" | `6.9-inch (1320x2868)/` | 1320 × 2868 |
| App Store, iPhone 6.1"/6.3" | `6.3-inch (1206x2622)/` | 1206 × 2622 |
| Google Play, phone | `phone (1080x1920)/` | 1080 × 1920 |
| Google Play, feature graphic | `feature_graphic (1024x500).png` | 1024 × 500 |

Each folder also gets an `_overview.png` with all images side by side. It is
only a preview, don't upload it.

Google Play rejects screenshots whose long side is more than twice the short
side, so the iPhone images can't be reused there. The Play layout lets the
phone run off the bottom edge to keep the app readable at 9:16.

## Requirements

- macOS (the scripts use the system SF Pro Rounded font)
- Metro running (`yarn start`)
- iOS: a booted simulator with the dev build installed. Use an iPhone with a
  6.3" screen (e.g. iPhone 18 Pro, captures are 1206 × 2622)
- Android: the `Pixel_9` emulator with the dev build installed
- Pillow:

  ```bash
  python3 -m venv /tmp/screenshots-venv
  /tmp/screenshots-venv/bin/pip install pillow
  ```

Start the emulator and install the Android build:

```bash
~/Library/Android/sdk/emulator/emulator -avd Pixel_9 &
yarn android --no-packager
```

If `yarn android` fails at the end with `spawnSync adb ENOENT`, the app is
installed but `adb` isn't on your PATH. That's fine, `capture.sh` launches the
app itself.

The device must be logged in, any account works since the mocks replace all
API responses.

## 1. Turn on the mocks

In `src/utils/Axios/Axios.instance.ts`:

```ts
const MOCK_DATA = __DEV__ && true;
```

While this is on, the app never calls the real backend. Sending messages,
sharing moods etc. only pretend to succeed.

## 2. Add the screen driver

The driver polls a local server that `capture.sh` runs and resets the
navigation to the requested screen. Create `src/utils/ScreenshotDriver.ts`:

```ts
// TEMPORARY: drives navigation from a local server for store screenshots
import { LogBox } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { navigationRef } from '@utils/getCurrentRouteName';
import { PersistStorage } from '@utils/PersistStorage/PersistStorage';
import { PersistStorageKeys } from '@utils/PersistStorage/PersistStorage.enum';
import { AppearanceService } from '@utils/general/AppearanceService';
import { Appearances } from '@enums/appearance';

// Hides the dev warning toast at the bottom of the screen
LogBox.ignoreAllLogs();

// Keeps the onboarding hints out of the screenshots
PersistStorage.setItem(PersistStorageKeys.SWIPE_HINT_SEEN, '1').catch();
PersistStorage.setItem(PersistStorageKeys.SUPPORT_HINT_SEEN, '1').catch();

const TABS = ['HomeScreen', 'AnalyticsScreen', 'ProfileScreen'];

let last = '';

setInterval(() => {
  fetch(`http://localhost:8799/command?t=${Date.now()}`, {
    headers: { 'Cache-Control': 'no-cache' }
  })
    .then((response) => response.json())
    .then(({ key, screen, theme, params }) => {
      if (key === last || !navigationRef.isReady()) {
        return;
      }
      last = key;
      if (theme === 'light' || theme === 'dark') {
        AppearanceService.set(
          theme === 'light' ? Appearances.LIGHT : Appearances.DARK
        );
      }
      // Opens the support overlay on the chat's first supportable emotion
      (global as { openSupport?: boolean }).openSupport = !!params?.openSupport;
      // Tab screens open their tab, anything else is pushed over Chats
      const tab = TABS.includes(screen) ? screen : 'HomeScreen';
      const routes: Array<{ name: string; params?: object; state?: object }> = [
        {
          name: 'MainTabs',
          state: {
            index: TABS.indexOf(tab),
            routes: TABS.map((name) => ({ name }))
          }
        }
      ];
      if (!TABS.includes(screen)) {
        routes.push({ name: screen, params });
      }
      navigationRef.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {
              name: 'AccountStack',
              state: { index: routes.length - 1, routes }
            }
          ]
        })
      );
    })
    .catch(() => {});
}, 700);
```

And import it in `src/navigation/index.tsx`, below the `navigationRef` import:

```ts
import '@utils/ScreenshotDriver';
```

The support overlay only opens on a tap, so for the `3_support` capture add
this to `EmotionMessageItem.tsx`, above `localTime`:

```ts
// TEMPORARY: store screenshots, see ScreenshotDriver.ts
useEffect(() => {
  const screenshot = global as { openSupport?: boolean };
  if (!supportable || !screenshot.openSupport) {
    return undefined;
  }
  screenshot.openSupport = false;
  const timeout = setTimeout(onPressPill, 1500);
  return () => clearTimeout(timeout);
}, [onPressPill, supportable]);
```

## 3. Capture

The store screenshots are always dark mode only, so capture with `THEME=dark`:

```bash
THEME=dark docs/store-screenshots/capture.sh both /tmp/screenshots/raw
```

Use `ios` or `android` instead of `both` to capture one platform. The script:

- sets a clean status bar (9:41, full battery and signal) and resets it when
  done
- relaunches the app and waits 20 s for the bundle to load (set `LOAD_WAIT=40`
  if the first captures still show the previous screen)
- opens every screen and saves `<name>.png` to `raw/ios` and `raw/android`

Look through the raw captures before composing. Images load from the network,
so if an avatar is missing, run the capture again.

## 4. Compose

Pass `dark`, so the frame uses the app's dark background `#16120f` and light
text:

```bash
cd docs/store-screenshots
/tmp/screenshots-venv/bin/python compose_ios.py /tmp/screenshots/raw/ios ~/Desktop/Koala-AppStore dark
/tmp/screenshots-venv/bin/python compose_android.py /tmp/screenshots/raw/android ~/Desktop/Koala-PlayStore dark
```

The Play feature graphic needs the cut-out `src/assets/illustrations/room-dark.png`,
which was removed from the app, so restore it from git history before running
`compose_android.py`.

The tab bar's Liquid Glass can come out grey on the first screen captured
after launch, so `capture.sh` opens Analytics first. If the Chats capture
still has a grey tab bar, capture again.

Headlines and subtitles live in `slides.py`, used by both stores. To add or
remove a screenshot, change `SLIDES` there and the `capture` calls at the
bottom of `capture.sh`.

## 5. Clean up

Don't commit or release with the screenshot setup on:

- [ ] `MOCK_DATA` back to `__DEV__ && false`
- [ ] delete `src/utils/ScreenshotDriver.ts`
- [ ] remove `import '@utils/ScreenshotDriver';` from `src/navigation/index.tsx`
- [ ] remove the `TEMPORARY` effect from `EmotionMessageItem.tsx`
- [ ] close the emulator (`adb emu kill`)

## Editing the mock data

Everything is in `src/utils/Axios/Axios.mock.ts`. The `route` function maps
each endpoint to a response, anything not listed (all POST/PUT/DELETE requests)
returns `success`.

| Constant | Shown on |
| --- | --- |
| `ME` | Your profile photo on Home |
| `FRIENDS` | Friends list, chat names and photos |
| `INVITES` | Friend invites, and the badge on the add-friend button |
| `CHATS` | Chats list and every conversation |
| `MOOD_PATTERN` | Analytics charts and history |
| `unread` in `CHAT_LIST` | The unread dots, and the badge on the Chats button |

Keep these in mind when changing them:

- **Chats are a list of episodes, oldest first.** Each episode is a mood,
  the support for it and the messages after it. `getMessages` builds them:
  `sharedBy` shared the mood and the other person sent support. Older
  episodes give the chat some history, so it doesn't look like it just
  started. Set `unsupported: true` on the last episode to leave the friend's
  mood without support, so the chat shows the support button on it.
- **Keep it everyday.** Koala is about how people are really doing, so most
  moods are ordinary struggles (sleep, work, rent, family) with a few good
  days in between, not only good news.
- **The Chats preview comes from the last message** of each chat, so the list
  and the conversation always match.
- **Unread chats are the ones with `seen: 0`.** The badge counts them.
- **Moods have no custom text.** The app sends the mood's own label
  ("Super good", "Meh", …), so the generator uses the label from `EMOTIONS`.
- **Keep the moods balanced.** `MOOD_PATTERN` mixes good and bad moods on
  purpose. Analytics shows the total count of the week, it depends on the day
  and time you capture.
- **Profile photos** come from randomuser.me (`avatar('women/27')`). Browse
  `https://randomuser.me/api/portraits/women/<0-99>.jpg` (or `men/`) to pick
  others. They're meant for demo use. For full rights, replace them with
  licensed stock photos or photos of people who agreed to it.
- **`URLSearchParams.get` isn't implemented in React Native**, parse query
  strings by hand like `route` does.

## Gotchas

- **The status bar clock follows the simulator's region.** With a European
  region it shows `09.41`. Switch it to English (US) for the capture with
  `xcrun simctl spawn booted defaults write -g AppleLocale en_US` and reboot
  the simulator, then set it back.
- **Capture Home before Chats.** Opening Chats marks the chats as seen and
  clears the badge on Home.
- **"Last online" only shows for 7 seconds** after a chat opens, then the
  header switches to the username. `capture.sh` waits 4 seconds for the chat.
- **Android shows a settings gear and a "no screen lock" shield** next to the
  clock that demo mode can't hide. `compose_android.py` paints over them.
- **The Dynamic Island and punch-hole camera** aren't in the raw captures, the
  compose scripts draw them on the frame.
- **The iOS Share screen opens as a sheet**, so its capture shows the dimmed
  Home screen behind the status bar. That's how the app looks.
