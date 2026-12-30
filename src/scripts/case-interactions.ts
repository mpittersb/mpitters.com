/** Interactive pieces of the case studies: option panels (roles, sample posts), logic rule, component approval and page builder. */

// Option panels: show the panel of the chosen option (role rules, sample posts).
for (const root of document.querySelectorAll<HTMLElement>('[data-options]')) {
  const panels = root.querySelectorAll<HTMLElement>('[data-option-panel]');
  const show = () => {
    const value = root.querySelector<HTMLInputElement>('input:checked')?.value;
    panels.forEach((p) => (p.hidden = p.dataset.optionPanel !== value));
  };
  root.addEventListener('change', show);
  show();
}

// Logic rule: rewrite the parts of the sentence.
for (const root of document.querySelectorAll<HTMLElement>('[data-logic]')) {
  const { logicSources, logicActions } = JSON.parse(root.dataset.logic!) as {
    logicSources: { subject: string; operator: string; value: string }[];
    logicActions: { result: string }[];
  };
  const picked = (name: string) => Number(root.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? 0);
  const update = () => {
    const parts: Record<string, string> = { ...logicSources[picked('logic-source')], ...logicActions[picked('logic-action')] };
    root.querySelectorAll<HTMLElement>('[data-part]').forEach((el) => (el.textContent = parts[el.dataset.part!]));
  };
  root.addEventListener('change', update);
  update();
}

// Component approval: count the checks.
for (const root of document.querySelectorAll<HTMLElement>('[data-approval]')) {
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const update = () => {
    const done = boxes.filter((b) => b.checked).length;
    const ready = done === boxes.length;
    status.toggleAttribute('data-ready', ready);
    status.textContent = ready ? 'Ready to build. Both teams signed off.' : `Not ready. ${done} of ${boxes.length} checks.`;
  };
  root.addEventListener('change', update);
  update();
}

// Page builder: show the chosen blocks.
for (const root of document.querySelectorAll<HTMLElement>('[data-page-builder]')) {
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  const status = root.querySelector<HTMLElement>('[data-page-status]')!;
  const update = () => {
    root.querySelectorAll<HTMLElement>('[data-page-block]').forEach((b) => (b.hidden = !boxes[Number(b.dataset.pageBlock)].checked));
    const n = boxes.filter((b) => b.checked).length;
    status.textContent = `${n} ${n === 1 ? 'block' : 'blocks'}. 0 developers.`;
  };
  root.addEventListener('change', update);
  update();
}

export {};
