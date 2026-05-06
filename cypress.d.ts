/// <reference types="cypress" />

import type { MountOptions, MountReturn } from 'cypress/react'

declare global {
  namespace Cypress {
    interface Chainable {
      mount(
        component: React.ReactNode,
        options?: MountOptions
      ): Chainable<MountReturn>
    }
  }
}
