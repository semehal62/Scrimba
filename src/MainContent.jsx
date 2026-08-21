import Mail from "./assets/Mail.png"
import linkedin from "./assets/linkedin.png"
export default function MainContent(){
    return(
        <>
        <main className="Maincontent">
            <div className="name">
                <h1>Laura Smith</h1>
                <h3>Frontend Developer</h3>
                <h4><a href="#">laurasmith.website</a></h4>
            </div>    
            <div className="profile">
                <button type="#" className="Email">
                    <img src= {Mail} alt="" />
                    Email
                </button>
                <button type="#" className=" Linkedin">
                    <img src= {linkedin} alt="" />

                    Linkedin
                </button>
            </div>
            <div className="info">
                <div className="About">
                    <h1>About</h1>
                    <p>I am a frontend developer with a particular interest 
                        in making things simple and automating daily 
                        tasks. I try to keep up with security and best 
                        practices, and am always looking for new things to learn.</p>
                </div>
                <div className="Interests">
                    <h1>Interests</h1>
                    <p>Food expert. Music scholar. Reader. Internet 
                        fanatic. Bacon buff. Entrepreneur. Travel geek. Pop 
                        culture ninja. Coffee fanatic.</p>
                </div>
            </div>
        </main>
        </>
    )
}