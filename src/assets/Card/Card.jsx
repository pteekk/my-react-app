import profilePic from '../B.jpg'
import styles from './Card.module.css'

function Card(){

    return(
        <div className="card">
            <img className="card-image" src={profilePic} style={{ width: '100px', height: '100px' }} alt="pix"></img>
            <h2 className="card-title" >Tech Priceless</h2>
            <p className="card-text" >I manage tech products and startups, teach  kids basic ICT and sings gospel songs</p>
            <button className={styles.button}>Click Me</button>
        </div>
    );
    
}

export default Card