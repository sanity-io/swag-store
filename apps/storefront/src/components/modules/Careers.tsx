import {PortableText} from '@portabletext/react';
import {portableRichText} from './portableText';

export function Careers({
  subtitle,
  body,
  cta,
}: {
  subtitle?: string;
  body?: any;
  cta?: {url?: string; label?: string};
}) {
  return (
    <div className="bg-brand-orange flex flex-col">
      <div className="grid grid-cols-1 800:grid-cols-3 h-full gap-4 flex-1">
        <div className="col-span-1 p-4 flex flex-col min-h-[300px] md:aspect-square justify-between">
          <div>
            <span className="uppercase">{subtitle}</span>
            {body && <PortableText value={body} components={portableRichText} />}
          </div>
          {cta && (
            <div>
              <a
                className="border inline-block rounded-[30px] md:hover:bg-black md:hover:text-white border-black p-2 px-4 uppercase"
                href={cta.url}
              >
                {cta.label}
              </a>
            </div>
          )}
        </div>
        <div className="col-span-1 grid-bg" />
        <div className="col-span-1 grid-bg" />
      </div>
    </div>
  );
}
