import { useRef, useState } from 'react';

const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || '919861322252').replace(/^[+]|[\s()-]/g, '');
export const whatsappAvailable = /^[1-9]\d{6,14}$/.test(number);
const reviewsUrl = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL?.trim();
const reviewFormUrl = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_FORM_URL?.trim();

export function whatsappLink(message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

const reviewExamples = [
  { service: 'Haircut', name: 'Ananya P.', rating: 5, quote: 'The stylist listened to what I wanted and gave me a cut that was easy to style at home.' },
  { service: 'Hair colour', name: 'Sneha M.', rating: 5, quote: 'We talked through the shade first, and the colour looked natural in daylight.' },
  { service: 'Men’s grooming', name: 'Rahul S.', rating: 4, quote: 'My beard trim was neat, and the barber took care to get the shape right.' },
  { service: 'Skin care', name: 'Priya D.', rating: 5, quote: 'The facial felt relaxing, and the team explained each step along the way.' },
  { service: 'Nail care', name: 'Neha R.', rating: 4, quote: 'My nails were shaped evenly, and the polish looked smooth and tidy.' },
];
export function Reviews() {
  const reviewLink = reviewFormUrl || reviewsUrl || (whatsappAvailable
    ? whatsappLink('Hi Viva Family Salon! I’d like to leave feedback about my visit.')
    : 'https://www.instagram.com/viva_a_complete_family_salon/');

  return (
    <section id="reviews" className="section reviews" aria-labelledby="reviews-title">
      <div className="sectionHead">
        <div>
          <p className="eyebrow">CUSTOMER REVIEWS</p>
          <h2 id="reviews-title">Your Viva <em>experience.</em></h2>
        </div>
        <p>Sample reviews with fictional names and ratings.</p>
      </div>
      <div className="reviewCards">
        {reviewExamples.map(({service, name, rating, quote}) => (
          <article className="reviewCard" key={service}>
            <div className="reviewStars" role="img" aria-label={rating + ' out of 5 stars'}>
              <span aria-hidden="true">{'★'.repeat(rating)}<span className="reviewEmptyStars">{'☆'.repeat(5 - rating)}</span></span>
            </div>
            <blockquote>{quote}</blockquote>
            <div className="reviewAuthor">
              <h3>{name}</h3>
              <p>{service}</p>
            </div>
          </article>
        ))}
        <div className="reviewActions">
          <a className="btn" href={reviewLink} target="_blank" rel="noopener noreferrer">Leave a review <span aria-hidden="true">&nbsp;&#8599;</span></a>
          {!reviewFormUrl && !reviewsUrl && !whatsappAvailable && <p>Send your feedback to Viva on Instagram.</p>}
        </div>
      </div>
    </section>
  );
}
export function WhatsAppPopup() {
  const [open, setOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  return (
    <aside className="whatsapp" aria-label="WhatsApp help" onKeyDown={event => {
      if (open && event.key === 'Escape') close();
    }}>
      <button className="whatsappToggle" type="button" ref={launcher} aria-expanded={open} aria-controls="whatsapp-panel" onClick={() => setOpen(!open)}>
        WhatsApp
      </button>
      <div className="whatsappPanel" id="whatsapp-panel" hidden={!open}>
        <div className="whatsappHeading">
          <h3>Viva Family Salon</h3>
          <button type="button" aria-label="Close WhatsApp pop-up" onClick={close}>×</button>
        </div>
        <p>{whatsappAvailable ? 'Hi! How can we help with your next visit?' : 'WhatsApp chat is currently unavailable.'}</p>
        {whatsappAvailable && (
          <a className="btn" href={whatsappLink('Hi Viva Family Salon! I have a question about visiting.')} target="_blank" rel="noopener noreferrer">Start WhatsApp chat ↗</a>
        )}
        <a className="whatsappBooking" href="#contact" onClick={() => setOpen(false)}>Go to booking</a>
      </div>
    </aside>
  );
}
