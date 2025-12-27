tailwind.config = {
    theme: {
        extend: {
            colors: {
                bg: "var(--bg)",
                fg: "var(--fg)",
                accent: "var(--accent)",
            }
        }
    }
}


const links = document.querySelector(".navbar__links");
const line = document.querySelector(".navbar__line");
const current = new URL(window.location.href);
const navbar = document.querySelector('.navbar');

let activeLink = null;

const moveLine = link => {
    const rect = link.getBoundingClientRect();
    line.style.transform = `translateX(${rect.left}px) scaleX(${rect.width})`;
};

links.querySelectorAll('.navbar__link').forEach(link => {
    const linkUrl = new URL(link.getAttribute('href'), window.location.origin);

    if (linkUrl.pathname === current.pathname) {
        link.classList.add('text-accent');
        activeLink = link;
    }

    link.addEventListener('mouseover', () => {
        moveLine(link);
    });

    if (link.dataset.openContext) {
        link.addEventListener('mouseover', () => {
            const context = document.querySelector(`[data-context="${link.dataset.openContext}"]`);
            context.classList.add('scale-y-100');
            context.classList.remove('scale-y-0');
        });
        navbar.addEventListener('mouseleave', () => {
            const context = document.querySelector(`[data-context="${link.dataset.openContext}"]`);
            context.classList.remove('scale-y-100');
            context.classList.add('scale-y-0');
        });
    };
});

if (activeLink) {
    moveLine(activeLink);
}

links.addEventListener('mouseleave', () => {
    if (activeLink) {
        moveLine(activeLink);
    }
});

// NAVBAR MOBILE
const nav = document.querySelector(".navbar")
const toggleBtn = nav.querySelector("[data-mobile-nav-toggle]")
const panel = nav.querySelector("[data-mobile-nav-panel]")
const list = nav.querySelector("[data-mobile-nav-list]")
const desktopLinks = nav.querySelector(".navbar__links")

const closedClasses = ["opacity-0", "-translate-y-2", "pointer-events-none"]
const openClasses = ["opacity-100", "translate-y-0", "pointer-events-auto"]

const setOpen = (v) => {
    toggleBtn.setAttribute("aria-expanded", String(v))
    if (v) {
        panel.classList.remove(...closedClasses)
        panel.classList.add(...openClasses)
    } else {
        panel.classList.add(...closedClasses)
        panel.classList.remove(...openClasses)
        list.querySelectorAll("[data-acc-panel]").forEach((p) => {
            p.classList.add("max-h-0", "opacity-0")
            p.classList.remove("max-h-80", "opacity-100")
        })
    }
}

const isOpen = () => toggleBtn.getAttribute("aria-expanded") === "true"

const makeLink = ({ href, text, cls }) => {
    const a = document.createElement("a")
    a.href = href
    a.textContent = text
    a.className = cls || "px-3 py-2 text-base font-medium transition duration-300 hover:text-accent hover:bg-black/5"
    return a
}

const makeAccordion = ({ title, items }) => {
    const wrap = document.createElement("div")
    wrap.className = "border border-black/10 overflow-hidden"

    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "w-full px-3 py-2 flex items-center justify-between text-base font-medium transition duration-300 hover:bg-black/5"
    btn.setAttribute("data-acc-btn", "1")
    btn.textContent = title

    const chevron = document.createElement("span")
    chevron.className = "ml-3 text-accent"
    chevron.textContent = "▾"
    btn.appendChild(chevron)

    const p = document.createElement("div")
    p.setAttribute("data-acc-panel", "1")
    p.className = "max-h-0 opacity-0 transition-[max-height,opacity] duration-300 overflow-hidden"

    const inner = document.createElement("div")
    inner.className = "p-2 flex flex-col gap-1"

    const itemCls = "px-3 py-2 text-[15px] font-medium opacity-80 transition duration-300 hover:opacity-100 hover:text-accent hover:bg-black/5"

    items.forEach((it) => inner.appendChild(makeLink({ ...it, cls: itemCls })))

    p.appendChild(inner)
    wrap.appendChild(btn)
    wrap.appendChild(p)
    return wrap
}

const getContextLinks = (key) => {
    const ctx = desktopLinks.querySelector(`[data-context="${key}"]`)
    const links = ctx ? Array.from(ctx.querySelectorAll("a[href]")) : []
    return links.map((a) => ({
        href: a.getAttribute("href"),
        text: (a.querySelector("span")?.textContent || a.textContent || "").trim() || a.getAttribute("href")
    }))
}

const buildMobileMenu = () => {
    list.innerHTML = ""

    Array.from(desktopLinks.children).forEach((el) => {
        if (el.hasAttribute("data-context")) return

        if (el.tagName === "A") {
            list.appendChild(makeLink({ href: el.getAttribute("href"), text: el.textContent.trim() }))
            return
        }

        if (el.hasAttribute("data-open-context")) {
            const key = el.getAttribute("data-open-context")
            const items = getContextLinks(key)
            list.appendChild(makeAccordion({ title: el.textContent.trim(), items }))
            return
        }

        const txt = (el.textContent || "").trim()
        if (txt) list.appendChild(makeLink({ href: "#", text: txt }))
    })
}

buildMobileMenu()

toggleBtn.addEventListener("click", (e) => {
    e.preventDefault()
    setOpen(!isOpen())
})

document.addEventListener("click", (e) => {
    if (!isOpen()) return
    if (!nav.contains(e.target)) setOpen(false)
})

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false)
})

list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-acc-btn]")
    if (!btn) return

    const p = btn.parentElement.querySelector("[data-acc-panel]")
    const willOpen = p.classList.contains("max-h-0")

    list.querySelectorAll("[data-acc-panel]").forEach((x) => {
        x.classList.add("max-h-0", "opacity-0")
        x.classList.remove("max-h-80", "opacity-100")
    })

    if (willOpen) {
        p.classList.remove("max-h-0", "opacity-0")
        p.classList.add("max-h-80", "opacity-100")
    }
})

window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 768px)").matches) setOpen(false)
})

setOpen(false)

// NAVSLIDER
const navsliders = document.querySelectorAll("[data-navslider]");
navsliders.forEach(navslider => {
    let contents = {};
    navslider.querySelectorAll('[data-navslider-content]').forEach(content => {
        contents[content.dataset.navsliderContent] = content.innerHTML;
    });
    console.log(contents);
    
    const buttons = navslider.querySelectorAll("[data-open-navslider]");
    buttons.forEach(button => button.onclick = () => {
        buttons.forEach(_button => _button.classList.remove('active'));
        button.classList.add('active')
        navslider.querySelector('[data-navslider-screen]').innerHTML = contents[button.dataset.openNavslider];
    })
    buttons[0].onclick();
})


// GRID SLIDER
function initOtherGeneticTestsSection() {
    const root = document.querySelector('[data-gt-section="other-genetic-tests"]');
    if (!root) return;
  
    const dataRoot = root.querySelector('[data-gt-data]');
    const titleEl = root.querySelector('[data-gt-title]');
    const tabsEl = root.querySelector('[data-gt-tabs]');
  
    const imgEl = root.querySelector('[data-gt-image]');
    const nameEl = root.querySelector('[data-gt-name]');
    const descEl = root.querySelector('[data-gt-desc]');
    const ctaEl = root.querySelector('[data-gt-cta]');
    const ctaLabelEl = root.querySelector('[data-gt-cta-label]');
  
    titleEl.textContent = dataRoot?.dataset?.title || '';
  
    const items = Array.from(dataRoot.querySelectorAll('[data-gt-item]')).map((el) => ({
      id: el.dataset.id || '',
      label: el.dataset.label || '',
      title: el.dataset.title || '',
      description: el.dataset.description || '',
      image: el.dataset.image || '',
      icon: el.dataset.icon || 'fa-solid fa-circle',
      cta: el.dataset.cta || 'Read more',
      href: el.dataset.href || '#',
    })).filter(x => x.id);
  
    if (!items.length) return;
  
    let activeId = items[0].id;
  
    function tabClass(isActive) {
      return [
        'w-full',
        'h-[110px]',
        'md:h-[120px]',
        'rounded-xl',
        'px-4',
        'py-6',
        'text-center',
        'transition-all',
        'duration-300',
        'ease-out',
        'select-none',
        isActive
          ? 'bg-bg shadow border border-accent/10'
          : 'bg-transparent border border-transparent hover:bg-bg/60 hover:shadow hover:border-accent/10',
      ].join(' ');
    }
  
    function renderTabs() {
      tabsEl.innerHTML = '';
      items.forEach((item) => {
        const isActive = item.id === activeId;
  
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = tabClass(isActive);
        btn.dataset.gtTab = item.id;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(isActive));
  
        btn.innerHTML = `
          <div class="mx-auto mb-3 text-accent text-3xl leading-none">
            <i class="${item.icon}"></i>
          </div>
          <div class="text-xl font-medium text-fg">${item.label}</div>
        `;
  
        tabsEl.appendChild(btn);
      });
    }
  
    function renderPanel() {
      const item = items.find((x) => x.id === activeId) || items[0];
  
      imgEl.src = item.image;
      imgEl.alt = item.title || item.label;
  
      nameEl.textContent = item.title || item.label;
      descEl.textContent = item.description;
  
      ctaEl.href = item.href || '#';
      ctaLabelEl.textContent = item.cta || 'Read more';
    }
  
    function setActive(id) {
      if (!items.some((x) => x.id === id)) return;
      activeId = id;
      renderTabs();
      renderPanel();
    }
  
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gt-tab]');
      if (!btn) return;
      setActive(btn.dataset.gtTab);
    });
  
    renderTabs();
    renderPanel();
  }
  
  document.addEventListener('DOMContentLoaded', initOtherGeneticTestsSection);
  