import { Link } from 'react-router-dom'

const services = [
  {
    title: 'ISO 14001:2015',
    to: '/services/iso-14001-2015',
    desc: 'Environmental Management System (EMS) to improve environmental performance.',
  },
  {
    title: 'ISO 45001:2018',
    to: '/services/iso-45001-2018',
    desc: 'Occupational health & safety management to reduce workplace risks.',
  },
  {
    title: 'ISO 22000:2018 / HACCP',
    to: '/services/iso-22000-2018',
    desc: 'Food safety management and HACCP principles for supply chains.',
  },
  {
    title: 'ISO 13485:2016',
    to: '/services/iso-13485-2016',
    desc: 'Quality management system for medical device manufacturers.',
  },
  {
    title: 'ISO 27001:2022',
    to: '/services/iso-27001-2022',
    desc: 'Information security management to protect sensitive data.',
  },
  {
    title: 'IATF 16949:2016',
    to: '/services/iatf-16949-2016',
    desc: 'Automotive industry quality management standard for suppliers.',
  },
]

export default function ServicesIndex() {
  return (
    <div className="bg-gray-900 pt-20 sm:pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-white mb-6">Our Services</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.to}
              className="block rounded-lg border border-white/10 bg-gray-800 p-6 hover:shadow-lg hover:scale-[1.01] transition-transform"
            >
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-300">{s.desc}</p>
              <div className="mt-4 text-indigo-400 font-medium">Learn more →</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
