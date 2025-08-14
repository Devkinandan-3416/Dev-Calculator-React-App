import styles from './Display.module.css'

function Display({dispVal}) {
    return <input className={styles.displayBox} type="text" id="displayBox" value={dispVal} readOnly/>
}

export default Display;