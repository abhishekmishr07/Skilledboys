"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, Check, CheckCircle2,
  ChevronDown, CircleHelp, Clock3, Coins, Headphones, Home, MapPin,
  MessageCircle, Minus, Plus, Search, ShieldCheck, SlidersHorizontal,
  Sparkles, Star, Wallet, Wrench, Zap, Droplets, Hammer, Paintbrush,
  CarFront, CookingPot, House, UserRound, Users, Volume2, X,
} from "lucide-react";

type Mode = "customer" | "worker";
type Service = { name: string; icon: typeof Zap; tone: string; detail: string };

const services: Service[] = [
  { name: "Electrician", icon: Zap, tone: "bg-amber-50 text-amber-700", detail: "Fan, switch, wiring, power" },
  { name: "Plumber", icon: Droplets, tone: "bg-sky-50 text-sky-700", detail: "Tap, pipe, leakage, fitting" },
  { name: "Carpenter", icon: Hammer, tone: "bg-orange-50 text-orange-700", detail: "Furniture, door, repair" },
  { name: "Painter", icon: Paintbrush, tone: "bg-violet-50 text-violet-700", detail: "Wall, polish, touch-up" },
  { name: "Driver", icon: CarFront, tone: "bg-emerald-50 text-emerald-700", detail: "Local and outstation" },
  { name: "Cook", icon: CookingPot, tone: "bg-rose-50 text-rose-700", detail: "Daily or one-time cooking" },
  { name: "Home cleaning", icon: House, tone: "bg-cyan-50 text-cyan-700", detail: "Kitchen, bathroom, home" },
  { name: "Maid / Helper", icon: Home, tone: "bg-pink-50 text-pink-700", detail: "Daily household help" },
];

const leads = [
  { id: "SB-2048", service: "Fan not working", category: "Electrician", area: "Alpha 1, Greater Noida", distance: "1.8 km", budget: "₹300–₹500", time: "Within 1 hour", fee: 10, posted: "2 min ago", icon: Zap, tone: "bg-amber-50 text-amber-700" },
  { id: "SB-2047", service: "Kitchen tap leakage", category: "Plumber", area: "Beta 2, Greater Noida", distance: "2.4 km", budget: "₹250–₹450", time: "Today, 4–6 PM", fee: 8, posted: "8 min ago", icon: Droplets, tone: "bg-sky-50 text-sky-700" },
  { id: "SB-2046", service: "Door hinge repair", category: "Carpenter", area: "Pari Chowk, Greater Noida", distance: "3.1 km", budget: "₹400–₹700", time: "Tomorrow", fee: 12, posted: "15 min ago", icon: Hammer, tone: "bg-orange-50 text-orange-700" },
];

const packs = [
  { name: "Starter", price: 99, coins: 100, note: "Try the platform" },
  { name: "Value", price: 299, coins: 330, note: "Most chosen", popular: true },
  { name: "Growth", price: 499, coins: 600, note: "For regular work" },
  { name: "Pro", price: 999, coins: 1300, note: "More opportunities" },
];

export default function SkilledBoysExperiencePage() {
  const [mode, setMode] = useState<Mode>("customer");
  const [service, setService] = useState("Electrician");
  const [area, setArea] = useState("Alpha 1, Greater Noida");
  const [problem, setProblem] = useState("");
  const [when, setWhen] = useState("As soon as possible");
  const [requestSent, setRequestSent] = useState(false);
  const [coins, setCoins] = useState(120);
  const [online, setOnline] = useState(true);
  const [tab, setTab] = useState<"leads" | "wallet" | "jobs">("leads");
  const [accepted, setAccepted] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const [showRecharge, setShowRecharge] = useState(false);
  const [selectedPack, setSelectedPack] = useState(1);
  const [activity, setActivity] = useState([
    { label: "Welcome bonus", detail: "Joining reward", amount: "+100", date: "Today" },
    { label: "Profile completion bonus", detail: "Profile completed", amount: "+20", date: "Today" },
  ]);

  const availableLeads = useMemo(() => leads.filter((lead) => !accepted.includes(lead.id)), [accepted]);
  const addNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  };

  function acceptLead(id: string, fee: number, title: string) {
    if (coins < fee) {
      setTab("wallet");
      addNotice("Not enough coins. Recharge your wallet to accept this lead.");
      return;
    }
    setCoins((value) => value - fee);
    setAccepted((value) => [...value, id]);
    setActivity((value) => [{ label: "Lead accepted", detail: title, amount: `-${fee}`, date: "Just now" }, ...value]);
    addNotice("Lead accepted. Customer details are now unlocked in My Jobs.");
    setTab("jobs");
  }

  function recharge() {
    const pack = packs[selectedPack];
    setCoins((value) => value + pack.coins);
    setActivity((value) => [{ label: `${pack.name} recharge`, detail: "Demo payment · Not charged", amount: `+${pack.coins}`, date: "Just now" }, ...value]);
    setShowRecharge(false);
    addNotice(`${pack.coins} demo coins added. No payment was taken.`);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-700 text-white shadow-lg shadow-violet-200"><Wrench size={21} /></div>
            <div className="leading-tight"><div className="text-xl font-black tracking-tight">Skilled<span className="text-violet-700">Boys</span></div><div className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-500">Local experts in one click</div></div>
          </a>
          <div className="hidden items-center gap-2 text-xs font-medium text-slate-500 sm:flex"><ShieldCheck size={15} className="text-emerald-600" /> Customer use is always free</div>
          <a href="/contact" className="hidden items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 sm:flex"><Headphones size={17} /> Help</a>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-12 pt-7 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700"><Sparkles size={14} /> PRODUCT EXPERIENCE PREVIEW</div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">One platform. Two simple journeys.</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">Customers find local help for free. Skilled workers discover nearby work, choose the leads they want, and keep the service payment directly.</p>
          </div>
          <div className="inline-flex w-full rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm sm:w-auto">
            <button onClick={() => setMode("customer")} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition sm:flex-none ${mode === "customer" ? "bg-violet-700 text-white shadow-md shadow-violet-200" : "text-slate-600 hover:bg-slate-50"}`}><UserRound size={17} /> Customer view</button>
            <button onClick={() => setMode("worker")} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition sm:flex-none ${mode === "worker" ? "bg-violet-700 text-white shadow-md shadow-violet-200" : "text-slate-600 hover:bg-slate-50"}`}><BriefcaseBusiness size={17} /> Worker view</button>
          </div>
        </div>

        {mode === "customer" ? (
          <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
            <div className="space-y-5">
              <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-violet-800 via-violet-700 to-indigo-700 p-6 text-white shadow-xl shadow-violet-200 sm:p-8">
                <div className="max-w-xl">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-violet-50"><CheckCircle2 size={14} /> No booking fee. No customer charges.</div>
                  <h2 className="text-3xl font-black leading-tight sm:text-4xl">Kaam hai? <br />SkilledBoys hai.</h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-violet-100">Apne area ke electrician, plumber, carpenter aur local experts se seedha connect karein.</p>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-white/90"><span className="rounded-full bg-white/15 px-3 py-2">✓ Free request</span><span className="rounded-full bg-white/15 px-3 py-2">✓ Direct connection</span><span className="rounded-full bg-white/15 px-3 py-2">✓ Local professionals</span></div>
                </div>
              </div>

              <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-5 flex items-center justify-between gap-3"><div><h3 className="text-xl font-extrabold">Aapko kis kaam ke liye help chahiye?</h3><p className="mt-1 text-sm text-slate-500">Choose a service to get started.</p></div><span className="rounded-xl bg-violet-50 p-3 text-violet-700"><Search size={20} /></span></div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {services.map((item) => { const Icon = item.icon; return <button key={item.name} onClick={() => { setService(item.name); setRequestSent(false); }} className={`rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md ${service === item.name ? "border-violet-400 bg-violet-50 ring-2 ring-violet-100" : "border-slate-200 bg-white"}`}><span className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl ${item.tone}`}><Icon size={22} /></span><span className="block text-sm font-bold">{item.name}</span><span className="mt-1 block text-[11px] leading-4 text-slate-500">{item.detail}</span></button>; })}
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block text-sm font-bold">Your area</span><span className="flex items-center gap-2 rounded-xl border border-slate-200 px-3"><MapPin size={17} className="text-violet-600" /><select value={area} onChange={(e) => setArea(e.target.value)} className="h-12 w-full bg-transparent text-sm outline-none"><option>Alpha 1, Greater Noida</option><option>Beta 1, Greater Noida</option><option>Pari Chowk, Greater Noida</option><option>Knowledge Park, Greater Noida</option><option>Sector 62, Noida</option></select><ChevronDown size={15} className="text-slate-400" /></span></label>
                  <label className="block"><span className="mb-2 block text-sm font-bold">When do you need help?</span><select value={when} onChange={(e) => setWhen(e.target.value)} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-violet-400"><option>As soon as possible</option><option>Today</option><option>Tomorrow</option><option>Choose a later date</option></select></label>
                </div>
                <label className="mt-4 block"><span className="mb-2 block text-sm font-bold">Tell us what happened <span className="font-normal text-slate-400">(optional)</span></span><textarea value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Example: Ceiling fan is making noise..." rows={3} className="w-full resize-none rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-violet-400" /></label>
                <button onClick={() => setRequestSent(true)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-800 active:scale-[.99]">{requestSent ? "Request submitted in preview" : "Find available workers"} <ArrowRight size={17} /></button>
                {requestSent && <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"><CheckCircle2 size={19} className="mt-0.5 shrink-0" /><div><b>Your request preview is ready.</b><p className="mt-1 text-emerald-700">We would notify matching {service.toLowerCase()}s near {area}. This demo has not sent a real request.</p></div></div>}
                <p className="mt-3 text-center text-xs text-slate-500">Free for customers • No payment required to request help</p>
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between"><div><h3 className="text-lg font-extrabold">How it works</h3><p className="text-sm text-slate-500">Three easy steps</p></div><span className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Users size={20} /></span></div>
                <div className="mt-5 space-y-5">{[{n:"01",t:"Choose your service",d:"Tell us what kind of help you need.",ic:Search},{n:"02",t:"Nearby workers are notified",d:"Available matching professionals can respond.",ic:Bell},{n:"03",t:"Connect and agree",d:"Discuss the work and price directly with the worker.",ic:MessageCircle}].map((step) => { const Icon = step.ic; return <div key={step.n} className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xs font-black text-violet-700">{step.n}</span><div className="flex-1"><p className="text-sm font-bold">{step.t}</p><p className="mt-1 text-xs leading-5 text-slate-500">{step.d}</p></div><Icon size={17} className="mt-1 text-slate-400" /></div>; })}</div>
              </div>
              <div className="rounded-[26px] border border-emerald-100 bg-emerald-50/70 p-5 sm:p-6"><div className="flex items-center gap-2 text-emerald-800"><ShieldCheck size={20} /><h3 className="font-extrabold">Your trust matters</h3></div><ul className="mt-4 space-y-3 text-sm text-emerald-950/80"><li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" /> Customer app is free to use.</li><li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" /> Review worker profiles before choosing.</li><li className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" /> SkilledBoys support is available for issues.</li></ul></div>
              <div className="rounded-[26px] border border-slate-200 bg-white p-5"><div className="flex items-center gap-3"><span className="rounded-xl bg-violet-50 p-3 text-violet-700"><Headphones size={20} /></span><div><h3 className="font-extrabold">Need help?</h3><p className="text-xs text-slate-500">Our support team can help you.</p></div></div><a href="/contact" className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:border-violet-300 hover:text-violet-700">Contact SkilledBoys support <ArrowUpRight size={16} /></a></div>
            </aside>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_330px]">
            <div className="space-y-5">
              <div className="rounded-[26px] bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 p-5 text-white shadow-xl sm:p-7">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div><div className="flex items-center gap-2 text-sm text-violet-200"><BriefcaseBusiness size={16} /> WORKER WORKSPACE</div><h2 className="mt-2 text-2xl font-black sm:text-3xl">Namaste, Ramesh ji 👋</h2><p className="mt-1 text-sm text-slate-300">Aaj aapke area mein naye kaam available hain.</p><div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs text-slate-200"><ShieldCheck size={14} className="text-emerald-300" /> Profile verified · Electrician</div></div>
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:min-w-44"><div className="text-xs text-slate-300">Your availability</div><button onClick={() => setOnline(!online)} className={`mt-2 flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-sm font-bold ${online ? "bg-emerald-400 text-emerald-950" : "bg-slate-600 text-white"}`}><span>{online ? "I am available" : "I am offline"}</span><span className={`h-3 w-3 rounded-full ${online ? "bg-emerald-900" : "bg-slate-300"}`} /></button><p className="mt-2 text-[11px] text-slate-300">{online ? "You can receive nearby work requests." : "New requests are paused."}</p></div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-center justify-between text-xs font-semibold text-slate-500">Available coins <Coins size={16} className="text-amber-500" /></div><div className="mt-2 text-2xl font-black">{coins} <span className="text-sm font-bold text-amber-600">coins</span></div><button onClick={() => { setTab("wallet"); setShowRecharge(true); }} className="mt-2 text-xs font-bold text-violet-700">Add coins +</button></div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-center justify-between text-xs font-semibold text-slate-500">New nearby leads <Bell size={16} className="text-violet-600" /></div><div className="mt-2 text-2xl font-black">{online ? availableLeads.length : 0}</div><p className="mt-2 text-xs text-slate-500">Matching your skills and area</p></div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-center justify-between text-xs font-semibold text-slate-500">Jobs accepted <BriefcaseBusiness size={16} className="text-emerald-600" /></div><div className="mt-2 text-2xl font-black">{accepted.length}</div><p className="mt-2 text-xs text-slate-500">Customer details unlocked</p></div>
              </div>

              <div className="rounded-[26px] border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-xl font-extrabold">Your work area</h3><p className="mt-1 text-sm text-slate-500">Nearby requests matched to your skills.</p></div><button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600"><SlidersHorizontal size={14} /> Filters</button></div>
                <div className="mt-5 flex gap-1 rounded-xl bg-slate-100 p-1">{[{id:"leads",label:"New leads"},{id:"jobs",label:"My jobs"},{id:"wallet",label:"Coin wallet"}].map((item) => <button key={item.id} onClick={() => setTab(item.id as typeof tab)} className={`flex-1 rounded-lg px-2 py-2.5 text-xs font-bold transition sm:text-sm ${tab === item.id ? "bg-white text-violet-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>{item.label}</button>)}</div>

                {tab === "leads" && <div className="mt-4 space-y-3">{!online && <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">You are offline. Turn on availability to receive work requests.</div>}{online && availableLeads.length === 0 && <div className="rounded-xl bg-emerald-50 p-5 text-sm text-emerald-800">You have reviewed all demo leads. Check My Jobs or switch back to reset the preview.</div>}{online && availableLeads.map((lead) => { const Icon = lead.icon; return <div key={lead.id} className="rounded-2xl border border-slate-200 p-4 transition hover:border-violet-200"><div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div className="flex gap-3"><span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${lead.tone}`}><Icon size={21} /></span><div><div className="flex flex-wrap items-center gap-2"><h4 className="font-extrabold">{lead.service}</h4><span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">New request</span></div><p className="mt-1 text-xs text-slate-500">{lead.category} · {lead.posted}</p></div></div><span className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-500">{lead.id}</span></div><div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 sm:grid-cols-4"><div><p className="text-[10px] font-semibold uppercase text-slate-400">Area</p><p className="mt-1 text-xs font-bold">{lead.area}</p></div><div><p className="text-[10px] font-semibold uppercase text-slate-400">Distance</p><p className="mt-1 text-xs font-bold">{lead.distance}</p></div><div><p className="text-[10px] font-semibold uppercase text-slate-400">Budget</p><p className="mt-1 text-xs font-bold text-emerald-700">{lead.budget}</p></div><div><p className="text-[10px] font-semibold uppercase text-slate-400">Needed</p><p className="mt-1 text-xs font-bold">{lead.time}</p></div></div><div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs text-slate-500">Unlock customer details</p><p className="mt-0.5 text-lg font-black text-amber-600">{lead.fee} coins</p></div><button onClick={() => acceptLead(lead.id, lead.fee, lead.service)} className="rounded-xl bg-violet-700 px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-violet-100 transition hover:bg-violet-800">Accept lead · {lead.fee} coins</button></div></div>; })}</div>}

                {tab === "jobs" && <div className="mt-4 space-y-3">{accepted.length === 0 ? <div className="rounded-2xl bg-slate-50 p-7 text-center"><BriefcaseBusiness className="mx-auto text-slate-400" size={28} /><p className="mt-3 font-bold">No accepted jobs yet</p><p className="mt-1 text-sm text-slate-500">Accept a nearby lead to see customer details here.</p><button onClick={() => setTab("leads")} className="mt-4 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-bold text-white">Explore new leads</button></div> : accepted.map((id) => { const lead = leads.find((item) => item.id === id)!; return <div key={id} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4"><div className="flex items-center justify-between"><p className="font-extrabold">{lead.service}</p><span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">Accepted</span></div><p className="mt-1 text-xs text-slate-500">{lead.area}</p><div className="mt-3 rounded-xl bg-white p-3"><p className="text-xs font-semibold text-slate-500">Customer details · demo data</p><p className="mt-1 font-bold">Amit Kumar · 98XXXXXX21</p><p className="text-xs text-slate-500">Exact address shared after customer confirmation</p></div><div className="mt-3 flex gap-2"><button onClick={() => addNotice("Demo call: connect through the future private calling service.")} className="flex-1 rounded-xl bg-violet-700 px-3 py-3 text-xs font-bold text-white">Call customer</button><button onClick={() => addNotice("Demo chat opened. Live messaging will be connected in production.")} className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3 text-xs font-bold text-slate-700">Message</button></div></div>; })}</div>}

                {tab === "wallet" && <div className="mt-4 space-y-4"><div className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 p-5 text-white"><div className="flex items-center justify-between"><p className="text-sm font-semibold text-amber-50">Available coin balance</p><Wallet size={21} /></div><div className="mt-2 text-4xl font-black">{coins} <span className="text-base">coins</span></div><p className="mt-1 text-xs text-amber-50">Use coins only when you choose to unlock a lead.</p><button onClick={() => setShowRecharge(true)} className="mt-4 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-orange-700">Recharge wallet</button></div><div className="flex items-center justify-between"><h4 className="font-extrabold">Recent activity</h4><span className="text-xs text-slate-400">Demo history</span></div><div className="divide-y divide-slate-100 rounded-2xl border border-slate-200">{activity.map((item, index) => <div key={index} className="flex items-center justify-between gap-3 p-3.5"><div><p className="text-sm font-bold">{item.label}</p><p className="mt-0.5 text-xs text-slate-500">{item.detail} · {item.date}</p></div><span className={`text-sm font-black ${item.amount.startsWith("+") ? "text-emerald-600" : "text-slate-800"}`}>{item.amount}</span></div>)}</div></div>}
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center gap-3"><span className="rounded-xl bg-violet-50 p-3 text-violet-700"><Volume2 size={20} /></span><div><h3 className="font-extrabold">Easy mode</h3><p className="text-xs text-slate-500">Designed for every worker</p></div></div><div className="mt-4 space-y-3 text-sm text-slate-700"><p className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 text-emerald-600" /> Big buttons and simple Hindi labels</p><p className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 text-emerald-600" /> Voice alerts for new work</p><p className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 text-emerald-600" /> Clear coin cost before accepting</p><p className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 text-emerald-600" /> Support for lead problems</p></div></div>
              <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center gap-2"><Headphones size={19} className="text-violet-700" /><h3 className="font-extrabold">Need help?</h3></div><p className="mt-2 text-sm leading-6 text-slate-500">Coins deducted for an invalid lead? Talk to our support team.</p><a href="/contact" className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-violet-200 px-4 py-3 text-sm font-bold text-violet-700 hover:bg-violet-50">Get support <ArrowRight size={16} /></a></div>
              <div className="rounded-[26px] border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><h3 className="font-extrabold">Worker tips</h3><Star size={17} className="text-amber-500" /></div><p className="mt-2 text-sm leading-6 text-slate-600">Keep your profile, skills and working area updated to receive more relevant requests.</p></div>
            </aside>
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"><b>Preview only:</b> This is an interactive product concept using sample data. Requests, calls, chat, recharge and lead acceptance are simulated in the browser. No customer is contacted and no real payment or coin transaction occurs.</div>
      </section>

      {showRecharge && mode === "worker" && <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="recharge-title"><div className="w-full max-w-lg rounded-t-[28px] bg-white p-5 shadow-2xl sm:rounded-[28px] sm:p-6"><div className="flex items-start justify-between"><div><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600"><Coins size={15} /> Coin wallet</div><h3 id="recharge-title" className="mt-1 text-2xl font-black">Recharge your coins</h3><p className="mt-1 text-sm text-slate-500">Choose a pack. You only pay for leads you accept.</p></div><button onClick={() => setShowRecharge(false)} aria-label="Close recharge" className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"><X size={20} /></button></div><div className="mt-5 grid grid-cols-2 gap-3">{packs.map((pack, index) => <button key={pack.name} onClick={() => setSelectedPack(index)} className={`relative rounded-2xl border p-4 text-left transition ${selectedPack === index ? "border-violet-500 bg-violet-50 ring-2 ring-violet-100" : "border-slate-200 hover:border-violet-200"}`}>{pack.popular && <span className="absolute -top-2 right-3 rounded-full bg-violet-700 px-2 py-1 text-[9px] font-black uppercase text-white">Popular</span>}<p className="text-xs font-bold text-slate-500">{pack.name}</p><p className="mt-1 text-2xl font-black">₹{pack.price}</p><p className="mt-1 text-sm font-extrabold text-amber-600">{pack.coins} coins</p><p className="mt-1 text-[10px] text-slate-500">{pack.note}</p></button>)}</div><div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm"><span className="text-slate-600">Selected pack</span><b>{packs[selectedPack].coins} coins · ₹{packs[selectedPack].price}</b></div><button onClick={recharge} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-4 text-sm font-extrabold text-white hover:bg-violet-800">Simulate recharge <ArrowRight size={16} /></button><p className="mt-2 text-center text-[10px] text-slate-400">Demo only. No payment gateway is connected.</p></div></div>}

      {notice && <div role="status" className="fixed bottom-5 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-2xl"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />{notice}<button onClick={() => setNotice("")} className="ml-auto text-slate-400 hover:text-white" aria-label="Dismiss"><X size={16} /></button></div>}
    </main>
  );
}
