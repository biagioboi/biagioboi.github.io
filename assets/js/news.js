// A classic script also loads when a page is opened directly from disk.
window.BB_NEWS = [
  {"type":"Workshop","date":"2026-10-20","title":"I co-chaired the DHEAL-COM4MetroXRAI session with Franco Cirillo","venue":"IEEE MetroXRAINE 2026","url":"https://metroxraine.org/files/MetroXRAINE2026_FinalProgram.pdf#page=15"},
  {"type":"Talk","date":"2026-10-01","title":"Automation applied to energy efficiency","venue":"CIITI 2026","url":"https://uai.edu.ar/ciiti/2026/buenos-aires/agenda/default.asp"},
  {"type":"Conference","date":"2026-08-24","title":"I served on the technical program committee","venue":"PlatCon 2026","url":"https://www.platcon.org/committees"},
  {"type":"Paper","date":"2026-07-21","title":"Our work on post-quantum identity for edge devices is online","venue":"Journal of Systems Architecture","url":"https://doi.org/10.1016/j.sysarc.2026.103934"},
  {"type":"Paper","date":"2026-07-01","title":"Beam partitioning and scheduling for SWIPT networks","venue":"MAIN 2026","url":"https://doi.org/10.1109/MAIN71116.2026.11622344"},
  {"type":"Papers","date":"2026-07-01","title":"Astronaut health data and the ethics of space technologies","venue":"IEEE MetroAeroSpace 2026","url":"publications.html#metroaerospace-2026"},
  {"type":"Paper","date":"2026-05-27","title":"Detecting denial-of-sleep attacks in wireless sensor networks","venue":"ISORC 2026","url":"https://doi.org/10.1109/ISORC70347.2026.11605806"},
  {"type":"Workshop","date":"2026-05-11","title":"Ida Falco and I served as publicity chairs","venue":"RAGE 2026","url":"https://rage-workshop.github.io/2026/organizers/"},
  {"type":"Session","date":"2026-04-30","title":"I co-organized Solid4FutureProtocols with Franco Cirillo","venue":"Solid Symposium 2026","url":"https://sosy2026.eu/"},
  {"type":"Position","date":"2026-04-15","title":"I started my postdoc at HABES Lab","venue":"University of Salerno","url":"https://habes.cs.unisa.it/team/"},
  {"type":"Conference","date":"2026-03-02","title":"I served as publicity chair","venue":"WONS 2026","url":"https://2026.wons-conference.org/committee/"},
  {"type":"PhD","date":"2026-02-23","title":"I defended my PhD thesis on wireless power and data transfer in IoT networks","venue":"University of Salerno","url":"assets/pdf/phd_thesis.pdf"},
  {"type":"Teaching","date":"2026-01-26","title":"I was selected to teach Cyber Law e Digital Technologies","venue":"UniCampania","url":"cyber-law-e-digital-technologies.html"},
  {"type":"Paper","date":"2025-09-06","title":"Our paper on load shifting in SWIPT networks was accepted!","venue":"SmartIoT 2025","url":"assets/pdf/smart_iot_25.pdf"},
  {"type":"Paper","date":"2025-07-30","title":"Our paper on smart contract security was accepted!","venue":"BCCA 2025","url":"assets/pdf/IEEE_BCCA_2025.pdf"},
  {"type":"Travel","date":"2025-07-26","title":"Started a three-month research visit","venue":"UT Austin","url":""},
  {"type":"Paper","date":"2025-06-23","title":"Presented our work on digital twins for smart grid security","venue":"DT4DRS 2025","url":"https://ieeexplore.ieee.org/document/11071599"},
  {"type":"Talk","date":"2025-06-09","title":"Presented our work on self-sovereign identity for the Web of Things","venue":"DCOSS-IoT 2025","url":"assets/pdf/DCOSS_IoT_2025.pdf"}
];

(() => {
    const region = document.getElementById('bb-news');
    if (!region || !window.BB_NEWS.length) return;

    const list = region.querySelector('ul');
    const toggle = region.querySelector('button');
    const dates = new Intl.DateTimeFormat('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
    });

    for (const item of window.BB_NEWS.sort((a, b) => b.date.localeCompare(a.date))) {
        const row = document.createElement('li');
        const date = document.createElement('time');
        date.dateTime = item.date;
        date.textContent = dates.format(new Date(item.date));

        const headline = document.createElement(item.url ? 'a' : 'span');
        if (item.url) {
            headline.href = item.url;
            if (headline.origin !== location.origin || headline.pathname.endsWith('.pdf')) {
                headline.target = '_blank';
                headline.rel = 'noopener';
            }
        }
        headline.textContent = `[${item.type}] ${item.title} — ${item.venue}`;
        row.append(date, headline);
        list.append(row);
    }

    let current = 0;
    const rows = list.children;
    rows[current].classList.add('current');
    region.hidden = false;

    toggle.addEventListener('click', () => {
        const expanded = region.classList.toggle('expanded');
        toggle.setAttribute('aria-expanded', String(expanded));
        toggle.textContent = expanded ? 'Show less' : 'All news';
    });

    if (rows.length === 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setInterval(() => {
        if (document.hidden || region.matches('.expanded, :focus-within')) return;
        if (window.matchMedia('(hover: hover)').matches && region.matches(':hover')) return;
        rows[current].classList.remove('current');
        current = (current + 1) % rows.length;
        rows[current].classList.add('current');
    }, 7000);
})();
