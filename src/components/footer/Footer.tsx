import logo from '../../assets/img/logo_dalia.png'
import './Footer.css';
import QuemSomos from '../quemSomos/QuemSomos';


export default function Footer() {
    return (
        <footer>
            <div className="footer_container">
                <nav className="footer_nav">
                    <QuemSomos />
                </nav>
                <img src={logo} alt="logo" className="logo dalia" />
                <nav className="footer_nav">
                    <a href="https://www.instagram.com/daliajoalheria_?evlk=MW1rd2plMGVoMmJ6bw==" target='_blank'>Instagram</a>
                    <a href="https://facebook.com" target='_blank'>Facebook</a>
                </nav>
            </div>
        </footer>

    );
}