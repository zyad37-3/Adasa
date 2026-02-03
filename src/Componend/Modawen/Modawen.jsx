import React, { useImperativeHandle, useState } from 'react'
import style from './Modawen.module.css'
import { js } from '@eslint/js';
import img from "../../assets/hero-section-img.png"
import icon from "../../assets/avatar-1.jpg"
import data from "../../../public/posts.json"
export default function Modawen() {


  let [active, setactive] = useState("act")

  let [buutm, setbuutm] = useState("actt")
  let [selectitem, setselectitem] = useState(null)
  let [searchResults, setSearchResults] = useState([]);


  function spam(x) {
    setactive(x)
    setSearchResults([]);

  }
  function butt(x) {
    setbuutm(x)

  }
  let filt = data.posts.filter(item => {
    if (active === "act") return true;
    if (active === "light") return item.category === "إضاءة";
    if (active === "bor") return item.category === "بورتريه";
    if (active === "tabe") return item.category === "مناظر طبيعية";
    if (active === "tec") return item.category === "تقنيات";
    if (active === "stat") return item.category === "معدات";
    return true;
  });
let displayPosts = searchResults.length > 0 ? searchResults : filt;
 


  function sersh(e) {
    console.log(e.target.value);
    let writ=e.target.value
    let filtsersh=data.posts.filter(function(see){
      return see.category.includes(writ)
    })
   
   setSearchResults(filtsersh);
   
  }

  return (
    <>
      <main >
        {!selectitem && (<>


          <section className={`${style.allblack} mt-5`}>
            <div className='container'>
              <div className='row '>
                <div className={`${style.anima} rounded-4  d-flex justify-content-end align-items-center mt-5 gap-2 text-center m-auto `} >
                  <i className="fa-solid fa-book fa-sm" style={{ color: `#f97316` }}></i>
                  <p className='m-0 '>مدونتنا</p>
                  <p className={style["blink-2"]}></p>
                </div>
              </div>
              <div className='text-center mt-4'>
                <h1 className={`${style.hhKlam}`}>استكشف <span className={`${style.hSpan}`}>مقالاتنا</span></h1>
                <p className="text-white-50 pb-5 mb-0">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>

              </div>

            </div>
          </section>
          <section className='bg-black pt-4'>
            <div className="container-fluid ">
              <div className='row row-gap-3'>
                <div className="col-sm-12 col-md-5 ">
                  <div className='position-relative  w-75 mx-sm-auto'>
                    <input onChange={ sersh } className={`${style.search} py-2 `} type="text" id='search' name='search' placeholder='ابحث في المقالات...' />
                    <i class="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y" style={{ color: `#737373` }}></i>
                  </div>
                </div>
                <div className="col-sm-12 col-md-7">
                  <div className="click d-flex gap-2 align-items-center justify-content-center flex-wrap">

                    <button className={`${active === "act" ? style.buttonactiv : style.buttons} py-2 px-3`} onClick={() => spam("act")} > جميع المقالات </button>

                    <button className={`${active === "light" ? style.buttonactiv : style.buttons} py-2 px-3`} onClick={() => spam("light")}> إضاءة</button>

                    <button className={`${active === "bor" ? style.buttonactiv : style.buttons} py-2 px-3`} onClick={() => spam("bor")}> بورتريه</button>

                    <button className={`${active === "tabe" ? style.buttonactiv : style.buttons} py-2 px-3`} onClick={() => spam("tabe")}> مناظر طبيعية</button>

                    <button className={`${active === "tec" ? style.buttonactiv : style.buttons} py-2 px-3`} onClick={() => spam("tec")}> تقنيات</button>

                    <button className={`${active === "stat" ? style.buttonactiv : style.buttons} py-2 px-3`} onClick={() => spam("stat")}> معدات</button>

                  </div>
                </div>

              </div>
            </div>
          </section>
          <section className='bg-black'>
            <div className='d-flex justify-content-between align-items-center pt-5 px-3'>
              <p className='text-white-50'>عرض <span className='text-white'>{filt.length}</span> مقالات</p>
              <div className=' py-1 px-1'>
                <button className={`${buutm === "actt" ? style.buttact : style.butt}`} onClick={() => butt("actt")}>
                  <i class="fa-solid fa-table-cells fa-lg " ></i>
                </button>
                <button className={`${buutm === "buut" ? style.buttact : style.butt}`} onClick={() => butt("buut")}>
                  <i class="fa-solid fa-bars fa-lg" ></i>
                </button>

              </div>
            </div>
          </section>
          <section className={`${buutm === "buut" ? "d-none" : "d-block"} bg-black pt-4 `}>
            <div className="container-fluid">
              <div className="row g-4">
                {displayPosts.map((item) => (
                  <div key={item.id} onClick={() => { setselectitem(item) }} className="col-sm-12 col-md-6 col-lg-4">
                    <div className={style.all}>

                      <div className="bg-info position-relative">
                        <div className={style.imgWrapper}>
                          <img className={style.imgi} src={item.image} alt={item.title} />
                        </div>

                        <p className="bg-black text-white py-1 px-3 rounded-5 position-absolute top-0 end-0 m-3">
                          {item.category}
                        </p>
                      </div>

                      <div className={`${style.parnet} p-4`}>

                        <div className="d-flex gap-4 align-items-center">
                          <p className="m-0 text-secondary">
                            <i className="fa-regular fa-clock" style={{ color: "#737373" }}></i>
                            {" "}{item.readTime}
                          </p>
                          <p className="m-0 text-secondary">{item.date}</p>
                        </div>

                        <div>
                          <h4 className={`${style.klma} text-white`}>
                            {item.title}
                          </h4>
                          <p className="text-secondary">{item.excerpt}</p>
                        </div>

                        <div className="d-flex align-items-center justify-content-between">
                          <div className="d-flex gap-2 align-items-center">
                            <img className={style.icon} src={item.author.avatar} alt="" />
                            <div>
                              <p className="m-0 text-white">{item.author.name}</p>
                              <p className="m-0 fs-6 text-secondary">{item.author.role}</p>
                            </div>
                          </div>

                          <div className={style.direct}>
                            <i className="fa-solid fa-angle-left"></i>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </section>
          <section className={`${buutm === "actt" ? "d-none" : "d-block"} bg-black pt-5 `}>
            <div className="container">
              <div className="row">
                {displayPosts.map((item) => (
                  <div  key={item.id} onClick={() => { setselectitem(item) }} className="col-12 g-3">
                    <div className={`${style.alltwo} d-flex  `}>

                      <div className="overflow-hidden rounded-5 rounded-start-0">
                        <img className={`${style.imgtow}`} src={item.image} alt={item.title} />
                      </div>


                      <div className='p-4'>
                        <div className={`${style.onetext} d-flex align-items-center gap-3`}>
                          <div className={`${style.light}   py-1 px-3 rounded-5`}>
                            <p className={` d-inline `}>{item.category}</p>
                          </div >
                          <p className='m-0 text-secondary'><i className="fa-regular fa-clock" style={{ color: `#737373` }}></i> {item.readTime}</p>

                          <p className='m-0 text-secondary '><i className="fa-solid fa-briefcase" style={{ color: `#737373;` }}></i>  {item.date} </p>
                        </div>
                        <div className='pt-3'>
                          <h4 className={`${style.klma}  `}>{item.title}</h4>
                          <p className='text-secondary'>{item.excerpt}.</p>
                        </div>
                        <div className='d-flex align-items-center justify-content-between pt-3'>
                          <div className="d-flex  gap-2  align-items-center">

                            <img className={`${style.icon}`} src={item.author.avatar} alt="" />
                            <div>
                              <p className='m-0 text-white'>{item.author.name}</p>
                              <p className='m-0 fs-6 text-secondary'>{item.author.role}</p>
                            </div>
                          </div>
                          <div className={`d-flex align-items-center gap-1`}>
                            <p className={`${style.pri}`}>اقرأ المقال </p>
                            <i className="fa-solid fa-arrow-left" style={{ color: `#ff6900` }}></i>
                          </div>
                        </div>







                      </div>

                    </div>
                  </div>

                ))}
              </div>
            </div>
          </section>




        </>)}

        {selectitem && (<section className='bg-black mt-5'>
          <div className={`${style.allthree}`} >
            <img className={`${style.bag}`} src={selectitem.image} alt="" />

            <div className={`${style.bord} mt-3`}>
              <i onClick={() => setselectitem(null)} className="fa-solid fa-house" style={{ color: `#ffffff` }}></i>
              <i className="fa-solid fa-angle-left" style={{ color: `#ffffff` }}></i>
              <span>المدونة</span>
              <i className="fa-solid fa-angle-left" style={{ color: `#ffffff` }}></i>
              <span className={`${style.span}`}>{selectitem.category}</span>

            </div>

            <div className={`${style.type} `}>
              <div className={`${style.onetext} d-flex align-items-center gap-3`}>
                <div className={`${style.lightt}   py-1 px-3 rounded-5`}>
                  <p className={` d-inline `}>{selectitem.category}</p>
                </div >
                <p className='m-0 text-secondary'><i className="fa-regular fa-clock" style={{ color: `#737373` }}></i> {selectitem.date}</p>

                <p className='m-0 text-secondary '><i className="fa-solid fa-briefcase" style={{ color: `#737373;` }}></i>  {selectitem.readTime}</p>
              </div>
              <div className='p-3' >
                <h1 className='text-white fw-bold'>{selectitem.title}</h1>
              </div>


              <div className={`${style.mane} rounded-2 align-items-center gap-2`}>
                <div>
                  <img className={`${style.ime} rounded-circle`} src={selectitem.author.avatar} alt="" />
                </div>
                <div>
                  <p className='m-0 text-white'>{selectitem.author.name}{selectitem.author.name}</p>
                  <p className='text-white-50 m-0'>{selectitem.author.role}</p>
                </div>
              </div>

            </div>



          </div>
          <div className="container-fluid">
            <div className="row  gx-5 pt-2">
              <div className="col-sm-11 col-md-8">
                <div className=''>
                  <div className={`${style.writone} `}>
                    <p className='m-0'>  {selectitem.excerpt}</p>

                  </div>
                  <div className='pt-5'>
                    <p className={`${style.allp}`}>التعريض الطويل يحول الثواني إلى لوحات فنية. الماء يصبح حريراً، السيارات خطوطاً ضوئية، والغيوم أشرطة في السماء.</p>
                    <h1 className='d-flex align-items-center  gap-3 text-white' ><span><i className="fa-solid fa-camera" style={{ color: `#ff6900` }}></i></span> المعدات الضرورية</h1>

                    <p className={`${style.allp} pt-3 pb-5 `}>حامل ثلاثي ثابت أساسي. فلاتر ND لتقليل الضوء في النهار. جهاز تحكم عن بعد لتجنب اهتزاز الكاميرا.</p>

                    <h1 className='d-flex align-items-center  gap-3 text-white' ><span><i className="fa-solid fa-camera" style={{ color: `#ff6900` }}></i></span> لماذا الساعة الذهبية؟</h1>

                    <p className={`${style.allp} pt-3 pb-5 `}>حامل ثلاثي ثابت أساسي. فلاتر ND لتقليل الضوء في النهار. جهاز تحكم عن بعد لتجنب اهتزاز الكاميرا.</p>

                    <h1 className='d-flex align-items-center  gap-3 text-white' ><span><i className="fa-solid fa-camera" style={{ color: `#ff6900` }}></i></span> التحضير المسبق</h1>

                    <p className={`${style.allp} pt-3 pb-5 `}>حامل ثلاثي ثابت أساسي. فلاتر ND لتقليل الضوء في النهار. جهاز تحكم عن بعد لتجنب اهتزاز الكاميرا.</p>

                    <h1 className='d-flex align-items-center  gap-3 text-white' ><span><i className="fa-solid fa-camera" style={{ color: `#ff6900` }}></i></span> إعدادات الكاميرا</h1>

                    <p className={`${style.allp} pt-3 pb-5 `}>حامل ثلاثي ثابت أساسي. فلاتر ND لتقليل الضوء في النهار. جهاز تحكم عن بعد لتجنب اهتزاز الكاميرا.</p>

                    <h1 className='d-flex align-items-center  gap-3 text-white' ><span><i className="fa-solid fa-camera" style={{ color: `#ff6900` }}></i></span> التكوين الفني</h1>

                    <p className={`${style.allp} pt-3 pb-5 `}>حامل ثلاثي ثابت أساسي. فلاتر ND لتقليل الضوء في النهار. جهاز تحكم عن بعد لتجنب اهتزاز الكاميرا.</p>
                    <h1 className='d-flex align-items-center  gap-3 text-white' ><span><i className="fa-solid fa-camera" style={{ color: `#ff6900` }}></i></span> الخلاصة</h1>

                    <p className={`${style.allp} pt-3 pb-5 `}>حامل ثلاثي ثابت أساسي. فلاتر ND لتقليل الضوء في النهار. جهاز تحكم عن بعد لتجنب اهتزاز الكاميرا.</p>



                  </div>
                  <div className='pt-3'>
                    <div className={`${style.allbi}`}>
                      <div className='d-flex align-items-center gap-2'>
                        <div className={`${style.allii} py-2 px-2`}>
                          <i className="fa-solid fa-tags" style={{ color: `#ff6900` }}></i>
                        </div>
                        <p className='text-white m-0 fw-bold'>الوسوم</p>
                      </div>
                      <div className='pt-4'>
                        {selectitem.tags.map((tag, i) => (
                          <p key={i} className={`${style.onee} py-2 px-3 ms-2`}>
                            #{tag}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className='pt-3'>
                    <div className={`${style.allbi} d-flex justify-content-between p-3`}>
                      <div className='d-flex align-items-center gap-2'>
                        <div className={`${style.allii} py-2 px-2`}>
                          <i className="fa-solid fa-share-nodes" style={{ color: ` #ff6900` }}></i>
                        </div>
                        <p className='text-white m-0 fw-bold'> شارك المقال</p>

                      </div>
                      <div>
                        <div className={`${style.www} ms-2`}>
                          <i className="fa-brands fa-x-twitter " ></i>
                        </div>
                        <div className={` ${style.in} ms-2`}>
                          <i className="fa-brands fa-linkedin-in"></i>
                        </div>
                        <div className={` ${style.wat} ms-2`}>
                          <i className="fa-brands fa-whatsapp"></i>
                        </div>
                        <div className={` ${style.arbt} ms-2`}>
                          <i className="fa-solid fa-link"></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='pt-3'>
                    <div className={`${style.allbi} d-flex gap-3 align-items-center p-3`} >
                      <div >
                        <img className={`${style.endimg}`} src={selectitem.author.avatar} alt="" />
                      </div>
                      <div >
                        <p className={`${style.coloe} m-0`}>كاتب المقال</p>
                        <p className='m-0 text-white fw-bold'>{selectitem.author.name}</p>
                        <p className='m-0 text-secondary'>{selectitem.author.role}</p>
                        <p className='m-0 text-white-50'>{selectitem.author.title}</p>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

              <div className="col-sm-11 col-md-4 position-relative">
                <div className='position-sticky top-0 '>
                  <div className='pt-3'>
                    <div className={`${style.prowto}`}>
                      <div className='d-flex align-items-center gap-2 pb-3' >

                        <div className={`${style.ii}`}>
                          <i class="fa-solid fa-list" style={{ color: `#ff6900` }}></i>
                        </div>
                        <p className='m-0 fw-bold text-white'>محتويات المقال</p>
                      </div>
                      <div >
                        <ul className={`${style.ull} `}>
                          <li className={`${style.lii} d-flex gap-2 py-2`}><span className={`${style.num}`}>  1 </span>المعدات الأساسية </li>
                          <li className={`${style.lii} d-flex gap-2 py-2`}><span className={`${style.num}`}>  2 </span>التحضير المسبق</li>
                          <li className={`${style.lii} d-flex gap-2 py-2`}><span className={`${style.num}`}>  3 </span>إعدادات الكاميرا</li>
                          <li className={`${style.lii} d-flex gap-2 py-2`}><span className={`${style.num}`}>  4 </span>التكوين الفني</li>
                          <li className={`${style.lii} d-flex gap-2 py-2`}><span className={`${style.num}`}>  5 </span>الخلاصة</li>
                        </ul>

                      </div>

                    </div>

                  </div>
                  <div className='pt-3'>
                    <div className={`${style.pos}`}>
                      <div className='d-flex gap-4 justify-content-around align-items-center'>
                        <div className='text-center  '>
                          <i className="fa-regular fa-clock" style={{ color: `#f97316` }}></i>
                          <p className='text-white m-0'>{selectitem.readTime}</p>
                          <p className={`${style.pp} text-secondary m-0`}>وقت القراءة</p>
                        </div>

                        <div className='text-center pt-2'>
                          <i className="fa-solid fa-briefcase" style={{ color: `#f97316` }}></i>
                          <p className='text-white m-0'>{selectitem.date}</p>
                          <p className={`${style.pp} text-secondary m-0`}>تاريخ النشر</p>
                        </div>
                      </div>

                    </div>

                  </div>

                  <div className='pt-3'>
                    <div className={`${style.almasg}`}>
                      <div className={`${style.massge}`}>
                        <i class="fa-solid fa-envelope" style={{ color: `#ff6900` }}></i>
                      </div>
                      <p className='text-white m-0' >لا تفوّت جديدنا</p>
                      <p className='text-white-50 '>اشترك للحصول على أحدث المقالات</p>
                      <button className={`${style.buut} py-2 px-3`}>تصفح المزيد</button>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </section>
        )}



      </main>







    </>
  )
}

