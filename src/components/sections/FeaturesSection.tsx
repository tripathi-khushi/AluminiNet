import { motion } from "framer-motion";
import { Users, BookOpen, Calendar, Briefcase, MessageCircle, Globe } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Smart Networking",
    description: "AI-powered matching connects you with alumni who share your interests, industry, or location.",
    color: "bg-secondary",
  },
  {
    icon: BookOpen,
    title: "Mentorship Programs",
    description: "Find the perfect mentor or become one. Share knowledge and grow together.",
    color: "bg-primary",
  },
  {
    icon: Calendar,
    title: "Events & Reunions",
    description: "Stay updated with virtual and in-person events. RSVP and never miss a reunion.",
    color: "bg-secondary",
  },
  {
    icon: Briefcase,
    title: "Career Opportunities",
    description: "Exclusive job board with opportunities from fellow alumni and partner companies.",
    color: "bg-primary",
  },
  {
    icon: MessageCircle,
    title: "Group Messaging",
    description: "Join interest-based groups and stay connected with your batch mates.",
    color: "bg-secondary",
  },
  {
    icon: Globe,
    title: "Global Directory",
    description: "Search and connect with alumni across the globe with our comprehensive directory.",
    color: "bg-primary",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function FeaturesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider mb-4 block">
            Platform Features
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to{" "}
            <span className="text-gradient">Stay Connected</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From networking to mentorship, events to career opportunities - our platform brings everything together in one place.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-8 rounded-2xl bg-card shadow-soft hover:shadow-card transition-all duration-300 border border-border/50"
            >
              <div
                className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
