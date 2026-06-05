import './style.css'
import {Nav} from './components/layout/Nav.js'
import {Header} from './components/layout/Header.js'
import {SocialProve} from './components/ui/SocialProve.js'
import {About} from './components/ui/About.js'
import {Benefits} from './components/ui/Benefits.js'
import {Plans} from './components/ui/Plans.js'
import {Faq} from './components/ui/Faq.js'
import {Contact} from './components/ui/Contact.js'
import {Footer} from './components/layout/Footer.js'


document.querySelector('#app').innerHTML = `
<main>
  ${Nav()}
  ${Header()}
  ${SocialProve()}
  ${About()}
  ${Benefits()}
  ${Plans()}
  ${Faq()}
  ${Contact()}
  ${Footer()}
</main>
`

