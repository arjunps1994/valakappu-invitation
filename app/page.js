import Gate from "./Gate";

const PLACE = "Heritage 1866, Melur, Thalassery, Kannur, Kerala";
const Q = encodeURIComponent("Heritage 1866 Melur Thalassery Kannur");

const cal = "https://calendar.google.com/calendar/render?" + new URLSearchParams({
  action: "TEMPLATE",
  text: "Valakappu - Arju & Juhi",
  dates: "20261205T150000/20261205T210000",
  ctz: "Asia/Kolkata",
  location: PLACE,
});

export default function Page() {
  return (
    <main>
      <Gate hero={<>
        <p className="eyebrow rise" style={{ "--d": "0s" }}>You are invited to</p>
        <h1 className="ml rise" lang="ml" style={{ "--d": ".15s" }}>ജൂഹിയുടെ<br />വളകാപ്പ്</h1>
        <p className="when rise" style={{ "--d": ".5s" }}>
          5 December 2026<span>3:00 PM to 9:00 PM</span>
        </p>
      </>}>
      <div className="details">
        <section className="sec">
          <p className="kicker">Save the date</p>
          <div className="date">
            <span className="dow">Saturday</span>
            <b>05</b>
            <span className="mon">December 2026</span>
          </div>
          <p className="time"><span aria-hidden="true">🕒</span> 3:00 PM to 9:00 PM</p>
          <a className="btn ghost" href={cal} target="_blank" rel="noopener noreferrer">Add to Calendar</a>
        </section>

        <hr className="orn" />

        <section className="sec">
          <h2>Dress Code</h2>
          <p className="lead">It would be nice if you can come in traditional attire.</p>
          <h3>Ladies</h3>
          <div className="looks">
            <figure><div className="arch"><img src="/attire-saree.png" alt="Silk saree" loading="lazy" /></div><figcaption>Saree</figcaption></figure>
            <figure><div className="arch"><img src="/attire-dhawani.png" alt="Dhawani (half saree)" loading="lazy" /></div><figcaption>Dhawani</figcaption></figure>
          </div>
          <h3>Gents</h3>
          <div className="looks">
            <figure><div className="arch"><img src="/attire-kurta-mundu.png" alt="Kurta with mundu" loading="lazy" /></div><figcaption>Kurta &amp; Mundu</figcaption></figure>
            <figure><div className="arch"><img src="/attire-shirt-mundu.png" alt="Shirt with mundu" loading="lazy" /></div><figcaption>Shirt &amp; Mundu</figcaption></figure>
          </div>
        </section>

        <hr className="orn" />

        <section className="sec">
          <h2>Venue</h2>
          <p className="big">Heritage 1866</p>
          <p className="lead">Melur, Thalassery, Kannur, Kerala</p>
          <div className="map">
            <iframe
              title="Map showing Heritage 1866, Melur, Thalassery"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${Q}&output=embed`}
            />
          </div>
          <a className="btn" href={`https://www.google.com/maps/search/?api=1&query=${Q}`} target="_blank" rel="noopener noreferrer">Get Directions</a>
        </section>

        <footer>With love, Arju &amp; Juhi</footer>
      </div>
      </Gate>
    </main>
  );
}
