import React, { useRef } from 'react'
import { useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'


gsap.registerPlugin(ScrollTrigger)

const Agence = () => {
  const imageDivRef =  useRef(null)
  const imageRef = useRef(null)
  const imageArray = [
    "./per1.jpg" , 
    "./per2.jpg",
    "./per3.jpg",
    "./per4.jpg",
    "./per5.jpg",
    "./per6.jpg",
    "./per7.jpg"
  ]
  useGSAP(() => {
  gsap.to(imageDivRef.current, {
    scrollTrigger: {
      trigger: imageDivRef.current,
      pin:true,
      scrub: true,
      start: "top 20%",
      end: "top -160%",
      onUpdate:function(elem){
        let imageIndex ; 
        if(elem.progress<1){
          imageIndex = Math.floor(elem.progress * imageArray.length)
        }else{
          imageIndex = imageArray.length -1 
        }  
        imageRef.current.src = imageArray[imageIndex]    
      }
    }
  })
}, [])
  return (
   <div>
     <div className='section1'>
      <div ref={imageDivRef} className='absolute overflow-hidden h-[20vw] rounded-3xl w-[15vw] top-45 left-[30vw] '>
        <img ref={imageRef} className='h-full object-cover w-full ' src={"./per1.jpg"} alt="" />
      </div>
      <div>
     <div className='relative mt-[55vh]'>
      <h1 className='text-[20vw] text-center uppercase leading-[18vw]'>Soixan7e Douze</h1>
     </div>
     <div className='pl-[40%] mt-20'>
       <p className='text-6xl relative '>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
      </div>
    </div> 
    </div>
     <div className='section2 h-screen'>
      <div className=' h-[20vw] rounded-3xl w-[15vw] top-45 left-[30vw] '>
      </div>
      <div>
     <div className='relative mt-[55vh]'>
      <h1 className='text-[20vw] text-center uppercase leading-[18vw]'>Soixan7e Douze</h1>
     </div>
     <div className='pl-[40%] mt-20'>
       <p className='text-6xl '>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
      </div>
    </div> 
    </div>
   </div>
  )
}

export default Agence
