import Store from '@/components/Store';

const Check = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

export default function Page() {
  return (
    <>
      <a className="skip" href="#shop">Skip to the collection</a>
      <div className="loader" id="loader" aria-hidden="true">
        <span className="wm">TARAVEL</span>
        <i><b id="loadbar" /></i>
      </div>

      <div className="announce" role="region" aria-label="Shipping and region">
        <p id="shipNote">Free delivery across India in 2 to 4 days</p>
        <div className="region" role="group" aria-label="Region and currency">
          <button data-region="IN" aria-pressed="true">IN ₹</button>
          <button data-region="US" aria-pressed="false">US $</button>
          <button data-region="EU" aria-pressed="false">EU €</button>
        </div>
      </div>

      <header className="nav" id="nav">
        <a className="wm" href="#top" aria-label="TARAVEL home">TARAVEL</a>
        <nav aria-label="Main">
          <a href="#craft">Craft</a>
          <a href="#tryon">Try on</a>
          <a href="#fit">Fit finder</a>
          <a href="#shop">Shop</a>
          <a href="#lookbook">Lookbook</a>
        </nav>
        <button className="bag" id="bagBtn" aria-label="Open bag">Bag <span id="bagCount">0</span></button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div className="hero-media" id="heroMedia">
            <img src="/img/hero.jpg" alt="A woman in the madder-red Noor silk slip dress walking down a sunlit Mumbai Art Deco street" width="1672" height="941" />
            <canvas id="heroGl" aria-hidden="true" />
          </div>
          <div className="hero-copy">
            <p className="eyebrow light">Resort 2027 · concept collection</p>
            <h1 data-split>Indian craft, cut for <em>everywhere.</em></h1>
            <p className="lead light">Silk from Varanasi, chikankari from Lucknow, block print from Bagru. Try every piece on a body like yours, find your size in three questions, and pay in rupees, dollars or euros.</p>
            <div className="row">
              <a className="btn light" href="#shop">Shop the collection</a>
              <a className="btn ghost-light" href="#tryon">Try it on <span className="tag-sig">Live</span></a>
            </div>
          </div>
          <p className="hero-meta" aria-hidden="true"><span>Noor Slip Dress</span><span>Mulberry silk · Madder</span></p>
        </section>

        {/* CRAFT / CLOTH */}
        <section className="craft" id="craft">
          <div className="craft-pin">
            <canvas id="clothGl" aria-label="A length of hand-block-printed fabric moving in the breeze" role="img" />
            <div className="craft-copy">
              <p className="eyebrow">Chapter 01 · Fabric in motion</p>
              <h2 data-reveal>See the cloth <em>move</em><br />before it arrives.</h2>
              <p className="lead">A live WebGL drape of our Bagru print. Move your cursor through it: it falls and folds the way the real linen does, so shoppers judge weight and flow, not just colour.</p>
              <ol className="craft-steps" id="craftSteps">
                <li className="on"><b>14</b><span>hand-carved teak blocks for one print</span></li>
                <li><b>6 days</b><span>to print, dye and sun-dry a single run</span></li>
                <li><b>1 metre</b><span>at a time, pressed by hand</span></li>
                <li><b>60 hrs</b><span>of chikankari on every Kesar kurta</span></li>
              </ol>
            </div>
            <figure className="craft-photo">
              <img src="/img/craft.jpg" alt="An artisan's hands pressing a carved teak block onto linen in Bagru" loading="lazy" width="1536" height="1024" />
              <figcaption>Bagru, Rajasthan. The print on the Neel Co-ord.</figcaption>
            </figure>
          </div>
        </section>

        {/* TRY-ON */}
        <section className="tryon" id="tryon" aria-labelledby="tryon-h">
          <div className="wrap tryon-grid">
            <div className="tryon-stage" id="tryStage">
              <img id="tryImg" src="/img/a-noor.jpg" alt="Anaya wearing the Noor Slip Dress" width="1024" height="1536" />
              <img id="tryNext" className="next" alt="" aria-hidden="true" width="1024" height="1536" />
              <div className="scan" id="scan" aria-hidden="true"><i /></div>
              <div className="tech-chip c1" aria-hidden="true"><span className="mono">BODY MAP</span><b id="chipBody">17 points</b></div>
              <div className="tech-chip c2" aria-hidden="true"><span className="mono">DRAPE MATCH</span><b id="chipDrape">96%</b></div>
              <div className="upload-view" id="uploadView" hidden>
                <img id="uploadImg" alt="Your uploaded photo" />
                <p>On a live store, your photo goes to the try-on service and comes back wearing the piece in a few seconds. This concept shows our pre-rendered looks instead, and your photo never leaves your browser.</p>
                <button className="btn sm" id="uploadClose">Back to the models</button>
              </div>
            </div>
            <div className="tryon-panel">
              <p className="eyebrow sig">Chapter 02 · Virtual try-on</p>
              <h2 id="tryon-h" data-reveal>Try it on a body <em>like yours.</em></h2>
              <p className="lead">Pick a model close to your shape, or use your own photo. Every piece is shown on real proportions, not one sample size.</p>
              <fieldset className="tgroup">
                <legend>Model</legend>
                <div className="models" id="modelPick">
                  <button data-model="a" aria-pressed="true"><img src="/img/a-base.jpg" alt="" width="1024" height="1536" /><span><b>Anaya</b><small>165 cm · S · slim</small></span></button>
                  <button data-model="b" aria-pressed="false"><img src="/img/b-base.jpg" alt="" width="1024" height="1536" /><span><b>Zara</b><small>172 cm · XL · curvy</small></span></button>
                  <label className="upload"><input type="file" accept="image/*" id="uploadIn" /><span><b>Your photo</b><small>Stays on your device</small></span></label>
                </div>
              </fieldset>
              <fieldset className="tgroup">
                <legend>Piece</legend>
                <div className="pieces" id="piecePick" />
              </fieldset>
              <div className="try-buy" id="tryBuy" />
            </div>
          </div>
        </section>

        {/* FIT FINDER */}
        <section className="fit" id="fit" aria-labelledby="fit-h">
          <div className="wrap fit-grid">
            <div className="fit-form">
              <p className="eyebrow sig">Chapter 03 · Fit finder</p>
              <h2 id="fit-h" data-reveal>Your size in <em>three</em> questions.</h2>
              <p className="lead">Size and fit is the top reason fashion gets sent back. The fit finder reads your measurements against each garment&rsquo;s pattern, then converts the answer to the size system you shop in.</p>
              <label className="range"><span>Height <output id="hOut">165 cm</output></span><input type="range" id="hIn" min="145" max="190" defaultValue="165" /></label>
              <label className="range"><span>Bust <output id="bOut">86 cm</output></span><input type="range" id="bIn" min="74" max="118" defaultValue="86" /></label>
              <fieldset className="tgroup">
                <legend>How do you like it to fit?</legend>
                <div className="seg" id="fitPref">
                  <button data-pref="-1" aria-pressed="false">Close</button>
                  <button data-pref="0" aria-pressed="true">True to size</button>
                  <button data-pref="1" aria-pressed="false">Relaxed</button>
                </div>
              </fieldset>
              <fieldset className="tgroup">
                <legend>For</legend>
                <div className="seg" id="fitPiece" />
              </fieldset>
            </div>
            <div className="fit-result" aria-live="polite">
              <div className="ring-wrap">
                <svg viewBox="0 0 120 120" className="ring" aria-hidden="true"><circle cx="60" cy="60" r="52" className="track" /><circle cx="60" cy="60" r="52" className="bar" id="ringBar" /></svg>
                <div className="ring-in"><span className="mono">YOUR SIZE</span><b id="fitSize">S</b><small id="fitConf">92% confidence</small></div>
              </div>
              <table className="conv" id="fitConv"><caption className="sr-only">Your size in other systems</caption><tbody /></table>
              <svg viewBox="0 0 160 300" className="body" id="fitBody" aria-hidden="true">
                <path className="sil" d="M80 18c11 0 18 8 18 19s-7 20-18 20-18-9-18-20 7-19 18-19zM56 66c8-5 16-7 24-7s16 2 24 7c8 5 11 14 12 24l3 46c1 8-3 12-8 12l-4-48-3 52c3 22 4 40 3 56l-6 66c-1 7-11 7-12 0l-6-60-6 60c-1 7-11 7-12 0l-6-66c-1-16 0-34 3-56l-3-52-4 48c-5 0-9-4-8-12l3-46c1-10 4-19 12-24z" />
                <ellipse className="zone" id="zBust" cx="80" cy="100" rx="26" ry="10" />
                <ellipse className="zone" id="zWaist" cx="80" cy="132" rx="21" ry="8" />
                <ellipse className="zone" id="zHip" cx="80" cy="162" rx="28" ry="10" />
              </svg>
              <ul className="zones" id="fitZones" />
              <p className="note" id="fitNote" />
            </div>
          </div>
        </section>

        {/* SHOP */}
        <section className="shop" id="shop" aria-labelledby="shop-h">
          <div className="wrap">
            <div className="shop-head">
              <div>
                <p className="eyebrow">Chapter 04 · The collection</p>
                <h2 id="shop-h" data-reveal>Three pieces. <em>Three</em> crafts.</h2>
              </div>
              <p className="note" id="dutyNote">Inclusive of all taxes</p>
            </div>
            <div className="grid" id="grid" />
          </div>
        </section>

        {/* LOOKBOOK (night theme) */}
        <section className="lookbook night" id="lookbook" aria-labelledby="look-h">
          <div className="wrap look-grid">
            <div className="look-media" id="lookMedia">
              <img src="/img/lookbook.jpg" alt="A model in the indigo Neel Co-ord with gold hoops and a printed tote on a dark runway" loading="lazy" width="1024" height="1536" />
            </div>
            <div className="look-copy">
              <p className="eyebrow sig">Chapter 05 · Shop the look</p>
              <h2 id="look-h" data-reveal>Tap the look.<br /><em>Wear</em> the look.</h2>
              <p className="lead">Every piece in the photograph is shoppable. Tap a point, or add the whole look in one go with the bundle price.</p>
              <ul className="look-list" id="lookList" />
              <div className="bundle" id="bundle" />
            </div>
          </div>
        </section>

        {/* PROOF */}
        <section className="proof" id="proof" aria-labelledby="proof-h">
          <div className="wrap">
            <p className="eyebrow">Chapter 06 · Why it sells</p>
            <h2 id="proof-h" data-reveal>Fashion meets technology.<br /><em>Sales</em> follow.</h2>
            <div className="stats">
              <article className="stat"><b data-count="94">94</b><span className="u">%</span><p>average conversion lift for Shopify merchants who add 3D content to their stores.</p><cite>Shopify</cite></article>
              <article className="stat"><b data-count="65">65</b><span className="u">%</span><p>more likely to order: Rebecca Minkoff shoppers who viewed a product in AR.</p><cite>Shopify, Rebecca Minkoff case study</cite></article>
              <article className="stat"><b data-count="53">53</b><span className="u">%</span><p>of apparel brands name size and fit as the top reason for online returns.</p><cite>Coresight Research</cite></article>
              <article className="stat"><b data-count="80">80</b><span className="u">%</span><p>of apparel brands that use a size recommender say it lifts conversion.</p><cite>Coresight Research</cite></article>
            </div>
            <div className="map">
              <div className="map-row"><span>Virtual try-on</span><i /><b>Conversion and confidence</b></div>
              <div className="map-row"><span>Fit finder</span><i /><b>Fewer size returns</b></div>
              <div className="map-row"><span>WebGL fabric</span><i /><b>Time on page, perceived value</b></div>
              <div className="map-row"><span>Shop the look</span><i /><b>Average order value</b></div>
              <div className="map-row"><span>Local price, duties included</span><i /><b>Checkout completion abroad</b></div>
            </div>
          </div>
        </section>

        {/* STUDIO CTA */}
        <section className="studio night" id="studio">
          <div className="wrap studio-grid">
            <div>
              <p className="eyebrow sig">Built by Claraverse</p>
              <h2>Want this on <em>your</em> Shopify store?</h2>
            </div>
            <div>
              <ul className="ticks">
                <li><Check />Virtual try-on and fit finder, wired to your Shopify products</li>
                <li><Check />WebGL and 3D product scenes that load fast on mobile</li>
                <li><Check />Scrollytelling launch pages for collections and drops</li>
                <li><Check />Local prices, duties and sizes for India, the US and Europe</li>
              </ul>
              <div className="row">
                <a className="btn light" href="https://cal.com/claraverse/dravyabansal" rel="noopener">Book a call</a>
                <a className="btn ghost-light" href="https://contra.com/dravyabansal" rel="noopener">See more work</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-grid">
          <span className="wm">TARAVEL</span>
          <p className="note">TARAVEL is a design concept by Claraverse, a 3D e-commerce studio in Mumbai. It is not a real brand: the products, prices, models and offers are illustrative, images are AI-generated, and nothing is for sale. Figures in Chapter 06 are published industry data from the sources named.</p>
        </div>
      </footer>

      <div className="drawer" id="pdp" role="dialog" aria-modal="true" aria-labelledby="pdp-h" hidden>
        <div className="drawer-in wide" id="pdpIn" />
      </div>
      <div className="drawer" id="bag" role="dialog" aria-modal="true" aria-labelledby="bag-h" hidden>
        <div className="drawer-in" id="bagIn" />
      </div>
      <div className="toast" id="toast" role="status" aria-live="polite" />
      <Store />
    </>
  );
}
