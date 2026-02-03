import React from 'react'
import style from "./Navbar.module.css"
import { useNavigate, NavLink } from 'react-router-dom'
// import Modawen from '../Modawen/Modawen'
// import img from '../../assets/ogo-GdqARQRt.png'
import Home from './../Home/Home';

export default function Navbar() {
const navigate = useNavigate();
    function btn() {
        navigate('/Modawen'); 

    }
    function ibg() {
        navigate('/'); 

    }

 
    return (
        <nav className={`navbar navbar-expand-lg fixed-top ${style.bgbodytertiary}`}>
            <div className=" container">
                <div className="d-flex justify-content-center gap-2">
                    <div onClick={ibg} className="navbar-brand">
                        <img src="./public/logo-GdqARQRt.png" alt="Logo"  className="d-inline-block align-text-top" />
                    </div>
                    <div>
                        <p className='m-0 fs-5'>عدسة</p>
                        <span className={`${style.spanmdap} fw-light`}>عالم التصوير الفوتوغرافي</span>
                    </div>
                   
                </div>


                <button className={`${style.navbartoggler} navbar-toggler`} type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className={`${style.navbartogglericon} navbar-toggler-icon`}></span>
                </button>

                <div className={`${style.navbar} collapse navbar-collapse`} id="navbarNav">
                    <div className={`${style.but}`}>
                        <ul className={` navbar-nav`}>
                            <li className="nav-item">
                                <NavLink className={`${style.alink} nav-link `} aria-current="page" to="/">الرئيسية</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={`${style.alink} nav-link `} to="/Modawen">المدونة</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={`${style.alink} nav-link `} to="We">من نحن</NavLink>
                            </li>
                        </ul>

                    </div>
                    <div className={`${style.isersh}`}>
                        <i className="fa-solid fa-magnifying-glass d-lg-block d-md-none d-sm-none d-none" style={{ color: '#a1a1a1' }}></i>
                        <div onClick={btn} className={`${style.buttwo}  overflow-visible rounded-5 px-4 py-2`}>

                            <span  > ابدأ القراء</span>
                        </div>

                    </div>

                </div>

            </div>
        </nav>
    )
}

