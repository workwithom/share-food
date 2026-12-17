export default function CollectionPage({ title, description }) {
  return <section className="page-section"><div className="page-heading"><div><span className="eyebrow">YOUR SHAREFOOD</span><h1>{title}</h1><p>{description}</p></div></div><div className="empty-state"><span className="empty-mark" aria-hidden="true">↗</span><h2>Nothing to show just yet</h2><p>When you start sharing or requesting food, your activity will show up here.</p></div></section>
}
