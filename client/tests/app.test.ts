import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/vue'
import * as axe from 'axe-core'
import App from '@/app.vue'

describe('App.vue', () => {
  it('renders the component', () => {
    const { container } = render(App, {
      global: {
        stubs: {
          NuxtPage: true,
          NuxtRouteAnnouncer: true,
        },
      },
    })

    expect(container).toBeTruthy()
  })

  it('has no detectable accessibility violations', async () => {
    const { container } = render(App, {
      global: {
        stubs: {
          NuxtPage: true,
          NuxtRouteAnnouncer: true,
        },
      },
    })

    const results = await axe.run(container)
    expect(results.violations).toHaveLength(0)
  })
})