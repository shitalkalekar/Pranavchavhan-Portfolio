import './SectionHeading.css';

function renderTitleWithItalic(title, italicWord) {
  if (typeof title !== 'string' || !italicWord) {
    return title;
  }

  const index = title.toLowerCase().indexOf(italicWord.toLowerCase());
  if (index === -1) {
    return title;
  }

  const before = title.slice(0, index);
  const match = title.slice(index, index + italicWord.length);
  const after = title.slice(index + italicWord.length);

  return (
    <>
      {before}
      <span className="headline-italic">{match}</span>
      {after}
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  italicWord,
  subtitle,
  as = 'h1',
  align = 'left',
  className = '',
}) {
  const Tag = as === 'h2' ? 'h2' : 'h1';

  return (
    <header className={`section-heading section-heading--${align} ${className}`.trim()}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag className={`section-heading__title ${Tag === 'h1' ? 'section-heading__title--lg' : ''}`}>
        {renderTitleWithItalic(title, italicWord)}
      </Tag>
      {subtitle && <p className="section-heading__subtitle text-muted">{subtitle}</p>}
    </header>
  );
}
