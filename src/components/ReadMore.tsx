import { useId, useState, type ReactNode } from 'react';

/** Shortens long text on phones only. Larger screens and print show it all. */
export function ReadMore({
  about,
  children,
}: {
  about: string;
  children: ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div id={id} className={open ? undefined : 'read-more-closed'}>
        {children}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="editorial-link mt-1 min-h-11 cursor-pointer text-[0.9375rem] font-medium text-ink sm:hidden"
      >
        {open ? 'Show less' : 'Read more'}
        <span className="sr-only"> about {about}</span>
      </button>
    </>
  );
}
