//import './Button.css';
// Import for module CSS:
import styles from './Button.module.css'

// Inline:

/*
const buttonStyle = {
    backgroundColor: 'black',
    color: 'white',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    padding: '10px 20px',
    margin: '10px',
    height: '50px',
    width: '150px',
    fontSize: '20px',
};

export function Button({ label }: { label:string }) {
    return <button style={buttonStyle}>{label}</button>
}
*/

// Function for normal CSS import:

// export function Button({ label }: { label:string }) {
//     return <button className="button">{label}</button>
// }

// Function for module CSS import:

export function Button({ label }: { label:string }) {
    return <button className={ styles.button }>{ label }</button>
}



