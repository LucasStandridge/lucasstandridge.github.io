import './Projects.css'

export default function AboutMe() {
    return (
        <>
            <p>
                The following is a list of my projects and a brief description of them. <br></br>
                I tend to work on things that interest me in my free time, but there are some other projects that I did to expand my knowledge on certain subjects
            </p>

            <div className="project-card">
                <div className='project-info'>
                    <h3>Pokemon Website</h3>
                    A website that I used to practice multiple thing, such as saving logins. It includes saving usernames and passwords (via JSON, NOT a secure database)
                    Once logged in, you can save favorite Pokemon, create teams, or just browse pokemon. <br></br>
                </div>
                <img src='/assets/pokemon-website-img1.png' className='project-img'></img>
                <img src='assets/pokemon-website-team-img.png' className='project-img'></img> <br></br>

                <a href="https://csc336-fall2025-bmdg.onrender.com/teams" target='_blank' rel="noopener referrer">
                    Visit the Website</a> <br></br>
                <a href="https://github.com/LucasStandridge/csc336-fall2025/tree/main/final" target='_blank' rel="noopener referrer">
                    View the Github source code.</a>
            </div>

            <div className='project-card'>
                <div className='project-info'>
                    <h3>Recipe Reader</h3>
                    This is a project that I had completed for a catering business (JSCatering LLC).
                    Their issue was that they had thousands of docx files that each contained 3-5 recipes,
                    but they wanted a master file that could easily give them access to each individual
                    recipe. So, this application takes in files (or a folder of files), reads them,
                    and sorts them into an excel spreadsheet that contains links to html pages of each recipe. <br></br>
                </div>
                <img src='/assets/recipe-reader-app.png' className='project-img'></img>
                <img src='assets/recipe-reader-ex-recipe.png' className='project-img'></img> <br></br>
                <a href="https://github.com/LucasStandridge/lucas_standridge_projects/tree/main/PythonProjects/Recipe_Reader" target='_blank' rel="noopener referrer">
                    Link to Github source code</a>
            </div>

            <div className='project-card'>
                <div className='project-info'>
                    <h3>First Game</h3>
                    This is my favorite project, and the one that I have dedicated the most time to.
                    It was inspired by a lot of my favorite games, like Dark Souls and Slay the Spire.
                    I attempt to capture elements from both. It is very much not finished, and a work in
                    progress. Maybe one day it will be a fraction of my vision for it, but for the most
                    part it is really just practice for Godot, so that I can learn more about game development. <br></br>
                </div>
                <img src='assets/game-img-battle.png' className='project-img'></img>
                <img src='assets/game-img-map.png' className='project-img'></img> <br></br>

                <a href="https://github.com/LucasStandridge/lucas_standridge_projects/tree/main/Godot/DeckBuilding%20Roguelike%20Project%202" target='_blank' rel="noopener referrer">
                    Link to Github source code</a>
            </div>

            <div className='project-card'>
                <div className='project-info'>
                    <h3>AI Sun API Reader and Predictor</h3>
                    This project involved having training an AI model to read a dataset of images of the sun,
                    and using that to predict the amount of energy emitted by the Sun. There are no images for this one. <br></br>
                </div>
                <a href="/assets/tsi-measurement-notebook.ipynb" download>Download Code</a>
            </div>
        </>
    )
    //test comment
}