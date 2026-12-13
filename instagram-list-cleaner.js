(async () => {
  const LIMIT = 30;
  const MIN_DELAY = 5000;
  const MAX_DELAY = 10000;

  const MODES = {
    following: {
      rowLabels: ['seguindo', 'following'],
      confirmLabels: ['deixar de seguir', 'unfollow'],
      done: 'Unfollowed'
    },
    followers: {
      rowLabels: ['remover', 'remove'],
      confirmLabels: ['remover', 'remove'],
      done: 'Removed'
    }
  };

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const rand = (a, b) => Math.floor(Math.random() * (b - a)) + a;

  const dialogs = () => [...document.querySelectorAll('div[role="dialog"]')];

  const findButtons = (root, labels) =>
    [...root.querySelectorAll('button, div[role="button"]')]
      .filter(el => labels.includes(el.textContent.trim().toLowerCase()));

  const scroller = () => {
    const d = dialogs()[0];
    return d && [...d.querySelectorAll('div')].find(el => {
      const s = getComputedStyle(el).overflowY;
      return (s === 'auto' || s === 'scroll') && el.scrollHeight > el.clientHeight;
    });
  };

  const detectMode = () => {
    const path = location.pathname.toLowerCase();
    if (path.includes('/following')) return 'following';
    if (path.includes('/followers')) return 'followers';
    const d = dialogs()[0];
    if (!d) return null;
    if (findButtons(d, MODES.followers.rowLabels).length) return 'followers';
    if (findButtons(d, MODES.following.rowLabels).length) return 'following';
    return null;
  };

  const modeName = detectMode();
  if (!modeName) {
    console.log('Could not detect the list. Open the "Followers" or "Following" dialog first.');
    return;
  }

  const mode = MODES[modeName];
  console.log(`Mode detected: ${modeName}`);

  const skipped = new WeakSet();
  let count = 0;
  let emptyRounds = 0;

  while (count < LIMIT && emptyRounds < 4) {
    const list = dialogs()[0];
    if (!list) {
      console.log('List dialog closed or not found.');
      break;
    }

    const btn = findButtons(list, mode.rowLabels).find(b => !skipped.has(b));
    if (!btn) {
      const sc = scroller();
      if (sc) sc.scrollTop = sc.scrollHeight;
      emptyRounds++;
      await sleep(2500);
      continue;
    }
    emptyRounds = 0;

    btn.click();
    await sleep(1200);

    const all = dialogs();
    const confirmRoot = modeName === 'followers' ? all[all.length - 1] : document;
    const confirm = confirmRoot && all.length > (modeName === 'followers' ? 1 : 0)
      ? findButtons(confirmRoot, mode.confirmLabels)[0]
      : null;

    if (confirm) {
      confirm.click();
      count++;
      console.log(`${mode.done}: ${count}`);
    } else {
      skipped.add(btn);
      console.log('Confirmation button not found, skipping.');
    }

    await sleep(rand(MIN_DELAY, MAX_DELAY));
  }

  console.log(`Done. Total: ${count}`);
})();

// Disclaimer
//This script automates actions on Instagram, which violates Instagram's
//Terms of Use. Using it may result in temporary action blocks or account
//suspension. Use at your own risk. The author is not responsible for any
//consequences resulting from its use.
