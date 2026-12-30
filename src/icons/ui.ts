/** Line icons in the style of the design, on a 24 × 24 grid. */
export const UI_ICONS = {
  tray: ['M4 13l3-8h10l3 8v6H4z', 'M4 13h5l1.5 3h3L15 13h5'],
  filter: ['M4 5h16l-6 7.5V19l-4-2v-4.5z'],
  plan: ['M6 3h8.5L19 7.5V21H6z', 'M9.5 11h6M9.5 15.5h6'],
  box: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M4 7.5l8 4.5 8-4.5M12 12v9'],
  branch: [
    'M8.5 5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0',
    'M8.5 19a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0',
    'M20.5 19a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0',
    'M6 7.5v9M18 16.5V9a4 4 0 0 0-4-4h-2',
  ],
  sync: ['M20 11a8 8 0 0 0-14.5-3.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14.5 3.5L20 15M20 20v-5h-5'],
  server: ['M4.5 4h15v7h-15zM4.5 13h15v7h-15z'],
  pulse: ['M3 12h4l3-8 4 16 3-8h4'],
  chat: ['M4 5h16v11H10l-5 4v-4H4z'],
  search: ['M17 10.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 1 1 13 0', 'M15.5 15.5L21 21'],
  person: ['M16 8a4 4 0 1 1-8 0a4 4 0 1 1 8 0', 'M4 21c0-5 4-7 8-7s8 2 8 7'],
  improve: ['M3 17l6-6 4 4 8-8', 'M15 7h6v6'],
} as const;

export type UiIcon = keyof typeof UI_ICONS;
