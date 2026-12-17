// Only the public embed ID supplied with the widget snippet belongs here.
export const widgetEmbedId =
  process.env.NEXT_PUBLIC_SALEON_WIDGET_ID?.trim() || "7cfda9a9-6ac9-454a-b68f-b414065c2032";
export const widgetOrigin = "https://widget.saleonbot.ru";

// Imported by next.config.ts so a misconfigured deployment fails before publication.
if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(widgetEmbedId)) {
  throw new Error("NEXT_PUBLIC_SALEON_WIDGET_ID должен содержать публичный UUID виджета. Для текущего бота оставьте поле пустым.");
}
