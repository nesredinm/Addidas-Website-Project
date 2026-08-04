import noticeIcon from '../../assets/icons/Seta Avisos.png'

function Notice(){
    return(
        <>
            <div className='flex items-center justify-center gap-2 text-yellow-500 pt-1 bg-black'>
                    <p>NEW COLLABS FOR THIS WEEK. CHECK OUT THE ADICLUB FOR MORE 
                    </p>
                    <img src={noticeIcon} alt="Notice Icon"/>
            </div>
        </>
    )
}

export default Notice;