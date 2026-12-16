import {describe, it, expect} from 'vitest'
import {calculerFacture} from '../src/facture.js'

describe('calculerFacture', () => {
    const articles = [
        {prix: 20, quantite: 2},
        {prix: 15, quantite: 1},
    ]

    it('calcule la facture sans option', () => {
        expect(calculerFacture(articles)).toEqual({
            sousTotal: 55, apresRemise: 55, frais: 0, total: 55,
        })
    })

    it('applique MOINS5 et garde la livraison gratuite à 50 €', () => {
        expect(calculerFacture(articles, {code: 'MOINS5'})).toEqual({
            sousTotal: 55, apresRemise: 50, frais: 0, total: 50,
        })
    })

    it('calcule les frais sur le montant après remise avec BIENVENUE10', () => {
        expect(calculerFacture(articles, {code: 'BIENVENUE10'})).toEqual({
            sousTotal: 55, apresRemise: 49.5, frais: 4.9, total: 54.4,
        })
    })

    it('ajoute les frais de livraison express', () => {
        expect(calculerFacture(articles, {express: true})).toEqual({
            sousTotal: 55, apresRemise: 55, frais: 9.9, total: 64.9,
        })
    })

    it('facture seulement les frais de livraison pour un panier vide', () => {
        expect(calculerFacture([])).toEqual({
            sousTotal: 0, apresRemise: 0, frais: 4.9, total: 4.9,
        })
    })

    it('arrondit chaque montant à 2 décimales', () => {
        const panier = [{prix: 19.99, quantite: 1}]
        expect(calculerFacture(panier, {code: 'BIENVENUE10'})).toEqual({
            sousTotal: 19.99, apresRemise: 17.99, frais: 4.9, total: 22.89,
        })
    })

    it('lève une erreur pour un code promo inconnu', () => {
        expect(() => calculerFacture(articles, {code: 'FAUX'}))
            .toThrow('Code promo invalide')
    })
})