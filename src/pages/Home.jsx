function Home() {
  return (
    <>
      <nav>
        <img src="/apexlogo.png" className="navlogo" />
        <h1 className="navtitle">ASSAULTR</h1>
      </nav>
      <div className="container">
        <div className="pesadas div">
          <img src="/pesada.png" className="bimg" />
          <div className="principal">
            <h1 className="texto">HEAVY GUNS</h1>
            <img src="/pesada.png" className="dimg gimg" />
          </div>
          <h1 className="rojo dtext">
            Weapons that use Heavy Rounds tend to deal more damage per round but
            fire slower and have more bullet drop compared to weapons in its
            class that use other types of ammo.
          </h1>
          <a className="link" href="/Guns/Heavy.html">
            See more
          </a>
        </div>

        <div className="livianas div">
          <img src="/liviana.png" className="bimg" />
          <div className="principal">
            <h1 className="texto">LIGHT GUNS</h1>
            <img src="/liviana.png" className="dimg" />
          </div>
          <h1 className="rojo dtext">
            Weapons that use Light Rounds tend to have a faster fire rate but deal
            less damage per round compared to weapons in its class that use other
            types of ammo.
          </h1>
          <a className="link" href="/Guns/Light.html">
            See more
          </a>
        </div>

        <div className="energia div">
          <img src="/energia.png" className="bimg" />
          <div className="principal">
            <h1 className="texto">ENERGY GUNS</h1>
            <img src="/energia.png" className="dimg" />
          </div>
          <h1 className="rojo dtext">
            Energy weapons tend to have a discrete fire rate; their bullets are
            not affected by drag and tend to travel faster and drop less compared
            to another types of weapons.
          </h1>
          <a className="link" href="/Guns/Energy.html">
            See more
          </a>
        </div>

        <div className="escopetas div">
          <img src="/escopeta.png" className="bimg" />
          <div className="principal">
            <h1 className="texto">SHOTGUNS</h1>
            <img src="/escopeta.png" className="dimg" />
          </div>
          <h1 className="rojo dtext">
            Shotgun Shells are used by shotguns. They have a different kind of
            spray, for example, the peacekeeper has a star pattern, but the
            mastiff has a linear one.
          </h1>
          <a className="link" href="/Guns/Shotgun.html">
            See more
          </a>
        </div>

        <div className="snipers div">
          <img src="/sniper.png" className="bimg" />
          <div className="principal">
            <h1 className="texto">SNIPERS</h1>
            <img src="/sniper.png" className="dimg" />
          </div>
          <h1 className="rojo dtext">
            Snipers can cause "collateral" shots, piercing through multiple
            enemies if they are close enough to each other. The Charge Rifle does
            not pierce through players.
          </h1>
          <a className="link" href="/Guns/Sniper.html">
            See more
          </a>
        </div>

        <div className="arcos div">
          <img src="/Arrows.png" className="bimg" />
          <div className="principal">
            <h1 className="texto">BOCEK</h1>
            <img src="/Arrows.png" className="dimg" />
          </div>
          <h1 className="rojo dtext">
            Single shot arrows can be picked up if they hit on terrain or they can
            be collected in the death box of the player who has been hit.
          </h1>
          <a className="link" href="http://www.google.com">
            See more
          </a>
        </div>
      </div>
    </>
  );
}

export default Home;
