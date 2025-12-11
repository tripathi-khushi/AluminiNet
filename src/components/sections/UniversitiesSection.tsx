import { motion } from "framer-motion";

const universities = [
  { name: "Stanford University", logo: "🎓" },
  { name: "MIT", logo: "🏛️" },
  { name: "Harvard University", logo: "📚" },
  { name: "Yale University", logo: "🎯" },
  { name: "Princeton University", logo: "🌟" },
  { name: "Columbia University", logo: "🗽" },
  { name: "Oxford University", logo: "📖" },
  { name: "Cambridge University", logo: "🏰" },
];

export function UniversitiesSection() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider mb-4 block">
            Trusted Partners
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Universities That <span className="text-gradient">Trust Us</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Join alumni from the world's leading institutions who are already part of our network.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {universities.map((uni, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center p-8 rounded-2xl bg-card shadow-soft border border-border/50 hover:shadow-card hover:border-secondary/30 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <span className="text-5xl mb-4">{uni.logo}</span>
              <span className="text-sm font-medium text-muted-foreground text-center">
                {uni.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
