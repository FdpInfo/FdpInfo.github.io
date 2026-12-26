"use client";

import type { Draw, Options } from "../types";
import { useCount } from "./clock";
import { REGULAR_40, SEMI_35, wide } from "./fonts";
import { follows, paint, paintInk } from "./ink";
import { Layer, Rect, Words } from "./parts";

const PAD = 6;
const FIRST = 19;
const STEP = 13;
const BAR = 4;
const STATE = "Connected";
const SONG = "Seventeen Blocks to Mid";
const ARTISTS = "The Skyforge Players";
const ALBUM = "Islands, Vol. 64";
const [START, LENGTH] = [72, 220];

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function cut(text: string, width: number): string {
  if (wide(SEMI_35, text) <= width) return text;
  let end = text.length;
  while (end && wide(SEMI_35, `${text.slice(0, end)}...`) > width) end--;
  return `${text.slice(0, end)}...`;
}

type TrackProps = { options: Options; width: number; bar: number; moving: boolean };

function Track({ options, width, bar, moving }: TrackProps) {
  const now = (START + useCount(moving, 1000)) % LENGTH;
  const inner = width - PAD * 2;
  const [first, second] = [paintInk(options.PrimaryText), paintInk(options.SecondaryText)];
  const lines: [text: string, ink: string][] = [
    [SONG, first],
    [ARTISTS, second],
    ...(options.ShowAlbum ? [[ALBUM, second] as [string, string]] : []),
    [`${clock(now)} / ${clock(LENGTH)}`, second],
    ["Playing", paintInk(options.AccentColor)],
  ];
  return (
    <>
      {lines.map(([text, ink], index) => (
        <Words key={index} face={SEMI_35} x={PAD} y={FIRST + index * STEP} text={cut(text, inner)} ink={ink} />
      ))}
      {options.ShowProgressBar ? (
        <Rect x={PAD} y={bar} w={inner} h={BAR} radius={BAR / 2} ink={paint(options.ProgressBackground)}>
          <Rect w={(inner * now) / LENGTH} h={BAR} radius={BAR / 2} ink={paint(options.AccentColor)} />
        </Rect>
      ) : null}
    </>
  );
}

export const spotifyDisplay: Draw = ({ options, moving }) => {
  const width = Number(options.CardWidth);
  const lines = options.ShowAlbum ? 5 : 4;
  const height = FIRST + PAD + lines * STEP + (options.ShowProgressBar ? BAR * 2 : 0);
  return {
    box: [0, 0, width, height],
    node: (
      <Layer moving={moving} turn={follows(options)}>
        <Rect
          w={width}
          h={height}
          radius={Number(options.CornerRadius)}
          ink={paint(options.BackgroundColor)}
        >
          <Rect x={PAD - 0.5} y={7.5} w={5} h={5} radius={2.5} ink={paint(options.AccentColor)} />
          <Words face={REGULAR_40} x={15} y={PAD} text="Spotify" ink={paintInk(options.PrimaryText)} />
          <Words
            face={SEMI_35}
            x={width - PAD - wide(SEMI_35, STATE)}
            y={PAD}
            text={STATE}
            ink={paintInk(options.AccentColor)}
          />
          <Track options={options} width={width} bar={height - PAD - BAR} moving={moving} />
        </Rect>
      </Layer>
    ),
  };
};
