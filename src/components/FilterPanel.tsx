"use client";

function FilterPanel() {
  return (
    <aside className="flex   flex-col border border-[var(--mlb-silver)] bg-white">
      
      {/* HEADER (fixed) */}
      <div className="shrink-0 border-b border-[var(--mlb-silver)] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--mlb-gray)]">
              Results
            </p>

            <span className="text-lg font-semibold text-[var(--mlb-navy)]">
              123 results
            </span>
          </div>

          <button className="rounded-lg px-3 py-1.5 text-sm font-medium text-[var(--mlb-gray)] transition hover:bg-[var(--mlb-cream)] hover:text-[var(--mlb-red)]">
            × Clear all
          </button>
        </div>

        <input
          placeholder="Search player name..."
          className="w-full rounded-xl border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-4 py-3 text-sm text-[var(--mlb-ink)] outline-none transition placeholder:text-[var(--mlb-gray)] focus:border-[var(--mlb-red)] focus:ring-2 focus:ring-[var(--mlb-red)]/10"
        />
      </div>

      {/* SCROLL AREA (ONLY THIS SCROLLS) */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-5 py-1">
        <div className="space-y-7">

          {/* AGE */}
          <section>
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--mlb-navy)]">
              Age
            </h3>

            <div className="flex items-center gap-3">
              <input className="w-full rounded-xl border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-center text-sm outline-none focus:border-[var(--mlb-red)]" />
              <span className="text-sm text-[var(--mlb-gray)]">to</span>
              <input className="w-full rounded-xl border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-center text-sm outline-none focus:border-[var(--mlb-red)]" />
            </div>
          </section>

          {/* THROWING VELOCITY */}
          <section>
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--mlb-navy)]">
              Throwing Velocity
            </h3>

            <div className="flex items-center gap-3">
              <input className="w-full rounded-xl border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-center text-sm outline-none focus:border-[var(--mlb-red)]" />
              <span className="text-sm text-[var(--mlb-gray)]">to</span>
              <input className="w-full rounded-xl border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-center text-sm outline-none focus:border-[var(--mlb-red)]" />
            </div>
          </section>

          {/* EXIT VELOCITY */}
          <section>
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--mlb-navy)]">
              Exit Velocity
            </h3>

            <div className="flex items-center gap-3">
              <input className="w-full rounded-xl border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-center text-sm outline-none focus:border-[var(--mlb-red)]" />
              <span className="text-sm text-[var(--mlb-gray)]">to</span>
              <input className="w-full rounded-xl border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-center text-sm outline-none focus:border-[var(--mlb-red)]" />
            </div>
          </section>

          {/* POSITION */}
          <section>
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--mlb-navy)]">
              Position
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {["P", "C", "1B", "2B", "3B", "SS", "OF", "DH"].map((p) => (
                <label
                  key={p}
                  className="flex cursor-pointer items-center justify-between rounded-sm border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-sm transition hover:border-gray-400 hover:bg-white"
                >
                  {p}
                  <input type="checkbox" className="h-4 w-4 accent-[var(--mlb-red)]" />
                </label>
              ))}
            </div>
          </section>

          {/* THROW HAND */}
          <section>
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--mlb-navy)]">
              Throw Hand
            </h3>

            <div className="grid grid-cols-2 gap-1">
              {["Right", "Left"].map((h) => (
                <label
                  key={h}
                  className="flex items-center justify-between rounded-sm border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-sm transition hover:border-gray-400 hover:bg-white"
                >
                  {h}
                  <input type="checkbox" className="h-4 w-4 accent-[var(--mlb-red)]" />
                </label>
              ))}
            </div>
          </section>

          {/* BAT HAND */}
          <section>
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--mlb-navy)]">
              Bat Hand
            </h3>

            <div className="grid grid-cols-3 gap-1">
              {["Right", "Left", "Switch"].map((h) => (
                <label
                key={h}
                className="flex items-center gap-2 rounded-sm border border-[var(--mlb-silver)] bg-[var(--mlb-cream)] px-3 py-2 text-sm transition hover:border-gray-400 hover:bg-white"
                >
                    <input type="checkbox" className="h-4 w-4 accent-[var(--mlb-red)]" />
                    <span>{h}</span>
                </label>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* FOOTER (fixed) */}
      <div className="shrink-0 border-[var(--mlb-silver)] p-5">
        <button className="w-full rounded-xl bg-[var(--mlb-navy)] py-3 text-sm font-semibold tracking-wide text-[var(--mlb-cream)] transition hover:bg-[var(--mlb-red)]">
          SEARCH
        </button>
      </div>
    </aside>
  );
}

export default FilterPanel;