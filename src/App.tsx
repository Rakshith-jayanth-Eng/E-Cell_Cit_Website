import { useState } from "react";
import clubPhoto from "./assets/campus-collective.jpg";

const events = [
  {
    day: "12",
    month: "SEP",
    title: "The Big Welcome",
    type: "Social",
    time: "6:00 PM",
    place: "The Quad",
    color: "bg-[#ff6b4a]",
  },
  {
    day: "20",
    month: "SEP",
    title: "Ideas After Dark",
    type: "Workshop",
    time: "7:30 PM",
    place: "Studio 204",
    color: "bg-[#ffd95a]",
  },
  {
    day: "04",
    month: "OCT",
    title: "Campus Give-Back",
    type: "Community",
    time: "10:00 AM",
    place: "East Gate",
    color: "bg-[#87d8a0]",
  },
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f1e8] text-[#17233e]">
      <header className="relative z-30 border-b border-[#17233e]/15">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <button
            className="group flex items-center gap-3 text-left"
            onClick={() => scrollTo("home")}
            aria-label="Campus Collective home"
          >
            <span className="grid h-10 w-10 rotate-[-5deg] place-items-center rounded-[12px] bg-[#265bd6] text-lg font-black text-white transition-transform group-hover:rotate-0">
              C
            </span>
            <span className="font-display text-[18px] font-extrabold leading-[0.95] tracking-[-0.03em]">
              CAMPUS
              <br />
              COLLECTIVE
            </span>
          </button>

          <div className="hidden items-center gap-9 md:flex">
            {["About", "Events", "Stories"].map((item) => (
              <button
                key={item}
                className="text-sm font-bold transition-colors hover:text-[#265bd6]"
                onClick={() => scrollTo(item.toLowerCase())}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo("join")}
              className="rounded-full bg-[#17233e] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#265bd6]"
            >
              Join the club
            </button>
          </div>

          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-[#17233e]/20 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-1 block h-0.5 w-5 bg-current transition ${menuOpen ? "translate-y-1 rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-1 left-0 block h-0.5 w-5 bg-current transition ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </nav>

        {menuOpen && (
          <div className="absolute left-0 top-full w-full border-b border-[#17233e]/15 bg-[#f5f1e8] px-5 py-6 shadow-xl md:hidden">
            {["About", "Events", "Stories", "Join"].map((item) => (
              <button
                key={item}
                className="block w-full border-b border-[#17233e]/10 py-4 text-left text-xl font-extrabold"
                onClick={() => scrollTo(item.toLowerCase())}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      <section id="home" className="relative mx-auto max-w-[1400px] px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-28 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative z-10">
            <div className="mb-7 inline-flex rotate-[-2deg] items-center gap-2 rounded-full border border-[#17233e] bg-[#ffd95a] px-4 py-2 text-xs font-black uppercase tracking-[0.13em]">
              <span className="h-2 w-2 rounded-full bg-[#ff5c42]" />
              Made by students, for students
            </div>
            <h1 className="font-display max-w-[700px] text-[clamp(4.2rem,8.5vw,8rem)] font-black leading-[0.82] tracking-[-0.065em]">
              FIND YOUR
              <span className="relative block w-fit text-[#265bd6]">
                PEOPLE.
                <svg
                  className="absolute -bottom-3 left-0 w-full text-[#ff6b4a]"
                  viewBox="0 0 420 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M4 13C101 3 275 3 416 10" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-9 max-w-xl text-lg leading-8 text-[#17233e]/72 sm:text-xl">
              A student-led community for making things, meeting people, and making
              college feel a little more like home.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollTo("join")}
                className="group flex items-center gap-3 rounded-full bg-[#265bd6] px-7 py-4 font-extrabold text-white shadow-[0_7px_0_#17233e] transition hover:-translate-y-1 hover:shadow-[0_11px_0_#17233e]"
              >
                Come say hello
                <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollTo("events")}
                className="px-4 py-4 font-extrabold underline decoration-2 underline-offset-4"
              >
                See what’s on
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[680px]">
            <div className="absolute -left-4 -top-5 z-10 rotate-[-9deg] rounded-full bg-[#ff6b4a] px-5 py-3 text-sm font-black text-white shadow-md sm:-left-10 sm:top-8">
              Everyone’s invited
            </div>
            <div className="relative rotate-[2deg] overflow-hidden rounded-[38px] border-[3px] border-[#17233e] bg-[#87d8a0] p-3 shadow-[12px_14px_0_#17233e]">
              <img
                src={clubPhoto}
                alt="Students collaborating around a table at a Campus Collective meetup"
                className="aspect-[4/3] w-full rounded-[27px] object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-4 z-10 grid h-24 w-24 rotate-[8deg] place-items-center rounded-full border-2 border-[#17233e] bg-[#ffd95a] text-center text-xs font-black uppercase leading-tight sm:-right-7 sm:h-28 sm:w-28">
              <span>
                Est.
                <br />
                2024
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#17233e] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
            <div>
              <p className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-[#87d8a0]">Why we’re here</p>
              <h2 className="font-display text-5xl font-black leading-[0.95] tracking-[-0.05em] sm:text-6xl">
                College is better together.
              </h2>
            </div>
            <div>
              <p className="max-w-3xl text-2xl font-medium leading-[1.4] text-white/80 sm:text-3xl">
                We turn “I should get involved” into{" "}
                <span className="text-[#ffd95a]">“I’m so glad I went.”</span> No
                applications, no experience required—just show up curious.
              </p>
              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/20 pt-9">
                {[
                  ["250+", "members"],
                  ["24", "events / year"],
                  ["01", "big community"],
                ].map(([number, label]) => (
                  <div key={label}>
                    <div className="font-display text-3xl font-black text-[#87d8a0] sm:text-5xl">{number}</div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wider text-white/55 sm:text-sm">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-[#265bd6]">Save the date</p>
              <h2 className="font-display text-5xl font-black tracking-[-0.05em] sm:text-6xl">Coming up next</h2>
            </div>
            <p className="max-w-sm text-[#17233e]/65">Come to one or come to all. Your first event is always the hardest—after that, you’re one of us.</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {events.map((event, index) => (
              <article
                key={event.title}
                className="group relative overflow-hidden rounded-[26px] border-2 border-[#17233e] bg-white p-6 transition hover:-translate-y-2 hover:shadow-[8px_9px_0_#17233e]"
              >
                <div className="flex items-start justify-between">
                  <div className={`${event.color} grid h-20 w-20 place-items-center rounded-2xl border-2 border-[#17233e] text-center`}>
                    <span>
                      <strong className="font-display block text-3xl leading-7">{event.day}</strong>
                      <span className="text-[11px] font-black tracking-[0.15em]">{event.month}</span>
                    </span>
                  </div>
                  <span className="rounded-full border border-[#17233e]/20 px-3 py-1.5 text-xs font-bold">{event.type}</span>
                </div>
                <div className="mt-10 text-xs font-bold uppercase tracking-[0.13em] text-[#17233e]/50">Event 0{index + 1}</div>
                <h3 className="font-display mt-2 text-3xl font-black tracking-[-0.035em]">{event.title}</h3>
                <div className="mt-6 flex items-center justify-between border-t border-[#17233e]/15 pt-5 text-sm font-bold">
                  <span>{event.time}</span>
                  <span>{event.place}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="stories" className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <div className="mx-auto grid max-w-[1300px] overflow-hidden rounded-[36px] bg-[#265bd6] text-white lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-[360px] overflow-hidden">
            <img src={clubPhoto} alt="" className="absolute inset-0 h-full w-full object-cover object-left" />
            <div className="absolute inset-0 bg-[#265bd6]/20" />
            <div className="absolute bottom-6 left-6 rounded-full bg-[#ffd95a] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#17233e]">
              Member story
            </div>
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <span className="font-display text-7xl font-black leading-none text-[#87d8a0]">“</span>
            <blockquote className="-mt-3 font-display text-3xl font-bold leading-[1.25] tracking-[-0.035em] sm:text-4xl">
              I came for one workshop and somehow found my closest friends, a mentor, and the courage to start my own project.
            </blockquote>
            <div className="mt-8 border-t border-white/25 pt-6">
              <strong className="block text-lg">Maya Chen</strong>
              <span className="text-sm text-white/65">Design ’26 · Member since day one</span>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="relative bg-[#ffd95a] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="absolute left-[6%] top-12 h-5 w-5 rotate-12 bg-[#ff6b4a]" />
        <div className="absolute bottom-12 right-[8%] h-8 w-8 rounded-full bg-[#87d8a0]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-[#265bd6]">Your seat’s waiting</p>
          <h2 className="font-display text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl">
            Ready to make college count?
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg text-[#17233e]/70">
            Drop your email and we’ll send the next meetup details. No spam, no awkward initiation—promise.
          </p>
          {joined ? (
            <div className="mx-auto mt-9 max-w-xl rounded-[24px] border-2 border-[#17233e] bg-[#87d8a0] p-6 font-extrabold shadow-[6px_7px_0_#17233e]">
              You’re on the list. See you around campus!
            </div>
          ) : (
            <form
              className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                setJoined(true);
              }}
            >
              <label htmlFor="email" className="sr-only">College email</label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@college.edu"
                className="min-w-0 flex-1 rounded-full border-2 border-[#17233e] bg-white px-6 py-4 font-semibold outline-none placeholder:text-[#17233e]/40 focus:ring-4 focus:ring-[#265bd6]/25"
              />
              <button className="group flex items-center justify-center gap-3 rounded-full bg-[#17233e] px-7 py-4 font-extrabold text-white transition hover:bg-[#265bd6]">
                I’m in
                <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="bg-[#17233e] px-5 py-10 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1300px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="font-display text-xl font-black tracking-[-0.03em]">CAMPUS COLLECTIVE</div>
          <p className="text-sm text-white/50">Built with good ideas and late-night snacks.</p>
          <div className="flex gap-5 text-sm font-bold">
            <a href="mailto:hello@campuscollective.edu" className="hover:text-[#87d8a0]">Email</a>
            <a href="#home" className="hover:text-[#87d8a0]">Instagram</a>
            <button onClick={() => scrollTo("home")} className="hover:text-[#87d8a0]">Back to top ↑</button>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
