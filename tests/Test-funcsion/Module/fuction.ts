export function isEven(number) {
  if (typeof number !== "number") {
    throw Error("Input must be a number");
  }
  return number % 2 === 0;
}

export function getGreeting(hour) {
  if (typeof hour !== "number" || hour < 0 || hour > 23) {
    throw Error("Invalid hour");
  }

  if (hour < 12) return "Доброго ранку!";
  if (hour <= 18) return "Доброго дня!";
  return "Доброго вечора!";
}

export function canVote(age) {
  if (typeof age !== "number" || age < 0) {
    throw Error("Invalid age");
  }

  return age >= 18 ? "Ви можете голосувати." : "Ви ще не можете голосувати.";
}
