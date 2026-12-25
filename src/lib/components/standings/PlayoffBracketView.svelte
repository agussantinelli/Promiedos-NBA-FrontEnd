<script lang="ts">
  import PlayoffMatchupCard from '$lib/components/standings/PlayoffMatchupCard.svelte';
  import type { PlayoffBracketDto } from '$lib/types/standing';

  interface Props {
    bracket: PlayoffBracketDto;
  }

  let { bracket }: Props = $props();
  let mobileBracketConf = $state<'West' | 'East'>('West');

  const activeMobileConf = $derived(
    mobileBracketConf === 'West' ? bracket.west : bracket.east,
  );
</script>

<div class="playoffs-shell">
  <div class="playoffs-banner">
    <span
      class="playoffs-banner__badge"
      class:playoffs-banner__badge--active={bracket.mode === 'ACTIVE'}
    >
      {bracket.mode === 'ACTIVE'
        ? 'Modo Playoffs Activo'
        : 'Proyección Temporal'}
    </span>
    <span class="playoffs-banner__text">
      {bracket.mode === 'ACTIVE'
        ? 'Fase regular finalizada (82 partidos). Cuadro oficial de Play-In y Playoffs en curso.'
        : `Cruces proyectados con hasta ${bracket.maxGamesPlayed} de 82 partidos disputados. La fase regular finaliza el ${bracket.regularSeasonEndLabel}, dando inicio al Play-In y los Playoffs.`}
    </span>
  </div>

  <div class="playin-grid">
    {#each [{ title: 'Play-In - Conferencia Oeste', conf: bracket.west }, { title: 'Play-In - Conferencia Este', conf: bracket.east }] as group (group.title)}
      <section class="bracket-panel" aria-label={group.title}>
        <h2 class="bracket-panel__title">{group.title}</h2>
        <div class="playin-tree">
          <div class="playin-col">
            {#each group.conf.playInMatchups.slice(0, 2) as m (m.id)}
              <PlayoffMatchupCard matchup={m} label={m.label} />
            {/each}
          </div>

          {#if group.conf.playInMatchups[2]}
            {@const decider = group.conf.playInMatchups[2]}
            <div class="playin-col playin-col--center">
              <PlayoffMatchupCard matchup={decider} label={decider.label} accent={true} />
            </div>
          {/if}
        </div>
      </section>
    {/each}
  </div>

  <section class="tree-shell" aria-label="Cuadro de Playoffs NBA">
    <div class="tree-bracket">
      <div class="tree-col">
        <h3 class="tree-col__title">Oeste - 1.ª Ronda</h3>
        <div class="tree-slots">
          {#each bracket.west.firstRound as m (m.id)}
            <div class="tree-node tree-node--right">
              <PlayoffMatchupCard matchup={m} compact={true} />
            </div>
          {/each}
        </div>
      </div>

      <div class="tree-col">
        <h3 class="tree-col__title">Semis Oeste</h3>
        <div class="tree-slots">
          {#each bracket.west.conferenceSemis as m (m.id)}
            <div class="tree-node tree-node--both">
              <PlayoffMatchupCard matchup={m} compact={true} showRecord={false} />
            </div>
          {/each}
        </div>
      </div>

      <div class="tree-col">
        <h3 class="tree-col__title">Final Oeste</h3>
        <div class="tree-slots">
          <div class="tree-node tree-node--both">
            <PlayoffMatchupCard
              matchup={bracket.west.conferenceFinals}
              accent={true}
              compact={true}
              showRecord={false}
            />
          </div>
        </div>
      </div>

      <div class="tree-col">
        <h3 class="tree-col__title">Finales NBA</h3>
        <div class="tree-slots">
          <PlayoffMatchupCard
            matchup={bracket.finals}
            finals={true}
            compact={true}
            showRecord={false}
          />
        </div>
      </div>

      <div class="tree-col">
        <h3 class="tree-col__title">Final Este</h3>
        <div class="tree-slots">
          <div class="tree-node tree-node--both">
            <PlayoffMatchupCard
              matchup={bracket.east.conferenceFinals}
              accent={true}
              compact={true}
              showRecord={false}
            />
          </div>
        </div>
      </div>

      <div class="tree-col">
        <h3 class="tree-col__title">Semis Este</h3>
        <div class="tree-slots">
          {#each bracket.east.conferenceSemis as m (m.id)}
            <div class="tree-node tree-node--both">
              <PlayoffMatchupCard matchup={m} compact={true} showRecord={false} />
            </div>
          {/each}
        </div>
      </div>

      <div class="tree-col">
        <h3 class="tree-col__title">Este - 1.ª Ronda</h3>
        <div class="tree-slots">
          {#each bracket.east.firstRound as m (m.id)}
            <div class="tree-node tree-node--left">
              <PlayoffMatchupCard matchup={m} compact={true} />
            </div>
          {/each}
        </div>
      </div>
    </div>
  </section>

  <div class="mobile-bracket">
    <div
      class="segmented segmented--two"
      role="tablist"
      aria-label="Conferencia del cuadro"
    >
      <button
        type="button"
        role="tab"
        class="segmented__btn"
        class:segmented__btn--active={mobileBracketConf === 'West'}
        aria-selected={mobileBracketConf === 'West'}
        onclick={() => (mobileBracketConf = 'West')}
      >
        Conferencia Oeste
      </button>
      <button
        type="button"
        role="tab"
        class="segmented__btn"
        class:segmented__btn--active={mobileBracketConf === 'East'}
        aria-selected={mobileBracketConf === 'East'}
        onclick={() => (mobileBracketConf = 'East')}
      >
        Conferencia Este
      </button>
    </div>

    <section
      class="bracket-panel"
      aria-label={`Play-In - Conferencia ${mobileBracketConf === 'West' ? 'Oeste' : 'Este'}`}
    >
      <h2 class="bracket-panel__title">
        Play-In - Conferencia {mobileBracketConf === 'West' ? 'Oeste' : 'Este'}
      </h2>
      <div class="mobile-playin-list">
        {#each activeMobileConf.playInMatchups as m, idx (m.id)}
          <PlayoffMatchupCard matchup={m} label={m.label} accent={idx === 2} />
        {/each}
      </div>
    </section>

    <section
      class="bracket-panel"
      aria-label={`Playoffs - Conferencia ${mobileBracketConf === 'West' ? 'Oeste' : 'Este'}`}
    >
      <h2 class="bracket-panel__title">
        Cuadro Conferencia {mobileBracketConf === 'West' ? 'Oeste' : 'Este'}
      </h2>
      <div class="mobile-conf-tree">
        <div class="tree-col">
          <h3 class="tree-col__title">1.ª Ronda</h3>
          <div class="tree-slots">
            {#each activeMobileConf.firstRound as m (m.id)}
              <PlayoffMatchupCard matchup={m} compact={true} showRecord={false} />
            {/each}
          </div>
        </div>

        <div class="tree-col">
          <h3 class="tree-col__title">Semis</h3>
          <div class="tree-slots">
            {#each activeMobileConf.conferenceSemis as m (m.id)}
              <PlayoffMatchupCard matchup={m} compact={true} showRecord={false} />
            {/each}
          </div>
        </div>

        <div class="tree-col">
          <h3 class="tree-col__title">Final Conf.</h3>
          <div class="tree-slots">
            <PlayoffMatchupCard
              matchup={activeMobileConf.conferenceFinals}
              accent={true}
              compact={true}
              showRecord={false}
            />
          </div>
        </div>
      </div>
    </section>

    <section class="bracket-panel bracket-panel--finals" aria-label="Finales NBA">
      <h2 class="bracket-panel__title">Finales NBA</h2>
      <PlayoffMatchupCard
        matchup={bracket.finals}
        finals={true}
        showRecord={false}
      />
    </section>
  </div>
</div>

<style>
  .playoffs-shell {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .playoffs-banner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
  }

  .playoffs-banner__badge {
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    background-color: rgba(37, 99, 235, 0.2);
    color: #93c5fd;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .playoffs-banner__badge--active {
    background-color: rgba(245, 158, 11, 0.22);
    color: var(--color-highlight);
  }

  .playoffs-banner__text {
    font-size: 0.84rem;
    color: var(--color-text);
  }

  .playin-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--space-4);
  }

  .playin-tree {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-3);
    align-items: center;
  }

  .playin-col {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .tree-shell {
    overflow-x: auto;
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
  }

  .tree-bracket {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 0.5rem;
    width: 100%;
    align-items: stretch;
  }

  .tree-col {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    min-width: 0;
  }

  .tree-col__title {
    margin: 0;
    text-align: center;
    font-size: 0.65rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--color-highlight);
    white-space: nowrap;
  }

  .tree-slots {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    gap: 0.45rem;
  }

  .tree-node {
    position: relative;
    min-width: 0;
  }

  .tree-node--right::after,
  .tree-node--both::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -0.5rem;
    width: 0.5rem;
    height: 1px;
    background-color: rgba(148, 163, 184, 0.4);
  }

  .tree-node--left::before,
  .tree-node--both::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -0.5rem;
    width: 0.5rem;
    height: 1px;
    background-color: rgba(148, 163, 184, 0.4);
  }

  .mobile-bracket {
    display: none;
  }

  .mobile-playin-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .mobile-conf-tree {
    display: grid;
    grid-template-columns: 1.15fr 0.95fr 0.9fr;
    gap: 0.45rem;
    align-items: stretch;
  }

  .segmented {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
    overflow: hidden;
  }

  .segmented__btn {
    min-height: 40px;
    border: 0;
    background: transparent;
    color: var(--color-muted);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
  }

  .segmented__btn--active {
    background-color: var(--color-surface-elevated);
    color: var(--color-highlight);
  }

  .bracket-panel {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background-color: var(--color-surface);
  }

  .bracket-panel--finals {
    border-color: rgba(245, 158, 11, 0.55);
    background: linear-gradient(
      145deg,
      rgba(245, 158, 11, 0.1),
      rgba(6, 14, 29, 0.75)
    );
  }

  .bracket-panel__title {
    margin: 0;
    font-size: 0.92rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-highlight);
  }

  @media (max-width: 960px) {
    .playin-grid,
    .tree-shell {
      display: none;
    }

    .mobile-bracket {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
  }
</style>
