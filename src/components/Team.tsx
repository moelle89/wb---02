import React from 'react';
import { TEAM_MEMBERS } from '../data/kanzleiData';
import { TeamMember } from '../types';

interface TeamProps {
  onSelectMember: (member: TeamMember) => void;
  onOpenConsultation?: () => void;
}

export const Team: React.FC<TeamProps> = ({ onSelectMember }) => {
  const firewall = TEAM_MEMBERS.filter(m => m.group === 'firewall');
  const expertise = TEAM_MEMBERS.filter(m => m.group === 'expertise');

  const renderMember = (member: TeamMember) => (
    <div
      key={member.id}
      className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
      onClick={() => onSelectMember(member)}
    >
      <img
        src={member.imageUrl}
        alt={member.name}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale group-hover:grayscale-0"
        referrerPolicy="no-referrer"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <h3 className="text-2xl text-white font-medium mb-3">{member.name}</h3>
        <div className="text-sm text-gray-200 space-y-1">
          {member.role.split('\n').map((line, idx) => (
            <p key={idx} className="font-medium">{line}</p>
          ))}
          {member.phone && <p className="mt-2 text-white">{member.phone}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <section id="team" className="py-24 bg-[#0a0a0a] text-white">
      <div className="max-w-[1800px] mx-auto px-4 lg:px-8">
        
        {/* Section 1: Firewall */}
        <div className="mb-20">
          <h2 className="text-[#B89B5E] text-3xl mb-8">
            Unsere Firewall mit besonderem Charme
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {firewall.map(renderMember)}
          </div>
        </div>

        {/* Section 2: Expertise */}
        <div>
          <h2 className="text-[#B89B5E] text-3xl mb-8">
            Unsere Stärke liegt in der Vielfalt und Expertise unseres Teams.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {expertise.map(renderMember)}
          </div>
        </div>

      </div>
    </section>
  );
};
