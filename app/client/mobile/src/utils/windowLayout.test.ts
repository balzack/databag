import {composerBottom, coverRailInset, isDuoCoverScreen, keyboardOverlap, layoutForWindow, messageListBottomInset, splashArtSize} from './windowLayout';

describe('layoutForWindow', () => {
  test('uses the split layout on the Duo inner display and on iPad', () => {
    expect(layoutForWindow(669, 951)).toBe('large');
    expect(layoutForWindow(951, 669)).toBe('large');
    expect(layoutForWindow(768, 1024)).toBe('large');
    expect(layoutForWindow(1024, 768)).toBe('large');
  });

  test('keeps one column on the cover display, on iPhone, and in a narrow Split View', () => {
    expect(layoutForWindow(466, 678)).toBe('small');
    expect(layoutForWindow(678, 466)).toBe('small');
    expect(layoutForWindow(402, 874)).toBe('small');
    expect(layoutForWindow(874, 402)).toBe('small');
    expect(layoutForWindow(475, 669)).toBe('small');
    expect(layoutForWindow(320, 951)).toBe('small');
  });
});

describe('keyboardOverlap', () => {
  test('pins to the top of a keyboard that fills the lower half', () => {
    const windowHeight = 951;
    const height = 476;
    expect(keyboardOverlap(windowHeight, {height, screenY: windowHeight - height})).toBe(476);
  });

  test('does not subtract the safe area from the keyboard frame', () => {
    expect(keyboardOverlap(951, {height: 476, screenY: 475})).toBe(476);
  });

  test('uses the frame height when screenY is not in window space', () => {
    expect(keyboardOverlap(800, {height: 300, screenY: 0})).toBe(300);
  });

  test('reports no overlap once the keyboard is gone', () => {
    expect(keyboardOverlap(678, {height: 0, screenY: 678})).toBe(0);
  });
});

describe('composerBottom', () => {
  test('replaces the tab bar with the keyboard instead of stacking them', () => {
    expect(composerBottom(336, 96, 0)).toBe(336);
    expect(composerBottom(0, 96, 0)).toBe(96);
  });

  test('keeps the list inset equal to the composer plus the keyboard', () => {
    const bottom = composerBottom(476, 34, 0);
    expect(messageListBottomInset(bottom, 64)).toBe(540);
  });
});

describe('isDuoCoverScreen', () => {
  test('is only the short Duo cover, in either orientation', () => {
    expect(isDuoCoverScreen(466, 678)).toBe(true);
    expect(isDuoCoverScreen(678, 466)).toBe(true);
    expect(isDuoCoverScreen(402, 874)).toBe(false);
    expect(isDuoCoverScreen(874, 402)).toBe(false);
    expect(isDuoCoverScreen(440, 956)).toBe(false);
    expect(isDuoCoverScreen(669, 951)).toBe(false);
    expect(isDuoCoverScreen(951, 669)).toBe(false);
    expect(isDuoCoverScreen(768, 1024)).toBe(false);
    expect(isDuoCoverScreen(375, 667)).toBe(false);
  });
});

describe('coverRailInset', () => {
  test('keeps rows clear of the rail inside the side status bar', () => {
    expect(coverRailInset(84)).toBeGreaterThanOrEqual(84);
    expect(coverRailInset(0)).toBe(64);
  });
});

describe('splashArtSize', () => {
  test('shrinks the figure on the cover display so the tagline stays clear', () => {
    const art = splashArtSize(466, 678);
    expect(art.height).toBeGreaterThan(0);
    expect(art.height).toBeLessThan(257);
    expect(art.width).toBeLessThanOrEqual(286);
  });

  test('uses the full figure on the inner display and on iPad', () => {
    expect(splashArtSize(669, 951)).toEqual({width: 286, height: 257});
    expect(splashArtSize(1024, 1366)).toEqual({width: 286, height: 257});
  });

  test('hides the figure when the window is too short', () => {
    expect(splashArtSize(678, 466)).toEqual({width: 0, height: 0});
  });
});
