import { motion } from 'motion/react'
import doom from '../assets/DOOMROSS.png';


const infos = [
    {value: 'BSIT', label: 'COURSE'},
    {value: '2nd Year (Current)', label: 'LEVEL'},
    {value: 'Cavite State University (CvSU)', label: 'SCHOOL'}
]

function About(){
    return(
        <>
            <section className="about" id="about">
                <div className="about-me">
                    <div className="about-top">
                        
                        <motion.figure
                            className="about-frame"
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                        >
                            <img src={doom} alt="Ross wearing a handmade Dr Doom mask" width="640" height="800" />
                            <figcaption>ROSS · DR DOOM BUILD</figcaption>
                        </motion.figure>

                        <div className="about-text">
                            <h1>Justin Ross Estacio</h1>
                            <p>I'm a 2nd year Information Technology student. I'm always curious about cool things in technology.</p>
                            <p>Right now, my skills aren't that great yet, but I'm willing to learn, especially when it comes to web development and game development.</p>
                            <br />
                            <p>My focus tech stack right now: 
                            <br /><span style={{color: 'orange'}}><i className="fa-brands fa-html5"></i></span> html,<span style={{color: 'skyblue'}}><i className="fa-brands fa-css3-alt"></i></span> css, and <span style={{color: 'yellow'}}><i className="fa-brands fa-js"></i></span> javascript for  <span style={{fontSize: '16px', backgroundColor: 'gray', color: 'black', padding: '4px', borderRadius: '24px'}}><i className="fa-solid fa-desktop"></i></span> web development.</p>
                            <p>C# for game development.</p>
                            
                        </div>
                    </div>

                    <div className="short-info">
                        {infos.map((info) =>(
                            <div className="info" key={info.label}>
                                <strong>{info.value}</strong>
                                <span>{info.label}</span>
                            </div>
                        ))}
                    </div>
                    
                </div>
            </section>
        </>
    )
}
export default About;