import { useState } from 'react'
import './App.css'

import logoImg from './assets/logo.jpg'

function App() {
  const [textoFrase, setTextoFrase] = useState("")
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(0)

  const allFrases = [
    {
      id: 1,
      nome: "Motivação",
      frases: [
        'Você é capaz de conquistar tudo aquilo que deseja, basta acreditar, persistir e nunca deixar de tentar.', 
        'A vida é feita de escolhas e atitudes, então escolha acreditar em si mesmo e agir com coragem todos os dias.', 
        'Mesmo que o caminho pareça difícil, lembre-se que cada passo dado com fé te aproxima do seu grande objetivo.', 
        'Acredite no seu potencial, pois você tem dentro de si a força necessária para transformar sonhos em realidade.', 
        'Não espere por milagres, seja você a mudança que deseja ver no mundo e inspire outros com sua determinação.'
      ]
    },
    {
      id: 2,
      nome: "Bom dia",
      frases: [
        'Bom dia! Que sua jornada hoje seja leve, produtiva e cheia de motivos para sorrir com gratidão e esperança.', 
        'Que o sol ilumine seus passos e que cada desafio seja vencido com coragem, fé e muita determinação interior.', 
        'Acorde com propósito, abrace as oportunidades e transforme este dia em uma página linda da sua história pessoal.', 
        'Comece o dia acreditando em si mesmo, pois você tem tudo o que precisa para fazer este momento valer a pena.', 
        'Hoje é um presente! Aproveite cada instante com alegria, sabedoria e a certeza de que coisas boas estão por vir.'
      ]
    }
  ]

  function handleSwitchCategory(index: number) {
    setCategoriaSelecionada(index);
  }

  function gerarFrase() {
    let numeroAleatorio = Math.floor(Math.random() * allFrases[categoriaSelecionada].frases.length)
    setTextoFrase(` "${allFrases[categoriaSelecionada].frases[numeroAleatorio]}" `)
  }


  return (
   <div className='container'>
      <img className='logo' src={logoImg} alt="Logo frases" />
      <h2 className='title'>Categoria</h2>
      <section className='category-area'>
        {allFrases.map( (item, index) => (
          <button key={item.id} className='category-button' 
          style={ {
            borderWidth: item.nome === allFrases[categoriaSelecionada].nome ? 2 : 0,
            borderColor: "#1fa4db"
          } }
          onClick={ () => handleSwitchCategory(index)}
          >
            {item.nome}
            </button>
        ) )}
       
      </section>
    
      <button className='button-frase' onClick={gerarFrase}>Gerar frase</button>

      {textoFrase !== '' && <p className='texto-frase'>{textoFrase}</p>}

   </div>
  )
}

export default App
