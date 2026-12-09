export default function SectionHeading({
  index,
  tag,
  title,
}: {
  index: string;
  tag: string;
  title: string;
}) {
  return (
    <div className="section-heading reveal">
      <p className="section-kicker"><span>{index}</span><i />{tag}</p>
      <h2>{title}<span className="accent-dot">.</span></h2>
    </div>
  );
}
