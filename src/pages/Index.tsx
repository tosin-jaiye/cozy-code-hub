import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Activity, Moon, Users, Utensils, Brain, Headphones, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

const features = [
  { icon: Activity, title: "Health Tracking", desc: "Monitor BMI, heart rate, steps, oxygen & hydration in real-time." },
  { icon: Heart, title: "Interactive Body Map", desc: "Tap body parts to explore conditions and health insights." },
  { icon: Moon, title: "Sleep Analytics", desc: "Deep sleep tracking with quality scores and improvement tips." },
  { icon: Users, title: "Social Wellness", desc: "Connect with friends & family on your health journey." },
  { icon: Utensils, title: "Meal Plans", desc: "Personalized recipes and nutrition based on your preferences." },
  { icon: Brain, title: "Health Education", desc: "Daily tips, motivation quotes, and wellness articles." },
  { icon: Headphones, title: "Wellness Podcasts", desc: "Curated health podcasts with Spotify & Apple Music." },
  { icon: Zap, title: "Activity Tracker", desc: "Speed, distance, and exercise tracking with smart insights." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 mb-6">
              Your Wellness Journey Starts Here
            </span>
          </motion.div>
          <motion.h1
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Live Healthier.{" "}
            <span className="text-primary text-glow">Live Happier.</span>
          </motion.h1>
          <motion.p
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Track your health, explore your body, connect with loved ones, and get personalized wellness insights — all in one beautiful app.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to="/auth?mode=signup">
              <Button size="lg" className="glow-green text-lg px-8 h-12 w-full sm:w-auto">
                Get Started Free
              </Button>
            </Link>
            <a href="#features">
              <Button variant="outline" size="lg" className="text-lg px-8 h-12 w-full sm:w-auto">
                Explore Features
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="container mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            { val: "10K+", label: "Active Users" },
            { val: "50+", label: "Health Metrics" },
            { val: "24/7", label: "Monitoring" },
            { val: "98%", label: "Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-xl p-4 text-center">
              <div className="text-2xl md:text-3xl font-display font-bold text-primary">{s.val}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium">Features</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
              Everything You Need to Thrive
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Comprehensive health tools designed for every age and lifestyle.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-all group cursor-pointer"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-green-sm transition-all">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="glass rounded-2xl p-8 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Your <span className="text-primary">Wellness Journey</span>?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Join thousands who are already living healthier, happier lives with Happy2Live.
              </p>
              <Link to="/auth?mode=signup">
                <Button size="lg" className="glow-green text-lg px-10 h-12">
                  Sign Up Now — It's Free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2026 Happy2Live. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
