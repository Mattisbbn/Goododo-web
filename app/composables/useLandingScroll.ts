export function useLandingScroll(beforeScroll?: () => void) {
  let activeScroll: AbortController | undefined

  function animateScrollTo(target: HTMLElement) {
    activeScroll?.abort()

    const start = window.scrollY
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const duration = reducedMotion.matches ? 200 : 480

    const scroll = new AbortController()
    activeScroll = scroll
    const cancel = () => scroll.abort()
    for (const event of ['wheel', 'pointerdown', 'keydown']) {
      window.addEventListener(event, cancel, {
        passive: true,
        signal: scroll.signal,
      })
    }

    let startedAt: number | undefined
    function step(now: number) {
      if (scroll.signal.aborted) return

      startedAt ??= now
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = progress * progress * (3 - 2 * progress)
      const destination = window.scrollY + target.getBoundingClientRect().top
      window.scrollTo({
        top: start + (destination - start) * eased,
        behavior: 'instant',
      })

      if (progress < 1) {
        window.requestAnimationFrame(step)
      } else {
        scroll.abort()
      }
    }
    window.requestAnimationFrame(step)
  }

  onBeforeUnmount(() => activeScroll?.abort())

  async function scrollToSection(event: MouseEvent, section: string) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = document.querySelector<HTMLElement>(
      `[data-landing-section="${section}"]`,
    )
    if (!target) return

    event.preventDefault()
    beforeScroll?.()
    await nextTick()

    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        '',
        window.location.pathname + window.location.search,
      )
    }

    target.focus({ preventScroll: true })
    animateScrollTo(target)
  }

  return scrollToSection
}
