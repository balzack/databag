import {useEffect, useRef, useState} from 'react';
import {Keyboard, KeyboardEvent, Platform, useWindowDimensions} from 'react-native';
import {keyboardOverlap} from './windowLayout';

// Tracks the keyboard the way UIKeyboardLayoutGuide does: the distance from
// the bottom of the window to the top of the keyboard frame. The list and
// the channel pane read this and keep their own height.
export function useKeyboardOverlap(): number {
  const {height} = useWindowDimensions();
  const heightRef = useRef(height);
  heightRef.current = height;
  const frameRef = useRef<{height?: number; screenY?: number} | null>(null);
  const [overlap, setOverlap] = useState(0);

  useEffect(() => {
    setOverlap(keyboardOverlap(height, frameRef.current));
  }, [height]);

  useEffect(() => {
    const onFrame = (event: KeyboardEvent) => {
      frameRef.current = event.endCoordinates;
      setOverlap(keyboardOverlap(heightRef.current, event.endCoordinates));
    };
    const onHide = () => {
      frameRef.current = null;
      setOverlap(0);
    };
    const frameEvent = Platform.OS === 'ios' ? 'keyboardWillChangeFrame' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const frameSub = Keyboard.addListener(frameEvent, onFrame);
    const hideSub = Keyboard.addListener(hideEvent, onHide);
    return () => {
      frameSub.remove();
      hideSub.remove();
    };
  }, []);

  return overlap;
}
