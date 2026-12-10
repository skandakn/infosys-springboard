(() => {
  'use strict';

  const els = {
    skeleton: document.getElementById('skeleton-screen'),
    navReveal: document.getElementById('nav-reveal-screen'),
    assistantSplash: document.getElementById('assistant-splash'),
    prehydrate: document.getElementById('prehydrate-overlay'),
    mainContent: document.getElementById('main-content'),
    bottomNav: document.getElementById('bottom-nav'),
    assistantFab: document.getElementById('assistant-fab'),
    assistantPopup: document.getElementById('assistant-popup'),

    // Header & drawers
    btnBack: document.getElementById('btn-back'),
    btnMenu: document.getElementById('btn-menu'),
    btnMenuClose: document.getElementById('btn-menu-close'),
    menuDrawer: document.getElementById('menu-drawer'),
    btnReplayFlow: document.getElementById('btn-replay-flow'),
    btnMenuCert: document.getElementById('btn-menu-cert'),
    btnMenuAssistant: document.getElementById('btn-menu-assistant'),
    btnSearch: document.getElementById('btn-search'),
    btnSearchClose: document.getElementById('btn-search-close'),
    searchDrawer: document.getElementById('search-drawer'),
    searchInput: document.getElementById('search-input'),
    btnNotifications: document.getElementById('btn-notifications'),
    btnProfile: document.getElementById('btn-profile'),

    // Course details
    btnToggleDesc: document.getElementById('btn-toggle-desc'),
    descEllipsis: document.getElementById('course-desc-ellipsis'),
    descExtra: document.getElementById('course-desc-extra'),
    btnStartCourse: document.getElementById('btn-start-course'),
    btnProgressInfo: document.getElementById('btn-progress-info'),
    progressTooltip: document.getElementById('progress-tooltip'),
    btnCurators: document.getElementById('btn-curators'),
    curatorsPanel: document.getElementById('curators-panel'),

    // Certificate actions & modals
    btnViewCert: document.getElementById('btn-view-cert'),
    btnDownloadCert: document.getElementById('btn-download-cert'),
    downloadModal: document.getElementById('download-modal'),
    btnDlCancel: document.getElementById('btn-dl-cancel'),
    btnDlConfirm: document.getElementById('btn-dl-confirm'),
    btnDlFilename: document.getElementById('btn-dl-filename'),

    certModal: document.getElementById('cert-modal'),
    btnCertClose: document.getElementById('btn-cert-close'),
    pdfLoadingState: document.getElementById('pdf-loading-state'),
    pdfPageWrap: document.getElementById('pdf-page-wrap'),
    btnZoomIn: document.getElementById('btn-zoom-in'),
    btnZoomOut: document.getElementById('btn-zoom-out'),
    certQrContainer: document.getElementById('cert-qr-container'),

    // Assistant controls
    btnChatMin: document.getElementById('btn-chat-min'),
    btnChatExpand: document.getElementById('btn-chat-expand'),
    btnChatSettings: document.getElementById('btn-chat-settings'),
    btnChatClose: document.getElementById('btn-chat-close'),
    btnChatReset: document.getElementById('btn-chat-reset'),
    assistantForm: document.getElementById('assistant-form'),
    assistantInput: document.getElementById('assistant-input'),
    assistantMessages: document.getElementById('assistant-messages'),

    snackbar: document.getElementById('snackbar'),
  };

  let sequenceTimers = [];
  let pdfLoadTimer = null;
  let snackbarTimer = null;
  let currentZoom = 1;

  function clearSequenceTimers() {
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function showToast(message) {
    clearTimeout(snackbarTimer);
    els.snackbar.textContent = message;
    els.snackbar.classList.remove('hidden');
    snackbarTimer = setTimeout(() => {
      els.snackbar.classList.add('hidden');
    }, 2400);
  }

  function setThemeColor(hex) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', hex);
  }

  /**
   * Reproduces the exact multi-stage opening sequence observed in the video:
   * 1. Dark-header skeleton screen
   * 2. Nav shell & bottom bar reveal
   * 3. Digital Assistant mascot splash
   * 4. Pre-hydrate dots + greeting toast
   * 5. Course page with Digital Assistant popup open
   */
  function runOpeningSequence() {
    clearSequenceTimers();

    // Reset all overlays & views
    els.skeleton.classList.remove('hidden');
    els.navReveal.classList.add('hidden');
    els.assistantSplash.classList.add('hidden');
    els.prehydrate.classList.add('hidden');
    els.mainContent.classList.add('hidden');
    els.bottomNav.classList.add('hidden');
    els.assistantFab.classList.add('hidden');
    els.assistantPopup.classList.add('hidden');
    document.title = 'Infosys Springboard | Loading';
    setThemeColor('#07133a');

    sequenceTimers.push(
      setTimeout(() => {
        els.skeleton.classList.add('hidden');
        els.navReveal.classList.remove('hidden');
        els.bottomNav.classList.remove('hidden');
        document.title = 'Infosys Springboard Portal';
        setThemeColor('#ffffff');
      }, 950)
    );

    sequenceTimers.push(
      setTimeout(() => {
        els.navReveal.classList.add('hidden');
        els.assistantSplash.classList.remove('hidden');
        document.title = 'Toc | Infosys Springboard';
      }, 1500)
    );

    sequenceTimers.push(
      setTimeout(() => {
        els.assistantSplash.classList.add('hidden');
        els.prehydrate.classList.remove('hidden');
        document.title = 'Git & GitHub: Working with Git Repositories | Infosys Springboard';
      }, 2150)
    );

    sequenceTimers.push(
      setTimeout(() => {
        els.prehydrate.classList.add('hidden');
        els.mainContent.classList.remove('hidden');
        els.assistantPopup.classList.remove('hidden');
      }, 2750)
    );
  }

  function openAssistantPopup() {
    els.assistantFab.classList.add('hidden');
    els.assistantPopup.classList.remove('hidden');
  }

  function closeAssistantPopup() {
    els.assistantPopup.classList.add('hidden');
    els.assistantPopup.classList.remove('expanded');
    els.assistantFab.classList.remove('hidden');
  }

  function openCertificateModal() {
    clearTimeout(pdfLoadTimer);
    currentZoom = 1;
    els.pdfPageWrap.style.transform = 'scale(1)';
    els.pdfLoadingState.classList.remove('hidden');
    els.pdfPageWrap.classList.add('hidden');
    els.certModal.classList.remove('hidden');

    pdfLoadTimer = setTimeout(() => {
      els.pdfLoadingState.classList.add('hidden');
      els.pdfPageWrap.classList.remove('hidden');
    }, 620);
  }

  function closeCertificateModal() {
    clearTimeout(pdfLoadTimer);
    els.certModal.classList.add('hidden');
  }

  function openDownloadModal() {
    els.downloadModal.classList.remove('hidden');
  }

  function closeDownloadModal() {
    els.downloadModal.classList.add('hidden');
  }

  /**
   * Builds a compact, valid client-side PDF containing sample certificate text
   * so the "Download again" flow produces a genuine downloadable PDF file.
   */
  function generateDemoPdfBlob() {
    const lines = [
      'BT',
      '/F1 20 Tf',
      '140 720 Td',
      '(Infosys Springboard - Course Completion Certificate) Tj',
      '/F1 12 Tf',
      '0 -40 Td',
      '(This sample certificate is awarded to: Sample Learner) Tj',
      '0 -24 Td',
      '(Course: Git & GitHub: Working with Git Repositories) Tj',
      '0 -24 Td',
      '(Completion Date: December 5, 2026) Tj',
      '0 -24 Td',
      '(Issued Date: Wednesday, December 9, 2026) Tj',
      '0 -24 Td',
      '(Demo Verification URL: https://example.com/verify) Tj',
      'ET',
    ].join('\n');

    const objects = [
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
      '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj',
      `4 0 obj << /Length ${lines.length} >> stream\n${lines}\nendstream endobj`,
      '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (const obj of objects) {
      offsets.push(pdf.length);
      pdf += obj + '\n';
    }
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i < offsets.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

    return new Blob([pdf], { type: 'application/pdf' });
  }

  function triggerDemoPdfDownload() {
    const blob = generateDemoPdfBlob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'certificate-demo-01.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    closeDownloadModal();
    showToast('Downloaded certificate-demo-01.pdf');
  }

  /**
   * Renders a crisp deterministic matrix QR pattern with standard finder squares
   * for the sample certificate preview.
   */
  function renderSampleQrSvg(seedText) {
    const size = 29;
    const grid = Array.from({ length: size }, () => Array(size).fill(false));

    function drawFinder(r0, c0) {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = isBorder || isCenter;
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // Deterministic data modules from seed string
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inFinderZone =
          (r < 8 && c < 8) ||
          (r < 8 && c >= size - 8) ||
          (r >= size - 8 && c < 8);
        if (inFinderZone || r === 6 || c === 6) continue;
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 28) % 2 === 0;
      }
    }

    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#111827"/>`;
        }
      }
    }

    els.certQrContainer.innerHTML = `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" shape-rendering="crispEdges">${rects}</svg>`;
  }

  function appendChatMessage(text, isUser) {
    const bubble = document.createElement('div');
    bubble.className = isUser ? 'user-bubble' : 'bot-bubble';
    bubble.textContent = text;
    els.assistantMessages.appendChild(bubble);
    els.assistantMessages.scrollTop = els.assistantMessages.scrollHeight;
  }

  function bindEvents() {
    // Course description More/Less
    els.btnToggleDesc.addEventListener('click', () => {
      const expanded = !els.descExtra.classList.contains('hidden');
      if (expanded) {
        els.descExtra.classList.add('hidden');
        els.descEllipsis.classList.remove('hidden');
        els.btnToggleDesc.textContent = 'More';
      } else {
        els.descExtra.classList.remove('hidden');
        els.descEllipsis.classList.add('hidden');
        els.btnToggleDesc.textContent = 'Less';
      }
    });

    // Primary Start CTA
    els.btnStartCourse.addEventListener('click', () => {
      showToast('Course status: Completed (14/14 video labs)');
    });

    // Learning progress tooltip
    els.btnProgressInfo.addEventListener('click', () => {
      els.progressTooltip.classList.toggle('hidden');
    });

    // Curators/Contacts toggle
    els.btnCurators.addEventListener('click', () => {
      const isExpanded = els.btnCurators.getAttribute('aria-expanded') === 'true';
      els.btnCurators.setAttribute('aria-expanded', String(!isExpanded));
      els.curatorsPanel.classList.toggle('hidden');
    });

    // Assistant controls
    els.btnChatClose.addEventListener('click', closeAssistantPopup);
    els.btnChatMin.addEventListener('click', closeAssistantPopup);
    els.assistantFab.addEventListener('click', openAssistantPopup);

    els.btnChatExpand.addEventListener('click', () => {
      els.assistantPopup.classList.toggle('expanded');
    });

    els.btnChatSettings.addEventListener('click', () => {
      showToast('Digital Assistant v1.0 (Demo)');
    });

    els.btnChatReset.addEventListener('click', () => {
      els.assistantMessages.innerHTML = '<div class="bot-bubble">Welcome aboard! How can I help you out?</div>';
    });

    els.assistantForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = els.assistantInput.value.trim();
      if (!query) return;
      appendChatMessage(query, true);
      els.assistantInput.value = '';
      setTimeout(() => {
        appendChatMessage(
          'Your course "Git & GitHub: Working with Git Repositories" is marked Completed. Tap the eye icon under Learning Progress to preview your certificate.',
          false
        );
      }, 320);
    });

    // Certificate preview modal
    els.btnViewCert.addEventListener('click', openCertificateModal);
    els.btnCertClose.addEventListener('click', closeCertificateModal);
    els.certModal.addEventListener('click', (e) => {
      if (e.target === els.certModal) closeCertificateModal();
    });

    els.btnZoomIn.addEventListener('click', () => {
      currentZoom = Math.min(2.0, +(currentZoom + 0.2).toFixed(2));
      els.pdfPageWrap.style.transform = `scale(${currentZoom})`;
    });

    els.btnZoomOut.addEventListener('click', () => {
      currentZoom = Math.max(0.8, +(currentZoom - 0.2).toFixed(2));
      els.pdfPageWrap.style.transform = `scale(${currentZoom})`;
    });

    // Download dialog
    els.btnDownloadCert.addEventListener('click', openDownloadModal);
    els.btnDlCancel.addEventListener('click', closeDownloadModal);
    els.btnDlConfirm.addEventListener('click', triggerDemoPdfDownload);
    els.btnDlFilename.addEventListener('click', triggerDemoPdfDownload);
    els.downloadModal.addEventListener('click', (e) => {
      if (e.target === els.downloadModal) closeDownloadModal();
    });

    // Header actions & drawer
    els.btnBack.addEventListener('click', runOpeningSequence);
    els.btnSearch.addEventListener('click', () => {
      els.searchDrawer.classList.toggle('hidden');
      if (!els.searchDrawer.classList.contains('hidden')) {
        els.searchInput.focus();
      }
    });
    els.btnSearchClose.addEventListener('click', () => {
      els.searchDrawer.classList.add('hidden');
    });
    els.btnNotifications.addEventListener('click', () => {
      showToast('4 notifications: Certificate ready to view');
    });
    els.btnProfile.addEventListener('click', () => {
      showToast('Signed in as Sample Learner');
    });

    els.btnMenu.addEventListener('click', () => {
      els.menuDrawer.classList.remove('hidden');
    });
    els.btnMenuClose.addEventListener('click', () => {
      els.menuDrawer.classList.add('hidden');
    });
    els.menuDrawer.addEventListener('click', (e) => {
      if (e.target === els.menuDrawer) els.menuDrawer.classList.add('hidden');
    });
    els.btnReplayFlow.addEventListener('click', () => {
      els.menuDrawer.classList.add('hidden');
      runOpeningSequence();
    });
    els.btnMenuCert.addEventListener('click', () => {
      els.menuDrawer.classList.add('hidden');
      openCertificateModal();
    });
    els.btnMenuAssistant.addEventListener('click', () => {
      els.menuDrawer.classList.add('hidden');
      openAssistantPopup();
    });

    // Bottom navigation tabs
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        if (tab !== 'Home') {
          showToast(`${tab} section (Demo view)`);
        }
      });
    });
  }

  function init() {
    renderSampleQrSvg('https://example.com/verify/demo-cert');
    bindEvents();
    runOpeningSequence();
  }

  init();
})();
