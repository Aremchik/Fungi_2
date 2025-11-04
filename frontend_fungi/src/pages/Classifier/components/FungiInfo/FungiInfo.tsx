import React, { useState } from 'react';
import "./FungiInfo.css";

export const FungiInfo: React.FC = () => {
  const [showMore, setShowMore] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    "/images/png/mushroom1.png",
    "/images/png/mushroom2.png",
    "/images/png/mushroom3.png"
  ];

  const fungiData = {
    name: "Лисичка обыкновенная",
    latinName: "Cantharēllus cibārius",
    basicInfo: [
      { label: "Синонимичные наименования", value: "Лисичка настоящая, Лисичка жёлтая, Лисичка, Петушок" },
      { label: "Семейство", value: "Лисичковые" },
      { label: "Двойники", value: "Лисичка ложная, Ежовик желтый" },
      { label: "Описание гриба", value: "это весьма распространенный гриб растет с начала лета до поздней осени в смешанных, лиственных и хвойных лесах, временами (особенно в июле) в огромных количествах. Особенно часто встречается во мхах, в хвойных лесах. Съедобный вкусный гриб." }
    ],
    additionalInfo: [
      { label: "Красная книга", value: "Нет" },
      { label: "Есть ли ножка", value: "Да" },
      { label: "Размер ножки ОТ (мм) (диаметр)", value: "10" },
      { label: "Размер ножки ДО (мм) (диаметр)", value: "30" },
      { label: "Тип ножки", value: "Утолщенная вверху" },
      { label: "Цвет ножки", value: "Яично-желтый, оранжево-желтый, беловатый" },
      { label: "Тип шляпки", value: "Вогнутая" },
      { label: "Цвет шляпки", value: "Яично-желтый, оранжево-желтый, беловатый" },
      { label: "Под шляпкой", value: "Пластинчатая" }
    ]
  };

  const toggleShowMore = () => setShowMore(!showMore);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fungi_info_block">
      <div className="block_content">
        <div className="block_header">
          <div className="header_icon"></div>
          <h3>КАРТОЧКА ГРИБА</h3>
        </div>

        <div className="fungi_info_area">
          <div className="fungi_image_slider">
            <button className="slider_arrow left" onClick={prevImage}>‹</button>

            <img
              src={images[currentImage]}
              alt="Гриб"
              onError={(e) => (e.currentTarget.src = "/images/placeholder.jpg")}
              className="fungi_image"
            />

            <button className="slider_arrow right" onClick={nextImage}>›</button>
          </div>

          <div className="fungi_title">
            <strong>{fungiData.name}</strong> (лат. {fungiData.latinName})
          </div>

          <div className="fungi_info_content">
            <div className="info_section">
              {fungiData.basicInfo.map((item, index) => (
                <div key={index} className="info_item">
                  <span className="info_label">{item.label}:</span>
                  <span className="info_value">{item.value}</span>
                </div>
              ))}
              
              {showMore && fungiData.additionalInfo.map((item, index) => (
                <div key={`additional-${index}`} className="info_item">
                  <span className="info_label">{item.label}:</span>
                  <span className="info_value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="show_more_container">
            <button className="show_more_btn" onClick={toggleShowMore}>
              <span>{showMore ? 'Показать меньше' : 'Показать больше'}</span>
              
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
