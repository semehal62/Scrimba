import Twitter from "./assets/Twitter.png"
import Facebook from "./assets/Facebook.png"
import Instagram from "./assets/Instagram.png"
import Github from "./assets/GitHub.png"
export default function Header(){
    return(
        <>
            <div className="footer">
                <a href="#"><img src= {Twitter}/></a>
                <a href="#"><img src= {Facebook}/></a>
                <a href="#"><img src= {Instagram}/></a>
                <a href="#"><img src= {Github}/></a>
            </div>
        </>
    )
}