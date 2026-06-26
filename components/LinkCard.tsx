import React from 'react';
import { LinkItem } from '../types';

interface LinkCardProps {
  link: LinkItem;
}

const LinkCard: React.FC<LinkCardProps> = ({ link }) => {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full overflow-hidden rounded-[15px] border-2 border-[#D4AF37] shadow-[inset_0_0_10px_rgba(0,0,0,0.7),0_0_15px_rgba(212,175,55,0.1)] transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-[inset_0_0_10px_rgba(0,0,0,0.7),0_0_25px_rgba(212,175,55,0.3)]"
    >
      <img
        src={link.imageUrl}
        alt={link.title}
        className="block h-auto w-full object-cover"
      />
    </a>
  );
};

export default LinkCard;