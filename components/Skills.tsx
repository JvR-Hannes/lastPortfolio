import { skillGroups } from './site-data';

export function Skills() {
  return (
    <section id="skills" className="section-shell pt-10">
      <p className="pill inline-flex">Skills and growth</p>
      <h2 className="section-title mt-6">Show where you are, and where you are going.</h2>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.heading} className="card p-6">
            <h3 className="text-xl font-semibold text-white">{group.heading}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
