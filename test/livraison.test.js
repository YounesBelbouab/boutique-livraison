import {describe, it, expect} from 'vitest'
import {calculerFrais, calculerFraisRetrait} from '../src/livraison.js'

describe('calculerFrais', () => {
    it('fait payer 4,90 € de livraison pour un panier de 49,99 €', () => {
        expect(calculerFrais(49.99)).toBe(4.9)
    })
})

describe('calculerFraisRetrait', () => {
    it('retourne 0 car le retrait est gratuit', () => {
        expect(calculerFraisRetrait()).toBe(0)
    })
})