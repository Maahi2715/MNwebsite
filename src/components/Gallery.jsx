import { galleryImages } from '../assets/images.js';
import './Gallery.css';

export default function Gallery() {
  return (
    <section id="photos" className="gallery">
      <div className="section">
        <h2 className="section-heading">Image Gallery</h2>
        <div className="gallery__grid">
          {galleryImages.map((src, i) => (
            <div className="gallery__item" key={i}>
              <img src={src} alt={`Workshop photo ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
