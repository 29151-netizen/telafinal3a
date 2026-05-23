import styles from './Cadastro.module.css'
import Fifa from '../assets/fifa26.avif'

function Cadastro() {
  return (
    <>
      <section className={style.foto}><img src={Fifa} alt="" /></section>
      <section className={style.login}>

      <h1>Fifa</h1>

      <div className={style.caixa}>

  <div className={style.conta}>
      <p>usuario</p>
      <input type="text" placeholder='usuario'/>
      </div>

      <div className={style.conta}>
      <p>Email</p>
      <input type="text" placeholder='Email'/>
      </div>

      <div className={style.conta}>
      <p>Senha</p>
      <input type="passoword" placeholder='Senha'/>
      </div> 

<div className={style.conta}>
      <p>confirmar</p>
      <input type="passoword" placeholder='Senha'/>
      </div> 

      </div>


      </section>
    </>
  )
}
export default Cadastro
