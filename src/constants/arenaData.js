export const ARENA_XP_KEY = "Fitness-arena-xp";

export const CINEMA_VIDEOS = {
  welcome:
    "https://videos.pexels.com/video-files/5319759/5319759-hd_1920_1080_25fps.mp4",
  welcomePoster:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80",
  auth: "https://videos.pexels.com/video-files/4753986/4753986-hd_1920_1080_25fps.mp4",
  authPoster:
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80",
  deadlift:
    "https://videos.pexels.com/video-files/4167440/4167440-hd_1920_1080_24fps.mp4",
  boxing:
    "https://videos.pexels.com/video-files/2795750/2795750-hd_1920_1080_25fps.mp4",
  yoga: "https://videos.pexels.com/video-files/4057338/4057338-hd_1920_1080_25fps.mp4",
};

export const GYM_STATIONS = [
  {
    id: "squat-rack",
    name: "Neon Squat Rack",
    zone: "Strength Floor",
    occupancy: 72,
    load: "20–180 kg",
    cue: "Brace, sit between the heels, drive the floor away.",
    video: CINEMA_VIDEOS.deadlift,
    poster:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    color: "#00f0ff",
  },
  {
    id: "bench",
    name: "Competition Bench",
    zone: "Press Island",
    occupancy: 54,
    load: "Bar + calibrated plates",
    cue: "Scapular depression, slight arch, bar path over the wrists.",
    video: CINEMA_VIDEOS.welcome,
    poster:
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80",
    color: "#ff2a5f",
  },
  {
    id: "platform",
    name: "Deadlift Platform",
    zone: "Power Pit",
    occupancy: 88,
    load: "Elite PR board live",
    cue: "Take the slack out, lat lock, hips and shoulders rise together.",
    video: CINEMA_VIDEOS.deadlift,
    poster:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1200&q=80",
    color: "#ffaa00",
  },
  {
    id: "cardio",
    name: "VO2 Neon Deck",
    zone: "Cardio Mezzanine",
    occupancy: 41,
    load: "Zone 2 → Sprint ladders",
    cue: "Keep conversational pace for 20 min, then 6×30s all-out.",
    video: CINEMA_VIDEOS.auth,
    poster:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1200&q=80",
    color: "#00ff66",
  },
  {
    id: "boxing",
    name: "Combat Ring",
    zone: "Fight Lab",
    occupancy: 63,
    load: "Pads · Bag · Footwork",
    cue: "Chin tucked, hips rotate, snap the jab then reset.",
    video: CINEMA_VIDEOS.boxing,
    poster:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80",
    color: "#b55fe6",
  },
  {
    id: "mobility",
    name: "Recovery Bay",
    zone: "Mobility & Ice",
    occupancy: 29,
    load: "Stretch · Contrast · Breath",
    cue: "90/90 hips, 4-7-8 breathing, 3 min cold finish.",
    video: CINEMA_VIDEOS.yoga,
    poster:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
    color: "#38bdf8",
  },
];

export const LIVE_CLASSES = [
  {
    id: "cls-sunrise",
    name: "Sunrise Hypertrophy",
    coach: "Coach Mira",
    time: "06:15",
    spots: 4,
    intensity: "RPE 8",
    tag: "LIVE",
  },
  {
    id: "cls-hiit",
    name: "Volt HIIT Assault",
    coach: "Coach Dev",
    time: "12:30",
    spots: 9,
    intensity: "RPE 9",
    tag: "FILLING",
  },
  {
    id: "cls-power",
    name: "Powerlifting Meet Prep",
    coach: "Coach Sarah CSCS",
    time: "18:00",
    spots: 2,
    intensity: "RPE 9.5",
    tag: "WAITLIST",
  },
  {
    id: "cls-box",
    name: "Neon Boxing Spar",
    coach: "Coach Rio",
    time: "19:45",
    spots: 6,
    intensity: "RPE 8",
    tag: "LIVE",
  },
  {
    id: "cls-yoga",
    name: "CNS Downshift Yoga",
    coach: "Coach Anika",
    time: "21:00",
    spots: 14,
    intensity: "RPE 4",
    tag: "OPEN",
  },
];

export const PR_BOARD = [
  { name: "Alex Rivera", lift: "Deadlift", kg: 220, gym: "Fitwith X HQ" },
  { name: "Priya N.", lift: "Back Squat", kg: 142, gym: "Volt Floor" },
  { name: "Marcus K.", lift: "Bench", kg: 157, gym: "Press Island" },
  { name: "Zara M.", lift: "Hip Thrust", kg: 180, gym: "Glute Lab" },
  { name: "Kenji T.", lift: "Clean", kg: 125, gym: "Power Pit" },
  { name: "You", lift: "Next PR", kg: "—", gym: "Log a session" },
];

export const SPONSOR_ADS = [
  {
    id: "ad-creatine",
    brand: "VOLT LABS",
    title: "Creapure 5g Protocol",
    copy: "Clinically dosed creatine. Zero fillers. Member code FITX25.",
    cta: "Claim Drop",
    image:
      "https://images.unsplash.com/photo-1599058945522-28d584b6f14f?auto=format&fit=crop&w=900&q=80",
    accent: "#00f0ff",
  },
  {
    id: "ad-shoes",
    brand: "TRACK RED",
    title: "Metcon Lift 3D",
    copy: "Stable heel, neon outsole, built for heavy squat sessions.",
    cta: "Shop Floor",
    image:
      "https://images.unsplash.com/photo-1542291026-7d746adc20b3?auto=format&fit=crop&w=900&q=80",
    accent: "#ff2a5f",
  },
  {
    id: "ad-pass",
    brand: "TITAN PROTOCOL",
    title: "24/7 Arena Access",
    copy: "Unlock the 3D gym floor, mentor audits, and live class radar.",
    cta: "Get Pass",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    accent: "#ffaa00",
  },
];

export const VIDEO_WALL = [
  {
    id: "vw-1",
    title: "Heavy Pull Night",
    tag: "POWER",
    src: CINEMA_VIDEOS.deadlift,
    poster: GYM_STATIONS[2].poster,
  },
  {
    id: "vw-2",
    title: "Fight Lab Footwork",
    tag: "COMBAT",
    src: CINEMA_VIDEOS.boxing,
    poster: GYM_STATIONS[4].poster,
  },
  {
    id: "vw-3",
    title: "Floor Density",
    tag: "ARENA",
    src: CINEMA_VIDEOS.welcome,
    poster: CINEMA_VIDEOS.welcomePoster,
  },
  {
    id: "vw-4",
    title: "Recovery Flow",
    tag: "CNS",
    src: CINEMA_VIDEOS.yoga,
    poster: GYM_STATIONS[5].poster,
  },
];

export function rankFromXp(xp) {
  if (xp >= 2400) return { title: "Tier V Apex", next: 3000 };
  if (xp >= 1400) return { title: "Tier IV Master", next: 2400 };
  if (xp >= 700) return { title: "Tier III Specialist", next: 1400 };
  if (xp >= 250) return { title: "Tier II Pro", next: 700 };
  return { title: "Tier I Cadet", next: 250 };
}
