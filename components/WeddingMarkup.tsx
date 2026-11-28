import { WEDDING } from "@/lib/config";
import { archSVG } from "@/lib/archSvg";
import { calendarURL, personHTML, schedHTML, infoHTML, numsHTML, countHTML } from "@/lib/content";

/* Static markup (server component). Saara content server pe banta hai, taaki load pe layout na hile.
   initWedding() sirf interactive cheezein chalata hai (countdown, music, intro, animations). */
const html = (__html: string) => ({ __html });

export default function WeddingMarkup() {
  const W = WEDDING;
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <symbol id="orn" viewBox="0 0 190 16"><path d="M0 8H74M116 8H190" stroke="#C8A45C" strokeWidth="1"/><path d="M95 1L104 8L95 15L86 8Z" fill="none" stroke="#C8A45C" strokeWidth="1.2"/><circle cx="78" cy="8" r="2" fill="#C8A45C"/><circle cx="112" cy="8" r="2" fill="#C8A45C"/></symbol>
        </defs>
      </svg>

      <div id="intro" role="dialog" aria-label="शुभ विवाह निमंत्रण">
        <div className="doors" aria-hidden="true">
          <div className="door l"><div className="face"><div className="frm"></div><div className="arc"><i></i></div><div className="pnl"></div><div className="pnl low"></div><div className="ring"></div><div className="stile"></div></div></div>
          <div className="door r"><div className="face"><div className="frm"></div><div className="arc"><i></i></div><div className="pnl"></div><div className="pnl low"></div><div className="ring"></div><div className="stile"></div></div></div>
        </div>
        <div className="seam" aria-hidden="true"></div>
        <div className="garland itor idle" aria-hidden="true"></div>
        <video id="introVid" className="ivid" muted playsInline preload="auto" aria-hidden="true"></video>
        <button className="skip" id="skipBtn" type="button" hidden>आगे बढ़ें</button>
        <div className="emb">
          <svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="72" fill="none" stroke="#C8A45C" strokeWidth="1"/><circle cx="75" cy="75" r="66" fill="none" stroke="#C8A45C" strokeWidth=".6" strokeDasharray="1.5 4"/><text x="75" y="88" textAnchor="middle" style={{ fontFamily: "var(--display)" }} fontSize="44" fill="#E6CF9A">S&#160;&amp;&#160;A</text></svg>
          <div className="sv">॥ श्री गणेशाय नमः ॥</div>
          <div className="nm">{W.brideHi} <span>संग</span> {W.groomHi}</div>
          <div className="sub">शुभ विवाह निमंत्रण</div>
          <button className="gbtn" id="openBtn" type="button">निमंत्रण खोलें</button>
        </div>
      </div>

      <button className="mus" id="mus" type="button" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path id="wave" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>
        <span id="musT">संगीत बंद</span>
      </button>


      <header className="hero bleed on-em grainy" id="top"><div className="garland idle" aria-hidden="true"></div><div className="bokeh paused" aria-hidden="true"><i style={{ left: '6%', top: '30%', width: '60px', height: '60px', animationDelay: '-1s' }}></i><i style={{ left: '18%', top: '72%', width: '90px', height: '90px', animationDelay: '-3s' }}></i><i style={{ left: '34%', top: '16%', width: '46px', height: '46px', animationDelay: '-5s' }}></i><i style={{ left: '48%', top: '60%', width: '70px', height: '70px', animationDelay: '-2s' }}></i><i style={{ left: '58%', top: '10%', width: '110px', height: '110px', animationDelay: '-6s' }}></i><i style={{ left: '70%', top: '80%', width: '64px', height: '64px', animationDelay: '-4s' }}></i><i style={{ left: '84%', top: '26%', width: '86px', height: '86px', animationDelay: '-7s' }}></i><i style={{ left: '92%', top: '62%', width: '50px', height: '50px', animationDelay: '-1s' }}></i><i style={{ left: '40%', top: '88%', width: '54px', height: '54px', animationDelay: '-8s' }}></i><i style={{ left: '76%', top: '45%', width: '44px', height: '44px', animationDelay: '-3s' }}></i></div><canvas id="petals" aria-hidden="true"></canvas>
        <div className="in">
          <div className="htext">
            <p className="shk">॥ शुभ विवाह ॥</p>
            <h1 className="names foil" aria-label={`${W.brideHi} संग ${W.groomHi}`}><span>{W.brideHi}</span><em>संग</em><span>{W.groomHi}</span></h1>
            <div className="hmeta"><span><b>{W.dateHi.d}</b> {W.dateHi.m}</span><span>{W.dateHi.w}</span><span>{W.venue.city}</span></div>
            <p className="lead">दो परिवार, एक नया रिश्ता। हल्दी की रौनक से लेकर सात फेरों तक, हर रस्म में आपका साथ और आशीर्वाद चाहिए।</p>
            <div className="count" id="count" dangerouslySetInnerHTML={html(countHTML())} />
          </div>
          <div className="arch" id="arch" dangerouslySetInnerHTML={html(archSVG(W))} />
        </div>
      </header>

      <section className="letter bleed" id="parivaar">
        <div className="in">
          <div className="kick">सादर आमंत्रण</div>
          <h2 id="letterH">आपकी उपस्थिति से ही यह मंगल अवसर पूर्ण होगा</h2>
          <p className="lt">ईश्वर की असीम कृपा और बड़ों के आशीर्वाद से हमारे बच्चों का विवाह तय हुआ है। आप सपरिवार पधारकर नव-दंपती को अपना आशीर्वाद दें।</p>
          <svg className="orn" aria-hidden="true"><use href="#orn"/></svg>
          <div className="fam">
            <div><div className="rel">वधु पक्ष</div><div className="who" id="famB">{W.families.bride.names}</div><p id="famBt">{W.families.bride.text}</p></div>
            <div><div className="rel">वर पक्ष</div><div className="who" id="famG">{W.families.groom.names}</div><p id="famGt">{W.families.groom.text}</p></div>
          </div>
        </div>
      </section>


      <section className="cpl bleed on-em grainy" id="couple">
        <div className="in">
          <div className="sec-h"><div className="kick">मिलिए</div><h2 id="cplH">हमारी जोड़ी</h2></div>
          <div className="row">
            <div className="pp" id="ppB" dangerouslySetInnerHTML={html(personHTML(W.people.bride, W.brideHi, W.bride[0]))} />
            <div className="amp" aria-hidden="true">&amp;</div>
            <div className="pp" id="ppG" dangerouslySetInnerHTML={html(personHTML(W.people.groom, W.groomHi, W.groom[0]))} />
          </div>
        </div>
      </section>


      <section className="sched bleed" id="events">
        <div className="in">
          <div className="sec-h">
            <div className="kick">चार दिन, छह रस्में</div>
            <h2>शादी के रंग</h2>
            <p>हर रस्म का अपना रंग और अपनी रौनक है। समय और पहनावा देखकर तैयार रहिए।</p>
          </div>
          <div id="sched" dangerouslySetInnerHTML={html(schedHTML(W))} />
        </div>
      </section>

      <section className="venue bleed on-em grainy" id="venue">
        <div className="in grid">
          <div>
            <div className="kick">पधारिए</div>
            <h2 id="vName">{W.venue.name}</h2>
            <p className="addr" id="vAddr">{W.venue.addr}</p>
            <div className="acts"><a className="gbtn solid" id="vMap" href={W.venue.map} target="_blank" rel="noopener">नक्शे पर देखें</a><a className="gbtn" id="cal" href={calendarURL(W)} target="_blank" rel="noopener">कैलेंडर में जोड़ें</a></div>
          </div>
          <div className="info" id="info" dangerouslySetInnerHTML={html(infoHTML(W))} />
        </div>
      </section>


      <footer className="fin bleed" id="contact">
        <div className="in">
          <div className="kick">कोई सवाल?</div>
          <p>किसी भी जानकारी के लिए परिवार से सीधे संपर्क करें।</p>
          <div className="nums" id="nums" dangerouslySetInnerHTML={html(numsHTML(W))} />
          <svg className="orn" aria-hidden="true"><use href="#orn"/></svg>
          <p className="await">आपके आगमन की प्रतीक्षा में</p>
          <div className="sig">{W.familySign}</div>
        </div>
      </footer>

    </>
  );
}
