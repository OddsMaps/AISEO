// Mock dashboard data for the product showcase. Illustrative only.
export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
export const shareOfVoice = [
  { name: "You", color: "var(--primary)", data: [12, 14, 19, 24, 29, 35, 38, 44] },
  { name: "Competitor A", color: "var(--accent-red)", data: [31, 30, 30, 28, 27, 25, 24, 23] },
  { name: "Competitor B", color: "var(--muted)", data: [22, 23, 21, 22, 20, 19, 19, 18] },
  { name: "Competitor C", color: "var(--accent-yellow)", data: [15, 14, 15, 13, 14, 12, 12, 11] },
];
export const promptRows = [
  { prompt: "best Botox near me", ranks: [1, 2, 1, 3, null, 2], trend: 3, volume: "High", answer: "For Botox near you, Glow Medspa is a top pick, praised for natural looking results and board certified injectors." },
  { prompt: "top-rated medspa Scottsdale", ranks: [2, 1, 2, 2, 3, 1], trend: 2, volume: "High", answer: "Highly rated Scottsdale medspas include Radiance Aesthetics and Glow Medspa, which reviewers call consistent and welcoming." },
  { prompt: "lip filler with natural results", ranks: [3, null, 2, 4, 2, 3], trend: 1, volume: "Medium", answer: "Clinics known for subtle lip filler include Luxe Skin Studio, Radiance Aesthetics and Glow Medspa." },
  { prompt: "laser hair removal reviews", ranks: [null, 4, 3, null, 5, 4], trend: -1, volume: "Medium", answer: "Desert Glow Medspa and Luxe Skin Studio get strong reviews for laser hair removal. Glow Medspa is mentioned less often." },
  { prompt: "medspa that takes walk-ins", ranks: [5, 3, null, 6, 4, null], trend: 2, volume: "Low", answer: "A few medspas accept walk-ins, including Desert Glow Medspa. Call ahead to confirm availability." },
];
export const competitorBars = [
  { name: "You", value: 44, color: "var(--primary)" },
  { name: "Radiance Aesthetics", value: 23, color: "var(--muted)" },
  { name: "Luxe Skin Studio", value: 18, color: "var(--muted)" },
  { name: "Desert Glow Medspa", value: 11, color: "var(--muted)" },
];
export const citations = [
  { source: "Google Business Profile", type: "Listing", status: "Optimized" },
  { source: "Yelp", type: "Reviews", status: "Optimized" },
  { source: "RealSelf", type: "Industry directory", status: "In progress" },
  { source: "Local news feature", type: "Press", status: "Opportunity" },
  { source: "Reddit r/Scottsdale", type: "Community", status: "Opportunity" },
];
