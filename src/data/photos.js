function commonsPhoto({ file, widths, height, sourceFile, author, license, licensePath, ...description }) {
  const variants = widths.map((width) => ({ src: `/photos/${file}-${width}.webp`, width }))
  return {
    ...description,
    ...variants.at(-1),
    variants,
    height,
    source: `https://commons.wikimedia.org/wiki/File:${sourceFile}`,
    author,
    license,
    licenseUrl: `https://creativecommons.org/licenses/${licensePath}/`,
  }
}

export const heroPhoto = commonsPhoto({
  name: 'Yerevan and Mount Ararat',
  file: 'yerevan', widths: [640, 960, 1600], height: 1067,
  alt: 'Snow-covered Mount Ararat rises behind the Yerevan skyline and the city’s opera house.',
  sourceFile: 'Mount_Ararat_and_the_Yerevan_skyline.jpg',
  author: 'Serouj Ourishian', license: 'CC BY-SA 3.0', licensePath: 'by-sa/3.0',
})

export const tourPhotos = [
  commonsPhoto({
    name: 'Garni Temple', file: 'garni', widths: [480, 960], height: 699,
    alt: 'The stone columns and broad front steps of Garni Temple under a cloudy sky.',
    sourceFile: 'Garni_Temple_(front_view,_2026).jpg',
    author: 'Petar Milošević', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
  }),
  commonsPhoto({
    name: 'Lake Sevan', file: 'sevan', widths: [400, 720], height: 892,
    alt: 'Blue Lake Sevan stretches behind a stone church at Sevanavank.',
    sourceFile: 'Lake_Sevan_view_from_Sevanavank.jpg',
    author: 'Dor Shabashewitz', license: 'CC BY 4.0', licensePath: 'by/4.0',
  }),
  commonsPhoto({
    name: 'Tatev Monastery', file: 'tatev', widths: [360, 720], height: 478,
    alt: 'A stone arch and church tower at the entrance to Tatev Monastery.',
    sourceFile: 'Tatev_Monastery,_Tatev,_Armenia.jpg',
    author: 'Vyacheslav Argenberg', license: 'CC BY 4.0', licensePath: 'by/4.0',
  }),
  commonsPhoto({
    name: 'Dilijan', file: 'dilijan', widths: [360, 720], height: 546,
    alt: 'Stone houses with carved wooden balconies on Sharambeyan Street in Dilijan.',
    sourceFile: 'Sharambeyan_Dilijan.jpg',
    author: 'Shaun Dunphy', license: 'CC BY-SA 2.0', licensePath: 'by-sa/2.0',
  }),
  commonsPhoto({
    name: 'Republic Square, Yerevan', file: 'republic-square', widths: [480, 960, 1600], height: 1200,
    alt: 'Lit arches, a clock tower and fountains in Yerevan’s Republic Square at night.',
    sourceFile: 'Republic_Square_at_night,_Yerevan.jpg',
    author: 'GeoO', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
  }),
]

export const monasteryPhoto = commonsPhoto({
  name: 'Khor Virap', file: 'khor-virap', widths: [480, 960, 1600], height: 1067,
  alt: 'Khor Virap monastery sits on a hill beyond vineyards, with snow-covered Mount Ararat behind it.',
  sourceFile: 'Khor_Virap.jpg',
  author: 'Maks Karochkin', license: 'CC BY 2.0', licensePath: 'by/2.0',
})
