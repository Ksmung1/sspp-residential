import { useEffect, useState } from 'react';
import { galleryData } from '../data/data';

const Gallery = () => {
  const [selectedItem, setSelectedItem] = useState(null)
  const [galleryItems, setGalleryItems] = useState([])


  useEffect(() => {
    (async () => {
      try {
        const gallery = await galleryData()
        setGalleryItems(gallery);
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);
  
  const handleSelect = (item) => {
  if (window.innerWidth < 768) 
  return; 
  else {
    setSelectedItem(item)
  }};

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-[#154D88] py-10 md:py-24">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <h1 className="text-2xl md:text-6xl font-light md:mb-6 mb-1  text-white">
            Gallery</h1>
          <p className="text-xs md:text-xl text-gray-300 font-light">
            Explore our school through photos
          </p>
        </div>
      </section>
      
      <div className=' py-10 md:py-24'>

      {/* Gallery Grid */}
      <section className="bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                onClick={()=>handleSelect(item)}
                className="group cursor-pointer"
              >
                <div className="aspect-video bg-gray-100 flex items-center justify-center relative overflow-hidden mb-4">
                  <img src={item.imageUrl} className="w-full text-gray-300" />
                </div>
                   <div className='flex items-center justify-between'>
                  <div>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">{item.category}</span>
                    <h3 className="text-base font-medium mt-1 text-black">{item.title}</h3>
                  </div>
                  <div>
                    <span className="text-xs lg:hidden block text-gray-800 uppercase tracking-wide">{item.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </div>



      {/* Selected Item */}
      {selectedItem && (
      <section className="inset-0 z-50 flex items-center justify-center backdrop-blur-xs fixed mx-auto ">
        <div className="absolute inset-0 bg-opacity-80" onClick={()=>setSelectedItem(null)}>
          <div className="relative z-10 w-full max-w-5xl my-12 mx-auto aspect-video p-5 rounded-sm shadow">
              <div
                key={selectedItem.id}
                className="group cursor-pointer"
              >
                <div className="aspect-video bg-gray-300 flex items-center justify-center relative overflow-hidden mb-4">
                  <img src={selectedItem.img} className="w-full text-gray-300" />
                </div>
                <div className='flex items-center justify-between'>
                  <div>
                    <span className="text-xs text-gray-700 uppercase tracking-wide">{selectedItem.category}</span>
                    <h3 className="text-base font-medium mt-1 text-black">{selectedItem.title}</h3>
                  </div>
                  <div>
                    <span className="text-xs text-gray-800 uppercase tracking-wide">{selectedItem.date}</span>
                  </div>
                </div>
              </div>
          </div>
        </div>

      </section>
      )}

    </div>
  );
};

export default Gallery;
