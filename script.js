const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

function syncThemeIcon() {
  const isDark = root.getAttribute('data-theme') === 'dark';
  themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

syncThemeIcon();

themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  syncThemeIcon();
});

const BIBTEX = {
  clipstral2026: '@misc{clipstral2026,\n  title         = {Clipstral: Image, Video, and Multilingual Text Embedder},\n  author        = {Tomasini, Umberto and Baldassarre, Federico and Menneer, Rupert and Futeral, Matthieu and\n                   Somerville Roberts, Josselin and Andr{\\\'e}, Matthieu and Thimonier, Hugo and Cha, Sean and\n                   Tep, Kilian and Gottlob, Emmanuel and Hodan, Tomas and Vaze, Sagar and others},\n  year          = {2026},\n  eprint        = {2611.40240},\n  archivePrefix = {arXiv},\n  primaryClass  = {cs.CV},\n  url           = {https://arxiv.org/abs/2611.40240}\n}',
  tomasini2024sparse: '@inproceedings{tomasini2024sparse,\n  title     = {How Deep Networks Learn Sparse and Hierarchical Data: the Sparse Random Hierarchy Model},\n  author    = {Tomasini, Umberto Maria and Wyart, Matthieu},\n  booktitle = {Proceedings of the 41st International Conference on Machine Learning (ICML)},\n  year      = {2024}\n}',
  cagnetta2024rhm: '@article{cagnetta2024rhm,\n  title   = {How Deep Neural Networks Learn Compositional Data: The Random Hierarchy Model},\n  author  = {Cagnetta, Francesco and Petrini, Leonardo and Tomasini, Umberto Maria and Favero, Alessandro and Wyart, Matthieu},\n  journal = {Physical Review X},\n  volume  = {14},\n  number  = {3},\n  pages   = {031001},\n  year    = {2024}\n}',
  tomasini2023spatial: '@article{tomasini2023spatial,\n  title   = {How deep convolutional neural networks lose spatial information with training},\n  author  = {Tomasini, Umberto Maria and Petrini, Leonardo and Cagnetta, Francesco and Wyart, Matthieu},\n  journal = {Machine Learning: Science and Technology},\n  volume  = {4},\n  number  = {4},\n  pages   = {045026},\n  year    = {2023}\n}',
  tomasini2022spectral: '@inproceedings{tomasini2022spectral,\n  title     = {Failure and success of the spectral bias prediction for Laplace Kernel Ridge Regression: the case of low-dimensional data},\n  author    = {Tomasini, Umberto Maria and Sclocchi, Antonio and Wyart, Matthieu},\n  booktitle = {Proceedings of the 39th International Conference on Machine Learning (ICML)},\n  year      = {2022}\n}',
  tomasini2021response: '@article{tomasini2021response,\n  title   = {Predictors and predictands of linear response in spatially extended systems},\n  author  = {Tomasini, Umberto Maria and Lucarini, Valerio},\n  journal = {The European Physical Journal Special Topics},\n  volume  = {230},\n  pages   = {2813--2831},\n  year    = {2021}\n}'
};

const modal = document.getElementById('cite-modal');
const citeText = document.getElementById('cite-text');
const copyBtn = document.getElementById('copy-cite');

document.querySelectorAll('.cite-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-cite');
    citeText.textContent = BIBTEX[key] || '';
    copyBtn.textContent = 'Copy BibTeX';
    modal.hidden = false;
  });
});

modal.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', () => { modal.hidden = true; });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
});

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citeText.textContent);
    copyBtn.textContent = 'Copied!';
  } catch {
    copyBtn.textContent = 'Select & copy above';
  }
});
