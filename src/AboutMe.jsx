import './AboutMe.css'

export default function AboutMe() {
    return (
        <div className="about-container">
            <div className="text">
                <p>
                    My name is Lucas Standridge, and I am a rising senior at American University <br />
                    I am a varsity athlete on the swim team there, and it occupies a lot of my time during the school year <br />
                    To learn about my swimming, click
                    <a href="https://www.swimcloud.com/swimmer/1433964/" target="_blank" rel="noopener noreferrer"> here</a>. <br />
                    When I am not swimming or in class, I love to read, play games, or work on smaller projects (like this website!)
                </p>
            </div>

            <div className='image-block'>
                <img src="/assets/swimming.jpg" className="swimming-img" alt="a picture of me" /> <br></br>
                <p className='caption'>That's me on the blocks! </p>
            </div>
        </div>
    )
}
