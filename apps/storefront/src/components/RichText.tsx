import {PortableText} from '@portabletext/react';
import {portableRichText} from './modules/portableText';

export default function RichText({value}: {value: unknown}) {
  if (!value) return null;
  return <PortableText value={value as never} components={portableRichText} />;
}
