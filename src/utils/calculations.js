import { FITNESS_GOALS } from "../constants/fitnessData";
import { clamp, numberValue } from "./formatters";

export function getEffectiveTargets(profile) {
  const goalObj = FITNESS_GOALS.find(
    (g) => g.name.toLowerCase() === (profile?.goal || "").toLowerCase() || g.id === profile?.goal
  ) || FITNESS_GOALS[0];

  const levelMultiplier =
    profile?.fitnessLevel === "Elite"
      ? 1.15
      : profile?.fitnessLevel === "Advanced"
      ? 1.08
      : profile?.fitnessLevel === "Beginner"
      ? 0.92
      : 1.0;

  return {
    goalId: goalObj.id,
    goalName: goalObj.name,
    tagline: goalObj.tagline,
    color: goalObj.color,
    calories: Math.round(goalObj.baseCalories * levelMultiplier),
    protein: Math.round(goalObj.protein * levelMultiplier),
    carbs: Math.round(goalObj.carbs * levelMultiplier),
    fats: Math.round(goalObj.fats * levelMultiplier),
    steps: Math.round(goalObj.steps * (levelMultiplier > 1 ? 1.1 : 1.0)),
    water: Number((goalObj.water * (profile?.fitnessLevel === "Elite" ? 1.2 : 1.0)).toFixed(1)),
    sleep: goalObj.sleep,
    workoutMinutes: Math.round(goalObj.workoutMinutes * levelMultiplier),
    heartRate: goalObj.heartRate,
  };
}

export function calculateScore(entry, targets) {
  const stepsTarget = targets?.steps || 8000;
  const proteinTarget = targets?.protein || 140;
  const waterTarget = targets?.water || 3;
  const sleepTarget = targets?.sleep || 8;
  const workoutTarget = targets?.workoutMinutes || 45;
  const caloriesTarget = targets?.calories || 2000;

  const steps = clamp((numberValue(entry.steps) / stepsTarget) * 100);
  const protein = clamp((numberValue(entry.protein) / proteinTarget) * 100);
  const water = clamp((numberValue(entry.water) / waterTarget) * 100);
  const sleep = clamp((numberValue(entry.sleep) / sleepTarget) * 100);
  const workout = clamp((numberValue(entry.workoutMinutes) / workoutTarget) * 100);

  const caloriesIn = numberValue(entry.caloriesEaten);
  const caloriesScore = caloriesIn
    ? clamp(100 - (Math.abs(caloriesIn - caloriesTarget) / (caloriesTarget * 0.4)) * 100)
    : 0;

  const total = Math.round(
    steps * 0.2 +
      protein * 0.22 +
      water * 0.13 +
      sleep * 0.15 +
      workout * 0.15 +
      caloriesScore * 0.15
  );

  return {
    total: clamp(total),
    steps,
    protein,
    water,
    sleep,
    workout,
    caloriesScore,
  };
}

export function getStreak(records) {
  if (!records || !records.length) return 0;
  const days = new Set(records.map((record) => record.date));
  let streak = 0;
  const cursor = new Date();
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getTodayFocus(split = "Push Pull Legs (PPL)", weeklyScheduleBySplit) {
  const schedule = weeklyScheduleBySplit[split] || weeklyScheduleBySplit["Push Pull Legs (PPL)"];
  const day = new Date().getDay();
  const index = day === 0 ? 6 : day - 1;
  return schedule[index] || schedule[0];
}
