export async function getState(httpBase) {
  const r = await fetch(`${httpBase}/api/state`);
  return r.json();
}

