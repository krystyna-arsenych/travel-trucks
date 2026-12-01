export const formLabels: Record<string, string> = {
  alcove: "Alcove",
  panel_van: "Panel Van",
  integrated: "Integrated",
  semi_integrated: "Semi Integrated",
};

export function capitalize(param: string) {
  if (param.length <= 2) {
    return param.toUpperCase();
  } else {
    return param.charAt(0).toUpperCase() + param.slice(1);
  }
}
