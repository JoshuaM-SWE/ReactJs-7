
function Button() {

    const handleClick = (e) => e.target.textContent = 'outch';

    return (

            <button onClick={(e) =>handleClick(e)}>Click me </button>


    );
}

export default Button;