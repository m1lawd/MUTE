import { useEffect, useState } from "react";

// مثل useState، ولی مقدار در localStorage می‌ماند
export function useStored(key, initial) {
  const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial);
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue];
}
