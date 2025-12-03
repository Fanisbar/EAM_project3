import "../styles/home_header.css"

import mypetlogo from '../media/mypet_logo_white.png';

function home_header(){
    return (
        <header>
            <div className="logo">
                <img src={mypetlogo} alt="myPet Logo"/>
                {/* onClick={() => navigate(userData ? userData.type === "nanny" ? "/nanny-home" : "/parent-home" : "Loading...")} */}
            </div>
        </header>
    );
}

export default home_header;