import { Link } from 'react-router-dom';
import { workIntro, workTagline } from '../../../data/work';

export default function AboutIntro() {
  return (
    <section className="section-pad bg-white">
      <div className="container-ugta grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-3">Our work, our impact</p>
          <h2 className="heading-display">Creating meaningful and lasting social impact</h2>
          <p className="mt-4 font-semibold text-ink">{workTagline}</p>
        </div>
        <div className="space-y-4 lg:col-span-7">
          {workIntro.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-ink-muted md:text-lg">
              {paragraph}
            </p>
          ))}
          <Link to="/about" className="btn-outline mt-4">
            Know more
            <i className="ri-arrow-right-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}
