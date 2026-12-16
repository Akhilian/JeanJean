import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AdresseEtDetails from '~/components/AdresseEtDetails.vue'
import BoutonReservation from '~/components/BoutonReservation.vue'
import DescriptionBistrot from '~/components/DescriptionBistrot.vue'
import MenuBistrot from '~/components/MenuBistrot.vue'
import TitreInfosPratiques from '~/components/TitreInfosPratiques.vue'
import DetailsInfosPratiques from '~/components/DetailsInfosPratiques.vue'

const global = { components: { TitreInfosPratiques, DetailsInfosPratiques } }

describe('page d’accueil', () => {
  it('envoie le bouton du menu vers la page /menu du site', () => {
    const wrapper = mount(MenuBistrot, { global: { stubs: { NuxtLink: RouterLinkStub } } })
    expect(wrapper.getComponent(RouterLinkStub).props('to')).toBe('/menu')
  })

  it('renvoie vers la réservation Zenchef', () => {
    const link = mount(BoutonReservation).get('a')
    expect(link.attributes('href')).toContain('bookings.zenchef.com')
    expect(link.text()).toBe('Réserver')
  })

  it('garde le bouton Réserver fixé en bas sur grand écran quand on le demande', () => {
    expect(mount(BoutonReservation).classes()).toContain('md:relative')
    expect(mount(BoutonReservation, { props: { toujoursVisible: true } }).classes()).not.toContain('md:relative')
  })

  it('affiche l’adresse, et un téléphone et un e-mail cliquables', () => {
    const wrapper = mount(AdresseEtDetails, { global })
    expect(wrapper.text()).toContain('37 Avenue Du Capitaine Glarner')
    expect(wrapper.find('a[href="tel:+33182022683"]').exists()).toBe(true)
    expect(wrapper.find('a[href="mailto:contact@jeanjeanrestaurant.fr"]').exists()).toBe(true)
  })

  it('a un seul titre h1', () => {
    expect(mount(DescriptionBistrot).findAll('h1')).toHaveLength(1)
  })
})
