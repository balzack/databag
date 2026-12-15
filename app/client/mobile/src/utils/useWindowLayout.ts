import {useWindowDimensions} from 'react-native';
import {layoutForWindow} from './windowLayout';

export function useWindowLayout(): 'large' | 'small' {
  const {width, height} = useWindowDimensions();
  return layoutForWindow(width, height);
}
