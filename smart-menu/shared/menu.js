// The whole menu, once. The page, the AI waiter and the kitchen view all read
// this file, so the waiter can never offer a dish or a price that isn't here.
// The restaurant is made up. Prices are in Albanian lek.

import { more } from './menu-more.js'

export const LANGS = ['sq', 'en', 'it', 'tr', 'de', 'fr']
export const ALLERGENS = ['gluten', 'milk', 'egg', 'fish', 'sulphites']
export const DIETS = ['vegetarian', 'vegan']

export const sections = [
  { id: 'starters', sq: 'Për fillim', en: 'To start', it: 'Per iniziare', tr: 'Başlangıç', de: 'Vorspeisen', fr: 'Entrées' },
  { id: 'mains', sq: 'Gatimet', en: 'Mains', it: 'Piatti', tr: 'Ana yemek', de: 'Hauptgerichte', fr: 'Plats' },
  { id: 'sweets', sq: 'Ëmbëlsira', en: 'Sweets', it: 'Dolci', tr: 'Tatlılar', de: 'Süßes', fr: 'Desserts' },
  { id: 'drinks', sq: 'Pije', en: 'Drinks', it: 'Bevande', tr: 'İçecekler', de: 'Getränke', fr: 'Boissons' },
]

// Dishes with a picture in public/dishes/<id>.webp. The rest are set as text.
const PHOTOS = ['tave-kosi', 'speca-gjize', 'byrek', 'fergese', 'sallate-fshati', 'qofte', 'japrak']

const names = (id, sq, en, i) => ({ sq: sq[i], en: en[i], ...Object.fromEntries(LANGS.slice(2).map(l => [l, more[id][l][i]])) })
const facts = ([protein, carbs, fat, alcohol = 0]) => ({ kcal: Math.round((protein * 4 + carbs * 4 + fat * 9 + alcohol * 7) / 10) * 10, protein, carbs, fat })

const d = (id, section, price, allergens, diet, sq, en, extra = {}) => ({
  id, section, price, allergens, diet,
  name: names(id, sq, en, 0),
  text: names(id, sq, en, 1),
  facts: facts(more[id].has),
  photo: PHOTOS.includes(id),
  ...extra,
})

export const dishes = [
  d('speca-gjize', 'starters', 450, ['milk'], 'vegetarian',
    ['Speca me gjizë', 'Speca të pjekur në zjarr, gjizë e kripur, vaj ulliri.'],
    ['Peppers with gjizë', 'Fire-roasted peppers, salted curd cheese, olive oil.'], { weight: 'light' }),
  d('byrek', 'starters', 350, ['gluten', 'milk', 'egg'], 'vegetarian',
    ['Byrek me spinaq', 'Petë të hapura me dorë, spinaq, djathë i bardhë.'],
    ['Spinach byrek', 'Hand-rolled pastry, spinach, white cheese.'], { weight: 'medium' }),
  d('fergese', 'starters', 550, ['milk'], 'vegetarian',
    ['Fërgesë Tirane', 'Speca, domate dhe gjizë, të shkrira ngadalë në tavë.'],
    ['Tirana fërgesë', 'Peppers, tomato and curd cheese, melted slowly in the pan.'], { weight: 'medium' }),
  d('sallate-fshati', 'starters', 400, ['milk'], 'vegetarian',
    ['Sallatë fshati', 'Domate, kastravec, qepë e kuqe, ullinj, djathë i bardhë.'],
    ['Village salad', 'Tomato, cucumber, red onion, olives, white cheese.'], { weight: 'light' }),
  d('turshi', 'starters', 250, [], 'vegan',
    ['Turshi shtëpie', 'Lakër, karota, speca dhe kastravecë, të zëna vetë.'],
    ['House pickles', 'Cabbage, carrot, peppers and cucumbers, pickled here.'], { weight: 'light' }),

  d('tave-kosi', 'mains', 1100, ['milk', 'egg', 'gluten'], 'none',
    ['Tavë kosi', 'Mish qengji dhe oriz nën kos të pjekur me vezë.'],
    ['Tavë kosi', 'Lamb and rice under baked yoghurt and egg.'], { weight: 'hearty' }),
  d('qofte', 'mains', 750, ['gluten', 'egg'], 'none',
    ['Qofte zgare', 'Viç dhe qengj, mendër, qepë e pjekur.'],
    ['Grilled qofte', 'Veal and lamb, mint, charred onion.'], { weight: 'hearty' }),
  d('trofte', 'mains', 1250, ['fish'], 'none',
    ['Troftë në zgarë', 'Troftë e plotë, limon, majdanoz, vaj ulliri.'],
    ['Grilled trout', 'Whole trout, lemon, parsley, olive oil.'], { weight: 'light' }),
  d('jufka', 'mains', 850, ['gluten', 'egg', 'milk'], 'none',
    ['Jufka me pulë', 'Jufka shtëpie të ziera në lëngun e pulës, gjalpë.'],
    ['Jufka with chicken', 'Homemade egg noodles cooked in chicken broth, butter.'], { weight: 'hearty' }),
  d('japrak', 'mains', 650, [], 'vegan',
    ['Japrakë', 'Gjethe hardhie me oriz, kopër, mendër dhe limon.'],
    ['Japrakë', 'Vine leaves filled with rice, dill, mint and lemon.'], { weight: 'light' }),
  d('fasule', 'mains', 500, [], 'vegan',
    ['Fasule pllaqi', 'Fasule të bardha të pjekura me qepë dhe domate.'],
    ['Baked beans pllaqi', 'White beans baked with onion and tomato.'], { weight: 'hearty' }),

  d('trilece', 'sweets', 400, ['milk', 'egg', 'gluten'], 'vegetarian',
    ['Trileçe', 'Pandispanjë e lagur me tri qumështra, karamel.'],
    ['Trileçe', 'Sponge soaked in three milks, caramel.'], { weight: 'medium' }),
  d('ballokume', 'sweets', 300, ['milk', 'egg'], 'vegetarian',
    ['Ballokume', 'Biskota Elbasani me miell misri dhe gjalpë.'],
    ['Ballokume', 'Elbasan cookies of corn flour and butter.'], { weight: 'light' }),
  d('oshaf', 'sweets', 350, ['milk'], 'vegetarian',
    ['Oshaf me fiq', 'Fiq të thatë në krem qumështi deleje, kanellë.'],
    ['Fig oshaf', 'Dried figs in sheep’s milk custard, cinnamon.'], { weight: 'medium' }),

  d('dhalle', 'drinks', 150, ['milk'], 'vegetarian',
    ['Dhallë', 'E ftohtë, me pak kripë.'], ['Dhallë', 'Cold salted yoghurt drink.']),
  d('komposto', 'drinks', 200, [], 'vegan',
    ['Komposto ftoi', 'Ftua, limon, pa alkool.'], ['Quince komposto', 'Quince and lemon, no alcohol.']),
  d('caj-mali', 'drinks', 150, [], 'vegan',
    ['Çaj mali', 'I mbledhur në Dajt.'], ['Mountain tea', 'Picked on Mount Dajt.']),
  d('kallmet', 'drinks', 450, ['sulphites'], 'vegan',
    ['Kallmet, gotë', 'Verë e kuqe nga Lezha.'], ['Kallmet, glass', 'Red wine from Lezha.'], { alcohol: true }),
  d('raki', 'drinks', 200, [], 'vegan',
    ['Raki rrushi', 'E shtëpisë, 40 ml.'], ['Grape raki', 'House-made, 40 ml.'], { alcohol: true }),
]

export const dishById = Object.fromEntries(dishes.map(x => [x.id, x]))

// What on this dish breaks the guest's rules? An empty list means it is safe
// to offer. Used by the menu filters and again on the server, after the AI.
export function conflicts(dish, needs = []) {
  return needs.filter(need => {
    if (need === 'vegan') return dish.diet !== 'vegan'
    if (need === 'vegetarian') return dish.diet === 'none'
    return dish.allergens.includes(need)
  })
}
