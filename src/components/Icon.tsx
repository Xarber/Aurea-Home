// SPDX-License-Identifier: AGPL-3.0-only
import React from 'react';
import Svg, { Path, Rect, Circle, Line, Polyline } from 'react-native-svg';
import type { IconName } from '../model/catalog';
export function Icon({
  name,
  size = 24,
  color = 'white',
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  const paths=iconPaths;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={name === 'wifi' ? 1.8 : 1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'apps' ? (
        <>
          {[4, 14].flatMap((x) =>
            [4, 14].map((y) => (
              <Rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="6"
                height="6"
                rx="1.4"
              />
            )),
          )}
        </>
      ) : name === 'play' ? (
        <Path d="M7 4l14 8-14 8z" fill={color} stroke="none" />
      ) : name === 'pause' ? (
        <>
          <Rect x="6" y="4" width="4" height="16" rx="1" fill={color} />
          <Rect x="14" y="4" width="4" height="16" rx="1" fill={color} />
        </>
      ) : name === 'apple' ? (
        <Path
          d="M16 3c-2 0-4 2-4 4 2 0 4-2 4-4M12 8c-3-3-8-1-8 4 0 4 3 9 5 9l3-1 3 1c2 0 4-4 5-6-4-1-4-5-1-7-2-2-5-1-7 0"
          fill={color}
          stroke="none"
        />
      ) : (
        <Path d={paths[name] ?? paths.apps} />
      )}
      {name === 'wifi' && (
        <Circle cx={12} cy={20} r={1} fill={color} stroke="none" />
      )}
      {name === 'music' && (
        <>
          <Circle cx="6" cy="17" r="3" fill={color} />
          <Circle cx="18" cy="15" r="3" fill={color} />
        </>
      )}
      {name === 'sun' && <Circle cx="12" cy="12" r="4" />}
      {name === 'remote' && <Circle cx="12" cy="9" r="3" />}
      {name === 'settings' && <Circle cx="12" cy="12" r="3" />}
    </Svg>
  );
}

const iconPaths: Partial<Record<IconName,string>> = {
  right:'M9 5l7 7-7 7',
  person:'M16 7a4 4 0 11-8 0 4 4 0 018 0M4 21v-2a8 6 0 0116 0v2Z',
  people:'M13 8a3.6 3.6 0 11-7.2 0A3.6 3.6 0 0113 8M2 20v-1a7.4 5 0 0114.8 0v1ZM16 5a3 3 0 010 6M18 14a5 5 0 014 5v1h-2',
  palette:'M12 2C6 2 2 6 2 12s4 10 10 10c3 0 3-2 2-4s0-3 2-3h2c6 0 5-13-6-13ZM7 10v.5M11 7v.5M16 9v.5M7 15v.5',
  clock:'M22 12a10 10 0 11-20 0 10 10 0 0120 0ZM12 6v6l4 2',
  moon:'M21 14A9 9 0 0110 3 9.5 9.5 0 1021 14Z',
  timer:'M20 14a8 8 0 11-16 0 8 8 0 0116 0M10 2h4M12 2v3M18 8l2-2M12 14l3-4',
  calendar:'M3 8V6a2 2 0 012-2h14a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V8M3 9h18M8 2v4M16 2v4M8 13h2M14 13h2M8 17h2',
  list:'M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17M10 6h11M10 12h11M10 18h11',
  note:'M5 3h14a2 2 0 012 2v9l-7 7H5a2 2 0 01-2-2V5a2 2 0 012-2M14 21v-5a2 2 0 012-2h5M7 8h10M7 12h4',
  plus:'M5 12h14M12 5v14',
  search:'M17 10a7 7 0 11-14 0 7 7 0 0114 0M15 15l6 6',
  pencil:'M4 16L17 3a1.8 1.8 0 012.5 0L21 4.5a1.8 1.8 0 010 2.5L8 20l-5 1 1-5ZM15 5l4 4',
  trash:'M3 6h18M9 6V3h6v3M6 6l1 14a1 1 0 001 1h8a1 1 0 001-1l1-14M10 10v7M14 10v7',
  folder:'M2 6a2 2 0 012-2h5l3 3h8a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6ZM2 10h20',
  sliders:'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 11-6 0 3 3 0 016 0M18 17a3 3 0 11-6 0 3 3 0 016 0',
  cloud:'M6 18a4.5 4.5 0 01-.4-9A6.5 6.5 0 0118 10a4 4 0 010 8Z',
  language:'M22 12a10 10 0 11-20 0 10 10 0 0120 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
  lock:'M6 10V8a6 6 0 0112 0v2M5 10h14a1 1 0 011 1v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9a1 1 0 011-1ZM12 14v3',
  queue:'M3 5h18M3 11h10M3 17h7M16 12l6 4-6 4Z',
  expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
  weather:'M6 20a4 4 0 010-8 5.5 5.5 0 0110.5.5A3.8 3.8 0 1118 20ZM16 10a4 4 0 00-7-3M13 2v1M20 5l-1 1M21 10h1M5 5l1 1',
  news:'M4 5h13v13a2 2 0 004 0V8h-4M19 20H5a2 2 0 01-2-2V5h1M7 9h6M7 13h6M7 16h4',
  pin:'M9 3h10v2l-2 1-1 6 3 3H5l3-3 1-6-2-1V3ZM12 15v7',
  battery:'M2 8a1 1 0 011-1h15a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1ZM22 10v4M5 10v4M8 10v4M11 10v4',
  keyboard:'M4 5h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',
  heart:'M12 21L3.7 12C-2 5 7 0 12 7c5-7 14-2 8.3 5Z',
  waves:'M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0',
  route:'M8 17a3 3 0 11-6 0 3 3 0 016 0ZM22 6a3 3 0 11-6 0 3 3 0 016 0ZM8 17h10a2.5 2.5 0 000-5H6a3 3 0 010-6h10',
  chart:'M3 3v18h18M6 15l5-6 4 3 6-7',
  trophy:'M7 3h10v7a5 5 0 01-10 0ZM7 5H3v2a4 4 0 004 4M17 5h4v2a4 4 0 01-4 4M12 15v5M7 21h10',

    playpause:'M3 4l10 8-10 8z M16 4v16 M21 4v16',
    menu:'M4 6h16 M4 12h16 M4 18h16',
    back: 'M14 5l-7 7 7 7',
    code: 'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
    info: 'M12 11v7 M12 7h.01 M22 12a10 10 0 11-20 0 10 10 0 0120 0',
    inputs: 'M5 3h14v7H5z M8 10v5h8v-5 M12 15v6',
    music: 'M9 17V5l12-2v12 M9 7l12-2',
    film: 'M3 3h18v18H3z M7 3v18 M17 3v18 M3 8h4 M3 16h4 M17 8h4 M17 16h4',
    airplay: 'M4 16H3V3h18v13h-1 M12 13l7 8H5z',
    tv: 'M3 7h18v14H3z M8 2l4 5 4-5',
    game: 'M7 8h10c4 0 6 11 3 12-2 1-4-3-5-3H9c-1 0-3 4-5 3C1 19 3 8 7 8z M7 10v6 M4 13h6 M17 12h.01 M19 15h.01',
    remote:
      'M9 2h6a3 3 0 013 3v14a3 3 0 01-3 3H9a3 3 0 01-3-3V5a3 3 0 013-3z M10 16h4 M10 19h4',
    wifi: 'M3 8C8 3.5 16 3.5 21 8 M6 12C9.5 9 14.5 9 18 12 M9 16C10.7 14.6 13.3 14.6 15 16',
    volume: 'M4 9h4l5-4v14l-5-4H4z M17 8a7 7 0 010 8 M20 5a11 11 0 010 14',
    sun: 'M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1 1 M18 18l1 1 M5 19l1-1 M18 6l1-1',
    chevron: 'M6 9l6 6 6-6',
    close: 'M6 6l12 12 M6 18L18 6',
    home: 'M3 10l9-8 9 8 M5 9v12h5v-7h4v7h5V9',
    check: 'M5 12l4 4L20 5',
    wallpaper: 'M3 3h18v18H3z M3 17l6-6 5 5 3-3 4 4',
    settings: 'M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z',
    previous: 'M5 5v14 M19 5l-11 7 11 7z',
    next: 'M19 5v14 M5 5l11 7-11 7z',
};
