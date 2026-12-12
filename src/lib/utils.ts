export function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(c => c).join(" ");
}