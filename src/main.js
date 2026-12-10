import { portfolioData } from './data/portfolio.js';
import { initHeroScene } from './three/heroScene.js';

document.addEventListener('DOMContentLoaded', () => {
  hydratePortfolioContent();
  initMobileNavigation();
  initScrollReveal();
  initCopyEmail();
  initHeroScene(document.querySelector('[data-scene-shell]'));
});

function hydratePortfolioContent() {
  const { meta, brand, hero, about, projects, education, certifications, contact, footer } =
    portfolioData;

  document.title = meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', meta.description);

  setText('[data-brand-initials]', brand.initials);
  setText('[data-brand-name]', brand.name);

  // Hero
  const statusEl = document.querySelector('[data-hero-status] span:last-child');
  if (statusEl) statusEl.textContent = hero.status;
  setText('[data-hero-heading]', hero.heading);
  setText('[data-hero-role]', hero.role);
  setText('[data-hero-intro]', hero.intro);

  const primaryCta = document.querySelector('[data-hero-primary]');
  if (primaryCta) {
    primaryCta.textContent = hero.primaryCta.label;
    primaryCta.setAttribute('href', hero.primaryCta.href);
  }

  const secondaryCta = document.querySelector('[data-hero-secondary]');
  if (secondaryCta) {
    secondaryCta.textContent = hero.secondaryCta.label;
    secondaryCta.setAttribute('href', hero.secondaryCta.href);
  }

  // About & Skills
  setText('[data-about-eyebrow]', about.eyebrow);
  setText('[data-about-title]', about.title);

  const bioContainer = document.querySelector('[data-about-bio]');
  if (bioContainer) {
    const bioParagraphs = about.paragraphs.map((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    });

    if (Array.isArray(about.highlights) && about.highlights.length > 0) {
      const statsList = document.createElement('dl');
      statsList.className = 'about-stats';
      about.highlights.forEach((item) => {
        const stat = document.createElement('div');
        stat.className = 'about-stat';

        const dt = document.createElement('dt');
        dt.textContent = item.label;

        const dd = document.createElement('dd');
        dd.textContent = item.value;

        stat.append(dd, dt);
        statsList.append(stat);
      });
      bioContainer.replaceChildren(...bioParagraphs, statsList);
    } else {
      bioContainer.replaceChildren(...bioParagraphs);
    }
  }

  const skillsContainer = document.querySelector('[data-about-skills]');
  if (skillsContainer) {
    const groups = about.skillGroups.map((group) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'skill-group';

      const heading = document.createElement('h3');
      heading.className = 'skill-group-title';
      heading.textContent = group.category;

      const list = document.createElement('ul');
      list.className = 'skill-tags';

      group.items.forEach((skill) => {
        const li = document.createElement('li');
        li.className = 'skill-tag';
        li.textContent = skill;
        list.append(li);
      });

      wrapper.append(heading, list);
      return wrapper;
    });

    skillsContainer.replaceChildren(...groups);
  }

  // Education
  setText('[data-education-eyebrow]', education.eyebrow);
  setText('[data-education-title]', education.title);
  setText('[data-education-subtitle]', education.subtitle);

  const educationList = document.querySelector('[data-education-list]');
  if (educationList) {
    const items = education.items.map((entry) => {
      const li = document.createElement('li');
      li.className = 'timeline-item reveal';

      const marker = document.createElement('span');
      marker.className = 'timeline-marker';
      marker.setAttribute('aria-hidden', 'true');

      const card = document.createElement('div');
      card.className = 'timeline-card card';

      const period = document.createElement('p');
      period.className = 'timeline-period';
      period.textContent = entry.period;

      const role = document.createElement('h3');
      role.className = 'timeline-role';
      role.textContent = entry.role;

      const org = document.createElement('p');
      org.className = 'timeline-org';
      org.textContent = entry.organization;

      card.append(period, role, org);

      if (entry.description) {
        const desc = document.createElement('p');
        desc.className = 'timeline-description';
        desc.textContent = entry.description;
        card.append(desc);
      }

      li.append(marker, card);
      return li;
    });

    educationList.replaceChildren(...items);
  }

  // Certifications
  setText('[data-certifications-eyebrow]', certifications.eyebrow);
  setText('[data-certifications-title]', certifications.title);
  setText('[data-certifications-subtitle]', certifications.subtitle);

  const certList = document.querySelector('[data-certifications-list]');
  if (certList) {
    const certCards = certifications.items.map((cert) => {
      const li = document.createElement('li');
      li.className = 'cert-card card reveal';

      const badge = document.createElement('span');
      badge.className = 'cert-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = '✓';

      const title = document.createElement('h3');
      title.className = 'cert-title';
      title.textContent = cert.title;

      li.append(badge, title);
      return li;
    });

    certList.replaceChildren(...certCards);
  }

  // Projects
  setText('[data-projects-eyebrow]', projects.eyebrow);
  setText('[data-projects-title]', projects.title);
  const projectsSubtitle = document.querySelector('[data-projects-subtitle]');
  if (projectsSubtitle) {
    projectsSubtitle.textContent = projects.subtitle || '';
    projectsSubtitle.hidden = !projects.subtitle;
  }

  const projectsGrid = document.querySelector('[data-projects-grid]');
  if (projectsGrid) {
    if (!projects.items || projects.items.length === 0) {
      projectsGrid.classList.remove('is-single');
      projectsGrid.classList.add('is-empty');

      const emptyCard = document.createElement('div');
      emptyCard.className = 'projects-empty card reveal';

      const emptyTitle = document.createElement('h3');
      emptyTitle.className = 'projects-empty-title';
      emptyTitle.textContent = projects.emptyTitle || 'Projects coming soon';

      const emptyDesc = document.createElement('p');
      emptyDesc.className = 'projects-empty-description';
      emptyDesc.textContent = projects.emptyDescription || '';

      emptyCard.append(emptyTitle);
      if (projects.emptyDescription) {
        emptyCard.append(emptyDesc);
      }

      projectsGrid.replaceChildren(emptyCard);
    } else {
      projectsGrid.classList.remove('is-empty');
      projectsGrid.classList.toggle('is-single', projects.items.length === 1);
      const cards = projects.items.map((project) => {
        const article = document.createElement('article');
        article.className = 'project-card card reveal';

        const media = document.createElement('div');
        media.className = project.secondaryImage
          ? 'project-media project-media--dual'
          : 'project-media';

        const img = document.createElement('img');
        img.src = project.image;
        img.alt = project.imageAlt;
        img.loading = 'lazy';
        img.decoding = 'async';
        media.append(img);

        if (project.secondaryImage) {
          const secondaryImg = document.createElement('img');
          secondaryImg.src = project.secondaryImage;
          secondaryImg.alt = project.secondaryImageAlt || `${project.title} preview`;
          secondaryImg.loading = 'lazy';
          secondaryImg.decoding = 'async';
          media.append(secondaryImg);
        }

        const body = document.createElement('div');
        body.className = 'project-body';

        const tags = document.createElement('ul');
        tags.className = 'project-tags';
        tags.setAttribute('aria-label', `${project.title} technologies`);
        project.tags.forEach((tag) => {
          const li = document.createElement('li');
          li.className = 'project-tag';
          li.textContent = tag;
          tags.append(li);
        });

        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = project.title;

        const desc = document.createElement('p');
        desc.className = 'project-description';
        desc.textContent = project.description;

        body.append(tags, title, desc);

        if (Array.isArray(project.links) && project.links.length > 0) {
          const links = document.createElement('div');
          links.className = 'project-links';
          project.links.forEach((link) => {
            const anchor = document.createElement('a');
            anchor.className = 'project-link';
            anchor.href = link.href;
            anchor.textContent = link.label;
            anchor.setAttribute('aria-label', `${link.label} for ${project.title}`);
            if (link.external) {
              anchor.target = '_blank';
              anchor.rel = 'noopener noreferrer';
            }
            links.append(anchor);
          });
          body.append(links);
        }

        article.append(media, body);
        return article;
      });

      projectsGrid.replaceChildren(...cards);
    }
  }

  // Contact
  setText('[data-contact-eyebrow]', contact.eyebrow);
  setText('[data-contact-title]', contact.title);
  setText('[data-contact-description]', contact.description);

  const emailLink = document.querySelector('[data-contact-email-link]');
  if (emailLink) {
    emailLink.href = `mailto:${contact.email}`;
    emailLink.textContent = contact.email;
    emailLink.setAttribute('aria-label', `Send an email to ${contact.email}`);
  }

  const copyBtn = document.querySelector('[data-copy-email]');
  if (copyBtn) {
    copyBtn.dataset.emailValue = contact.email;
  }

  const phoneLink = document.querySelector('[data-contact-phone-link]');
  if (phoneLink && contact.phone) {
    phoneLink.href = `tel:${contact.phone}`;
    phoneLink.textContent = `Phone: ${contact.phone}`;
    phoneLink.setAttribute('aria-label', `Call ${contact.phone}`);
  }

  const socialList = document.querySelector('[data-social-list]');
  if (socialList) {
    const links = contact.socials.map((social) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'social-link';
      a.href = social.href;
      a.textContent = social.label;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', `${social.label} profile (opens in a new tab)`);
      li.append(a);
      return li;
    });

    socialList.replaceChildren(...links);
  }

  // Footer
  const year = new Date().getFullYear();
  setText('[data-footer-copy]', `© ${year} ${footer.copyrightName}. All rights reserved.`);
}

function initMobileNavigation() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menu.classList.toggle('is-open', isOpen);
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      menu.classList.contains('is-open') &&
      !menu.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      setOpen(false);
    }
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function initCopyEmail() {
  const button = document.querySelector('[data-copy-email]');
  const feedback = document.querySelector('[data-copy-feedback]');
  if (!button || !feedback) return;

  let clearTimer = 0;

  button.addEventListener('click', async () => {
    const email = button.dataset.emailValue || '';
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = `Copied ${email} to clipboard.`;
    } catch {
      feedback.textContent = `Email address: ${email}`;
    }

    window.clearTimeout(clearTimer);
    clearTimer = window.setTimeout(() => {
      feedback.textContent = '';
    }, 3500);
  });
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) {
    element.textContent = value;
  }
}
