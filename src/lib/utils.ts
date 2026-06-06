type ClassValue = string | number | null | boolean | undefined | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  const push = (v: ClassValue) => {
    if (!v && v !== 0) return;
    if (Array.isArray(v)) {
      v.forEach(push);
    } else {
      classes.push(String(v));
    }
  };
  inputs.forEach(push);
  return classes.join(' ');
}
