import cover from "../../assets/images/Cover Image.png"
import arrow from "../../assets/icons/Seta Botão.png"

function Hero(){
    return(
    <div 
      className="w-full h-96 bg-cover bg-center flex flex-col justify-center text-white text-left mt-5"
      style={{ backgroundImage: `url(${cover})` }}
    >
      <h1 className="text-4xl font-bold drop-shadow-lg ml-5 text-red-500">
        ADDICLUB. 
      </h1>
      <h1 className="text-4xl font-bold drop-shadow-lg ml-5 text-red-500">
        IS SHOWING OFF.
      </h1>
      <p className="text-lg mt-2 ml-5">
        Exclusive releases for our members and more ways
      </p>
        <p className="text-lg mt-0.1 ml-5">
to unlock those things that you love.
      </p>
<div className="flex items-center gap-0.1 ml-5 mt-2">
                 <img src={arrow} alt="" />
                 <p className="text-lg mt-0.1 ml-5">
      </p>
      
SEE MORE

</div>

<div className="flex items-center gap-0.1 ml-5 mt-1">
                 <img src={arrow} alt="" />
                 <p className="text-lg mt-0.1 ml-5">
      </p>
      
BUY NOW

</div>
    </div>
  );
}

export default Hero