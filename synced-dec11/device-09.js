/* Keep flat-review frames visually clean; the board footer opens marking mode when needed. */
if (new URLSearchParams(location.search).has('embedded')) {
  air2Document.body.classList.add('review-embedded');
}

