export function PhoneMock({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-[240px] sm:w-[280px] ${className}`}>
      <div className="absolute -inset-8 rounded-full bg-brand-red/20 blur-3xl" aria-hidden />
      <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-[#1a1a1a] bg-black shadow-2xl shadow-brand-red/20">
        <div className="flex items-center justify-between px-5 pt-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-red text-[10px] font-bold text-white">
              IH
            </span>
            <div>
              <p className="text-[11px] font-bold text-white">InstaHelp</p>
              <p className="text-[9px] text-white/50">We are here for you.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center px-5 py-10">
          <div className="emergency-glow flex h-36 w-36 flex-col items-center justify-center rounded-full bg-brand-red text-center sm:h-40 sm:w-40">
            <p className="text-[11px] font-bold uppercase leading-tight tracking-wide text-white sm:text-xs">
              Emergency
              <br />
              Help
            </p>
            <p className="mt-1 text-[9px] font-semibold uppercase text-white/85">
              Tap for help
            </p>
          </div>
          <ul className="mt-8 w-full space-y-2 text-[10px] text-white/70">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Your location is shared
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
              Help is on the way
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              You are not alone
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-4 border-t border-white/10 bg-[#111] px-2 py-3 text-center text-[8px] text-white/45">
          <span className="text-brand-red">Home</span>
          <span>Contacts</span>
          <span>Services</span>
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}
