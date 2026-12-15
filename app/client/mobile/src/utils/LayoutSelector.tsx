import React from 'react';
import {useWindowLayout} from './useWindowLayout';

interface LayoutSelectorProps<T> {
  SmallComponent: React.ComponentType<T>;
  LargeComponent: React.ComponentType<T>;
  props: T;
}

export function LayoutSelector<T>({SmallComponent, LargeComponent, props}: LayoutSelectorProps<T>) {
  const layout = useWindowLayout();
  if (layout === 'large') {
    return <LargeComponent {...props} />;
  }
  return <SmallComponent {...props} />;
}

export function createLayoutComponent<T>(SmallComponent: React.ComponentType<T>, LargeComponent: React.ComponentType<T>) {
  return function LayoutComponent(props: T) {
    return <LayoutSelector SmallComponent={SmallComponent} LargeComponent={LargeComponent} props={props} />;
  };
}
