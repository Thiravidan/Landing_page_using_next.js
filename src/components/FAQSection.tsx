'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import * as React from "react";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <Card className="border-green-200">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left"
      >
        <CardHeader>
          <CardTitle className="text-green-800 flex items-center justify-between">
            <span>{question}</span>
            <span className="text-green-600">{open ? "−" : "+"}</span>
          </CardTitle>
        </CardHeader>
      </button>
      {open && (
        <CardContent>
          <p className="text-green-700">{answer}</p>
        </CardContent>
      )}
    </Card>
  );
}

export default function FAQSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
            Common FAQ's
          </h2>
        </div>
        <div className="space-y-4">
          <FAQItem question="If it is no sugar, How come your bars are sweet?" answer="Our bars are naturally sweetened using dates and raisins, which provide natural sweetness without any added sugar or artificial sweeteners." />
          <FAQItem question="Without preservatives how can your product stay for long time?" answer="We use natural preservation methods and carefully selected ingredients that have natural shelf-stable properties, ensuring freshness without artificial preservatives." />
          <FAQItem question="Who can consume these products?" answer="Our energy bars are suitable for everyone - from athletes and fitness enthusiasts to health-conscious individuals looking for nutritious snack alternatives." />
          <FAQItem question="Can these bars be consumed before or after workouts?" answer="Yes! Our bars are perfect for pre-workout energy and post-workout recovery, providing sustained energy and essential nutrients." />
        </div>
      </div>
    </section>
  );
}
