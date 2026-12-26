import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { size?: number };

function Line({ size = 20, children, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.200"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function Solid({ size = 20, children, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const DownloadIcon = (props: Props) => (
  <Line {...props}>
    <path d="M12 4v11m-5-5l5 5 5-5M5 20h14" />
  </Line>
);

export const SearchIcon = (props: Props) => (
  <Line {...props}>
    <circle cx="11" cy="11" r="6.500" />
    <path d="M16 16l4.500 4.500" />
  </Line>
);

export const MenuIcon = (props: Props) => (
  <Line {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Line>
);

export const CloseIcon = (props: Props) => (
  <Line {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Line>
);

export const CheckIcon = (props: Props) => (
  <Line {...props}>
    <path d="M5 12.500l4.500 4.500L19 7.500" />
  </Line>
);

export const CopyIcon = (props: Props) => (
  <Line {...props}>
    <path d="M9 9h11v11H9zM15 9V4H4v11h5" />
  </Line>
);

export const LinkIcon = (props: Props) => (
  <Line {...props}>
    <path d="M10 14a4 4 0 0 0 5.700 0l3.500-3.500a4 4 0 0 0-5.700-5.700L12.500 5.800M14 10a4 4 0 0 0-5.700 0l-3.500 3.500a4 4 0 0 0 5.700 5.700l1-1" />
  </Line>
);

export const GlobeIcon = (props: Props) => (
  <Line {...props}>
    <circle cx="12" cy="12" r="8.500" />
    <path d="M3.500 12h17M12 3.500c5 5 5 12 0 17-5-5-5-12 0-17z" />
  </Line>
);

export const PlayIcon = (props: Props) => (
  <Solid {...props}>
    <path d="M7 4v16l13-8z" />
  </Solid>
);

export const PauseIcon = (props: Props) => (
  <Solid {...props}>
    <path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z" />
  </Solid>
);

export const SoundIcon = (props: Props) => (
  <Line {...props}>
    <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" />
    <path d="M15.500 9.200a4 4 0 0 1 0 5.600M18.300 6.600a7.700 7.700 0 0 1 0 10.800" />
  </Line>
);

export const MutedIcon = (props: Props) => (
  <Line {...props}>
    <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" />
    <path d="M16 9.500l5 5M21 9.500l-5 5" />
  </Line>
);

export const ExpandIcon = (props: Props) => (
  <Line {...props}>
    <path d="M4 9.500V4h5.500M14.500 4H20v5.500M20 14.500V20h-5.500M9.500 20H4v-5.500" />
  </Line>
);

export const ShrinkIcon = (props: Props) => (
  <Line {...props}>
    <path d="M9.500 4v5.500H4M20 9.500h-5.500V4M14.500 20v-5.500H20M4 14.500h5.500V20" />
  </Line>
);

export const StarIcon = (props: Props) => (
  <Solid {...props}>
    <path d="M12 2.200l3 6.500 7.100.8-5.300 4.800 1.500 7L12 17.700l-6.300 3.600 1.500-7L1.900 9.500 9 8.700z" />
  </Solid>
);

export const GitHubIcon = (props: Props) => (
  <Solid {...props}>
    <path d="M12 1.500a10.700 10.700 0 0 0-3.400 20.900c.5.1.7-.2.7-.5v-1.900c-3 .7-3.600-1.300-3.600-1.300-.5-1.200-1.200-1.500-1.200-1.500-1-.7.1-.7.1-.7 1.100.1 1.600 1.100 1.600 1.100 1 1.700 2.500 1.200 3.100.9.1-.7.4-1.200.7-1.500-2.400-.3-4.900-1.200-4.900-5.300 0-1.200.4-2.100 1.100-2.900-.1-.3-.5-1.400.1-2.900 0 0 .9-.3 2.900 1.100a10 10 0 0 1 5.300 0c2-1.400 2.900-1.100 2.900-1.100.6 1.500.2 2.600.1 2.900.7.8 1.100 1.700 1.100 2.900 0 4.100-2.500 5-4.900 5.300.4.300.7 1 .7 2v2.900c0 .3.2.6.7.5A10.700 10.700 0 0 0 12 1.500z" />
  </Solid>
);

export const DiscordIcon = (props: Props) => (
  <Solid {...props}>
    <path d="M20.300 4.400a19.800 19.800 0 0 0-4.900-1.500l-.7 1.300a18.300 18.300 0 0 0-5.500 0l-.7-1.300a19.700 19.700 0 0 0-4.800 1.500C.5 9-.3 13.600.1 18.100a19.900 19.900 0 0 0 6 3l1.300-2-2-1 .5-.3a14.200 14.200 0 0 0 12.100 0l.5.3-2 1 1.300 2a19.800 19.800 0 0 0 6-3c.5-5.200-.8-9.700-3.500-13.700zM8 15.300c-1.200 0-2.200-1.100-2.200-2.400s1-2.400 2.200-2.400 2.200 1.100 2.200 2.400-1 2.400-2.200 2.400zm8 0c-1.200 0-2.200-1.100-2.200-2.400s1-2.400 2.200-2.400 2.200 1.100 2.200 2.400-1 2.400-2.200 2.400z" />
  </Solid>
);
