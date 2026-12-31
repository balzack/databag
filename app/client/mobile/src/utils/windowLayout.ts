// Window-size layout for iPhone, iPad, and iPhone Duo.
//
// Apple's size classes, not the device model, decide the layout. The Duo's
// outer display is compact in both orientations (466 x 678 and 678 x 466
// points). Its inner display is regular x regular in both orientations
// (669 x 951 and 951 x 669). Split View on the inner display can be as
// narrow as about a third of that. React Native does not expose the trait
// collection, so this uses the same boundary in points: wide enough for a
// sidebar and tall enough that the sidebar is not a landscape phone.

export const WIDE_LAYOUT_MIN_WIDTH = 600;
export const WIDE_LAYOUT_MIN_HEIGHT = 520;

// Round icon buttons on the Duo cover's right edge. The cover already
// reserves about 84pt there for the side status bar.
export const COVER_RAIL_BUTTON = 48;

export function isDuoCoverScreen(width: number, height: number): boolean {
  const shortSide = Math.min(width, height);
  const longSide = Math.max(width, height);
  // Published cover size is 466 x 678 in both orientations. Slab iPhones are
  // taller, and the inner display and iPad are larger on the short side.
  return shortSide >= 440 && shortSide <= 520 && longSide >= 620 && longSide <= 760;
}

export function coverRailRight(safeRight: number): number {
  if (safeRight > COVER_RAIL_BUTTON) {
    return (safeRight - COVER_RAIL_BUTTON) / 2;
  }
  return 8;
}

export function coverRailInset(safeRight: number): number {
  return Math.max(safeRight, coverRailRight(safeRight) + COVER_RAIL_BUTTON + 8);
}

export function layoutForWindow(width: number, height: number): 'large' | 'small' {
  if (width >= WIDE_LAYOUT_MIN_WIDTH && height >= WIDE_LAYOUT_MIN_HEIGHT) {
    return 'large';
  }
  return 'small';
}

// How far the keyboard covers the bottom of the window.
//
// UIKit's UIKeyboardLayoutGuide.top is this edge. React Native does not
// expose the guide, so the keyboard notification frame is used instead:
// screenY is the top of the keyboard in screen coordinates, for a docked
// keyboard, a full-width keyboard, and a split keyboard. The safe area is
// not subtracted. The guide already covers that area, and subtracting it
// leaves a gap between the composer and the fold.
export function keyboardOverlap(
  windowHeight: number,
  frame?: {height?: number; screenY?: number} | null,
): number {
  if (!frame) {
    return 0;
  }
  const height = Number.isFinite(frame.height) ? Math.max(0, frame.height as number) : 0;
  const screenY = frame.screenY;
  if (windowHeight > 0 && typeof screenY === 'number' && Number.isFinite(screenY)) {
    const fromBottom = windowHeight - screenY;
    if (fromBottom >= 0 && Math.abs(fromBottom - height) <= 80) {
      return fromBottom;
    }
  }
  return height;
}

// Where the floating composer sits. An open keyboard replaces the resting
// inset (tab bar or home indicator). It is not added to it.
export function composerBottom(overlap: number, restingBottom: number, keyboardOffset: number): number {
  if (overlap > 0) {
    return Math.max(0, overlap + keyboardOffset);
  }
  return Math.max(0, restingBottom);
}

export function messageListBottomInset(bottom: number, composerHeight: number): number {
  return Math.max(0, bottom + Math.max(0, composerHeight));
}

// The login splash used to center a fixed illustration on top of the title.
// On the Duo cover display (466 x 678) that drawing covers the tagline.
// Keep it in the stack under the tagline, and drop it when the window is
// too short to show a readable figure without covering the buttons.
export function splashArtSize(
  windowWidth: number,
  windowHeight: number,
  options?: {maxWidth?: number; maxHeight?: number; reserved?: number; minHeight?: number},
): {width: number; height: number} {
  const maxWidth = options?.maxWidth ?? 286;
  const maxHeight = options?.maxHeight ?? 257;
  const reserved = options?.reserved ?? 460;
  const minHeight = options?.minHeight ?? 80;
  const available = windowHeight - reserved;
  if (!(available >= minHeight) || !(windowWidth > 48) || !(maxHeight > 0)) {
    return {width: 0, height: 0};
  }
  const height = Math.min(maxHeight, available);
  const width = Math.min(maxWidth, windowWidth - 48, height * (maxWidth / maxHeight));
  return {width, height};
}
