import { useState } from 'react';
import { ENavigationSectionId } from '../../../types/common.types';
import { INavigationItem } from '../../../types/navigation.types';

export function useNavigationService() {
  const { Common, Login, Table, Transfer } = ENavigationSectionId;

  const NAVIGATION_TITLE = 'MUI Components Showcases';

  const NAVIGATION_ITEMS: INavigationItem[] = [
    { label: 'Common', anchor: `#${Common}` },
    { label: 'Login', anchor: `#${Login}` },
    { label: 'Table', anchor: `#${Table}` },
    { label: 'Transfer', anchor: `#${Transfer}` },
  ];

  const [activeAnchor, setActiveAnchor] = useState<string>(
    NAVIGATION_ITEMS[0].anchor
  );

  const handleAnchorClick = (anchor: string) => {
    return (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();

      setActiveAnchor(anchor);

      const element = document.querySelector(anchor);

      if (element) {
        const headerOffset = 64;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    };
  };

  return {
    NAVIGATION_TITLE,
    NAVIGATION_ITEMS,
    activeAnchor,
    handleAnchorClick,
  };
}
