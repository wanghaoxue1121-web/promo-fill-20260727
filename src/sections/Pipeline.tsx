import { useEffect, useRef, useState } from 'react';
import { pipelineConfig } from '../config';

const Pipeline = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  if (!pipelineConfig.heading || pipelineConfig.nodes.length === 0) return null;

  return (
    <section
      id="pipeline"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#fafafa] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block mb-4 text-sm tracking-[0.2em] text-[#8b6d4b] font-medium uppercase">
            {pipelineConfig.tag}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-black leading-tight mb-6">
            {pipelineConfig.heading}
          </h2>
          <p className="text-[#696969] text-lg leading-relaxed max-w-3xl mx-auto">
            {pipelineConfig.description}
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pipelineConfig.nodes.map((node, index) => (
            <li
              key={node.step}
              className={`relative bg-white border border-gray-200 p-6 shadow-sm transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <span className="block font-serif text-4xl text-[#8b6d4b] mb-3">
                {String(node.step).padStart(2, '0')}
              </span>
              <h3 className="text-black font-medium text-lg leading-snug mb-2">
                {node.name}
              </h3>
              <p className="text-[#696969] text-sm leading-relaxed">
                {node.description}
              </p>
              {index < pipelineConfig.nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute top-1/2 -right-5 -translate-y-1/2 text-[#8b6d4b] text-xl"
                >
                  &rarr;
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Pipeline;
