function HeavyDetail() {
  return (
    <>
      <nav>
        <a href="/index.html" className="nava">
          <img src="/apexlogo.png" className="navlogo" />
          <h1 className="navtitle">ASSAULTR</h1>
        </a>
      </nav>
      <div className="gdesc pesadas">
        <h1 className="gdesctitle">30-30 REPEATER</h1>
        <h2 className="gdescsubtitle">CLOSE/MID-RANGE FIGHTS</h2>
        <div className="gun">
          <img src="/Guns/heavy/30-30.png" className="gdescimg" />
          <div className="attachmentbox">
            <img src="/Attachments/Barrel_Stabilizer.png" className="attachment" />
            <img src="/Attachments/Extended_Heavy_Mag.png" className="attachment" />
            <div className="opticbox">
              <img
                src="/Optics/2x-4xvariableaogpng.png"
                id="pic2"
                tabIndex="0"
                className="attachment"
              />
              <div className="opticboxoptions" id="opticboxoptions">
                <img src="/Optics/1xhcogclassicpng.png" className="opattachment" />
                <img src="/Optics/1xholopng.png" className="opattachment" />
                <img src="/Optics/1x-2xvariableholopng.png" className="opattachment" />
                <img src="/Optics/2xhcogbruiserpng.png" className="opattachment" />
                <img src="/Optics/3xhcograngerpng.png" className="opattachment" />
              </div>
            </div>
            <img src="/Attachments/Sniper_Stock.png" className="attachment" />
            <img src="/Hopups/Shatter_Caps.png" className="attachment" />
          </div>
        </div>
        <div className="pattern">
          <h1 className="patterndesc">SPRAY PATTERN:</h1>
          <img src="/sprays/3030.png" id="pic" tabIndex="0" alt="" className="patternimg" />
        </div>
      </div>
    </>
  );
}

export default HeavyDetail;
