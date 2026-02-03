import React from 'react'
import style from "./Footer.module.css"
import { useNavigate, NavLink, Link } from 'react-router-dom'
export default function Footer() {
    const navigate = useNavigate();
    function btn() {
        navigate('/Modawen');

    }
    function ibg() {
        navigate('/');

    }

    function we() {
        navigate('/ew');

    }


    return (
        <div className="container-fluid bg-black">
            <div className="row pt-5">
                <div className="col-sm-12 col-md-6 col-lg-3">
                    <div>
                        <div className='d-flex gap-2 align-items-center'>
                            <div className={`${style.write}`}>
                                <p className='m-0'>ع</p>

                            </div>
                            <p className='m-0 fw-bold fs-5 text-white'>عدسة</p>

                        </div>
                        <p className='text-secondary pt-2'>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
                        <div>
                            <div className='pt-3'>
                                <div className={`${style.www} ms-2`}>
                                    <i className="fa-brands fa-x-twitter " ></i>
                                </div>
                                <div className={` ${style.www} ms-2`}>
                                    <i className="fa-brands fa-linkedin-in"></i>
                                </div>
                                <div className={` ${style.www} ms-2`}>
                                    <i class="fa-brands fa-youtube"></i>
                                </div>
                                <div className={` ${style.www} ms-2`}>
                                    <i class="fa-brands fa-github"></i>
                                </div>
                            </div>

                        </div>
                    </div>



                </div>
                <div className="col-sm-12 col-md-6 col-lg-3">
                    <div>
                        <div className={`${style.line} position-relative `}>
                            <p className='m-0 text-white me-5 pe-2 fw-bold fs-5 '>استكشف</p>
                        </div>
                        <ul className={`${style.ulone} pt-2`}>
                            <li className=' d-flex align-items-center overflow-hidden my-1'>
                                <Link className={`${style.aone} `} href="/">الرئيسية</Link>
                                <i className={`${style.ione} fa-solid fa-angle-left `} style={{ color: `#ff6900` }}></i>

                            </li>
                            <li className=' d-flex align-items-center overflow-hidden my-1'>
                                <Link className={`${style.aone} `} to="/Modawen">المدونة</Link>
                                <i className={`${style.ione} fa-solid fa-angle-left `} style={{ color: `#ff6900` }}></i>

                            </li>
                            <li className=' d-flex align-items-center overflow-hidden my-1'>
                                <Link className={`${style.aone} `} to="We">من نحن</Link>
                                <i className={`${style.ione} fa-solid fa-angle-left `} style={{ color: `#ff6900` }}></i>

                            </li>
                        </ul>
                    </div>
                </div>

                <div className="col-sm-12 col-md-6 col-lg-3">
                    <div>
                        <div className={`${style.line} position-relative my-3`}>
                            <p className='m-0 text-white me-5 pe-2 fw-bold fs-5 '>التصنيفات</p>
                        </div>
                        <ul className={`${style.ulone} pt-2`}>
                            <li className=' d-flex align-items-center overflow-hidden my-1'>
                                <a className={`${style.aone} `} href="">إضاءة</a>
                                <i className={`${style.ione} fa-solid fa-angle-left `} style={{ color: `#ff6900` }}></i>

                            </li>
                            <li className=' d-flex align-items-center overflow-hidden my-1'>
                                <a className={`${style.aone} `} href="">بورتريه</a>
                                <i className={`${style.ione} fa-solid fa-angle-left `} style={{ color: `#ff6900` }}></i>

                            </li>
                            <li className=' d-flex align-items-center overflow-hidden my-1'>
                                <a className={`${style.aone} `} href="">مناظر طبيعية</a>
                                <i className={`${style.ione} fa-solid fa-angle-left `} style={{ color: `#ff6900` }}></i>

                            </li>
                            <li className=' d-flex align-items-center overflow-hidden my-1'>
                                <a className={`${style.aone} `} href="">تقنيات</a>
                                <i className={`${style.ione} fa-solid fa-angle-left `} style={{ color: `#ff6900` }}></i>

                            </li>
                        </ul>
                    </div>
                </div>
                <div className="col-sm-12 col-md-6 col-lg-3">
                    <div className={`${style.line} position-relative my-3`}>
                        <p className='m-0 text-white me-5 pe-2 fw-bold fs-5 '>ابقى على اطلاع</p>
                    </div>
                    <p className={`text-secondary m-0`}>شترك للحصول على أحدث المقالات والتحديثات.</p>
                    <input className={`${style.search} py-2 my-3`} type="text" id='search' name='search' placeholder='أدخل بريدك الإلكتروني' />
                    <div  className={`${style.buttwo}  overflow-visible rounded-5 px-4 py-2`}>

                        <span  > اشترك</span>
                    </div>

                </div>

            </div>
            <div className='text-center d-md-flex align-items-center justify-content-between mt-5 border-top'>
                <p className='text-secondary m-0 mt-2'>© 2026 عدسة. صنع بكل  جميع الحقوق محفوظة.</p>
                <p className='text-secondary m-0 mt-2'>سياسة الخصوصية
شروط الخدمة</p>
            </div>
        </div>
    )
}
