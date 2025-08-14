import styles from './Button.module.css';

function Button({btns, OnBtnClick}) {
    return (
        <div className={styles.btnContainer}>
            {
                btns.map((btnName, index) => {
                    return <button key={index} onClick={() => OnBtnClick(btnName)} className={styles.btn}>{btnName}</button>
                })
            }
        </div>
    )
}

export default Button