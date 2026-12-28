import { Fragment, type CSSProperties } from 'react';

type Props = { as?: 'h1' | 'h2'; size: 1 | 2 | 3; lines: string[]; accentLast?: boolean; style?: CSSProperties };

/** A display heading. Each string is one line. Words are wrapped so <Page> can animate them. */
export function Headline({ as: Tag = 'h2', size, lines, accentLast, style }: Props) {
  return (
    <Tag className={`d d${size}`} data-headline style={style}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          <span className={accentLast && i === lines.length - 1 ? 'accent' : undefined}>
            {line.split(' ').map((word, n) => (
              <Fragment key={n}>{n > 0 && ' '}<span className="wm"><span>{word}</span></span></Fragment>
            ))}
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
