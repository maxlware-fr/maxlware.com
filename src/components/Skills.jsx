import { Apple, Bolt, Code, Folder, Gears, Globe, Palette, Wifi } from '@getpapillon/papicons';
import { skillGroups } from '../data/skills.js';

const icons = { Code, Bolt, Gears, Globe, Apple, Folder, Wifi, Palette };

export default function Skills() {
  return (
    <div className="skills">
      {skillGroups.map((group) => (
        <div className="skills__group" key={group.id}>
          <h3 className="skills__groupTitle">{group.label}</h3>
          <ul className="skills__list">
            {group.items.map((item) => {
              const Icon = icons[item.icon] ?? Code;
              return (
                <li className="skill" key={item.name}>
                  <span className="skill__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <div className="skill__body">
                    <h4 className="skill__name">{item.name}</h4>
                    <p className="skill__desc">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
