import type {PortableTextComponents} from '@portabletext/react';

const Marks = {
  strong: ({children}: {children: React.ReactNode}) => (
    <strong className="font-bold">{children}</strong>
  ),
  em: ({children}: {children: React.ReactNode}) => (
    <em className="font-serif">{children}</em>
  ),
  link: ({value, children}: {value?: {href?: string}; children: React.ReactNode}) => {
    const href = value?.href ?? '#';
    if (href.startsWith('http') || href.startsWith('mailto')) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="underline">
          {children}
        </a>
      );
    }
    return (
      <a href={href} className="underline">
        {children}
      </a>
    );
  },
};

export const portableRichText: PortableTextComponents = {
  block: {
    h1: ({children}) => <h1 className="uppercase font-normal">{children}</h1>,
    h2: ({children}) => (
      <h2 className="font-sans text-18 800:text-30 800:leading-[38px]">{children}</h2>
    ),
    h3: ({children}) => <h3 className="text-30 font-sans">{children}</h3>,
    h4: ({children}) => (
      <h4 className="font-sans text-[22px] 800:text-[32px] my-6">{children}</h4>
    ),
    h5: ({children}) => <h5 className="uppercase font-normal">{children}</h5>,
    h6: ({children}) => <h6 className="uppercase font-normal">{children}</h6>,
    mono: ({children}) => (
      <p className="font-mono uppercase text-[15px] tracking-[1.5px]">{children}</p>
    ),
    normal: ({children}) => (
      <p className="text-14 font-mono my-4 uppercase">{children}</p>
    ),
  },
  marks: Marks,
};

export const portableTextFaq: PortableTextComponents = {
  block: {
    h4: ({children}) => (
      <h4 className="font-sans text-[22px] 800:text-[32px] my-6">{children}</h4>
    ),
    mono: ({children}) => (
      <p className="font-mono uppercase text-[15px] mb-6 tracking-[1.5px]">{children}</p>
    ),
    normal: ({children}) => (
      <p className="text-[18px] 800:text-[22px] 800:leading-[24px] my-4">{children}</p>
    ),
  },
  marks: Marks,
};
