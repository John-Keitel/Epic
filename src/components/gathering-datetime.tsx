"use client";

import { useSyncExternalStore } from "react";
import { useI18n } from "@/components/i18n-provider";
import { gatheringDateTime } from "@/lib/format";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function GatheringDateTime({
  startsAt,
  fallback,
}: {
  startsAt: string;
  fallback: string;
}) {
  const { locale } = useI18n();
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  return (
    <time dateTime={startsAt}>
      {isClient ? gatheringDateTime(startsAt, locale) : fallback}
    </time>
  );
}
