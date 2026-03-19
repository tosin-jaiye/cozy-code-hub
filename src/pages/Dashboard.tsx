import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart, Footprints, Droplets, Moon, Activity, Wind,
  Users, Utensils, BookOpen, Headphones, Zap, Settings, LogOut, Sun, MoonIcon, ChevronDown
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

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [age, setAge] = useState(28);
  const [height, setHeight] = useState(170);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const bodyScale = age < 12 ? 0.7 : age < 18 ? 0.85 : 1;
  const isKid = age < 12;

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 glass h-14 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <ChevronDown size={20} className={`transition-transform ${sidebarOpen ? "rotate-180" : ""}`} />
          </button>
          <Logo size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {darkMode ? <Sun size={16} /> : <MoonIcon size={16} />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <LogOut size={16} />
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? "block" : "hidden"} lg:block w-56 shrink-0 border-r border-border p-4 space-y-1 min-h-[calc(100vh-3.5rem)]`}>
          {[
            { icon: Activity, label: "Overview", active: true },
            { icon: Users, label: "Social" },
            { icon: Utensils, label: "Meals" },
            { icon: BookOpen, label: "Education" },
            { icon: Headphones, label: "Podcasts" },
            { icon: Zap, label: "Activity" },
            { icon: Settings, label: "Settings" },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-x-hidden">
          {/* Greeting */}
          <div>
            <h1 className="font-display text-2xl font-bold">
              Good Morning{isKid ? ", Champ" : ""} 👋
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {quotes[Math.floor(Math.random() * quotes.length)]}
            </p>
          </div>

          {/* Age & Height inputs */}
          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4">
                <div className="space-y-1">
                  <Label className="text-xs">Age</Label>
                  <Input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-24 h-8 text-sm"
                    min={1}
                    max={120}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Height (cm)</Label>
                  <Input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-24 h-8 text-sm"
                    min={50}
                    max={250}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Gender</Label>
                  <Select defaultValue="male">
                    <SelectTrigger className="w-28 h-8 text-sm">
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
            </CardContent>
          </Card>

          {/* Body model + Health stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <Card className="glass">
                <CardHeader className="pb-2">
                  <CardTitle className="font-display text-base">Body Map</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center py-4">
                  <BodyModel scale={bodyScale} />
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <HealthStatCard icon={<Activity size={16} />} label="BMI" value="22.4" unit="kg/m²" trend="-0.3" />
              <HealthStatCard icon={<Footprints size={16} />} label="Steps Today" value="8,432" trend="+1,200" />
              <HealthStatCard icon={<Heart size={16} />} label="Heart Rate" value="72" unit="bpm" trend="+2" />
              <HealthStatCard icon={<Wind size={16} />} label="Oxygen" value="98" unit="%" trend="+1" />
              <HealthStatCard icon={<Droplets size={16} />} label="Hydration" value="2.1" unit="L" trend="-0.3" />
              <HealthStatCard icon={<Moon size={16} />} label="Sleep" value="7.5" unit="hrs" trend="+0.5" />
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StepsChart />
            <SleepChart />
          </div>

          {/* Social */}
          <Card className="glass">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Users size={16} className="text-primary" /> Social — Friends & Family
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {["Mom", "Dad", "Alex", "Jamie", "Dr. Smith"].map((name) => (
                  <div key={name} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 hover:bg-primary/10 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                      {name[0]}
                    </div>
                    <span className="text-sm">{name}</span>
                  </div>
                ))}
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                  + Add
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Meals */}
          <Card className="glass">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Utensils size={16} className="text-primary" /> Meal Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {meals.map((m) => (
                  <div key={m.name} className="p-3 rounded-lg bg-secondary/30 hover:bg-primary/5 transition-colors cursor-pointer">
                    <h4 className="font-medium text-sm mb-1">{m.name}</h4>
                    <p className="text-xs text-muted-foreground">{m.cal} cal · {m.time}</p>
                    <div className="flex gap-1 mt-2">
                      {m.tags.map((t) => (
                        <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="glass">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <BookOpen size={16} className="text-primary" /> Health Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: "Stay Hydrated", tip: "Drink at least 8 glasses of water daily. Your body is 60% water!" },
                  { title: "Move Every Hour", tip: "Take a 5-minute walk every hour to boost circulation and focus." },
                  { title: "Sleep Routine", tip: "Go to bed at the same time daily. Consistency improves sleep quality." },
                  { title: "Mindful Eating", tip: "Chew slowly and savor your food. It aids digestion and prevents overeating." },
                ].map((t) => (
                  <div key={t.title} className="p-3 rounded-lg bg-secondary/30">
                    <h4 className="font-medium text-sm text-primary mb-1">{t.title}</h4>
                    <p className="text-xs text-muted-foreground">{t.tip}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Podcasts */}
          <Card className="glass">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Headphones size={16} className="text-primary" /> Wellness Podcasts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {podcasts.map((p) => (
                  <div key={p.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                    <div>
                      <h4 className="font-medium text-sm">{p.name}</h4>
                      <p className="text-xs text-muted-foreground">{p.host} · {p.ep}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="h-7 text-xs">Spotify</Button>
                      <Button variant="outline" size="sm" className="h-7 text-xs">Apple</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Tracker */}
          <Card className="glass">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Zap size={16} className="text-primary" /> Activity Tracker
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Distance", value: "5.2 km" },
                  { label: "Avg Speed", value: "8.4 km/h" },
                  { label: "Calories", value: "342 kcal" },
                  { label: "Active Min", value: "48 min" },
                ].map((s) => (
                  <div key={s.label} className="text-center p-3 rounded-lg bg-secondary/30">
                    <div className="text-lg font-display font-bold text-primary">{s.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
