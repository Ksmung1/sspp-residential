import { useEffect, useRef, useState, useMemo } from "react";
import axiosInstance from "../../api";

const baseAPI = import.meta.env.VITE_BASE_API

const Performance = () => {
  const [pdfItems, setPdfItems] = useState([]);
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const pdfs = await axiosInstance.get("/api/performance-records");
        const tabs = await axiosInstance.get("/api/performance-categories");
        setPdfItems(pdfs.data.data || []);
        setCategories(tabs.data.data || tabs.data || [])
        const active = tabs.data.data[0]
        setActiveCategory(active)
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);


  useEffect(() => {
    if (!categories.length) return;
    if (!activeCategory) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  const filteredItems = pdfItems

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  return (
    <div className=" mx-auto min-h-screen">
      <section className="bg-[#154D88] py-10 md:py-24">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-20">
          <h1 className="text-2xl md:text-6xl font-light  text-white">
            Performance Record
          </h1>

        </div>
      </section>

      {/* Category Tabs */}
      <div className="max-w-8xl mx-auto py-10">
      <div className="flex max-w-8xl px-4 sm:px-6 lg:px-20 overflow-x-auto justify-start scrollbar-hide lg:justify-center mb-8">
        <div className="flex justify-start whitespace-nowrap bg-gray-100 rounded-lg p-1 scrollbar-hide">
          {categories.map((item, i)=>(
            <button key={i} onClick={()=>setActiveCategory(item)} className="relative py-3 px-6 text-sm font-medium transition-all duration-200 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50">
              <div className={` ${activeCategory===item ? 'absolute inset-x-0 -bottom-px h-0.5  bg-blue-600' : 'bg-gray-100'} `} />
               {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic PDF Cards */}
      <div className="bg-white max-w-8xl px-4 sm:px-6 lg:px-20 overflow-hidden">
        <div className="">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="p-6 flex flex-col lg:flex-row items-start lg:items-center justify-start gap-6">
                    {/* PDF Icon */}
                    <div className="flex-shrink-0">
                      <div className="relative w-16 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-md flex flex-col items-center justify-center">
                        <span className="text-white font-bold text-lg tracking-tight">
                          PDF
                        </span>
                        <div className="absolute bottom-2 space-y-0.5">
                          <div className="w-8 h-0.5 bg-white/40 rounded"></div>
                          <div className="w-8 h-0.5 bg-white/40 rounded"></div>
                          <div className="w-6 h-0.5 bg-white/40 rounded"></div>
                        </div>
                        <div className="absolute top-0 right-0 w-0 h-0 border-t-[12px] border-t-red-700 border-l-[12px] border-l-transparent rounded-tr-lg"></div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                          {item.description}
                        </p>
                      )}

                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>
                          Issue: {new Date(item.issueDate).toLocaleDateString("en-GB")}
                        </span>
                        <span>Uploaded: {new Date(item.createdAt).toLocaleDateString("en-GB")}</span>
                      </div>
                    </div>

                    {/* View Button */}
                    <div className="flex-shrink-0">
                      <a
                        href={`${baseAPI}${item.pdfUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition font-medium text-sm whitespace-nowrap"
                      >
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          ></path>
                        </svg>
                        View PDF
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              {/* No results */}
              {filteredItems.length === 0 && (
                <p className="text-center text-gray-400 py-10">
                  No PDFs found in this category.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>

    </div>
  );
};

export default Performance;
