import styles from './Login.module.css'
import Fifa from '../assets/fifa26.avif'

function App() {
  return (
 <>
      <section className={style.foto}><img src={Fifa} alt="" /></section>
     <section className={style.login}>

      <h1>Fifa</h1>

      <div className={style.caixa}>

      <div className={style.conta}>
      <p>Email</p>
      <input type="text" placeholder='Email'/>
      </div>

      <div className={style.conta}>
      <p>Senha</p>
      <input type="passoword" placeholder='Senha'/>
      </div> 

      <button>Entrar</button>
      <p>Não tem conta? <a href="http://">Criar</a></p>
      </div>

      </section>
    </>
  )
}

export default App
