import {useEffect, useState, useContext, useMemo} from 'react';
import {en, fr, es, pt, de, ru, el} from '../constants/Strings';
import {useWindowDimensions} from 'react-native';
import {AppContext} from './AppContext';
import {ContextType} from './ContextType';
import {layoutForWindow} from '../utils/windowLayout';

export function useDisplayContext() {
  const app = useContext(AppContext) as ContextType;
  const dim = useWindowDimensions();
  const [strings, setStrings] = useState({});

  useEffect(() => {
    const lang = app.state.language;
    const next = lang === 'fr' ? fr : lang === 'es' ? es : lang === 'pt' ? pt : lang === 'de' ? de : lang === 'ru' ? ru : lang === 'el' ? el : en;
    setStrings(next);
  }, [app.state.language]);

  const layout = layoutForWindow(dim.width, dim.height);
  const state = useMemo(
    () => ({
      strings,
      layout,
      width: dim.width,
      height: dim.height,
    }),
    [strings, layout, dim.width, dim.height],
  );

  return {state, actions: {}};
}
