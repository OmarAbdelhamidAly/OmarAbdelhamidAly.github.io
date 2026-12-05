/**
 * OMAR ABDELHAMID — PORTFOLIO ENGINE
 * Clean, zero-bloat vanilla JavaScript driving native <dialog> modals,
 * system filtering, architecture decision records, BibTeX citations, and scrollspy.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. TOAST NOTIFICATION ENGINE
  // ==========================================
  const toastBar = document.getElementById('toastBar');
  let toastTimer = null;

  function showToast(message = 'Copied to clipboard') {
    if (!toastBar) return;
    toastBar.textContent = message;
    toastBar.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBar.classList.remove('show'), 2200);
  }

  // ==========================================
  // 2. CLIPBOARD TRIGGERS
  // ==========================================
  const quickEmailBtn = document.getElementById('copyEmailQuickBtn');
  if (quickEmailBtn) {
    quickEmailBtn.addEventListener('click', () => {
      const email = quickEmailBtn.getAttribute('data-email') || 'omarabdelhamid347@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email copied to clipboard');
        const span = quickEmailBtn.querySelector('span');
        if (!span) return;
        const orig = span.textContent;
        span.textContent = 'Copied';
        setTimeout(() => { span.textContent = orig; }, 1800);
      });
    });
  }

  document.querySelectorAll('.btn-copy-method').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy') || 'omarabdelhamid347@gmail.com';
      navigator.clipboard.writeText(val).then(() => {
        showToast('Email copied to clipboard');
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = orig; }, 1800);
      });
    });
  });

  // ==========================================
  // 3. SYSTEMS FILTERING & INSTANT SEARCH
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const systemRows = document.querySelectorAll('#cardsGrid .system-row');
  const systemSearchInput = document.getElementById('systemSearchInput');
  const clearSystemSearch = document.getElementById('clearSystemSearch');
  const visibleCountBadge = document.getElementById('visibleCount');

  let currentCategory = 'all';
  let currentSearchQuery = '';

  function applyFilters() {
    let count = 0;
    const query = currentSearchQuery.trim().toLowerCase();

    systemRows.forEach(row => {
      const categories = (row.getAttribute('data-category') || '').split(' ');
      const text = row.textContent.toLowerCase();
      const matchesCategory = currentCategory === 'all' || categories.includes(currentCategory);
      const matchesSearch = !query || text.includes(query);

      if (matchesCategory && matchesSearch) {
        row.style.display = 'grid';
        count++;
      } else {
        row.style.display = 'none';
      }
    });

    if (visibleCountBadge) visibleCountBadge.textContent = count;
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter') || 'all';
      applyFilters();
    });
  });

  if (systemSearchInput) {
    systemSearchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      if (clearSystemSearch) {
        clearSystemSearch.style.display = currentSearchQuery ? 'block' : 'none';
      }
      applyFilters();
    });
  }

  if (clearSystemSearch) {
    clearSystemSearch.addEventListener('click', () => {
      if (!systemSearchInput) return;
      systemSearchInput.value = '';
      currentSearchQuery = '';
      clearSystemSearch.style.display = 'none';
      applyFilters();
      systemSearchInput.focus();
    });
  }

  // ==========================================
  // 4. SHARED ARCHITECTURE SPECIFICATIONS & ADRs
  // ==========================================
  const architecturesData = {
    schoolify: {
      domain: 'Enterprise Multi-Agent Architecture',
      title: 'Schoolify AI — Production Multi-Agent & RAG Ecosystem',
      subtitle: 'FastAPI AI Gateway · LangGraph Master Router · 5 Domain-Isolated PostgreSQL DBs',
      repo: 'https://github.com/OmarAbdelhamidAly',
      steps: [
        { num: '01', title: 'FastAPI Gateway & Token-Bucket Rate Limiter', desc: 'Handles JWT validation and per-tenant concurrency quotas under 1.8ms p95 overhead.' },
        { num: '02', title: 'LangGraph Pedagogical Master Router', desc: 'Stateful DAG decomposes queries and dispatches specialist STEM/LaTeX, AST Code Validation, and Socratic Tutoring nodes.' },
        { num: '03', title: 'Hybrid Retrieval Layer (Qdrant + BM25)', desc: 'Dense Qdrant HNSW search fused with BM25 via Reciprocal Rank Fusion (RRF), fronted by Redis semantic caching.' },
        { num: '04', title: 'NeMo Guardrails Verification Node', desc: 'Validates factual grounding against retrieved curriculum spans before streaming synthesis via vLLM.' }
      ],
      metrics: [
        { val: '1.8ms', desc: 'p95 Gateway Auth' },
        { val: '26ms', desc: 'Hybrid Retrieval + RRF' },
        { val: '5 DBs', desc: 'Isolated PostgreSQL' }
      ],
      tradeoffs: [
        { label: 'Qdrant vs. pgvector', text: 'Selected Qdrant for isolated HNSW payload filtering at scale without contending with transactional PostgreSQL writes.' },
        { label: 'LangGraph vs. Linear Chains', text: 'Cyclical graph state enables iterative self-healing loops and persistent human-in-the-loop checkpoints.' }
      ]
    },
    'care-rag': {
      domain: 'Selective RAG & Conformal Prediction',
      title: 'CARE-RAG — Adaptive Retrieval & Conformal Abstention for SLMs',
      subtitle: 'Qwen2.5-3B-Instruct (4-bit) · Evaluated across 1,400 PopQA, RGB & HotpotQA-GRAB Queries',
      repo: 'https://github.com/OmarAbdelhamidAly/Adaptive-Retrieval-and-Conformal-Evidence-Based-Abstention-for-Small-Language-Models',
      steps: [
        { num: '01', title: 'Prefix-Entropy Complexity Router (C0 / C1 / C2)', desc: 'Routes parametric queries directly to the 4-bit SLM, bypassing unnecessary retrieval to save latency and token budget.' },
        { num: '02', title: 'Monotonic Evidence Gain Gate', desc: 'Checks Delta S_entail across hops to prevent noisy multi-hop escalation from triggering iterative abstention collapse.' },
        { num: '03', title: '15ms DeBERTa-NLI Conflict & Support Matrix', desc: 'Scores Parametric vs. Contextual belief states to catch planted misleading entities before generation.' },
        { num: '04', title: 'Conformal Risk Calibration Gate (⊥)', desc: 'Applies finite-sample calibrated thresholds (tau_hat) to output either citation-backed answers or calibrated abstention (⊥).' }
      ],
      metrics: [
        { val: '85.3%', desc: 'PopQA EM (90.7% Cov.)' },
        { val: '2.7x EM', desc: 'HotpotQA-GRAB vs. SABER' },
        { val: '+26.0%', desc: 'CAR Gain (NLI Ablation)' }
      ],
      tradeoffs: [
        { label: '15ms NLI Verifier vs. Multi-Trace Sampling', text: 'Replaces expensive beam-search reflection and multi-trace sampling with deterministic NLI conflict checks on edge VRAM budgets.' },
        { label: 'Conformal Calibration vs. Fixed Cutoff', text: 'Provides distribution-free finite-sample hallucination bounds rather than brittle hardcoded thresholds.' }
      ]
    },
    'inv-grpo': {
      domain: 'Applied AI Research (Orange Innovation Egypt)',
      title: 'Reduction Ladder & Inv-GRPO — Resolving Code SLM Shortcut Mimicry',
      subtitle: '6-Tier AST Perturbation Suite (664 Tasks) · Qwen2.5-Coder (1.5B/7B) under <=8GB VRAM',
      repo: 'https://github.com/OmarAbdelhamidAly/diagnosing-resolving-code-slm-mimicry',
      steps: [
        { num: '01', title: 'Reduction Ladder Diagnostic Suite', desc: '6-tier semantics-preserving AST mutation suite across 664 HumanEval and EvoEval tasks exposing surface memorization.' },
        { num: '02', title: 'Invariance-Regularized Policy Optimization (Inv-GRPO)', desc: 'Pairs cross-perturbation RLVR rollouts with semantic consistency rewards (R_cons) to enforce algorithmic reasoning.' },
        { num: '03', title: 'Constrained <=8GB Edge VRAM Benchmarking', desc: 'Benchmarked alongside Contrastive SFT, AST-RL, and Step-RLVR tracking token efficiency and overthinking tax.' },
        { num: '04', title: 'Zero Runtime Latency Penalty', desc: 'Invariance constraints remain strictly in post-training optimization; deployed weights execute with 0.0ms runtime overhead.' }
      ],
      metrics: [
        { val: '0.0ms', desc: 'Inference Latency Penalty' },
        { val: '664', desc: 'Evaluated Code Tasks' },
        { val: 'Delta l*>=2', desc: 'Collapse Bound Shift' }
      ],
      tradeoffs: [
        { label: 'Inv-GRPO vs. Standard SFT / DPO', text: 'Standard SFT/DPO memorizes variable names and structural templates; Inv-GRPO preserves correctness across invariant AST rewrites.' }
      ]
    },
    'arabic-llm': {
      domain: 'LLM Post-Training & High-Throughput Serving',
      title: 'Arabic Mental Health LLM — Distributed Alignment & Serving',
      subtitle: 'Kubeflow (KFP v2) + Unsloth NF4 + MLflow · NVIDIA Triton + vLLM on Kubernetes (KServe)',
      repo: 'https://github.com/OmarAbdelhamidAly/arabic-peft-align-rag-tts',
      steps: [
        { num: '01', title: 'Headless Kubeflow (KFP v2) Orchestration', desc: 'Automated DAG driving dataset validation, Papermill notebook runs, and MLflow experiment lineage.' },
        { num: '02', title: '6-Way Alignment Benchmark (Qwen2.5-3B NF4)', desc: 'Evaluated DPO, IPO, SimPO, RLOO, KTO, and ORPO via MLflow reward-margin logging; auto-merged SimPO in BFloat16.' },
        { num: '03', title: 'NVIDIA Triton + vLLM Inference Backend', desc: 'PagedAttention and Continuous Batching deployed on Kubernetes (KServe) maximizing GPU saturation.' },
        { num: '04', title: 'Dual-Protocol FastAPI + gRPC Proxy', desc: 'Routes concurrent streaming requests with sub-40ms p95 API latency under production load.' }
      ],
      metrics: [
        { val: '<38ms', desc: 'p95 API Latency' },
        { val: '185 tok/s', desc: 'Throughput / GPU' },
        { val: '-74%', desc: 'VRAM via 4-bit NF4' }
      ],
      tradeoffs: [
        { label: 'SimPO vs. Reference-Model DPO', text: 'Eliminating the frozen reference forward pass reduced training memory by ~30% while delivering cleaner preference margins.' }
      ]
    },
    'researcher-room': {
      domain: 'Cloud-Native Distributed Systems',
      title: 'Researcher Room — Collaborative Knowledge Platform on AWS EKS',
      subtitle: 'Terraform IaC · Amazon EKS · Celery/Redis · pgvector · WebSockets',
      repo: 'https://github.com/OmarAbdelhamidAly/Researcher-Room',
      steps: [
        { num: '01', title: 'Terraform IaC Provisioning on Amazon EKS', desc: 'Multi-AZ VPC, EKS worker nodegroups, RDS PostgreSQL with pgvector, and least-privilege IAM roles.' },
        { num: '02', title: 'Decoupled Asynchronous Ingestion (Celery + Redis)', desc: 'Offloads heavy PDF parsing and 600–800 token sliding-window chunking to isolated worker pods.' },
        { num: '03', title: 'Real-Time WebSockets & 3D Knowledge Graphs', desc: 'Bi-directional ConnectionManager syncs collaborative annotations under 50ms alongside Three.js entity graphs.' }
      ],
      metrics: [
        { val: '<50ms', desc: 'WebSocket Sync Latency' },
        { val: '8 Nodes', desc: 'Isolated Worker Pods' },
        { val: 'ACID', desc: 'Unified pgvector Store' }
      ],
      tradeoffs: [
        { label: 'pgvector inside RDS vs. Separate Vector Store', text: 'Unified transactional relational metadata and dense embeddings under ACID transactions without dual-write drift.' }
      ]
    },
    openq: {
      domain: 'Federated Agentic Intelligence',
      title: 'OpenQ — Autonomous Enterprise Platform (GraphRAG + EKS)',
      subtitle: 'LangGraph + Neo4j FastRP + Qdrant + AsyncRedisSaver HITL',
      repo: 'https://github.com/OmarAbdelhamidAly/OpenQ-Federated-Agentic-Intelligence-Platform',
      steps: [
        { num: '01', title: 'Autonomous Multi-Agent State Machine', desc: 'LangGraph workflow orchestrating 8 heterogeneous modalities with 3-retry SQL auto-correction.' },
        { num: '02', title: 'Hybrid GraphRAG Backend (Neo4j + Qdrant)', desc: 'Combines Neo4j FastRP structural graph embeddings with Qdrant dense semantic retrieval across 8 Celery workers.' },
        { num: '03', title: 'Stateful HITL Checkpoints (AsyncRedisSaver)', desc: 'Persists execution state in Redis for human verification prior to mutating enterprise records.' }
      ],
      metrics: [
        { val: '8 Modalities', desc: 'Unified Query Surface' },
        { val: '3 Retries', desc: 'SQL Auto-Correction' },
        { val: 'EKS', desc: 'Aurora Serverless v2' }
      ],
      tradeoffs: [
        { label: 'GraphRAG vs. Dense-Only Retrieval', text: 'Neo4j structural traversal resolves multi-hop schema and entity links that flat vector chunks routinely drop.' }
      ]
    },
    'multilingual-rag': {
      domain: 'Enterprise RAG & Multi-Agent Reflection',
      title: 'Multilingual RAG Architecture with Multi-Agent Reflection',
      subtitle: '5-Agent LangGraph · LLaMA-3.3-70B · FAISS HNSW + BM25 + Cross-Encoder',
      repo: 'https://github.com/OmarAbdelhamidAly/multilingual-rag-system',
      steps: [
        { num: '01', title: 'Query Rewriter & Language Router', desc: 'Normalizes cross-lingual multi-turn queries before dispatching hybrid index lookups.' },
        { num: '02', title: '5-Stage Hybrid Retrieval (FAISS HNSW + BM25)', desc: 'Fuses dense HNSW search with lexical BM25 and Redis semantic caching.' },
        { num: '03', title: 'Cross-Encoder Reranking & Reflection Node', desc: 'Narrows top-30 candidates to top-5 passages and verifies factual grounding iteratively via LLaMA-3.3-70B.' }
      ],
      metrics: [
        { val: '5 Agents', desc: 'LangGraph Topology' },
        { val: '<15ms', desc: 'FAISS HNSW Lookup' },
        { val: 'Top-5', desc: 'Cross-Encoder Precision' }
      ],
      tradeoffs: [
        { label: 'Two-Stage Reranking vs. Single-Stage kNN', text: 'Cross-encoder filtering removes noisy borderline chunks before generation, cutting context tokens while raising grounding fidelity.' }
      ]
    }
  };

  // ==========================================
  // 5. INLINE ARCHITECTURE EXPLORER (#playground)
  // ==========================================
  const archTabs = document.querySelectorAll('.arch-tab');
  const archExplorerPanel = document.getElementById('archExplorerPanel');

  function renderExplorerPanel(key) {
    if (!archExplorerPanel) return;
    const data = architecturesData[key] || architecturesData.schoolify;

    const stagesHtml = data.steps.map(s => `
      <li class="stage-item">
        <span class="stage-idx">${s.num}</span>
        <div class="stage-text"><strong>${s.title}:</strong> ${s.desc}</div>
      </li>
    `).join('');

    const metricsHtml = data.metrics.map(m => `
      <div>
        <div class="adr-metric-val">${m.val}</div>
        <div class="adr-metric-desc">${m.desc}</div>
      </div>
    `).join('');

    const adrHtml = data.tradeoffs.map(t => `
      <p class="adr-decision"><strong>${t.label}:</strong> ${t.text}</p>
    `).join('');

    archExplorerPanel.innerHTML = `
      <div class="arch-panel-head">
        <div>
          <h3 class="arch-panel-title">${data.title}</h3>
          <div class="arch-panel-sub">${data.subtitle}</div>
        </div>
        <a href="${data.repo}" target="_blank" rel="noopener" class="action-text-link">Inspect Repository &#8599;</a>
      </div>
      <div class="arch-panel-grid">
        <div>
          <div class="adr-block-label">Execution Pipeline</div>
          <ul class="stage-list">${stagesHtml}</ul>
        </div>
        <div class="adr-sidebar">
          <div>
            <div class="adr-block-label">Measured Telemetry</div>
            <div class="adr-metric-row">${metricsHtml}</div>
          </div>
          <div>
            <div class="adr-block-label">Architectural Decision Records</div>
            ${adrHtml}
          </div>
        </div>
      </div>
    `;
  }

  archTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      archTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderExplorerPanel(tab.getAttribute('data-arch-tab') || 'schoolify');
    });
  });

  renderExplorerPanel('schoolify');

  // ==========================================
  // 6. NATIVE <DIALOG> HELPERS (LIGHT DISMISS FALLBACK)
  // ==========================================
  function bindLightDismiss(dialogEl) {
    if (!dialogEl) return;
    dialogEl.addEventListener('click', (e) => {
      if (e.target === dialogEl) dialogEl.close();
    });
  }

  // ==========================================
  // 7. ARCHITECTURE INSPECTOR DIALOG
  // ==========================================
  const archDialog = document.getElementById('archDialog');
  const closeArchModalBtn = document.getElementById('closeArchModalBtn');
  const closeArchModalFooterBtn = document.getElementById('closeArchModalFooterBtn');
  const archModalDomain = document.getElementById('archModalDomain');
  const archModalTitle = document.getElementById('archModalTitle');
  const archModalBody = document.getElementById('archModalBody');
  const archRepoLink = document.getElementById('archRepoLink');

  bindLightDismiss(archDialog);

  function openArchModal(archKey) {
    const data = architecturesData[archKey] || architecturesData.schoolify;
    if (!archDialog || !archModalBody) return;

    archModalDomain.textContent = data.domain;
    archModalTitle.textContent = data.title;
    if (archRepoLink) archRepoLink.href = data.repo;

    const stagesHtml = data.steps.map(s => `
      <li class="stage-item">
        <span class="stage-idx">${s.num}</span>
        <div class="stage-text"><strong>${s.title}:</strong> ${s.desc}</div>
      </li>
    `).join('');

    const metricsHtml = data.metrics.map(m => `
      <div>
        <div class="adr-metric-val">${m.val}</div>
        <div class="adr-metric-desc">${m.desc}</div>
      </div>
    `).join('');

    const tradeoffsHtml = data.tradeoffs.map(t => `
      <p class="adr-decision"><strong>${t.label}:</strong> ${t.text}</p>
    `).join('');

    archModalBody.innerHTML = `
      <div>
        <div class="adr-block-label">Pipeline Stages</div>
        <ul class="stage-list">${stagesHtml}</ul>
      </div>
      <div>
        <div class="adr-block-label">Verified Benchmarks</div>
        <div class="adr-metric-row">${metricsHtml}</div>
      </div>
      <div>
        <div class="adr-block-label">Design Trade-Offs</div>
        ${tradeoffsHtml}
      </div>
    `;

    archDialog.showModal();
  }

  document.querySelectorAll('.btn-inspect-arch').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openArchModal(btn.getAttribute('data-arch') || 'schoolify');
    });
  });

  if (closeArchModalBtn) closeArchModalBtn.addEventListener('click', () => archDialog?.close());
  if (closeArchModalFooterBtn) closeArchModalFooterBtn.addEventListener('click', () => archDialog?.close());

  // ==========================================
  // 8. BIBTEX CITATION DIALOG
  // ==========================================
  const bibtexDialog = document.getElementById('bibtexDialog');
  const closeBibtexBtn = document.getElementById('closeBibtexBtn');
  const closeBibtexActionBtn = document.getElementById('closeBibtexActionBtn');
  const copyBibtexActionBtn = document.getElementById('copyBibtexActionBtn');
  const copyBibtexBtnText = document.getElementById('copyBibtexBtnText');
  const bibtexCodeBlock = document.getElementById('bibtexCodeBlock');
  const bibtexModalHeading = document.getElementById('bibtexModalHeading');

  bindLightDismiss(bibtexDialog);

  const bibtexEntries = {
    'reduction-ladder': {
      title: 'Reduction Ladder: Diagnosing & Resolving Code SLM Shortcut Mimicry',
      bibtex: `@article{abdelhamid2026reductionladder,
  title   = {Reduction Ladder: Diagnosing and Resolving Shortcut Mimicry in Code Small Language Models},
  author  = {Abdelhamid, Omar and Soliman, Ghada},
  journal = {Applied AI Research, Orange Innovation Labs},
  year    = {2026},
  url     = {https://github.com/OmarAbdelhamidAly/diagnosing-resolving-code-slm-mimicry}
}`
    },
    'care-rag': {
      title: 'CARE-RAG: Adaptive Retrieval & Conformal Evidence-Based Abstention for SLMs',
      bibtex: `@article{abdelhamid2026carerag,
  title   = {CARE-RAG: Cost-Aware Adaptive Retrieval and Conformal Evidence-Based Abstention for Small Language Models},
  author  = {Abdelhamid, Omar},
  journal = {Faculty of Computers and Artificial Intelligence, Benha University},
  year    = {2026},
  url     = {https://github.com/OmarAbdelhamidAly/Adaptive-Retrieval-and-Conformal-Evidence-Based-Abstention-for-Small-Language-Models}
}`
    },
    'nt-smoco': {
      title: 'NT-sMoCo: Dense Retrieval & Contrastive Learning for KBQA',
      bibtex: `@inproceedings{abdelhamid2026ntsmoco,
  title     = {NT-sMoCo: Normalized-Temperature Scaled Momentum Contrastive Learning for Incomplete Knowledge-Based QA},
  author    = {Abdelhamid, Omar},
  booktitle = {Faculty of Computers and Artificial Intelligence, Benha University},
  year      = {2026},
  url       = {https://github.com/OmarAbdelhamidAly/nt-smoco-kbqa}
}`
    }
  };

  let activeBibtexKey = 'reduction-ladder';

  function openBibtexModal(key) {
    const entry = bibtexEntries[key] || bibtexEntries['reduction-ladder'];
    activeBibtexKey = key;
    if (!bibtexDialog || !bibtexCodeBlock) return;
    if (bibtexModalHeading) bibtexModalHeading.textContent = entry.title;
    bibtexCodeBlock.textContent = entry.bibtex;
    if (copyBibtexBtnText) copyBibtexBtnText.textContent = 'Copy BibTeX Entry';
    bibtexDialog.showModal();
  }

  document.querySelectorAll('.btn-cite-bibtex').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBibtexModal(btn.getAttribute('data-cite') || 'reduction-ladder');
    });
  });

  if (closeBibtexBtn) closeBibtexBtn.addEventListener('click', () => bibtexDialog?.close());
  if (closeBibtexActionBtn) closeBibtexActionBtn.addEventListener('click', () => bibtexDialog?.close());

  if (copyBibtexActionBtn) {
    copyBibtexActionBtn.addEventListener('click', () => {
      const entry = bibtexEntries[activeBibtexKey] || bibtexEntries['reduction-ladder'];
      navigator.clipboard.writeText(entry.bibtex).then(() => {
        showToast('BibTeX citation copied');
        if (copyBibtexBtnText) copyBibtexBtnText.textContent = 'Copied';
        setTimeout(() => {
          if (copyBibtexBtnText) copyBibtexBtnText.textContent = 'Copy BibTeX Entry';
        }, 1800);
      });
    });
  }

  // ==========================================
  // 9. COMMAND PALETTE DIALOG (Ctrl+K / Cmd+K)
  // ==========================================
  const paletteDialog = document.getElementById('paletteDialog');
  const cmdPaletteBtn = document.getElementById('cmdPaletteBtn');
  const paletteInput = document.getElementById('paletteInput');
  const closePaletteKey = document.getElementById('closePaletteKey');
  const paletteItems = Array.from(document.querySelectorAll('.palette-item'));

  bindLightDismiss(paletteDialog);

  function filterPalette(query) {
    const q = query.trim().toLowerCase();
    let firstVisible = null;

    paletteItems.forEach(item => {
      const text = item.querySelector('.item-name')?.textContent.toLowerCase() || '';
      if (!q || text.includes(q)) {
        item.style.display = 'flex';
        if (!firstVisible) firstVisible = item;
      } else {
        item.style.display = 'none';
        item.classList.remove('selected');
      }
    });

    paletteItems.forEach(i => i.classList.remove('selected'));
    if (firstVisible) firstVisible.classList.add('selected');
  }

  function openPalette() {
    if (!paletteDialog) return;
    if (!paletteDialog.open) paletteDialog.showModal();
    if (paletteInput) {
      paletteInput.value = '';
      filterPalette('');
      setTimeout(() => paletteInput.focus(), 20);
    }
  }

  function executePaletteAction(item) {
    const action = item.getAttribute('data-action');
    paletteDialog?.close();

    if (action === 'nav') {
      const el = document.querySelector(item.getAttribute('data-target'));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'copy') {
      const val = item.getAttribute('data-val');
      navigator.clipboard.writeText(val).then(() => showToast('Email copied to clipboard'));
    } else if (action === 'download') {
      const url = item.getAttribute('data-url');
      if (url) {
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Omar_Abdelhamid_AI_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast('Downloading Resume PDF');
      }
    } else if (action === 'external') {
      const url = item.getAttribute('data-url');
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  if (cmdPaletteBtn) cmdPaletteBtn.addEventListener('click', openPalette);
  if (closePaletteKey) closePaletteKey.addEventListener('click', () => paletteDialog?.close());

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteDialog?.open) {
        paletteDialog.close();
      } else {
        openPalette();
      }
    }
  });

  if (paletteInput) {
    paletteInput.addEventListener('input', (e) => filterPalette(e.target.value));
    paletteInput.addEventListener('keydown', (e) => {
      const visibleItems = paletteItems.filter(i => i.style.display !== 'none');
      if (!visibleItems.length) return;
      const currentIndex = visibleItems.findIndex(i => i.classList.contains('selected'));

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % visibleItems.length;
        visibleItems.forEach(i => i.classList.remove('selected'));
        visibleItems[nextIndex].classList.add('selected');
        visibleItems[nextIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        visibleItems.forEach(i => i.classList.remove('selected'));
        visibleItems[prevIndex].classList.add('selected');
        visibleItems[prevIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = visibleItems[currentIndex >= 0 ? currentIndex : 0];
        if (selected) executePaletteAction(selected);
      }
    });
  }

  paletteItems.forEach(item => {
    item.addEventListener('click', () => executePaletteAction(item));
    item.addEventListener('mouseenter', () => {
      paletteItems.forEach(i => i.classList.remove('selected'));
      item.classList.add('selected');
    });
  });

  // ==========================================
  // 10. SCROLL PROGRESS & NAVBAR SCROLLSPY
  // ==========================================
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-item[href^="#"]'));
  const observedSections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateScrollState() {
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    }

    if (observedSections.length) {
      let currentId = observedSections[0].id;
      observedSections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 130) currentId = sec.id;
      });
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
});
