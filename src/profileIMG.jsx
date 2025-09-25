

function ProfileImg() {
    const img = './src/assets/rain_iphone_enhanced.jpg';
    const handleClick = (e) => {
        e.target.style.display = 'none';
    }

    return (
        <div>
            <img onClick={(e) => handleClick(e)} src={img} />
        </div>
    );
}

export default ProfileImg;