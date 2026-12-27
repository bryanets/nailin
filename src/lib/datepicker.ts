const MONTHS_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

const MONTHS_SHORT_ES = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

const WEEKDAYS_ES = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function toIso(year: number, month: number, day: number): string {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function parseIso(iso: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (month < 0 || month > 11 || day < 1 || day > 31) return null;
  return { year, month, day };
}

function formatDisplay(iso: string): string {
  const parsed = parseIso(iso);
  if (!parsed) return '';
  return `${pad(parsed.day)} ${MONTHS_SHORT_ES[parsed.month]} ${parsed.year}`;
}

export function initGlassDatePickers(root: ParentNode = document): void {
  const inputs = root.querySelectorAll<HTMLInputElement>('input[data-datepicker]');
  let activePopover: HTMLElement | null = null;
  let activeTrigger: HTMLButtonElement | null = null;

  const closeActive = () => {
    if (activePopover) {
      activePopover.remove();
      activePopover = null;
    }
    if (activeTrigger) {
      activeTrigger.setAttribute('aria-expanded', 'false');
      activeTrigger = null;
    }
  };

  document.addEventListener('click', (event) => {
    if (!activePopover) return;
    const target = event.target as Node | null;
    if (!target) return;
    if (!activePopover.contains(target) && !activeTrigger?.contains(target)) {
      closeActive();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeActive();
  });

  window.addEventListener('resize', closeActive);

  inputs.forEach((input) => {
    if (input.dataset.dpReady === '1') return;
    input.dataset.dpReady = '1';

    const placeholder = input.dataset.dpPlaceholder ?? 'Seleccionar fecha';
    const isRequired = input.required;
    const originalClass = input.className;

    const wrapper = document.createElement('div');
    wrapper.className = 'relative w-full';
    input.parentNode?.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    // Keep native input hidden in DOM for form submission & required validation
    input.className = 'sr-only';
    input.tabIndex = -1;
    input.setAttribute('aria-hidden', 'true');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.className = `${originalClass} flex items-center justify-between gap-2 text-left cursor-pointer`;

    const labelSpan = document.createElement('span');
    labelSpan.className = 'truncate';

    const iconWrap = document.createElement('span');
    iconWrap.className = 'text-sage-700 shrink-0';
    iconWrap.innerHTML = `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`;

    trigger.appendChild(labelSpan);
    trigger.appendChild(iconWrap);
    wrapper.appendChild(trigger);

    const syncLabel = () => {
      if (input.value) {
        labelSpan.textContent = formatDisplay(input.value);
        labelSpan.className = 'truncate text-ink font-medium';
      } else {
        labelSpan.textContent = placeholder;
        labelSpan.className = 'truncate text-muted/70';
      }
    };

    syncLabel();
    input.addEventListener('change', syncLabel);
    input.addEventListener('datepicker:sync', syncLabel);
    input.form?.addEventListener('reset', () => {
      window.setTimeout(syncLabel, 0);
    });

    const openCalendar = () => {
      if (activeTrigger === trigger) {
        closeActive();
        return;
      }
      closeActive();

      const now = new Date();
      const todayStr = toIso(now.getFullYear(), now.getMonth(), now.getDate());
      const parsed = parseIso(input.value);
      let viewYear = parsed ? parsed.year : now.getFullYear();
      let viewMonth = parsed ? parsed.month : now.getMonth();

      const popover = document.createElement('div');
      popover.setAttribute('role', 'dialog');
      popover.className = 'dp-popover fixed z-[70] w-[292px] rounded-3xl p-4 select-none';

      const positionPopover = () => {
        const rect = trigger.getBoundingClientRect();
        const popHeight = popover.offsetHeight || 340;
        const popWidth = 292;
        const margin = 10;

        let top = rect.bottom + 8;
        if (top + popHeight > window.innerHeight - margin && rect.top - popHeight - 8 > margin) {
          top = rect.top - popHeight - 8;
        }

        let left = rect.left;
        if (left + popWidth > window.innerWidth - margin) {
          left = window.innerWidth - popWidth - margin;
        }
        if (left < margin) left = margin;

        popover.style.top = `${Math.round(top)}px`;
        popover.style.left = `${Math.round(left)}px`;
      };

      const commitValue = (iso: string) => {
        input.value = iso;
        syncLabel();
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        closeActive();
      };

      const render = () => {
        const firstDay = new Date(viewYear, viewMonth, 1);
        const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const daysInPrev = new Date(viewYear, viewMonth, 0).getDate();

        const cells: { day: number; monthOffset: number; iso: string }[] = [];
        for (let i = startOffset - 1; i >= 0; i -= 1) {
          const d = daysInPrev - i;
          const prevDate = new Date(viewYear, viewMonth - 1, d);
          cells.push({
            day: d,
            monthOffset: -1,
            iso: toIso(prevDate.getFullYear(), prevDate.getMonth(), prevDate.getDate()),
          });
        }
        for (let d = 1; d <= daysInMonth; d += 1) {
          cells.push({ day: d, monthOffset: 0, iso: toIso(viewYear, viewMonth, d) });
        }
        while (cells.length % 7 !== 0 || cells.length < 35) {
          const d = cells.length - startOffset - daysInMonth + 1;
          const nextDate = new Date(viewYear, viewMonth + 1, d);
          cells.push({
            day: d,
            monthOffset: 1,
            iso: toIso(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate()),
          });
        }

        popover.innerHTML = `
          <div class="flex items-center justify-between mb-3">
            <button
              type="button"
              data-dp-nav="-1"
              aria-label="Mes anterior"
              class="w-8 h-8 rounded-full hover:bg-sage-100/80 text-sage-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <div class="font-serif text-lg font-semibold text-ink tracking-wide">
              ${MONTHS_ES[viewMonth]} ${viewYear}
            </div>
            <button
              type="button"
              data-dp-nav="1"
              aria-label="Mes siguiente"
              class="w-8 h-8 rounded-full hover:bg-sage-100/80 text-sage-800 flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>

          <div class="grid grid-cols-7 gap-1 mb-1.5">
            ${WEEKDAYS_ES.map(
              (wd) =>
                `<span class="text-center text-[10px] uppercase tracking-wider font-semibold text-muted py-1">${wd}</span>`,
            ).join('')}
          </div>

          <div class="grid grid-cols-7 gap-1">
            ${cells
              .map((cell) => {
                const isSelected = input.value === cell.iso;
                const isToday = todayStr === cell.iso;
                const isOutside = cell.monthOffset !== 0;

                let cls =
                  'h-9 w-full rounded-xl text-xs font-medium flex items-center justify-center transition-all cursor-pointer ';
                if (isSelected) {
                  cls += 'bg-sage-600 text-cream-50 font-semibold shadow-sm';
                } else if (isOutside) {
                  cls += 'text-muted/45 hover:bg-cream-200/60';
                } else if (isToday) {
                  cls +=
                    'bg-sage-50/90 text-sage-900 font-semibold ring-1 ring-sage-400 hover:bg-sage-100/90';
                } else {
                  cls += 'text-ink hover:bg-sage-100/80 hover:text-sage-900';
                }

                return `<button type="button" data-dp-date="${cell.iso}" class="${cls}">${cell.day}</button>`;
              })
              .join('')}
          </div>

          <div class="flex items-center justify-between mt-3 pt-3 border-t border-sand/70">
            <button
              type="button"
              data-dp-today
              class="rounded-full bg-sage-100/90 hover:bg-sage-200/90 text-sage-800 text-xs font-semibold px-3.5 py-1.5 transition-colors cursor-pointer"
            >
              Hoy
            </button>
            ${
              !isRequired
                ? `<button type="button" data-dp-clear class="text-xs font-medium text-muted hover:text-terracotta-500 px-2 py-1 transition-colors cursor-pointer">Limpiar</button>`
                : `<span class="text-[10px] text-muted">Elige una fecha</span>`
            }
          </div>
        `;
      };

      popover.addEventListener('click', (event) => {
        event.stopPropagation();
        const target = event.target as HTMLElement | null;
        if (!target) return;

        const navBtn = target.closest<HTMLButtonElement>('[data-dp-nav]');
        if (navBtn) {
          const delta = Number(navBtn.dataset.dpNav);
          viewMonth += delta;
          if (viewMonth < 0) {
            viewMonth = 11;
            viewYear -= 1;
          } else if (viewMonth > 11) {
            viewMonth = 0;
            viewYear += 1;
          }
          render();
          positionPopover();
          return;
        }

        const dateBtn = target.closest<HTMLButtonElement>('[data-dp-date]');
        if (dateBtn?.dataset.dpDate) {
          commitValue(dateBtn.dataset.dpDate);
          return;
        }

        if (target.closest('[data-dp-today]')) {
          commitValue(todayStr);
          return;
        }

        if (target.closest('[data-dp-clear]')) {
          commitValue('');
        }
      });

      render();
      document.body.appendChild(popover);
      positionPopover();

      activePopover = popover;
      activeTrigger = trigger;
      trigger.setAttribute('aria-expanded', 'true');
    };

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      openCalendar();
    });
  });
}
