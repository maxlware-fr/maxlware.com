import { Ecoledirecte, Globe, Pillar, Placeholder } from '@getpapillon/papicons';
import { experienceGroups } from '../data/experiences.js';

const icons = { Ecoledirecte, Globe, Pillar };

export default function Experiences() {
  return (
    <div className="exp">
      {experienceGroups.map((group) => (
        <section className="exp__group" key={group.id} aria-labelledby={`exp-${group.id}`}>
          <h3 className="exp__groupTitle" id={`exp-${group.id}`}>
            {group.label}
          </h3>
          <div className="exp__items">
            {group.items.map((item) => {
              const Icon = icons[item.icon] ?? Placeholder;
              return (
                <article className="entry" key={item.company}>
                  <span className="entry__logo" aria-hidden="true">
                    {item.logo ? (
                      <img src={item.logo} alt="" width="64" height="64" loading="lazy" />
                    ) : (
                      <Icon size={24} />
                    )}
                  </span>
                  <div className="entry__body">
                    <h4 className="entry__role">{item.role}</h4>
                    <p className="entry__company">
                      <strong>{item.company}</strong>
                      {item.place && (
                        <>
                          , à <strong>{item.place}</strong>
                        </>
                      )}
                    </p>
                    {item.dates && <p className="entry__dates">{item.dates}</p>}
                    <p className="entry__desc">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
