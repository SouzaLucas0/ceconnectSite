export function initializeLandingInteractions() {
(function () {
                  // 1. Live Painel de Atendimentos Simulation
                  var isLive = true;
                  var liveBtn = document.getElementById('ce-panel-live-btn');
                  var liveDot = document.getElementById('ce-panel-live-dot');
                  var togglePill = document.getElementById('ce-panel-toggle-pill');
                  var toggleKnob = document.getElementById('ce-panel-toggle-knob');
                  var filterBtn = document.getElementById('ce-panel-filter-btn');
                  var filterLabel = document.getElementById('ce-panel-filter-label');
                  var kpiAbertos = document.getElementById('ce-kpi-abertos');
                  var kpiTickets = document.getElementById('ce-kpi-tickets');
                  var kpiIa = document.getElementById('ce-kpi-ia');
                  var sofiaMsg = document.getElementById('ce-msg-sofia');
                  var sofiaStatus = document.getElementById('ce-status-sofia');
                  var sofiaCard = document.getElementById('ce-card-sofia');
                  var lucasBadge = document.getElementById('ce-badge-lucas');

                  var simStep = 0;
                  var simFrames = [
                    { abertos: 24, ia: 3, lucas: 4, msg: 'Quero saber os planos para 5 atendentes', status: 'IA Respondeu' },
                    { abertos: 25, ia: 4, lucas: 5, msg: 'Orçamento enviado automaticamente em 2s', status: 'Qualificado IA' },
                    { abertos: 24, ia: 3, lucas: 3, msg: 'Cliente solicitou agendamento às 14h', status: 'Transferido' }
                  ];

                  window.setInterval(function () {
                    if (!isLive) return;
                    simStep = (simStep + 1) % simFrames.length;
                    var frame = simFrames[simStep];
                    if (kpiAbertos) kpiAbertos.textContent = String(frame.abertos);
                    if (kpiTickets) kpiTickets.textContent = String(frame.abertos);
                    if (kpiIa) kpiIa.textContent = String(frame.ia);
                    if (lucasBadge) lucasBadge.textContent = String(frame.lucas);
                    if (sofiaMsg) sofiaMsg.textContent = frame.msg;
                    if (sofiaStatus) sofiaStatus.textContent = frame.status;
                    if (sofiaCard) {
                      sofiaCard.classList.add('ring-2', 'ring-cyan-400/70');
                      window.setTimeout(function () {
                        sofiaCard.classList.remove('ring-2', 'ring-cyan-400/70');
                      }, 650);
                    }
                  }, 3200);

                  if (liveBtn) {
                    liveBtn.addEventListener('click', function () {
                      isLive = !isLive;
                      if (liveDot) liveDot.classList.toggle('animate-pulse', isLive);
                      if (togglePill) {
                        togglePill.classList.toggle('bg-[#29D6F2]', isLive);
                        togglePill.classList.toggle('bg-slate-300', !isLive);
                      }
                      if (toggleKnob) {
                        toggleKnob.classList.toggle('translate-x-2.5', isLive);
                        toggleKnob.classList.toggle('translate-x-0', !isLive);
                      }
                    });
                  }

                  var onlyAi = false;
                  if (filterBtn) {
                    filterBtn.addEventListener('click', function () {
                      onlyAi = !onlyAi;
                      if (filterLabel) filterLabel.textContent = onlyAi ? 'Somente IA' : 'Todos';
                      document.querySelectorAll('#ce-live-panel .ce-agent-col').forEach(function (col) {
                        if (onlyAi && col.getAttribute('data-agent-type') !== 'ai') {
                          col.classList.add('opacity-35');
                        } else {
                          col.classList.remove('opacity-35');
                        }
                      });
                    });
                  }

                  // 2. Interactive Dashboard & Insights de IA Simulation
                  var periodData = {
                    hoje: { total: '142', ativa: '14', tma: '4m 18s', tpr: '1m 12s', delta: '↗ 18.4% hoje', f1: '74 94.2', f2: '18 94.2' },
                    '7d': { total: '684', ativa: '29', tma: '6m 45s', tpr: '3m 05s', delta: '↗ 9.2% vs. 7d', f1: '64 94.2', f2: '26 94.2' },
                    '30d': { total: '2.399', ativa: '81', tma: '11h 2m', tpr: '5m 52s', delta: '↗ 2.5% vs. anterior', f1: '68 94.2', f2: '22 94.2' },
                    '90d': { total: '7.120', ativa: '245', tma: '8h 40m', tpr: '4m 30s', delta: '↗ 14.1% no trimestre', f1: '71 94.2', f2: '20 94.2' }
                  };

                  document.querySelectorAll('.ce-dash-period').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                      var key = btn.getAttribute('data-period') || '30d';
                      var data = periodData[key];
                      if (!data) return;
                      document.querySelectorAll('.ce-dash-period').forEach(function (b) {
                        var active = b === btn;
                        b.classList.toggle('bg-[#0B133B]', active);
                        b.classList.toggle('text-white', active);
                        b.classList.toggle('shadow-2xs', active);
                        b.classList.toggle('text-slate-500', !active);
                      });
                      var elTotal = document.getElementById('ce-dash-total');
                      var elAtiva = document.getElementById('ce-dash-ativa');
                      var elTma = document.getElementById('ce-dash-tma');
                      var elTpr = document.getElementById('ce-dash-tpr');
                      var elDelta = document.getElementById('ce-dash-total-delta');
                      var f1 = document.getElementById('ce-donut-fila-1');
                      var f2 = document.getElementById('ce-donut-fila-2');
                      if (elTotal) elTotal.textContent = data.total;
                      if (elAtiva) elAtiva.textContent = data.ativa;
                      if (elTma) elTma.textContent = data.tma;
                      if (elTpr) elTpr.textContent = data.tpr;
                      if (elDelta) elDelta.textContent = data.delta;
                      if (f1) f1.setAttribute('stroke-dasharray', data.f1);
                      if (f2) f2.setAttribute('stroke-dasharray', data.f2);
                      triggerChartEntrance();
                    });
                  });

                  var dashEl = document.getElementById('ce-live-dashboard');
                  function triggerChartEntrance() {
                    if (!dashEl) return;
                    dashEl.classList.remove('ce-charts-animate');
                    void dashEl.offsetWidth;
                    dashEl.classList.add('ce-charts-animate');
                  }

                  if (dashEl && 'IntersectionObserver' in window) {
                    var dashObs = new IntersectionObserver(function (entries) {
                      entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        triggerChartEntrance();
                        dashObs.unobserve(entry.target);
                      });
                    }, { threshold: 0.15 });
                    dashObs.observe(dashEl);
                  }

                  var analyzeBtn = document.getElementById('ce-ai-analyze-btn');
                  var insightsList = document.getElementById('ce-ai-insights-list');
                  var aiUpdated = document.getElementById('ce-ai-updated');
                  if (analyzeBtn && insightsList) {
                    analyzeBtn.addEventListener('click', function () {
                      insightsList.classList.add('opacity-40');
                      if (aiUpdated) aiUpdated.textContent = '· Analisando com IA...';
                      window.setTimeout(function () {
                        insightsList.classList.remove('opacity-40');
                        var now = new Date();
                        var hh = String(now.getHours()).padStart(2, '0');
                        var mm = String(now.getMinutes()).padStart(2, '0');
                        if (aiUpdated) aiUpdated.textContent = '· Atualizado às ' + hh + ':' + mm;
                      }, 700);
                    });
                  }
                })();

(function () {
            var track = document.getElementById('ce-testimonials-track');
            var prevBtn = document.getElementById('ce-carousel-prev');
            var nextBtn = document.getElementById('ce-carousel-next');
            var counterEl = document.getElementById('ce-carousel-counter');
            var dots = document.querySelectorAll('.ce-carousel-dot');
            if (!track) return;

            var cards = track.querySelectorAll('.ce-testimonial-card');
            var total = cards.length;
            var current = 0;

            function getMaxIndex() {
              return window.innerWidth >= 1024 ? Math.max(0, total - 2) : total - 1;
            }

            function updateCarousel() {
              var maxIdx = getMaxIndex();
              if (current > maxIdx) current = 0;
              if (current < 0) current = maxIdx;

              var cardWidth = cards[0].getBoundingClientRect().width;
              var gap = 24;
              var offset = current * (cardWidth + gap);
              track.style.transform = 'translate3d(-' + offset + 'px, 0, 0)';

              if (counterEl) {
                var displayNum = String(current + 1).padStart(2, '0');
                var displayTotal = String(total).padStart(2, '0');
                counterEl.textContent = displayNum + ' / ' + displayTotal;
              }

              dots.forEach(function (dot, idx) {
                var active = idx === current;
                dot.setAttribute('aria-selected', active ? 'true' : 'false');
                dot.classList.toggle('w-8', active);
                dot.classList.toggle('bg-navy', active);
                dot.classList.toggle('w-2', !active);
                dot.classList.toggle('bg-navy/20', !active);
              });
            }

            if (prevBtn) {
              prevBtn.addEventListener('click', function () {
                var maxIdx = getMaxIndex();
                current = current <= 0 ? maxIdx : current - 1;
                updateCarousel();
              });
            }

            if (nextBtn) {
              nextBtn.addEventListener('click', function () {
                var maxIdx = getMaxIndex();
                current = current >= maxIdx ? 0 : current + 1;
                updateCarousel();
              });
            }

            dots.forEach(function (dot) {
              dot.addEventListener('click', function () {
                var idx = parseInt(dot.getAttribute('data-slide') || '0', 10);
                var maxIdx = getMaxIndex();
                current = Math.min(idx, maxIdx);
                updateCarousel();
              });
            });

            window.addEventListener('resize', updateCarousel);
            updateCarousel();

            var modal = document.getElementById('ce-video-modal');
            var modalPoster = document.getElementById('ce-video-modal-poster');
            var modalAuthor = document.getElementById('ce-video-modal-author');
            var modalRole = document.getElementById('ce-video-modal-role');
            var modalDuration = document.getElementById('ce-video-modal-duration');
            var modalMetric = document.getElementById('ce-video-modal-metric');
            var modalQuote = document.getElementById('ce-video-modal-quote');
            var modalClose = document.getElementById('ce-video-modal-close');
            var modalPlayPause = document.getElementById('ce-video-modal-playpause');
            var modalProgress = document.getElementById('ce-video-modal-progress');
            var progressTimer = null;
            var progressPct = 18;
            var isPlaying = true;

            function stopTimer() {
              if (progressTimer) {
                window.clearInterval(progressTimer);
                progressTimer = null;
              }
            }

            function startTimer() {
              stopTimer();
              progressTimer = window.setInterval(function () {
                progressPct = progressPct >= 100 ? 0 : progressPct + 2;
                if (modalProgress) modalProgress.style.width = progressPct + '%';
              }, 400);
            }

            function closeVideoModal() {
              if (!modal) return;
              modal.classList.add('hidden');
              modal.classList.remove('flex');
              stopTimer();
            }

            document.querySelectorAll('.ce-video-trigger').forEach(function (trigger) {
              function openVideo() {
                if (!modal) return;
                if (modalPoster) modalPoster.src = trigger.getAttribute('data-video-poster') || '';
                if (modalAuthor) modalAuthor.textContent = trigger.getAttribute('data-video-author') || '';
                if (modalRole) modalRole.textContent = trigger.getAttribute('data-video-role') || '';
                if (modalDuration) modalDuration.textContent = trigger.getAttribute('data-video-duration') || '';
                if (modalMetric) modalMetric.textContent = trigger.getAttribute('data-video-metric') || '';
                if (modalQuote) modalQuote.textContent = '“' + (trigger.getAttribute('data-video-quote') || '') + '”';
                progressPct = 18;
                isPlaying = true;
                if (modalProgress) modalProgress.style.width = '18%';
                if (modalPlayPause) modalPlayPause.innerHTML = '<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: \'FILL\' 1;" aria-hidden="true">pause</span>';
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                startTimer();
              }
              trigger.addEventListener('click', openVideo);
              trigger.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openVideo();
                }
              });
            });

            if (modalPlayPause) {
              modalPlayPause.addEventListener('click', function () {
                isPlaying = !isPlaying;
                if (isPlaying) {
                  modalPlayPause.innerHTML = '<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: \'FILL\' 1;" aria-hidden="true">pause</span>';
                  startTimer();
                } else {
                  modalPlayPause.innerHTML = '<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: \'FILL\' 1;" aria-hidden="true">play_arrow</span>';
                  stopTimer();
                }
              });
            }

            if (modalClose) modalClose.addEventListener('click', closeVideoModal);
            if (modal) {
              modal.addEventListener('click', function (e) {
                if (e.target === modal) closeVideoModal();
              });
            }
          })();

(() => {
            const buttons = document.querySelectorAll('#planos .billing-btn');
            const essencialEl = document.querySelector('#planos [data-price-essencial]');
            const proEl = document.querySelector('#planos [data-price-pro]');
            const savingsTag = document.getElementById('pro-savings-tag');

            buttons.forEach((btn) => {
              btn.addEventListener('click', () => {
                const mode = btn.dataset.billing;
                buttons.forEach((b) => {
                  const active = b.dataset.billing === mode;
                  b.classList.toggle('bg-navy', active);
                  b.classList.toggle('text-on-navy', active);
                  b.classList.toggle('shadow-sm', active);
                  b.classList.toggle('text-light-on-surface-variant', !active);
                });
                const isAnnual = mode === 'anual';
                if (essencialEl) essencialEl.textContent = isAnnual ? 'R$ 157' : 'R$ 197';
                if (proEl) proEl.textContent = isAnnual ? 'R$ 477' : 'R$ 597';
                if (savingsTag) savingsTag.classList.toggle('hidden', !isAnnual);
              });
            });
          })();

(() => {
          const topicBtns = document.querySelectorAll('#contato .footer-topic-btn');
          const waCta = document.getElementById('footer-wa-cta');
          topicBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
              const topic = btn.dataset.footerTopic || '';
              topicBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('bg-emerald-bright/20', active);
                b.classList.toggle('border-emerald-bright', active);
                b.classList.toggle('text-emerald-bright', active);
                b.classList.toggle('bg-white/5', !active);
                b.classList.toggle('border-dark-outline-variant', !active);
                b.classList.toggle('text-on-navy', !active);
              });
              if (waCta && topic) {
                waCta.href = 'https://wa.me/556992712747?text=' + encodeURIComponent(topic);
              }
            });
          });
        })();

(function () {
      var tabs = document.querySelectorAll('[role="tab"][data-tab-group]');
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var group = tab.getAttribute('data-tab-group');
          var targetId = tab.getAttribute('aria-controls');

          document.querySelectorAll('[role="tab"][data-tab-group="' + group + '"]').forEach(function (t) {
            var isSelected = t === tab;
            t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
            t.setAttribute('tabindex', isSelected ? '0' : '-1');
            if (group === 'automacao') {
              if (isSelected) {
                t.classList.add('bg-emerald-bright', 'text-on-emerald-bright');
                t.classList.remove('text-on-navy-muted', 'hover:text-on-navy');
              } else {
                t.classList.remove('bg-emerald-bright', 'text-on-emerald-bright');
                t.classList.add('text-on-navy-muted', 'hover:text-on-navy');
              }
            } else {
              if (isSelected) {
                t.classList.add('bg-light-primary', 'text-light-on-primary');
                t.classList.remove('text-light-on-surface-variant');
              } else {
                t.classList.remove('bg-light-primary', 'text-light-on-primary');
                t.classList.add('text-light-on-surface-variant');
              }
            }
          });

          document.querySelectorAll('[role="tabpanel"][data-tab-panel="' + group + '"]').forEach(function (panel) {
            if (panel.id === targetId) {
              panel.classList.remove('hidden');
            } else {
              panel.classList.add('hidden');
            }
          });
        });
      });

      var heroStage = document.getElementById('hero-mascot-stage');
      var entranceSelectors = '.hero-enter-1, .hero-enter-2, .hero-enter-3, .hero-enter-4, .hero-enter-5, .hero-enter-dash, .hero-mascot-enter, .hero-aura-enter, .pill-enter-1, .pill-enter-2, .pill-enter-3, .pill-enter-4, .pill-enter-5, .pill-enter-6';

      function replayHeroEntrance() {
        var nodes = document.querySelectorAll(entranceSelectors);
        nodes.forEach(function (el) {
          el.style.animation = 'none';
        });
        void document.body.offsetHeight;
        nodes.forEach(function (el) {
          el.style.animation = '';
        });
      }

      window.addEventListener('load', function () {
        window.setTimeout(replayHeroEntrance, 80);
      });

      if (heroStage) {
        var parallaxLayers = heroStage.querySelectorAll('.hero-parallax-layer[data-parallax-depth]');
        var rafId = null;
        var normX = 0;
        var normY = 0;

        function applyParallax() {
          rafId = null;
          parallaxLayers.forEach(function (layer) {
            var depth = parseFloat(layer.getAttribute('data-parallax-depth') || '0');
            var moveX = (normX * depth).toFixed(2);
            var moveY = (normY * depth).toFixed(2);
            layer.style.translate = moveX + 'px ' + moveY + 'px';
          });
        }

        heroStage.addEventListener('pointermove', function (e) {
          var rect = heroStage.getBoundingClientRect();
          normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          if (!rafId) {
            rafId = window.requestAnimationFrame(applyParallax);
          }
        });

        heroStage.addEventListener('pointerleave', function () {
          normX = 0;
          normY = 0;
          if (!rafId) {
            rafId = window.requestAnimationFrame(applyParallax);
          }
        });

        heroStage.addEventListener('click', replayHeroEntrance);
      }

      var chatForm = document.getElementById('ce-chat-form');
      var chatInput = document.getElementById('ce-chat-input');
      var chatMessages = document.getElementById('ce-chat-messages');
      var signedToggle = document.getElementById('ce-chat-signed-toggle');
      var signedTrack = document.getElementById('ce-chat-signed-track');
      var signedThumb = document.getElementById('ce-chat-signed-thumb');
      var scrollTopBtn = document.getElementById('ce-chat-scroll-top');
      var scrollBottomBtn = document.getElementById('ce-chat-scroll-bottom');
      var configBtn = document.getElementById('ce-chat-config-btn');
      var configPanel = document.getElementById('ce-chat-config-panel');
      var isSigned = true;
      var isSending = false;

      function hasCookieConsent() {
        return document.cookie.split(';').some(function (cookie) {
          return cookie.trim() === 'ceconnect_cookie_consent=accepted';
        });
      }

      var chatHistory = [
        {
          role: 'system',
          content: 'Você é o assistente virtual da Ecocentauro Sistemas / CEConnect CRM. Responda em português do Brasil de forma simpática, objetiva e natural, como em um atendimento de WhatsApp.'
        },
        {
          role: 'assistant',
          content: 'Olá, como eu poderia te ajudar hoje?'
        }
      ];

      function getNowTime() {
        var now = new Date();
        return String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      }

      function appendIncomingMessage(text) {
        if (!chatMessages) return;
        var row = document.createElement('div');
        row.className = 'flex items-start gap-2 max-w-[82%]';

        var avatar = document.createElement('div');
        avatar.className = 'w-7 h-7 rounded-full bg-[#CBD5E1] text-[#94A3B8] flex items-center justify-center shrink-0 overflow-hidden mt-0.5';
        avatar.innerHTML = '<span class="material-symbols-outlined text-[20px] mt-1" aria-hidden="true">person</span>';

        var bubble = document.createElement('div');
        bubble.className = 'bg-white rounded-xl rounded-tl-sm px-3 py-2 shadow-sm border border-black/[0.04]';

        var sender = document.createElement('p');
        sender.className = 'text-[11px] font-semibold text-[#06B6D4] leading-tight mb-0.5';
        sender.textContent = 'Seu Assistente Virtual';

        var body = document.createElement('p');
        body.className = 'text-[13.5px] text-[#0F172A] leading-snug break-words whitespace-pre-line';
        body.textContent = text;

        var time = document.createElement('p');
        time.className = 'text-[10px] text-[#64748B] text-right mt-1 leading-none';
        time.textContent = getNowTime();

        bubble.appendChild(sender);
        bubble.appendChild(body);
        bubble.appendChild(time);
        row.appendChild(avatar);
        row.appendChild(bubble);
        chatMessages.appendChild(row);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }

      function showTypingIndicator() {
        if (!chatMessages) return null;
        var row = document.createElement('div');
        row.className = 'flex items-start gap-2 max-w-[82%]';
        row.innerHTML =
          '<div class="w-7 h-7 rounded-full bg-[#CBD5E1] text-[#94A3B8] flex items-center justify-center shrink-0 overflow-hidden mt-0.5">' +
            '<span class="material-symbols-outlined text-[20px] mt-1" aria-hidden="true">person</span>' +
          '</div>' +
          '<div class="bg-white rounded-xl rounded-tl-sm px-3 py-2 shadow-sm border border-black/[0.04]">' +
            '<p class="text-[11px] font-semibold text-[#06B6D4] leading-tight mb-0.5">Seu Assistente Virtual</p>' +
            '<p class="text-[13px] text-[#64748B] italic">digitando...</p>' +
          '</div>';
        chatMessages.appendChild(row);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return row;
      }

      async function requestGptReply() {
        var res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ messages: chatHistory })
        });
        var data;
        try {
          data = await res.json();
        } catch {
          throw new Error('O assistente está temporariamente indisponível.');
        }
        if (!res.ok) throw new Error(data.error || 'Não foi possível enviar a mensagem.');
        return data.reply || '';
      }

      if (configBtn && configPanel) {
        configBtn.addEventListener('click', function () {
          configPanel.classList.toggle('hidden');
        });
      }

      if (signedToggle && signedTrack && signedThumb) {
        signedToggle.addEventListener('click', function () {
          isSigned = !isSigned;
          signedToggle.setAttribute('aria-checked', isSigned ? 'true' : 'false');
          if (isSigned) {
            signedTrack.classList.remove('bg-[#CBD5E1]');
            signedTrack.classList.add('bg-[#29D6F2]');
            signedThumb.classList.remove('left-0.5');
            signedThumb.classList.add('right-0.5');
          } else {
            signedTrack.classList.remove('bg-[#29D6F2]');
            signedTrack.classList.add('bg-[#CBD5E1]');
            signedThumb.classList.remove('right-0.5');
            signedThumb.classList.add('left-0.5');
          }
        });
      }

      if (scrollTopBtn && chatMessages) {
        scrollTopBtn.addEventListener('click', function () {
          chatMessages.scrollTop = 0;
        });
      }

      if (scrollBottomBtn && chatMessages) {
        scrollBottomBtn.addEventListener('click', function () {
          chatMessages.scrollTop = chatMessages.scrollHeight;
        });
      }

      async function submitChatMessage() {
        if (!hasCookieConsent() || !chatInput || !chatMessages) return;
        var text = chatInput.value.trim();
        if (!text || isSending) return;

        var timeStr = getNowTime();
        var row = document.createElement('div');
        row.className = 'self-end flex items-start gap-2 max-w-[85%]';

        var bubble = document.createElement('div');
        bubble.className = 'bg-[#29D6F2] text-[#0F172A] rounded-xl rounded-tr-sm px-3.5 py-2.5 shadow-sm';

        if (isSigned) {
          var sender = document.createElement('p');
          sender.className = 'text-[11px] font-semibold text-[#0E4A5C] leading-tight mb-0.5';
          sender.textContent = 'Você:';
          bubble.appendChild(sender);
        }

        var body = document.createElement('p');
        body.className = 'text-[13.5px] leading-snug break-words';
        body.textContent = text;
        bubble.appendChild(body);

        var meta = document.createElement('div');
        meta.className = 'flex items-center justify-end gap-1 mt-1 text-[10px] text-[#0E4A5C]';
        meta.innerHTML = '<span class="material-symbols-outlined text-[12px]" aria-hidden="true">account_tree</span><span>' + timeStr + '</span><span class="material-symbols-outlined text-[13px] text-[#0284C7]" aria-hidden="true">done_all</span>';
        bubble.appendChild(meta);

        var avatarWrap = document.createElement('div');
        avatarWrap.className = 'flex flex-col items-center shrink-0 mt-1';
        avatarWrap.innerHTML = '<div class="w-7 h-7 rounded-full bg-[#C0392B] text-white text-[10px] font-bold flex items-center justify-center">VC</div><span class="text-[9px] text-[#64748B] mt-0.5 leading-none">Você</span>';

        row.appendChild(bubble);
        row.appendChild(avatarWrap);
        chatMessages.appendChild(row);

        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        chatHistory.push({ role: 'user', content: text });
        isSending = true;
        var typingRow = showTypingIndicator();

        try {
          var reply = await requestGptReply();
          if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);

          if (reply) {
            chatHistory.push({ role: 'assistant', content: reply });
            appendIncomingMessage(reply);
          } else {
            var fallback = 'O assistente não retornou uma resposta. Tente novamente mais tarde.';
            appendIncomingMessage(fallback);
          }
        } catch (err) {
          if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
          appendIncomingMessage(err instanceof Error ? err.message : 'Não foi possível conectar ao assistente agora.');
        } finally {
          isSending = false;
        }
      }

    })();

    (function () {
      var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      var tiltBezels = document.querySelectorAll('#ai-studio-bezel, [data-tilt-bezel]');
      tiltBezels.forEach(function (bezel) {
        bezel.addEventListener('pointermove', function (e) {
          var rect = bezel.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var x = (e.clientX - rect.left) / rect.width - 0.5;
          var y = (e.clientY - rect.top) / rect.height - 0.5;
          var rotateY = (x * 4).toFixed(2);
          var rotateX = (-y * 4).toFixed(2);
          bezel.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-2px)';
        });

        bezel.addEventListener('pointerleave', function () {
          bezel.style.transform = '';
        });
      });

      var nonHeroSelector = [
        '#recursos h2', '#recursos p.text-body-lg', '#recursos article', '#recursos .rounded-2xl', '#recursos .rounded-3xl', '#recursos img',
        '#qualidades h2', '#qualidades p.text-body-lg', '#qualidades article', '#qualidades .rounded-2xl', '#qualidades .rounded-3xl', '#qualidades img',
        '#cta-demo .rounded-3xl',
        '#agentes-ia [data-ai-reveal]',
        '#simulacao h2', '#simulacao .ce-quick-prompt', '#simulacao .rounded-2xl',
        '#automacao h2', '#automacao .rounded-2xl', '#automacao li',
        '#gestao-monitoramento [data-gestao-reveal]', '#gestao-monitoramento .rounded-2xl',
        '#planos h2', '#planos [role="group"]', '#planos article', '#planos .rounded-3xl',
        '#depoimentos h2', '#depoimentos .ce-testimonial-card', '#depoimentos .ce-carousel-controls',
        '#duvidas h2', '#duvidas details',
        'footer#contato .rounded-3xl', 'footer#contato .lg\\:col-span-5', 'footer#contato .lg\\:col-span-3', 'footer#contato .lg\\:col-span-2'
      ].join(', ');

      var revealTargets = [];
      document.querySelectorAll(nonHeroSelector).forEach(function (el) {
        if (el.dataset.revealBound === '1') return;
        if (el.closest('#agentes-ia') && !el.hasAttribute('data-ai-reveal') && el.closest('[data-ai-reveal]')) return;
        if (el.closest('#gestao-monitoramento') && !el.hasAttribute('data-gestao-reveal') && el.closest('[data-gestao-reveal]')) return;
        if (el.closest('#planos') && el.tagName === 'ARTICLE' && el.parentElement && el.parentElement.classList.contains('lg:col-span-4')) {
          el = el.parentElement;
          if (el.dataset.revealBound === '1') return;
        }
        el.dataset.revealBound = '1';
        revealTargets.push(el);
      });

      if ('IntersectionObserver' in window && revealTargets.length) {
        var observer = new IntersectionObserver(function (entries) {
          var batchIdx = 0;
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            observer.unobserve(el);
            if (typeof el.animate === 'function') {
              el.animate(
                [
                  { opacity: 0.15, transform: 'translateY(24px) scale(0.985)' },
                  { opacity: 1, transform: 'translateY(0px) scale(1)' }
                ],
                {
                  duration: 560,
                  delay: Math.min(batchIdx * 75, 380),
                  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  fill: 'both'
                }
              );
              batchIdx += 1;
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

        revealTargets.forEach(function (el) {
          observer.observe(el);
        });
      }
    })();
}
