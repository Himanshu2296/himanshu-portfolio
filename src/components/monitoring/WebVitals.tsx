
"use client";

import { useEffect } from "react";
import {
  onCLS,
  onINP,
  onLCP,
  onFCP,
  onTTFB,
  type Metric,
} from "web-vitals";

let initialized = false;

function reportMetric(metric: Metric) {
  const unit = metric.name === "CLS" ? "" : "ms";

  console.table({
    metric: metric.name,
    value: Number(metric.value.toFixed(3)),
    unit,
    rating: metric.rating,
    navigationType: metric.navigationType,
  });
}

export default function WebVitals() {
  useEffect(() => {
    if (initialized) return;

    initialized = true;

    onCLS(reportMetric);
    onINP(reportMetric);
    onLCP(reportMetric);
    onFCP(reportMetric);
    onTTFB(reportMetric);
  }, []);

  return null;
}
