const offsets = new Map<string, number>();

export function conversationScrollKey(cardId: string | null | undefined, channelId: string | null | undefined) {
  return `${cardId ?? ''}:${channelId ?? ''}`;
}

export function saveConversationScroll(key: string, offset: number) {
  if (!key || !Number.isFinite(offset) || offset < 0) {
    return;
  }
  offsets.set(key, offset);
}

export function readConversationScroll(key: string) {
  return offsets.get(key) ?? 0;
}
