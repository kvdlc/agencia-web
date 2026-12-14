// Cliente CDP mínimo para el navegador compartido (NO cierra el navegador ni pestañas).
const BASE = process.env.BROWSER_CDP || 'http://10.0.1.240:9223';

export async function listTabs() {
  const r = await fetch(`${BASE}/json/list`);
  return r.json();
}

export async function newTab(url) {
  const r = await fetch(`${BASE}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
  return r.json();
}

export function connect(wsUrl) {
  return new Promise((res, rej) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    ws.onopen = () =>
      res({
        send(method, params = {}, timeout = 120000) {
          return new Promise((ok, no) => {
            const mid = ++id;
            const t = setTimeout(() => {
              pending.delete(mid);
              no(new Error('timeout ' + method));
            }, timeout);
            pending.set(mid, {
              ok: (v) => {
                clearTimeout(t);
                ok(v);
              },
              no: (e) => {
                clearTimeout(t);
                no(e);
              },
            });
            ws.send(JSON.stringify({ id: mid, method, params }));
          });
        },
        on(fn) {
          listeners.push(fn);
        },
        close: () => ws.close(),
      });
    const listeners = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { ok, no } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? no(new Error(msg.error.message)) : ok(msg.result);
      } else if (msg.method) {
        listeners.forEach((f) => f(msg));
      }
    };
    ws.onerror = () => rej(new Error('ws error: ' + wsUrl));
  });
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function openPage(url) {
  const tabs = (await listTabs()).filter((t) => t.type === 'page');
  let tab = tabs.find((t) => t.url.startsWith('https://agencia.blis-corp.com'));
  if (!tab) tab = await newTab(url);
  const c = await connect(tab.webSocketDebuggerUrl);
  await c.send('Page.enable');
  await c.send('Runtime.enable');
  return { c, tab };
}

export async function goto(c, url) {
  await c.send('Page.navigate', { url });
  await sleep(1500);
  // esperar carga completa
  for (let i = 0; i < 60; i++) {
    const r = await c.send('Runtime.evaluate', {
      expression: 'document.readyState',
      returnByValue: true,
    });
    if (r.result?.value === 'complete') break;
    await sleep(500);
  }
  await sleep(2500);
}

export async function evaluate(c, expression) {
  const r = await c.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
    timeout: 120000,
  });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
  return r.result?.value;
}

export async function setViewport(c, width, height, mobile = false) {
  await c.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
  });
}
