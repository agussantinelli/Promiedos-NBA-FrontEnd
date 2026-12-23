<script lang="ts">
  import { Calendar, ChevronLeft, ChevronRight } from '@lucide/svelte';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { shiftDateString } from '$lib/utils/format-game';

  interface Props {
    date: string;
    isToday?: boolean;
  }

  let { date, isToday = false }: Props = $props();

  let open = $state(false);
  let containerEl: HTMLDivElement | undefined = $state();
  let viewYear = $state(2026);
  let viewMonth = $state(0);

  const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'] as const;

  const prevDate = $derived(shiftDateString(date, -1));
  const nextDate = $derived(shiftDateString(date, 1));
  const todayIso = $derived(
    new Intl.DateTimeFormat('en-CA').format(new Date()),
  );

  const shortDateLabel = $derived.by(() => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    if (!match) {
      return date;
    }
    const utcDate = new Date(
      Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12),
    );
    return new Intl.DateTimeFormat('es-AR', {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    })
      .format(utcDate)
      .replace('.', '');
  });

  const monthLabel = $derived.by(() => {
    const utcDate = new Date(Date.UTC(viewYear, viewMonth, 15));
    const formatted = new Intl.DateTimeFormat('es-AR', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(utcDate);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  });

  const calendarDays = $derived.by(() => {
    const firstDayUtc = new Date(Date.UTC(viewYear, viewMonth, 1));
    const startOffset = (firstDayUtc.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(
      Date.UTC(viewYear, viewMonth + 1, 0),
    ).getUTCDate();

    const cells: Array<{
      key: string;
      day: number | null;
      iso: string | null;
    }> = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ key: `empty-${i}`, day: null, iso: null });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const mm = String(viewMonth + 1).padStart(2, '0');
      const dd = String(day).padStart(2, '0');
      const iso = `${viewYear}-${mm}-${dd}`;
      cells.push({ key: iso, day, iso });
    }
    return cells;
  });

  function toggleCalendar() {
    if (!open) {
      viewYear = Number(date.slice(0, 4));
      viewMonth = Number(date.slice(5, 7)) - 1;
    }
    open = !open;
  }

  function prevMonth() {
    if (viewMonth === 0) {
      viewMonth = 11;
      viewYear -= 1;
    } else {
      viewMonth -= 1;
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      viewMonth = 0;
      viewYear += 1;
    } else {
      viewMonth += 1;
    }
  }

  function selectDate(iso: string) {
    open = false;
    goto(resolve(`/?date=${iso}` as '/'));
  }

  function handleWindowClick(event: MouseEvent) {
    if (open && containerEl && !containerEl.contains(event.target as Node)) {
      open = false;
    }
  }

  function handleWindowKeydown(event: KeyboardEvent) {
    if (open && event.key === 'Escape') {
      open = false;
    }
  }
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleWindowKeydown} />

<div
  bind:this={containerEl}
  class="date-nav"
  role="group"
  aria-label="Navegación por fecha"
>
  {#if !isToday}
    <a class="date-nav__today" href={resolve('/')}>Hoy</a>
  {/if}

  <div class="date-nav__stepper">
    <a
      class="date-nav__arrow"
      href={resolve(`/?date=${prevDate}` as '/')}
      aria-label={`Ver partidos del ${prevDate}`}
    >
      <ChevronLeft size={16} aria-hidden="true" />
    </a>

    <button
      type="button"
      class="date-nav__trigger"
      aria-expanded={open}
      aria-haspopup="dialog"
      aria-label={`Elegir otra fecha (actual: ${shortDateLabel})`}
      onclick={toggleCalendar}
    >
      <Calendar size={15} aria-hidden="true" />
      <span class="tabular-nums">{isToday ? 'Hoy' : shortDateLabel}</span>
    </button>

    <a
      class="date-nav__arrow"
      href={resolve(`/?date=${nextDate}` as '/')}
      aria-label={`Ver partidos del ${nextDate}`}
    >
      <ChevronRight size={16} aria-hidden="true" />
    </a>
  </div>

  {#if open}
    <div
      class="calendar-popover"
      role="dialog"
      aria-label="Calendario de jornadas"
    >
      <div class="calendar-popover__header">
        <button
          type="button"
          class="calendar-popover__nav"
          aria-label="Mes anterior"
          onclick={prevMonth}
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <span class="calendar-popover__month">{monthLabel}</span>
        <button
          type="button"
          class="calendar-popover__nav"
          aria-label="Mes siguiente"
          onclick={nextMonth}
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div class="calendar-popover__weekdays" aria-hidden="true">
        {#each WEEKDAYS as weekday (weekday)}
          <span>{weekday}</span>
        {/each}
      </div>

      <div class="calendar-popover__grid">
        {#each calendarDays as cell (cell.key)}
          {#if cell.day === null || cell.iso === null}
            <span class="calendar-popover__empty"></span>
          {:else}
            <button
              type="button"
              class="calendar-popover__day tabular-nums"
              class:calendar-popover__day--selected={cell.iso === date}
              class:calendar-popover__day--today={cell.iso === todayIso}
              aria-label={`Ir al ${cell.iso}`}
              aria-pressed={cell.iso === date}
              onclick={() => selectDate(cell.iso!)}
            >
              {cell.day}
            </button>
          {/if}
        {/each}
      </div>

      {#if !isToday}
        <div class="calendar-popover__footer">
          <a
            class="calendar-popover__today-link"
            href={resolve('/')}
            onclick={() => (open = false)}
          >
            Ir a la jornada de hoy
          </a>
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .date-nav {
    position: relative;
    width: 100%;
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  .date-nav__today {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 var(--space-3);
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border);
    background-color: var(--color-surface);
    color: var(--color-text);
    text-decoration: none;
    font-size: 0.8125rem;
    font-weight: 600;
    flex-shrink: 0;
  }

  .date-nav__today:hover {
    background-color: var(--color-surface-hover);
    border-color: #254478;
  }

  .date-nav__stepper {
    flex: 1;
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: var(--color-surface);
    overflow: hidden;
  }

  .date-nav__arrow {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    color: var(--color-muted);
    text-decoration: none;
    flex-shrink: 0;
  }

  .date-nav__arrow:hover {
    background-color: var(--color-surface-hover);
    color: var(--color-text);
  }

  .date-nav__trigger {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    padding: 0 var(--space-3);
    min-width: 6.25rem;
    background: transparent;
    border: none;
    border-left: 1px solid var(--color-border);
    border-right: 1px solid var(--color-border);
    color: var(--color-text);
    font-size: 0.8125rem;
    font-weight: 600;
    cursor: pointer;
  }

  .date-nav__trigger:hover {
    background-color: var(--color-surface-hover);
  }

  .calendar-popover {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    z-index: 40;
    width: 100%;
    padding: var(--space-3);
    background-color: #071022;
    border: 1px solid #1e355d;
    border-radius: var(--radius-md);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  @media (min-width: 640px) {
    .date-nav {
      width: auto;
    }

    .date-nav__stepper {
      flex: 0 0 auto;
    }

    .date-nav__trigger {
      flex: 0 0 auto;
    }

    .calendar-popover {
      left: auto;
      right: 0;
      width: 17.5rem;
    }
  }

  .calendar-popover__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }

  .calendar-popover__month {
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .calendar-popover__nav {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 36px;
    min-height: 36px;
    padding: 0;
    background: transparent;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    color: var(--color-muted);
    cursor: pointer;
  }

  .calendar-popover__nav:hover {
    background-color: var(--color-surface-hover);
    color: var(--color-text);
  }

  .calendar-popover__weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--color-muted);
    text-transform: uppercase;
    padding-top: var(--space-1);
  }

  .calendar-popover__grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 0.15rem;
  }

  .calendar-popover__empty {
    height: 2rem;
  }

  .calendar-popover__day {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2rem;
    padding: 0;
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    color: var(--color-text);
    font-size: 0.8125rem;
    font-weight: 600;
    cursor: pointer;
  }

  .calendar-popover__day:hover {
    background-color: var(--color-surface-hover);
  }

  .calendar-popover__day--today {
    border-color: var(--color-highlight);
    color: var(--color-highlight);
  }

  .calendar-popover__day--selected {
    background-color: var(--color-action);
    border-color: var(--color-action);
    color: var(--color-pure-white);
  }

  .calendar-popover__footer {
    padding-top: var(--space-2);
    border-top: 1px solid var(--color-border);
    text-align: center;
  }

  .calendar-popover__today-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 36px;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--color-highlight);
    text-decoration: none;
    border-radius: var(--radius-sm);
  }

  .calendar-popover__today-link:hover {
    background-color: var(--color-surface-hover);
  }
</style>
