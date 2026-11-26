import { whatsappLink } from './whatsapp';

const address = 'RRFW+2PQ, Balighat Road, Durgamadhab Lane, Siddhamahavir, Gopalpur, Puri, Odisha 752002';
// Center of 7MF7RRFW+2PQ, the full Plus Code for the Puri address.
const destination = encodeURIComponent('19.8225875,85.846859375');
const chat = 'Hello VIVA FAMILY SALON, greetings from Lichi Industries LLP';

export default function SalonLocation() {
  return (
    <section id="location" className="section salonLocation" aria-labelledby="location-title">
      <div className="locationDetails">
        <p className="eyebrow">LOCATION</p>
        <h2 id="location-title">Visit <em>Viva.</em></h2>
        <address>{address}</address>
        <p>Phone <a className="locationPhone" href="tel:+919861322252">09861322252</a></p>
        <div className="locationActions">
          <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`} target="_blank" rel="noopener noreferrer">Get directions</a>
          <a className="btn locationWhatsApp" href={whatsappLink(chat)} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
        </div>
      </div>
      <iframe
        className="locationMap"
        title="Map to Viva Family Salon in Puri"
        src={`https://maps.google.com/maps?q=${destination}&z=18&output=embed`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </section>
  );
}
