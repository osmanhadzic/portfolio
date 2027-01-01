import { type ComponentType, lazy } from "react";

/** React.lazy, but renders synchronously once `preload()` has finished. */
export function lazyWithPreload(
  load: () => Promise<{ default: ComponentType }>,
) {
  let Loaded: ComponentType | null = null;
  const Lazy = lazy(load);

  const Component = () => (Loaded ? <Loaded /> : <Lazy />);
  const preload = async () => {
    Loaded = (await load()).default;
  };

  return Object.assign(Component, { preload });
}
