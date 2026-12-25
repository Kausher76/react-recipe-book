// Tell the site owner about this visit, once per browser tab, on the live site only
const reportVisit = () => {
  if (!import.meta.env.PROD) return;
  try {
    if (sessionStorage.getItem('visited')) return;
    sessionStorage.setItem('visited', '1');
  } catch {
    return; // Storage blocked: skip, or every reload would send an alert
  }
  fetch('/api/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page: window.location.pathname }),
    keepalive: true,
  }).catch(() => {});
};

export default reportVisit;
