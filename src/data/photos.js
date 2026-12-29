function commonsPhoto({ file, widths, height, sourceFile, author, license, licensePath, ...description }) {
  const variants = widths.map((width) => ({ src: `/photos/${file}-${width}.webp`, width }))
  return {
    ...description,
    ...variants.at(-1),
    variants,
    height,
    source: `https://commons.wikimedia.org/wiki/File:${encodeURI(sourceFile)}`,
    author,
    license,
    licenseUrl: `https://creativecommons.org/licenses/${licensePath}/`,
  }
}

export const heroPhoto = commonsPhoto({
  name: 'Tatev Monastery, Armenia',
  file: 'tatev-gorge', widths: [640, 960, 1600, 2400], height: 1277,
  alt: 'Tatev Monastery on the edge of a cliff above the green Vorotan gorge, with mountains behind it.',
  sourceFile: 'Monasterio_de_Tatev,_Armenia,_2016-10-01,_DD_86-88_HDR.jpg',
  author: 'Diego Delso', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
})

export const tourPhotos = [
  commonsPhoto({
    name: 'Garni Temple', file: 'garni', widths: [480, 960, 1600], height: 1042,
    alt: 'The columns and carved pediment of Garni Temple against a deep blue sky.',
    sourceFile: 'Templo_de_Garni,_Armenia,_2016-10-02,_DD_03.jpg',
    author: 'Diego Delso', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
  }),
  commonsPhoto({
    name: 'Lake Sevan', file: 'sevan', widths: [480, 960, 1600], height: 995,
    alt: 'A stone church of Sevanavank on a green hillside above the blue water of Lake Sevan.',
    sourceFile: 'Saint_Araqelots_church_of_Sevanavank_2021-05-30.jpg',
    author: 'Armenak Margarian', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
  }),
  commonsPhoto({
    name: 'Inside Tatev Monastery', file: 'tatev', widths: [360, 720], height: 478,
    alt: 'A stone arch and church tower at the entrance to Tatev Monastery.',
    sourceFile: 'Tatev_Monastery,_Tatev,_Armenia.jpg',
    author: 'Vyacheslav Argenberg', license: 'CC BY 4.0', licensePath: 'by/4.0',
  }),
  commonsPhoto({
    name: 'Haghartsin', file: 'haghartsin', widths: [480, 960], height: 640,
    alt: 'Haghartsin Monastery surrounded by the green forested hills near Dilijan.',
    sourceFile: '2014_Prowincja_Tawusz,_Klasztor_Hagarcin_(01).jpg',
    author: 'Marcin Konsek', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
  }),
  commonsPhoto({
    name: 'Republic Square, Yerevan', file: 'republic-square', widths: [480, 960, 1600, 2400], height: 1579,
    alt: 'The History Museum on Yerevan’s Republic Square lit in gold at night and reflected in the water.',
    sourceFile: 'Plaza_de_la_República,_Ereván,_Armenia,_2016-10-02,_DD_113-114_HDR.jpg',
    author: 'Diego Delso', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
  }),
]

export const monasteryPhoto = commonsPhoto({
  name: 'Khor Virap', file: 'khor-virap', widths: [480, 960, 1600], height: 818,
  alt: 'Khor Virap monastery on its hill below the snow-covered peak of Mount Ararat.',
  sourceFile: 'Monasterio_Khor_Virap,_Armenia,_2016-10-01,_DD_25.jpg',
  author: 'Diego Delso', license: 'CC BY-SA 4.0', licensePath: 'by-sa/4.0',
})
