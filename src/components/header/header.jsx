import adidas from "../../assets/icons/adidas - png.png"
import user from "../../assets/icons/Conta.png"
import cart from "../../assets/icons/Lista de Desejos.png"
import search from "../../assets/icons/Pesquisar.png"

function Header(){
    return (
        <div>
            <ul className="flex gap-5 items-center justify-center mt-3">
                <li>
                    <img src={adidas} alt="" />
                </li>
                <li>WOMAN</li>
                <li>MAN</li>
                <li>KIDS</li>
                <li>SPORTS</li>
                <li>ADDIDAS WORLD</li>
                <li></li>
                <li> <img src= {search}alt="" /></li>
                <li><img src={user} alt="" /></li>
                <li><img src={cart} alt="" /></li>
            </ul>
        </div>
    )
}

export default Header