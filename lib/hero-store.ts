"use client";

import { useSyncExternalStore } from "react";
import type { FlavorId } from "./products";

const listeners = new Set<() => void>();
let activeVariant: FlavorId = "habanero";

const getServerVariant = (): FlavorId => "habanero";

export function useHeroVariant(): FlavorId {
  return useSyncExternalStore(heroVariant.subscribe, heroVariant.get, getServerVariant);
}

export const heroVariant = {
  get: () => activeVariant,
  set: (id: FlavorId) => {
    if (id === activeVariant) return;
    activeVariant = id;
    listeners.forEach((listener) => listener());
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export const heroPointer = {
  x: 0,
  y: 0,
  drag: 0,
  dragging: false,
  scroll: 0,
  spin: 0,
};
