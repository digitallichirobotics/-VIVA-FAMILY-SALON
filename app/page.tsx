'use client';
import {useRef, useState} from 'react';
import {motion} from 'framer-motion';
import HeroVideo, {SalonVideo} from './hero-video';
import SalonLocation from './salon-location';
import ServicePicker from './service-picker';
import {Reviews, WhatsAppPopup, whatsappAvailable, whatsappLink} from './whatsapp';
import {formatPrice, serviceMenu} from './services';
const gallery=[['reception','Reception'],['hair','Hair styling'],['studio','Styling floor'],['desk','Welcome desk'],['chair','Salon chair'],['storefront','Viva exterior']];
const teamRoles = [
  {"title":"Hair stylist","image":"/images/team-portraits/hair-stylist.webp"},
  {"title":"Barber","image":"/images/team-portraits/barber.webp"},
  {"title":"Skin care specialist","image":"/images/team-portraits/skin-care-specialist.webp"},
  {"title":"Salon coordinator","image":"/images/team-portraits/salon-coordinator.webp"},
  {"title":"Hair specialist","image":"/images/team-portraits/hair-specialist.webp"},
];
export default function Home(){const [menu,setMenu]=useState(false);const [photo,setPhoto]=useState<string|null>(null);const [selectedService,setSelectedService]=useState('');const [summary,setSummary]=useState('');const [copied,setCopied]=useState(false);
const bookingDialog=useRef<HTMLDialogElement>(null);
const bookingForm = (inDialog = false) => (<form className="bookingFields" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);const message=`Viva Family Salon appointment enquiry\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\nPreferred date: ${d.get('date')}\nPreferred time: ${d.get('time')||'Flexible'}\nNotes: ${d.get('notes')||'None'}`;if (whatsappAvailable) {window.location.assign(whatsappLink(message));return;}setSummary(message);setCopied(false)}}><label className="bookingIdentity">Your name<input name="name" autoComplete="name" required placeholder="Full name"/></label><label className="bookingIdentity">Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="Your contact number"/></label>{inDialog ? <ServicePicker value={selectedService} onChange={setSelectedService}/> : <label className="wide">Service<select name="service" required>
<option value="">Select service</option>
{serviceMenu.map(({title, services}) => (
  <optgroup key={title} label={title}>
    {services.map(({name}) => <option key={name}>{name}</option>)}
  </optgroup>
))}<option>Other / consultation</option></select></label>}<label>Preferred date<input name="date" type="date" required min={new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Kolkata'}).format(new Date())}/></label><label>Preferred time (optional)<input name="time" type="time"/></label><label className="wide">Notes (optional)<textarea name="notes" placeholder="Tell us about your preferred look"/></label><button className="btn wide" type="submit">{whatsappAvailable ? 'Continue to WhatsApp' : 'Prepare enquiry'}</button>{summary&&<div className="wide result" role="status"><p>Enquiry prepared. It has not been sent to the salon.</p><pre>{summary}</pre><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(summary);setCopied(true)}catch{setCopied(false)}}}>{copied?'Copied':'Copy enquiry'}</button></div>}</form>);
return <><header><a className="brand" href="#home" aria-label="Viva Family Salon home"><img src="/images/viva-emblem.webp" width={48} height={48} alt=""/><span className="brandText">VI<span className="brandAccent">V</span>A<span className="brandSubtitle">Family Salon</span></span></a><button className="menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation">{menu?'Close':'Menu'}</button><nav className={menu?'open':''}>{['Home','Services','About','Team','Gallery','Videos','Reviews','Contact','Location'].map(x=><a key={x} href={'#'+x.toLowerCase()} onClick={()=>setMenu(false)}>{x}</a>)}</nav><a className="btn top" href="#contact">Book a visit ↗</a></header><main><section id="home" className="hero"><div className="heroCopy"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65}}><p className="eyebrow">THE COMPLETE FAMILY SALON <span>✳</span></p><h1>Good hair.<br/>Better days.<br/><em>Beautiful you.</em></h1><p className="intro">A space for every style, every generation and every occasion. Discover a fresh look at Viva Family Salon.</p><a className="btn" href="#contact">Plan your visit ↗</a> <a className="textlink" href="#services">Explore services ↓</a></motion.div><div className="heroFoot">HAIR <i/> BEAUTY <i/> GROOMING</div></div><div className="heroImage"><HeroVideo/></div></section><div className="ribbon">CUT. STYLE. CONFIDENCE. <span>✳</span> BEAUTY FOR EVERYONE. <span>✳</span> VIVA FAMILY SALON.</div><section id="services" className="section"><div className="sectionHead"><div><p className="eyebrow">01 / WHAT WE DO</p><h2>Find your <em>signature.</em></h2></div><p>From everyday refreshes to special moments, explore the possibilities for your next visit.</p></div><p className="note serviceNote" id="service-prices">Estimated starting prices. The salon will confirm the service and final price before booking. Service images are AI-generated illustrations.</p>
<div className="serviceGroups" aria-describedby="service-prices">
  {serviceMenu.map(({title, services}) => (
    <div className="serviceGroup" key={title}>
      <h3>{title}</h3>
      <div className="services serviceCards">
        {services.map(({name, price, image}) => (
          <motion.article whileHover={{y:-4}} key={name}>
            <img src={'/images/service-illustrations/'+image+'.webp'} alt="" loading="lazy"/>
            <div className="serviceCardBody">
              <h4>{name}</h4>
              <p className="serviceCardPrice"><span>From</span> <strong>{formatPrice(price)}</strong></p>
              <button type="button" aria-haspopup="dialog" aria-label={'Book your slot for '+name} onClick={() => {
                setSelectedService(name);
                setSummary('');
                setCopied(false);
                bookingDialog.current?.showModal();
              }}>Book your slot <span aria-hidden="true">&#8599;</span></button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  ))}
</div></section><section id="about" className="about"><div className="aboutPhoto"><img src="/images/reception.webp" alt="Viva salon reception and styling stations"/></div><div className="aboutCopy"><p className="eyebrow">02 / OUR SPACE</p><h2>Everyone deserves<br/>a little <em>Viva.</em></h2><p>Step inside our contemporary family salon, with a monochrome interior, dedicated styling stations and a welcoming reception. Make time for yourself and discover a look that feels like you.</p><a className="btn" href="#gallery">Take a look around ↗</a></div></section><section id="team" className="section salonTeam" aria-labelledby="team-title">
  <div className="sectionHead">
    <h2 id="team-title">Meet the <em>Viva team.</em></h2>
    <p>Team portraits are illustrative.</p>
  </div>
  <div className="teamCards">
    {teamRoles.map(({title, image}) => (
      <article className="teamCard" key={image}>
        <img src={image} alt="" width={480} height={480} loading="lazy"/>
        <h3>{title}</h3>
      </article>
    ))}
  </div>
  <a className="btn teamBooking" href="#contact">Book a visit &#8599;</a>
</section><section id="gallery" className="section"><div className="sectionHead"><div><p className="eyebrow">03 / INSIDE VIVA</p><h2>Real space. <em>Real style.</em></h2></div><p>A closer look at our salon, using photographs from Viva itself.</p></div><div className="gallery">{gallery.map(([src,label])=><button key={src} onClick={()=>setPhoto(src)}><img loading="lazy" src={'/images/'+src+'.webp'} alt={label}/><span>{label} ↗</span></button>)}</div></section><section id="videos" className="section salonVideos" aria-labelledby="videos-title">
  <div className="sectionHead"><h2 id="videos-title">Viva <em>in motion.</em></h2></div>
  <div className="salonVideoGrid">
    <div className="salonVideo"><SalonVideo src="/images/gallery_video/Video-41571.mp4" poster="/images/reception.webp" label="Salon styling video"/></div>
    <div className="salonVideo"><SalonVideo src="/images/gallery_video/Video-74136.mp4" poster="/images/studio.webp" label="Salon gallery video"/></div>
    <div className="salonVideo"><SalonVideo src="/images/gallery_video/Video-82317.mp4" poster="/images/hair.webp" label="Hair service video"/></div>
    <div className="salonVideo"><SalonVideo src="/images/gallery_video/Video-17059.mp4" poster="/images/desk.webp" label="Salon visit video"/></div>
    <div className="salonVideo"><SalonVideo src="/images/hero_video/Video-10827.mp4" poster="/images/studio.webp" label="Salon introduction video"/></div>
    <div className="salonVideo salonVideoMobile"><SalonVideo src="/images/gallery_video/Video-10827-highlight.mp4" poster="/images/reception.webp" label="Salon introduction highlight" mobileOnly/></div>
  </div>
</section><Reviews/><section id="contact" className="contact"><div><p className="eyebrow">04 / YOUR NEXT VISIT</p><h2>Let’s make<br/> it <em>your day.</em></h2><p>{whatsappAvailable ? 'Send your preferred service, date and time on WhatsApp. The salon will reply to confirm availability.' : 'WhatsApp booking is currently unavailable. You can still prepare and copy an appointment enquiry.'}</p></div>{bookingForm()}</section><SalonLocation/></main><footer><a className="brand" href="#home" aria-label="Viva Family Salon home"><img src="/images/viva-emblem.webp" width={48} height={48} alt=""/><span className="brandText">VI<span className="brandAccent">V</span>A<span className="brandSubtitle">Family Salon</span></span></a><p>Hair. Beauty. Grooming. For the whole family.</p><small>© {new Date().getFullYear()} Viva Family Salon</small></footer><WhatsAppPopup/>
<dialog className="bookingDialog" ref={bookingDialog} onClose={() => { const picker = bookingDialog.current?.querySelector("details"); if (picker) picker.open = false; }} aria-labelledby="booking-dialog-title">
  <div className="bookingDialogHeader">
    <h2 id="booking-dialog-title">Book your slot</h2>
    <button type="button" className="bookingClose" aria-label="Close booking" onClick={() => bookingDialog.current?.close()}>&times;</button>
  </div>
  <p>The salon will confirm availability on WhatsApp.</p>
  {bookingForm(true)}
</dialog>{photo&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery photo" onClick={()=>setPhoto(null)}><button autoFocus onKeyDown={e=>{if(e.key==='Escape')setPhoto(null)}} aria-label="Close photo">×</button><img src={'/images/'+photo+'.webp'} alt={gallery.find(g=>g[0]===photo)?.[1]} onClick={e=>e.stopPropagation()}/></div>}</>}
