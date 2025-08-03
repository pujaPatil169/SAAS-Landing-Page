"use client"

import { motion } from "framer-motion"
import { Check, Star, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { pricingPlans } from "@/data/content"
import { cn } from "@/lib/utils"

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-surface border border-secondary/20 mb-6"
          >
            <Star className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">Simple Pricing</span>
          </motion.div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Choose your
            <span className="gradient-text"> growth plan</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Start free and scale as you grow. No hidden fees, no setup costs. 
            Cancel anytime with our flexible pricing model.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2 
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: plan.highlighted ? 1.02 : 1.05,
                rotateY: 3,
                transition: { duration: 0.3 }
              }}
              className={cn(
                "relative",
                plan.highlighted && "md:-mt-8"
              )}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="bg-gradient-accent px-6 py-2 rounded-full text-sm font-semibold text-white shadow-lg">
                    Most Popular
                  </div>
                </motion.div>
              )}

              <Card 
                variant={plan.highlighted ? "premium" : "glass"}
                className={cn(
                  "h-full relative overflow-hidden border-2 transition-all duration-300 card-3d neon-border backdrop-blur-xl",
                  plan.highlighted 
                    ? "border-primary/30 shadow-glow bg-surface/90" 
                    : "border-white/10 hover:border-primary/20 bg-surface/80"
                )}
              >
                {/* Glow effect for highlighted plan */}
                {plan.highlighted && (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
                )}

                <CardHeader className="relative z-10 text-center pb-8">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                    <p className="text-muted-foreground">{plan.description}</p>
                  </div>
                  
                  <div className="pt-6">
                    <div className="flex items-center justify-center">
                      {typeof plan.price === 'number' ? (
                        <>
                          <span className="text-4xl font-bold">${plan.price}</span>
                          <span className="text-muted-foreground ml-2">/{plan.period}</span>
                        </>
                      ) : (
                        <span className="text-4xl font-bold">{plan.price}</span>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="relative z-10 space-y-6">
                  {/* Features List */}
                  <div className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ 
                          delay: index * 0.2 + featureIndex * 0.1 
                        }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        <div className={cn(
                          "flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center",
                          plan.highlighted 
                            ? "bg-gradient-accent" 
                            : "bg-primary/20"
                        )}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="pt-6">
                    <Button
                      variant={plan.highlighted ? "premium" : "outline"}
                      size="lg"
                      className="w-full group"
                    >
                      {plan.highlighted && <Zap className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />}
                      {plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            All plans include 24/7 support, free setup, and a 30-day money-back guarantee
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent" />
              <span>14-day free trial</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing