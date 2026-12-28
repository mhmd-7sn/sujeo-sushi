const nav = document.querySelector<HTMLElement>("[data-nav]");

if (nav) {
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[data-section]"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const linkMode = nav.dataset.linkMode ?? "hash";

  const setActive = (id: string) => {
    for (const link of links) {
      const on = link.dataset.section === id;
      link.classList.toggle("active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    const current = links.find((link) => link.dataset.section === id);
    if (current && nav.scrollWidth > nav.clientWidth + 4) {
      const left = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
      nav.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  if (linkMode === "hash") {
    for (const link of links) {
      link.addEventListener("click", (event) => {
        const id = link.dataset.section;
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
        history.pushState(null, "", `#${id}`);
        setActive(id);
      });
    }

    const sections = links
      .map((link) => document.getElementById(link.dataset.section ?? ""))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const section of sections) observer.observe(section);

    const scrollToHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const target = document.getElementById(hash);
      if (!target) return;
      target.scrollIntoView({ block: "start", behavior: "auto" });
      setActive(hash);
    };

    const hash = window.location.hash.replace("#", "");
    if (hash) setActive(hash);
    else if (sections[0]) setActive(sections[0].id);

    // Lazy images can still shift offsets after the first hash jump.
    window.addEventListener("load", scrollToHash);
    window.addEventListener("hashchange", scrollToHash);
    if (document.readyState === "complete") scrollToHash();
    else requestAnimationFrame(scrollToHash);
  }
}
