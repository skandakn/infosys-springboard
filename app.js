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
    profilePage: document.getElementById('profile-page'),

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

  function triggerDemoPdfDownload() {
    const link = document.createElement('a');
    link.href = 'assets/Certificate_Skanda_KN.pdf';
    link.download = 'Certificate_Skanda_KN.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    closeDownloadModal();
    showToast('Downloaded Certificate_Skanda_KN.pdf');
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
    els.btnBack.addEventListener('click', () => {
      if (!els.profilePage.classList.contains('hidden')) {
        closeProfile();
      } else {
        runOpeningSequence();
      }
    });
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
      openProfile();
    });
    document.getElementById('profile-menu').addEventListener('click', () => showToast('Profile menu'));
    document.querySelector('.profile-edit').addEventListener('click', () => showToast('Profile editing is unavailable in this demo'));
    document.querySelector('.profile-camera').addEventListener('click', () => showToast('Profile picture editing is unavailable in this demo'));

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

  function openProfile() {
    els.mainContent.classList.add('profile-open');
    els.profilePage.classList.remove('hidden');
    els.searchDrawer.classList.add('hidden');
    els.bottomNav.classList.add('hidden');
    els.btnBack.setAttribute('aria-label', 'Back to course');
    els.btnBack.setAttribute('title', 'Back to course');
    els.btnProfile.setAttribute('aria-current', 'page');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeProfile() {
    els.mainContent.classList.remove('profile-open');
    els.profilePage.classList.add('hidden');
    els.bottomNav.classList.remove('hidden');
    els.btnBack.setAttribute('aria-label', 'Replay intro flow');
    els.btnBack.setAttribute('title', 'Replay transition');
    els.btnProfile.removeAttribute('aria-current');
  }

  function init() {
    bindEvents();
    runOpeningSequence();
  }

  init();
})();
