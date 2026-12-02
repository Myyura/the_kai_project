import React, {type SVGProps} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

type Props = SVGProps<SVGSVGElement> & {
  symbolId: 'light' | 'dark' | 'system' | 'home';
};

export default function NavigationIcon({symbolId, ...props}: Props) {
  const sprite = useBaseUrl('/img/nav-icons-v1.svg');
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <use href={`${sprite}#${symbolId}`} />
    </svg>
  );
}
