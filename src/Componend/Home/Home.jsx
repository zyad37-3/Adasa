import React from 'react'
import style from './Home.module.css'
import { useNavigate, NavLink } from 'react-router-dom'
export default function Home() {
  const navigate = useNavigate();
  function btn() {
    navigate('/Modawen');

  }
  return (
    <section className='bg-black mt-5'>
      <div className="container">
        <div className="row">
          <div className={`${style.anima} rounded-4  d-flex justify-content-center align-items-center mt-5 gap-2 text-center m-auto `} >

            <p className='m-0 '>مرحباً بك في عدسة</p>
            <p className={style["blink-2"]}></p>

          </div>
          <div>
            <h1 className='text-white fs-1 fw-bolder text-center pt-5'>اكتشف <span className={`${style.hSpan}`}>فن</span></h1>
            <h1 className='text-white fs-1 fw-bolder text-center '>التصوير الفوتوغرافي</h1>
            <p className='text-white-50  text-center fs-4 pt-3'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
            <div className={`${style} d-flex justify-content-center align-items-center gap-3`}>
              <div onClick={btn} className={`${style.buttwo}  overflow-visible rounded-5 px-4 py-2`}>

                <span  > استكشف المقالات</span>
              </div>
                <div className={`${style.butt} px-4 py-2 rounded-5`}>
                  <span>اعرف المزيد</span>
                </div>
            </div >
            <div className={`pt-4 d-flex gap-3 justify-content-center`}>
              <div className={`${style.blok}`}>
                <i class="fa-solid fa-newspaper fa-lg" style={{color: `#ff6900`}}></i>
                <p className={`m-0 fw-bold fs-2 ${style.color}`}>+50</p>
                <p className={`m-0 text-secondary`} >مقالة</p>


              </div>
              <div className={`${style.blok}`}>
                <i class="fa-solid fa-users fa-lg" style={{color: `#ff6900`}}></i>
                <p className={`m-0 fw-bold fs-2 ${style.color}`}>+10ألف</p>
                <p className={`m-0 text-secondary`} >قارئ</p>


              </div>
              <div className={`${style.blok}`}>
                <i class="fa-solid fa-folder-open fa-lg" style={{color: `#ff6900`}}></i>
                <p className={`m-0 fw-bold fs-2 ${style.color}`}>4</p>
                <p className={`m-0 text-secondary`} >تصنيفات</p>

              </div>
              <div className={`${style.blok}`}>
                <i class="fa-solid fa-pen-nib fa-lg" style={{color: `#ff6900`}}></i>
                <p className={`m-0 fw-bold fs-2 ${style.color}`}>6</p>
                <p className={`m-0 text-secondary`} >كاتب</p>


              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  )
}


