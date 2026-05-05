import { ArrowRight, Mail, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api/client";
import CTASection from "../components/CTASection";
import HeroVideo from "../components/HeroVideo";
import PageTransition from "../components/PageTransition";
import SEO from "../components/SEO";
import VideoModal from "../components/VideoModal";
import { profile, projects as localProjects, services, skills, tools, whyChooseMe } from "../data/profile";

const toolInitials = (tool) =>
  tool
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

const ProjectShowcase = ({ project, index, onPreview }) => {
  const flip = index % 2 === 1;

  return (
    <article className="project-strip">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
        <button
          className={`group relative mx-auto w-full max-w-sm overflow-hidden rounded-[8px] text-left lg:max-w-md ${flip ? "lg:order-2" : ""}`}
          onClick={() => onPreview(project)}
          type="button"
        >
          <img
            src={`src\assets\ChatGPT Image Feb 26, 2026, 12_15_40 PM.png`}
            alt={`${project.title} thumbnail`}
            className="project-phone aspect-[9/12] w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
            loading="lazy"
          />
          <span className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition group-hover:bg-black/45 group-hover:opacity-100">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-black">
              <Play size={22} fill="currentColor" />
            </span>
          </span>
        </button>

        <div className={flip ? "lg:order-1 lg:text-right" : ""}>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-electric">{project.category}</p>
          <h3 className="text-balance text-4xl font-black leading-none text-white sm:text-5xl">{project.title}</h3>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 lg:text-base">{project.description}</p>
          <div className={`mt-7 flex flex-wrap gap-2 ${flip ? "lg:justify-end" : ""}`}>
            {project.toolsUsed?.map((tool) => (
              <span className="tool-pill" key={tool} title={tool}>
                {toolInitials(tool)}
              </span>
            ))}
          </div>
          <Link
            className={`mt-7 inline-flex items-center gap-2 text-sm font-black uppercase tracking-wide text-white hover:text-electric ${flip ? "lg:justify-end" : ""}`}
            to={`/portfolio/${project.slug || project._id}`}
          >
            View case study
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
};

const Home = () => {
  const [projects, setProjects] = useState(localProjects);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const { data } = await getProjects({ featured: true, limit: 6 });
        if (data?.length) {
          setProjects(data);
        }
      } catch (error) {
        setProjects(localProjects);
      }
    };

    loadProjects();
  }, []);

  return (
    <PageTransition>
      <SEO
        title={`${profile.name} Portfolio`}
        description="Rajkumar Lodhi video editing and motion graphics portfolio for reels, shorts, ads, cinematic edits, and social content."
      />
      <HeroVideo />

      <section id="who-am-i" className="relative overflow-hidden bg-[#1b1b1b] py-20 sm:py-28">
        <div className="small-dot-grid absolute inset-0 opacity-30" />
        <div className="container-page relative grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div className="hidden lg:block">
            <div className="h-px w-48 rotate-[-18deg] bg-white/40" />
            <div className="mt-20 scribble-note inline-block px-8 py-4 text-sm font-black text-white/80">
              Do you want me on project?
            </div>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-white/40">Who am I</p>
            <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-2">
              <span className="text-6xl font-black leading-none text-white/30 sm:text-8xl">"</span>
              <h2 className="editorial-mark text-white">
                WHO <span className="outline-word">AM I</span>
              </h2>
            </div>
            <p className="mt-8 max-w-3xl text-base leading-8 text-white/65 sm:text-lg">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {skills.slice(0, 7).map((skill) => (
                <span key={skill} className="rounded-full border border-white/12 px-4 py-2 text-xs font-black uppercase tracking-wide text-white/80">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1b1b1b] pb-8">
        <div className="container-page border-t border-white/10 pt-12 text-center">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-white/45">Selected edits</p>
          <h2 className="mt-3 text-4xl font-black uppercase leading-none text-white sm:text-6xl">Our Projects</h2>
          <div className="mx-auto mt-3 h-px w-48 rotate-[-7deg] bg-white/70" />
        </div>
      </section>

      <section>
        {projects.map((project, index) => (
          <ProjectShowcase key={project._id || project.slug} project={project} index={index} onPreview={setPreview} />
        ))}
      </section>

      <section className="light-editorial relative overflow-hidden py-24 sm:py-32">
        <div className="container-page relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-white/80">Workflow</p>
            <h2 className="repeat-title mt-5">
              Edit.
              <br />
              Deliver.
              <br />
              Repeat.
            </h2>
            <div className="mt-7 scribble-note inline-block border-black px-7 py-3 text-sm font-black text-black">
              Ready to make scroll-stopping edits? Let's roll.
            </div>
          </div>
          <div className="grid gap-5">
            <div className="rounded-[8px] bg-black p-6 text-white shadow-soft-black">
              <h3 className="text-2xl font-black">Why choose me?</h3>
              <div className="mt-5 grid gap-3">
                {whyChooseMe.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-bold text-white/80">
                    <span className="h-2 w-2 rounded-full bg-electric" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {services.slice(0, 4).map((service) => (
                <Link key={service.title} to={`/contact?service=${encodeURIComponent(service.title)}`} className="rounded-[8px] border border-black/12 bg-white p-5 text-black transition hover:-translate-y-1 hover:shadow-soft-black">
                  <h3 className="text-xl font-black leading-tight">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-black/60">{service.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black py-14">
        <div className="container-page flex flex-col items-center gap-5 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-electric text-black">
            <Mail size={20} />
          </span>
          <h2 className="text-xl font-black text-white">{profile.headline}</h2>
          <p className="text-sm text-white/55">
            {profile.email} / {profile.phone}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {tools.map((tool) => (
              <span key={tool} className="rounded-full border border-white/12 px-3 py-1 text-xs font-bold text-white/60">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want this style for your brand, reel, short, or ad?"
        description="Send your raw clips and idea. Rajkumar will turn it into a clean, modern, platform-ready edit."
        primaryLabel="Contact Rajkumar"
      />
      <VideoModal project={preview} onClose={() => setPreview(null)} />
    </PageTransition>
  );
};

export default Home;
