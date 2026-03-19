import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart, Footprints, Droplets, Moon, Activity, Wind,
  Users, Utensils, BookOpen, Headphones, Zap, Settings,
  LogOut, Sun, MoonIcon, Home, BarChart3, User, Bell,
  Calendar, ChevronDown, Dumbbell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Logo from "@/components/Logo";
import BodyModel from "@/components/dashboard/BodyModel";
import HealthStatCard from "@/components/dashboard/HealthStatCard";
import StepsChart from "@/components/dashboard/StepsChart";
import SleepChart from "@/components/dashboard/SleepChart";
import HydrationChart from "@/components/dashboard/HydrationChart";
import CheckupProgress from "@/components/dashboard/CheckupProgress";

const quotes = [
  "The greatest wealth is health. — Virgil",
  "Take care of your body. It's the only place you have to live. — Jim Rohn",
  "Health is not valued till sickness comes. — Thomas Fuller",
];

const meals = [
  { name: "Green Power Bowl", cal: 420, time: "15 min", tags: ["Vegan", "High Protein"] },
  { name: "Grilled Salmon Salad", cal: 380, time: "20 min", tags: ["Keto", "Omega-3"] },
  { name: "Berry Smoothie Bowl", cal: 290, time: "5 min", tags: ["Breakfast", "Antioxidants"] },
];

const podcasts = [
  { name: "The Health Code", host: "Dr. Sarah", ep: "Ep. 142 — Sleep Science" },
  { name: "Mind & Body", host: "James Clear", ep: "Ep. 89 — Habits That Heal" },
  { name: "Wellness Daily", host: "Team H2L", ep: "Ep. 301 — Hydration Myths" },
];

const sidebarItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: Activity, label: "Health" },
  { icon: Heart, label: "Vitals" },
  { icon: Users, label: "Social" },
  { icon: Utensils, label: "Meals" },
  { icon: BookOpen, label: "Education" },
  { icon: Headphones, label: "Podcasts" },
  { icon: Zap, label: "Activity" },
  { icon: Settings, label: "Settings" },
];

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [age, setAge] = useState(28);
  const [height, setHeight] = useState(170);
  const [mobileNav, setMobileNav] = useState(false);
  const navigate = useNavigate();

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const bodyScale = age < 12 ? 0.7 : age < 18 ? 0.85 : 1;
  const isKid = age < 12;

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });

  return (
    <div className="min-h-screen bg-background flex">
      {/* Icon Sidebar */}
      <aside className="hidden md:flex flex-col items-center w-16 border-r border-border bg-card py-4 gap-1 shrink-0">
        <div className="mb-4">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <Heart size={18} className="text-primary" />
          </div>
        </div>
        {sidebarItems.map((item) => (
          <button
            key={item.label}
            title={item.label}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              item.active
                ? "bg-primary text-primary-foreground glow-green-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <item.icon size={18} />
          </button>
        ))}
        <div className="mt-auto flex flex-col gap-1">
          <button
            title="Toggle theme"
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
          >
            {darkMode ? <Sun size={18} /> : <MoonIcon size={18} />}
          </button>
          <button
            title="Log out"
            onClick={() => navigate("/")}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-border flex justify-around py-2">
        {sidebarItems.slice(0, 5).map((item) => (
          <button
            key={item.label}
            className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] ${
              item.active ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top bar */}
        <header className="sticky top-0 z-40 glass h-14 flex items-center justify-between px-4 lg:px-6 border-b border-border">
          <div>
            <p className="text-[10px] text-muted-foreground leading-none">Health and Wellness</p>
            <h1 className="font-display text-lg font-bold leading-tight">Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative text-muted-foreground hover:text-foreground">
              <Bell size={18} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary" />
            </button>
            <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-secondary/50 text-xs">
              <Calendar size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{dateStr}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
              U
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6 space-y-4 pb-20 md:pb-6">

          {/* Row 1: Diagnosis + Stats + Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Diagnosis History (Body Model) */}
            <div className="lg:col-span-4">
              <Card className="glass h-full">
                <CardHeader className="pb-2">
                  <CardTitle className="font-display text-sm">Diagnosis History</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                  {/* Age/Height controls */}
                  <div className="flex gap-3 mb-3 w-full">
                    <div className="flex-1 space-y-1">
                      <Label className="text-[10px] text-muted-foreground">Age</Label>
                      <Input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(Number(e.target.value))}
                        className="h-7 text-xs"
                        min={1} max={120}
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-[10px] text-muted-foreground">Height</Label>
                      <Input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(Number(e.target.value))}
                        className="h-7 text-xs"
                        min={50} max={250}
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-[10px] text-muted-foreground">Gender</Label>
                      <Select defaultValue="male">
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <BodyModel scale={bodyScale} />
                </CardContent>
              </Card>
            </div>

            {/* Right side: stat cards + steps chart */}
            <div className="lg:col-span-8 space-y-4">
              {/* Stat cards row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <HealthStatCard icon={<Wind size={16} />} label="Oxygen" value="95.6" unit="%" trend="-0.3% from last week" />
                <HealthStatCard icon={<Heart size={16} />} label="Heart Rate" value="89" unit="bpm" trend="+5% from last week" />
                <HealthStatCard icon={<Dumbbell size={16} />} label="Workout Freq." value="5" unit="/week" trend="-1 from last week" />
                <HealthStatCard icon={<Activity size={16} />} label="BMI" value="22.4" unit="kg/m²" trend="-0.3 this month" />
              </div>

              {/* Daily Steps Chart */}
              <StepsChart />
            </div>
          </div>

          {/* Row 2: Checkup + Hydration + Sleep */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <CheckupProgress />
            <HydrationChart />
            <SleepChart />
          </div>

          {/* Row 3: Social */}
          <Card className="glass">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-sm flex items-center gap-2">
                <Users size={14} className="text-primary" /> Social — Friends & Family
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Mom", "Dad", "Alex", "Jamie", "Dr. Smith"].map((name) => (
                  <div key={name} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 hover:bg-primary/10 cursor-pointer transition-colors">
                    <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                      {name[0]}
                    </div>
                    <span className="text-xs">{name}</span>
                  </div>
                ))}
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-dashed border-border text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                  + Add
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Row 4: Meals + Health Tips */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="glass">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-sm flex items-center gap-2">
                  <Utensils size={14} className="text-primary" /> Meal Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {meals.map((m) => (
                    <div key={m.name} className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/30 hover:bg-primary/5 transition-colors cursor-pointer">
                      <div>
                        <h4 className="font-medium text-xs">{m.name}</h4>
                        <p className="text-[10px] text-muted-foreground">{m.cal} cal · {m.time}</p>
                      </div>
                      <div className="flex gap-1">
                        {m.tags.map((t) => (
                          <span key={t} className="text-[9px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-sm flex items-center gap-2">
                  <BookOpen size={14} className="text-primary" /> Health Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    { title: "Stay Hydrated", tip: "Drink at least 8 glasses of water daily." },
                    { title: "Move Every Hour", tip: "Take a 5-minute walk to boost circulation." },
                    { title: "Sleep Routine", tip: "Consistent bedtime improves sleep quality." },
                    { title: "Mindful Eating", tip: "Chew slowly to aid digestion." },
                  ].map((t) => (
                    <div key={t.title} className="p-2.5 rounded-lg bg-secondary/30">
                      <h4 className="font-medium text-xs text-primary">{t.title}</h4>
                      <p className="text-[10px] text-muted-foreground">{t.tip}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Row 5: Podcasts + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="glass">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-sm flex items-center gap-2">
                  <Headphones size={14} className="text-primary" /> Wellness Podcasts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {podcasts.map((p) => (
                    <div key={p.name} className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/30">
                      <div>
                        <h4 className="font-medium text-xs">{p.name}</h4>
                        <p className="text-[10px] text-muted-foreground">{p.host} · {p.ep}</p>
                      </div>
                      <div className="flex gap-1.5">
                        <Button variant="outline" size="sm" className="h-6 text-[10px] px-2">Spotify</Button>
                        <Button variant="outline" size="sm" className="h-6 text-[10px] px-2">Apple</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-sm flex items-center gap-2">
                  <Zap size={14} className="text-primary" /> Activity Tracker
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Distance", value: "5.2 km" },
                    { label: "Avg Speed", value: "8.4 km/h" },
                    { label: "Calories", value: "342 kcal" },
                    { label: "Active Min", value: "48 min" },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-3 rounded-lg bg-secondary/30">
                      <div className="text-sm font-display font-bold text-primary">{s.value}</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Motivation */}
          <Card className="glass border-primary/20">
            <CardContent className="p-4 text-center">
              <p className="text-xs italic text-muted-foreground">
                "{quotes[Math.floor(Math.random() * quotes.length)]}"
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
