import { motion } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilm, faTv, faMusic, faGamepad } from '@fortawesome/free-solid-svg-icons'

const categories = [
  {
    id: 'movies',
    title: 'Movies',
    icon: faFilm,
    ratio: '2 / 3',
    items: [
      { name: 'Iron Man 2', img: 'iron-man-2.png' },
      { name: 'Guardians of the Galaxy Vol. 2', img: 'guardians.png' },
      { name: 'Spider-Man 2', img: 'spider.png' },
      { name: 'Avengers: Infinity War', img: 'infinity.png' },
      { name: 'Cars 3', img: 'cars3.png' },
    ],
  },
  {
    id: 'anime',
    title: 'Anime',
    icon: faTv,
    ratio: '2 / 3',
    items: [
      { name: 'Attack on Titan', img: 'titan.png' },
      { name: 'Naruto', img: 'naruto.png' },
      { name: 'Hajime no Ippo', img: 'ippo.png' },
      { name: 'Jujutsu Kaisen', img: 'jjk.png' },
      { name: 'Darling in the Franxx', img: 'darling.png' },
    ],
  },
  {
    id: 'artists',
    title: 'Artists',
    icon: faMusic,
    ratio: '1 / 1',
    items: [
      { name: 'Taylor Swift', img: 'taylor.png' },
      { name: 'Lady Gaga', img: 'ladyG.png' },
      { name: 'AC/DC', img: 'acdc.png' },
      { name: 'Katy Perry', img: 'katy.png' },
      { name: 'Bruno Mars', img: 'bruno.png' },
    ],
  },
  {
    id: 'games',
    title: 'Games',
    icon: faGamepad,
    ratio: '3 / 4',
    items: [
      { name: 'Mobile Legends', img: 'ml.png' },
      { name: 'Call of Duty: Modern Warfare 3', img: 'cod3.png' },
      { name: 'Grand Theft Auto: San Andreas', img: 'gta.png' },
      { name: 'Roblox', img: 'roblox.png' },
      { name: 'Call of Duty: World War II', img: 'codww2.png' },
    ],
  },
]

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}

const card = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Favorites() {
  return (
    <section className="favorites" id="favorites">
      <h1>My Favorites</h1>
      <p className="fav-intro">A few things I keep coming back to.</p>

      {categories.map(({ id, title, icon, ratio, items }, c) => (
        <div className="fav-category" key={id}>
          <motion.div
            className="fav-head"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span className="fav-num">0{c + 1}</span>
            <FontAwesomeIcon icon={icon} />
            <h2>{title}</h2>
          </motion.div>

          <motion.ul
            className="fav-list"
            style={{ '--ratio': ratio }}
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.3 }}
          >
            {items.map(({ name, img }, i) => (
              <motion.li className="fav-card" key={name} variants={card} whileHover={{ y: -8 }}>
                <div className="fav-art">
                  <span className="fav-fallback" aria-hidden="true">{name[0]}</span>

                  <img
                    src={`/${img}`}
                    alt={name}
                    loading="lazy"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />

                  <span className="fav-rank">0{i + 1}</span>
                </div>

                <p className="fav-name">{name}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      ))}
    </section>
  )
}