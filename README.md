
# Instagram List Cleaner

A lightweight JavaScript snippet that runs in your browser console and
automatically cleans up your Instagram **Followers** or **Following** list.

## Features

- Auto-detects which list is open (Followers or Following)
- Removes followers or unfollows accounts, depending on the open list
- Randomized delays between actions to mimic human behavior
- Configurable per-run limit
- Supports English and Portuguese interfaces
- No installation, no dependencies, no credentials required

## How to use

1. Open Instagram in a desktop browser and go to your profile.
2. Click **Followers** or **Following** to open the list dialog.
3. Press `F12`, open the **Console** tab, paste the script, and press Enter.
4. To stop it at any time, reload the page.

## Configuration

Edit the constants at the top of the script:

| Option | Description | Default |
|---|---|---|
| `LIMIT` | Maximum number of actions per run | `30` |
| `MIN_DELAY` | Minimum pause between actions (ms) | `5000` |
| `MAX_DELAY` | Maximum pause between actions (ms) | `10000` |

## Disclaimer

This script automates actions on Instagram, which violates Instagram's
Terms of Use. Using it may result in temporary action blocks or account
suspension. Use at your own risk. The author is not responsible for any
consequences resulting from its use.

## License

MIT
