import BookingModal from "@/components/BookingModal";
import ScrollReveal from "@/components/ScrollReveal";

const CAL_URL = "https://tidycal.com/findanylead/cold-email-outreach";

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="wrap">
          <div className="logo">
            Find<span>Any</span>Lead
          </div>
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            Book a Call
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header>
        <div className="wrap">
          <div className="eyebrow rv">B2B Cold Email Outreach</div>
          <h1 className="rv">
            We fill your
            <br />
            pipeline with
            <br />
            <span className="out">qualified</span> <em>sales calls.</em>
          </h1>
          <p className="lede rv">
            Done-for-you cold outreach that turns cold prospects into real sales
            opportunities &mdash; qualified meetings with decision-makers, booked
            straight onto your calendar, so you can focus on closing revenue.
          </p>
          <div className="hero-cta rv">
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Book a Call
            </a>
            <a href="#pricing" className="btn btn-ghost">
              See Pricing
            </a>
          </div>
          <p className="guarantee rv">
            ★ No meetings booked? You keep the entire outbound system — free.
          </p>
        </div>
        <div className="marquee rv">
          <div>
            <span>Qualified sales calls</span>
            <span>Real decision-makers</span>
            <span>Predictable pipeline</span>
            <span>You own the system</span>
            <span>Qualified sales calls</span>
            <span>Real decision-makers</span>
            <span>Predictable pipeline</span>
            <span>You own the system</span>
          </div>
        </div>
      </header>

      {/* WHAT YOU GET */}
      <section>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">01 / WHAT YOU GET</div>
            <h2>
              Outreach built to <em>convert</em>
            </h2>
          </div>
          <div className="grid3 rv">
            <div className="cell">
              <div className="ic">a.</div>
              <h3>Full Infrastructure Setup</h3>
              <p>
                Domains, inboxes, DNS, SPF/DKIM/DMARC and warmup — configured for
                deliverability from day one. And it&apos;s all yours to keep.
              </p>
            </div>
            <div className="cell">
              <div className="ic">b.</div>
              <h3>Targeted Lead Lists</h3>
              <p>
                Verified, ICP-matched prospects sourced and cleaned so every send
                reaches a real, relevant decision-maker.
              </p>
            </div>
            <div className="cell">
              <div className="ic">c.</div>
              <h3>Copy That Books Calls</h3>
              <p>
                Personalized sequences written and tested to start conversations
                and turn replies into booked meetings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section>
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">02 / HOW IT WORKS</div>
            <h2>
              A <em>simple</em> path to pipeline
            </h2>
          </div>
          <div className="steps">
            <div className="step rv">
              <div className="step-no">01</div>
              <div className="step-body">
                <h3>Setup &amp; Infrastructure</h3>
                <p>
                  A one-time $450 setup (you cover it) that builds your full
                  sending operation — inboxes, domains, authentication, warmup,
                  sending platform, and an ICP-matched lead list. Every asset is
                  registered in your name and fully owned by you from the start.
                </p>
              </div>
              <div className="step-tag">$450 one-time</div>
            </div>
            <div className="step rv">
              <div className="step-no">02</div>
              <div className="step-body">
                <h3>Launch Campaigns</h3>
                <p>
                  We load verified leads, write the sequences, send, and manage
                  every reply — steering conversations toward a booked call.
                </p>
              </div>
              <div className="step-tag">Done for you</div>
            </div>
            <div className="step rv">
              <div className="step-no">03</div>
              <div className="step-body">
                <h3>Book 2 Meetings</h3>
                <p>
                  We prove the model first. We book you 2 sample meetings — and if
                  we can&apos;t, you keep the whole system for free. Either way you
                  win.
                </p>
              </div>
              <div className="step-tag">Risk-free</div>
            </div>
            <div className="step rv">
              <div className="step-no">04</div>
              <div className="step-body">
                <h3>Scale on Retainer</h3>
                <p>
                  After those first 2 meetings, choose a monthly retainer and scale
                  your outreach into a steady, predictable meeting flow.
                </p>
              </div>
              <div className="step-tag">Monthly</div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">03 / PRICING</div>
            <h2>
              You only pay once we <em>prove</em> it works
            </h2>
          </div>

          <div className="setup-card rv">
            <div className="samt">
              $450<small>One-time setup</small>
            </div>
            <div className="sbody">
              <h3>Everything you need to launch — then nothing until we deliver</h3>
              <p>
                A one-time <b>$450 setup</b> that builds a complete sending
                operation — <b>fully owned by you</b>, registered in your name from
                day one: dedicated <b>inboxes</b> &amp; <b>domains</b>, full{" "}
                <b>SPF / DKIM / DMARC</b> authentication, <b>inbox warmup</b>,{" "}
                <b>sending platform</b> setup, and an <b>ICP-matched lead list</b>.{" "}
                <b>Our guarantee:</b> if we don&rsquo;t book you 2 meetings, you
                keep the entire system — a complete outbound machine, yours free.
                Zero risk.
              </p>
            </div>
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Get Set Up
            </a>
          </div>

          <div className="ret-label rv">
            Once we book your 2 sample meetings &rarr;
          </div>
          <div className="ret-sub rv">
            Pick a plan and we handle everything — finding the right people,
            writing the emails, sending, replying, and booking the meetings. One
            flat monthly price. No setup surprises, no add-ons, no per-email fees.
          </div>

          <div className="price-grid">
            {/* STANDARD */}
            <div className="pcard rv">
              <div className="ptier">Standard</div>
              <div className="pamt">
                $599<small>/mo</small>
              </div>
              <div className="pdesc">
                Our core plan — a steady stream of qualified sales opportunities
                every month, powered by 2,000 fresh prospects reached 5 times each.
              </div>
              <ul className="pfeat">
                <li>
                  <b>2,000 new prospects / month</b>
                </li>
                <li>5-touch follow-up on every prospect</li>
                <li>We find &amp; verify your ideal customers</li>
                <li>Personalized copy, written &amp; tested</li>
                <li>Replies handled &amp; meetings booked for you</li>
              </ul>
              <div className="pspec">
                Under the hood: <b>~10,000 emails/mo</b> across a dedicated
                25-inbox setup with Clay personalization.{" "}
                <b>
                  Monthly infrastructure — inboxes, domains, sending platform
                  &amp; data — all bundled into your price.
                </b>{" "}
                Nothing extra to buy, and it&rsquo;s owned by you.
              </div>
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Choose Standard
              </a>
            </div>

            {/* GROWTH */}
            <div className="pcard feat rv">
              <div className="ptier">Growth</div>
              <div className="pamt">
                $799<small>/mo</small>
              </div>
              <div className="pdesc">
                Double the reach for a stronger, more consistent flow of qualified
                sales opportunities every month.
              </div>
              <ul className="pfeat">
                <li>
                  <b>3,000 new prospects / month</b>
                </li>
                <li>5-touch follow-up on every prospect</li>
                <li>Everything in Standard, at 1.5&times; the volume</li>
                <li>Copywriting with ongoing A/B testing</li>
                <li>Replies handled &amp; meetings booked for you</li>
              </ul>
              <div className="pspec">
                Under the hood: <b>~15,000 emails/mo</b> across a dedicated
                40-inbox setup with Clay personalization.{" "}
                <b>
                  Monthly infrastructure — inboxes, domains, sending platform
                  &amp; data — all bundled into your price.
                </b>{" "}
                Nothing extra to buy, and it&rsquo;s owned by you.
              </div>
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Choose Growth
              </a>
            </div>

            {/* SCALE */}
            <div className="pcard rv">
              <div className="ptier">Scale</div>
              <div className="pamt">
                $999<small>/mo</small>
              </div>
              <div className="pdesc">
                Maximum sales opportunities with a dedicated strategist — for teams
                ready to fill the pipeline fast.
              </div>
              <ul className="pfeat">
                <li>
                  <b>5,000 new prospects / month</b>
                </li>
                <li>5-touch follow-up on every prospect</li>
                <li>Everything in Growth, at 2.5&times; Standard volume</li>
                <li>Premium copy, continuously optimized</li>
                <li>Dedicated strategist &amp; weekly check-ins</li>
              </ul>
              <div className="pspec">
                Under the hood: <b>~25,000 emails/mo</b> across a dedicated
                65-inbox setup with Clay personalization.{" "}
                <b>
                  Monthly infrastructure — inboxes, domains, sending platform
                  &amp; data — all bundled into your price.
                </b>{" "}
                Nothing extra to buy, and it&rsquo;s owned by you.
              </div>
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Choose Scale
              </a>
            </div>
          </div>

          <div className="contract rv">
            <div className="cbody">
              <h3>
                Or lock in a <em>6-month contract</em>
              </h3>
              <p>
                Cold outreach compounds — results build month over month. Commit to
                6 months on our top plan and your sixth month is completely free.
              </p>
            </div>
            <div className="camt">
              $4,995<small>6 months &middot; 1 free</small>
            </div>
          </div>

          <div className="ownote rv">
            <b>Everything included, and you own it.</b> Infrastructure — domains,
            inboxes, sending platform — is bundled into your flat monthly price with
            nothing extra to buy. All domains and inboxes stay registered in your
            name, so if you ever leave, the assets come with you.
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="wrap">
          <div className="rv">
            <div className="sec-num">04 / LET&apos;S TALK</div>
            <h2>
              Ready to <em>fill</em>
              <br />
              your pipeline?
            </h2>
            <p>
              Reach out and let&apos;s map a cold outreach system that books
              meetings with the people you actually want to sell to.
            </p>
            <div style={{ margin: "0 0 30px" }}>
              <a
                href={CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Book a Call
              </a>
            </div>
            <div className="contacts">
              <a className="ccard" href="mailto:alamin@findanylead.com">
                <span className="badge">@</span>
                <span>
                  <span className="lbl">Email</span>
                  <span className="val">alamin@findanylead.com</span>
                </span>
              </a>
              <a
                className="ccard"
                href="https://linkedin.com/in/alaminxtk"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="badge">in</span>
                <span>
                  <span className="lbl">LinkedIn</span>
                  <span className="val">linkedin.com/in/alaminxtk</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          &copy; 2026 FindAnyLead — Cold Email Outreach. Built by Al Amin.
        </div>
      </footer>

      <ScrollReveal />
      <BookingModal />
    </>
  );
}
