/* ==========================================================================
   INTERACTIVE ENGINE:
   1. Hero Live Viewport Switcher (Games / 5G VR / 3D Art / 2D & Mockup)
   2. Video + High-Res Image Lightbox (Plays Real Local MP4 Demos!)
   3. Interactive Scope & Timeline Estimator
   4. Multi-Category Filters & Card Pass Switchers
   5. Contact Brief Form & Local-Only Drag-Drop Studio Mode
   ========================================================================== */
(function () {
  'use strict';

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toast helper
  let toastTimer = null;
  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3200);
  }

  // Copy helper
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'Copied!';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(label);
      } catch {
        showToast('Please copy manually.');
      }
    });
  });

  // Mobile drawer
  const menuBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 1. LIGHTBOX (Supports BOTH High-Res Images AND Real MP4 Video Demos!)
  // --------------------------------------------------------------------------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute('src');
      lightboxVideo.load();
    }
  }

  function openImageModal(src, title) {
    if (!lightbox || !lightboxImg || !lightboxVideo) return;
    lightboxVideo.pause();
    lightboxVideo.style.display = 'none';
    lightboxImg.style.display = 'block';
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Preview';
    if (lightboxTitle) lightboxTitle.textContent = title || 'Preview';
    lightbox.classList.add('is-open');
  }

  function openVideoModal(src, title) {
    if (!lightbox || !lightboxImg || !lightboxVideo) return;
    lightboxImg.style.display = 'none';
    lightboxVideo.style.display = 'block';
    lightboxVideo.src = src;
    lightboxVideo.currentTime = 0;
    if (lightboxTitle) lightboxTitle.textContent = title || 'Video Demo';
    lightbox.classList.add('is-open');
    lightboxVideo.play().catch(() => {});
  }

  document.querySelectorAll('.project-media').forEach((media) => {
    media.addEventListener('click', () => {
      if (document.body.classList.contains('edit-mode-on')) return;
      const img = media.querySelector('img');
      const card = media.closest('.project-card');
      const title = card ? card.querySelector('.project-title')?.textContent : 'Project Preview';
      if (img) openImageModal(img.src, title);
    });
  });

  document.querySelectorAll('[data-video-src]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const src = btn.getAttribute('data-video-src');
      const title = btn.getAttribute('data-video-title') || 'Project Video Demo';
      if (src) openVideoModal(src, title);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // --------------------------------------------------------------------------
  // 2. INTERACTIVE HERO VIEWPORT SWITCHER
  // --------------------------------------------------------------------------
  const heroSlides = {
    games: {
      img: 'assets/projects/zen-weave.webp',
      badge: 'LIVE PLAYGAMA WEBGL',
      sla: '< 15 MB • 60 FPS',
      title: 'Zen Weave: Tapestry of Peace',
      spec: 'Unity C# • Instant Browser & Mobile Puzzle Build',
      actionLabel: 'Play Live on Playgama ↗',
      href: 'https://playgama.com/game/zen-weave-tapestry-of-peace',
      video: null
    },
    vr: {
      img: 'assets/projects/client-5g-vr-ui.webp',
      badge: 'CLIENT VR / 3D PROJECT',
      sla: 'INTERACTIVE 5G SIM',
      title: '5G Technology VR Training Simulation',
      spec: 'Unity 3D • Custom Server Room • Interactive Holographic HUD',
      actionLabel: '▶ Watch VR Demo Video',
      href: null,
      video: 'assets/videos/5g-vr-demo.mp4'
    },
    art3d: {
      img: 'assets/projects/chacha-3d-hero.webp',
      badge: '3D PIPELINE & UI/UX',
      sla: 'PURE-QUAD • 2K PBR',
      title: '3D Character Rigging & Game UI Systems',
      spec: 'Blender / Maya • Substance Painter • 30-Bone Rigify & Figma HUD',
      actionLabel: 'Inspect 3D Portfolio ↗',
      href: 'https://www.behance.net/abdullahsaleem22',
      video: null
    },
    motion2d: {
      img: 'assets/projects/client-kids-2d-01.webp',
      badge: '2D & MOCKUP ANIMATIONS',
      sla: '100% HAND-CRAFTED',
      title: '2D Mascot Animations & Map Explainers',
      spec: 'Client Kids Learning Rigs • GeoTooniverse Map Motion • App Mockups',
      actionLabel: '▶ Play 2D Mascot Demo',
      href: null,
      video: 'assets/videos/kids-2d-celebration.mp4'
    }
  };

  const stageImg = document.getElementById('stage-img');
  const stageBadge = document.getElementById('stage-badge');
  const stageSla = document.getElementById('stage-sla');
  const stageTitle = document.getElementById('stage-title');
  const stageSpec = document.getElementById('stage-spec');
  const stageAction = document.getElementById('stage-action');
  let activeHeroVideo = null;

  document.querySelectorAll('.stage-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-stage');
      const slide = heroSlides[key];
      if (!slide) return;
      document.querySelectorAll('.stage-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      if (stageImg) stageImg.src = slide.img;
      if (stageBadge) stageBadge.textContent = slide.badge;
      if (stageSla) stageSla.textContent = slide.sla;
      if (stageTitle) stageTitle.textContent = slide.title;
      if (stageSpec) stageSpec.textContent = slide.spec;
      if (stageAction) {
        stageAction.textContent = slide.actionLabel;
        if (slide.video) {
          activeHeroVideo = { src: slide.video, title: slide.title };
          stageAction.setAttribute('href', '#portfolio');
          stageAction.removeAttribute('target');
        } else {
          activeHeroVideo = null;
          stageAction.setAttribute('href', slide.href);
          stageAction.setAttribute('target', '_blank');
        }
      }
    });
  });

  if (stageAction) {
    stageAction.addEventListener('click', (e) => {
      if (activeHeroVideo) {
        e.preventDefault();
        openVideoModal(activeHeroVideo.src, activeHeroVideo.title);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. INTERACTIVE PROJECT SCOPE & TIMELINE ESTIMATOR
  // --------------------------------------------------------------------------
  const estState = {
    service: 'Unity WebGL / Mobile Game',
    scope: 'Playable Prototype / MVP',
    platform: 'WebGL / Playgama'
  };

  const timelineMatrix = {
    'Unity WebGL / Mobile Game': {
      'Playable Prototype / MVP': ['7 – 14 Days', ['Core gameplay loop in Unity C#', 'Placeholder or stylized 3D/2D assets', 'WebGL (<15 MB) or Android test APK']],
      'Full Commercial Release': ['3 – 6 Weeks', ['Complete UI/UX, levels, sound & juice', 'Playgama SDK / Google Play ARM64 build', '60 FPS profiling & store listing pack']],
      'Monthly Retainer': ['Ongoing Weekly Sprints', ['Weekly playable milestones & live updates', 'New levels, monetization & ad creatives', 'Dedicated engineering & art support']]
    },
    'VR / 3D Interactive Simulation': {
      'Playable Prototype / MVP': ['10 – 16 Days', ['Interactive 3D scene & VR camera rig', 'Core HUD & guided user interactions', 'Executable build + walkthrough demo']],
      'Full Commercial Release': ['4 – 7 Weeks', ['Full 3D training environment & PBR assets', 'Interactive quiz/telemetry HUD & audio', 'Optimized VR / Desktop / WebGL delivery']],
      'Monthly Retainer': ['Ongoing Module Sprints', ['New training scenarios & 3D equipment', 'UI/UX refinements & client QA updates', 'Continuous build optimization']]
    },
    '2D & Mockup Animations': {
      'Playable Prototype / MVP': ['3 – 5 Days', ['30–60s animation test or mascot rig', 'Storyboard / animatic approval pass', 'Clean 1080p/4K MP4 delivery']],
      'Full Commercial Release': ['1 – 2 Weeks', ['Full YouTube explainer, map or mascot pack', 'Custom hand-crafted 2D rigs & motion', '16:9 + 9:16 Shorts exports included']],
      'Monthly Retainer': ['4 – 8 Videos / Month', ['Consistent weekly channel animation pipeline', 'Reusable character & map asset library', 'Priority turnaround for creators']]
    },
    '3D Game Art & Mobile UI/UX': {
      'Playable Prototype / MVP': ['4 – 7 Days', ['Hero 3D asset or core Figma HUD screens', 'Clean quad topology + 2K PBR textures', 'Unity-ready FBX / 9-slice sprite pack']],
      'Full Commercial Release': ['2 – 4 Weeks', ['Complete character/environment asset pack', 'Full Figma UI flow + Unity UGUI prefabs', 'Store icons, banners & screenshots']],
      'Monthly Retainer': ['Ongoing Art Pipeline', ['Continuous 3D props, skins & UI screens', 'Atlas packing & draw-call optimization', 'Direct drop-in Unity integration']]
    },
    'App / Game Ad Creatives': {
      'Playable Prototype / MVP': ['2 – 4 Days', ['2 high-CTR hook variations (15–30s)', 'Sound punch + kinetic UI callouts', '9:16 TikTok / Reels / Shorts export']],
      'Full Commercial Release': ['5 – 8 Days', ['Full UA batch (6–8 ad creative variations)', 'Multi-aspect 9:16, 1:1 & 16:9 formats', 'A/B testable intros & end-cards']],
      'Monthly Retainer': ['Weekly Fresh Ad Batches', ['Continuous UA creative refreshes', 'Gameplay trailer & store video updates', 'Fast iteration from campaign metrics']]
    }
  };

  const estTimelineEl = document.getElementById('est-timeline');
  const estSummaryEl = document.getElementById('est-summary');
  const estListEl = document.getElementById('est-deliverables');
  const estSendBtn = document.getElementById('est-send-btn');
  const estWaBtn = document.getElementById('est-wa-btn');

  function updateEstimator() {
    const info = (timelineMatrix[estState.service] || {})[estState.scope] || ['1 – 3 Weeks', ['Custom scoped milestone plan']];
    if (estTimelineEl) estTimelineEl.textContent = info[0];
    if (estSummaryEl) estSummaryEl.textContent = `${estState.service} • ${estState.scope} • Target: ${estState.platform}`;
    if (estListEl) {
      estListEl.innerHTML = info[1].map((item) => `<li>${item}</li>`).join('');
    }
  }

  document.querySelectorAll('.est-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-est-group');
      const val = btn.getAttribute('data-est-val');
      if (!group || !val) return;
      estState[group] = val;
      document.querySelectorAll(`.est-opt[data-est-group="${group}"]`).forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      updateEstimator();
    });
  });

  if (estSendBtn) {
    estSendBtn.addEventListener('click', () => {
      const msgEl = document.getElementById('project-message');
      const selectEl = document.getElementById('project-type');
      if (msgEl) {
        msgEl.value = `Estimated Scope:\n- Service: ${estState.service}\n- Scope Level: ${estState.scope}\n- Target Platform: ${estState.platform}\n- Estimated Timeline: ${estTimelineEl?.textContent || ''}\n\nAdditional details: `;
      }
      if (selectEl) {
        for (const opt of selectEl.options) {
          if (opt.value.toLowerCase().includes(estState.service.split(' ')[0].toLowerCase())) {
            selectEl.value = opt.value;
            break;
          }
        }
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('client-name')?.focus(), 500);
      showToast('Scope copied into Project Brief form!');
    });
  }

  if (estWaBtn) {
    estWaBtn.addEventListener('click', () => {
      const text = `Hi Engr. Abdullah & Engr. Ahsan,\n\nI used your Project Estimator:\n• Service: ${estState.service}\n• Scope: ${estState.scope}\n• Platform: ${estState.platform}\n• Est. Timeline: ${estTimelineEl?.textContent || ''}\n\nCan we discuss a quote?`;
      window.open(`https://wa.me/923700429828?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
  }

  updateEstimator();

  // --------------------------------------------------------------------------
  // 4. REQUEST QUOTE BUTTONS, PORTFOLIO FILTERS & CARD PASS SWITCHERS
  // --------------------------------------------------------------------------
  const serviceSelect = document.getElementById('project-type');
  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-select-service');
      if (serviceSelect && val) serviceSelect.value = val;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('client-name')?.focus(), 500);
      showToast(`Selected: ${val}`);
    });
  });

  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      cards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.classList.toggle('is-hidden', !(target === 'all' || cats.includes(target)));
      });
    });
  });

  document.querySelectorAll('.media-switcher').forEach((switcher) => {
    const card = switcher.closest('.project-card');
    const img = card ? card.querySelector('.project-media img') : null;
    if (!img) return;
    switcher.querySelectorAll('.switch-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const nextSrc = pill.getAttribute('data-img');
        if (!nextSrc) return;
        img.src = nextSrc;
        switcher.querySelectorAll('.switch-pill').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
      });
    });
  });

  // --------------------------------------------------------------------------
  // 5. WORKING CONTACT BRIEF FORM (Web3Forms + Gmail + WhatsApp)
  // --------------------------------------------------------------------------
  const form = document.getElementById('brief-form');
  const nameInput = document.getElementById('client-name');
  const emailInput = document.getElementById('client-email');
  const messageInput = document.getElementById('project-message');
  const feedbackEl = document.getElementById('form-feedback');
  const whatsappBtn = document.getElementById('send-whatsapp-btn');
  const emailSubmitBtn = document.getElementById('send-email-btn');

  function setFeedback(text, type) {
    if (!feedbackEl) return;
    feedbackEl.textContent = text;
    feedbackEl.className = 'form-feedback ' + (type === 'ok' ? 'is-ok' : 'is-error');
  }

  function validateBrief(requireEmail) {
    const name = (nameInput?.value || '').trim();
    const email = (emailInput?.value || '').trim();
    const service = serviceSelect?.value || '';
    const message = (messageInput?.value || '').trim();
    if (!name || !message) {
      setFeedback('Please enter your name and brief project details.', 'error');
      return null;
    }
    if (requireEmail && (!email || !email.includes('@'))) {
      setFeedback('Please enter a valid email address so we can reply.', 'error');
      return null;
    }
    if (feedbackEl) feedbackEl.className = 'form-feedback';
    return { name, email, service, message };
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const data = validateBrief(false);
      if (!data) return;
      const text = `Hi Engr. Abdullah & Engr. Ahsan, my name is ${data.name}.\n\nService Needed: ${data.service}\nProject Details: ${data.message}`;
      window.open(`https://wa.me/923700429828?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp with your brief...');
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = validateBrief(true);
      if (!data) return;
      const accessKey = (form.querySelector('input[name="access_key"]')?.value || '').trim();

      if (!accessKey || accessKey === 'PASTE_YOUR_FREE_WEB3FORMS_KEY_HERE') {
        const subject = `Project Inquiry: ${data.service} — ${data.name}`;
        const body = `Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service}\n\nProject Details:\n${data.message}`;
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=saleemabdullah134@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
        setFeedback('Opened Gmail compose window with your pre-filled brief!', 'ok');
        return;
      }

      if (emailSubmitBtn) {
        emailSubmitBtn.disabled = true;
        emailSubmitBtn.textContent = 'Sending Brief...';
      }
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `New Client Lead: ${data.service} — ${data.name}`,
            from_name: data.name,
            email: data.email,
            service: data.service,
            message: data.message
          })
        });
        const result = await res.json();
        if (result.success) {
          setFeedback('Project brief sent! We usually reply within 12–24 hours.', 'ok');
          form.reset();
        } else {
          setFeedback('Could not send automatically. Please click WhatsApp or email saleemabdullah134@gmail.com.', 'error');
        }
      } catch {
        setFeedback('Network error. Use WhatsApp for instant response.', 'error');
      } finally {
        if (emailSubmitBtn) {
          emailSubmitBtn.disabled = false;
          emailSubmitBtn.textContent = 'Send Project Brief';
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. LOCAL-ONLY STUDIO EDIT & DRAG-DROP MODE
  // --------------------------------------------------------------------------
  const isLocal =
    location.protocol === 'file:' ||
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1';
  const editorBar = document.getElementById('local-editor-bar');
  const toggleEditBtn = document.getElementById('toggle-edit-btn');
  const exportHtmlBtn = document.getElementById('export-html-btn');

  if (isLocal && editorBar) {
    editorBar.classList.add('is-local');
    let editActive = false;
    const editables = document.querySelectorAll('[data-editable]');
    const dropTargets = document.querySelectorAll('.drop-target');

    toggleEditBtn?.addEventListener('click', () => {
      editActive = !editActive;
      document.body.classList.toggle('edit-mode-on', editActive);
      editables.forEach((el) => el.setAttribute('contenteditable', String(editActive)));
      toggleEditBtn.textContent = editActive ? 'Exit Edit Mode' : 'Edit Text & Drag-Drop Images';
      if (exportHtmlBtn) exportHtmlBtn.style.display = editActive ? 'inline-flex' : 'none';
      showToast(editActive ? 'Edit Mode ON: Click text to edit or drop images onto cards!' : 'Edit Mode OFF');
    });

    dropTargets.forEach((target) => {
      target.addEventListener('dragover', (e) => {
        if (!editActive) return;
        e.preventDefault();
        target.classList.add('is-dragover');
      });
      target.addEventListener('dragleave', () => target.classList.remove('is-dragover'));
      target.addEventListener('drop', (e) => {
        if (!editActive) return;
        e.preventDefault();
        target.classList.remove('is-dragover');
        const file = e.dataTransfer?.files?.[0];
        if (!file || !file.type.startsWith('image/')) {
          showToast('Please drop a JPG, PNG, or WEBP image file.');
          return;
        }
        const img = target.querySelector('img');
        const folderHint = target.getAttribute('data-asset-file') || 'MY_PORTFOLIO_DATA/';
        const reader = new FileReader();
        reader.onload = () => {
          if (img) img.src = reader.result;
          showToast(`Preview updated! Drop permanent file into ${folderHint} & run SYNC_MY_ASSETS.bat`);
        };
        reader.readAsDataURL(file);
      });
    });

    exportHtmlBtn?.addEventListener('click', () => {
      const clone = document.documentElement.cloneNode(true);
      clone.querySelector('body')?.classList.remove('edit-mode-on');
      clone.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));
      clone.querySelector('#local-editor-bar')?.classList.remove('is-local');
      const blob = new Blob(['<!DOCTYPE html>\n' + clone.outerHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded updated index.html — replace it in D:\\Abdullah_Portfolio_Web\\');
    });
  }
})();
