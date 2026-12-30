import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo, Icon } from '../components/Icon';

const SLIDES = [
  {
    title: 'Collaborate Smarter\non Every Assignment',
    description:
      'Organize group tasks, track member progress in real time, and hit every college deadline without last-minute chaos.',
    badge: 'Smart Board',
  },
  {
    title: 'Track Milestones &\nTeam Ownership',
    description:
      'Assign clear deliverables across To Do, Doing, and Done lanes so every teammate knows exactly what ships next.',
    badge: 'Live Sync',
  },
  {
    title: 'Ship Every Project\nWith Confidence',
    description:
      'Monitor live progress reports, upcoming calendar deadlines, and smart reminders right from one sleek board.',
    badge: 'Analytics',
  },
];

export function OnboardingScreen() {
  const navigate = useNavigate();
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = SLIDES[slideIndex];

  return (
    <div className="flex-1 flex flex-col justify-between bg-background px-5 pt-5 pb-6 overflow-y-auto no-scrollbar animate-screen-enter">
      {/* Header */}
      <header className="flex items-center justify-between pt-safe">
        <div className="flex items-center gap-3">
          <BrandLogo size={38} />
          <span className="font-display font-bold text-[19px] text-on-surface">
            TeamTask
          </span>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-secondary-container/80 border border-outline-variant/60 text-xs font-semibold text-on-secondary-container">
          {slide.badge}
        </span>
      </header>

      {/* Hero Artwork + Copy */}
      <div className="flex flex-col items-center text-center my-6">
        <div className="w-full rounded-[22px] overflow-hidden border border-outline-variant/80 bg-surface-container-low shadow-[0_18px_48px_-18px_rgba(0,0,0,0.65)]">
          <img
            src={`${import.meta.env.BASE_URL}onboarding-hero.png`}
            alt="Student team collaborating on a smart assignment Kanban board"
            className="w-full aspect-[16/10] object-cover block"
          />
        </div>

        {/* Slide indicator dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {SLIDES.map((item, idx) => {
            const active = idx === slideIndex;
            return (
              <button
                key={item.title}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  active ? 'w-7 bg-primary' : 'w-2 bg-outline/60 hover:bg-outline'
                }`}
              />
            );
          })}
        </div>

        <h1 className="mt-5 font-display font-bold text-[29px] leading-[35px] tracking-[-0.3px] text-on-surface whitespace-pre-line">
          {slide.title}
        </h1>

        <p className="mt-3 max-w-[330px] text-[14px] leading-[21px] text-on-surface-variant">
          {slide.description}
        </p>
      </div>

      {/* Bottom Action Buttons */}
      <div className="flex flex-col gap-3 pb-safe">
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="w-full h-[52px] rounded-[16px] bg-primary hover:bg-primary/90 active:scale-[0.99] text-on-primary font-semibold text-[15px] flex items-center justify-center gap-2 transition-all shadow-glow-primary"
        >
          <span>Get Started</span>
          <Icon name="arrow_forward" size={19} />
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="h-[48px] rounded-[16px] bg-surface-container hover:bg-surface-container-high border border-outline-variant/80 text-on-surface font-semibold text-[14px] transition-colors"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="h-[48px] rounded-[16px] bg-secondary-container/75 hover:bg-secondary-container border border-secondary/45 text-on-surface font-semibold text-[14px] transition-colors"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
