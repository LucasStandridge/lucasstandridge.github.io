export default function Home(){
    return(
        <div className = 'welcome-container'>
            <div className = 'text'>
                <p>
                    Welcome to my portfolio! <br></br>
                    Thank you for taking the time to look at my website <br></br>
                    Please click around to learn about me and my qualifications.<br></br>
                </p>
            </div>
            <img src = '/assets/me.webp' className="profile-img" alt="a picture of me"></img>
        </div>
    )
}