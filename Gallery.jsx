import "./Gallery.css";

function Gallery() {
  const images = [
    {
      src: "https://storage.mlcdn.com/account_image/624300/JX0jJFmR7fkJnbwknikN9hRnKWHGDYpyHz7envpH.png",
      alt: "أيدي العروسين وخواتم الزواج"
    },
    {
      src: "https://brynmawrjewelry.com/cdn/shop/articles/pexels-westernsydneyweddings-34525883.jpg?crop=center&height=1200&v=1765216546&width=1200",
      alt: "خواتم الزواج فوق باقة الورد"
    },
    {
      src: "https://pixnio.com/free-images/2021/01/04/2021-01-04-17-56-34-1800x1200.jpg",
      alt: "أيدي العروسين مع خواتم الزواج والورود"
    }
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-heading">
        <span>♥ لحظات من الحب ♥</span>
        <h2>تفاصيل لا تُنسى</h2>
        <p>بداية حكاية جميلة وخاتم يجمع قلبين</p>
      </div>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <div className="gallery-card" key={index}>
            <img src={image.src} alt={image.alt} />
            <div className="gallery-overlay">
              <span>♥</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;