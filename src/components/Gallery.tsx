import { GALLERY } from '@/lib/content';
import ImageGallery from './ImageGallery';
import styles from '@/app/site.module.css';

export default function Gallery() {
  const images = GALLERY.map((item) => ({
    src: item.img,
    alt: item.alt,
    label: item.caption
  }));

  return (
    <section className="section-band" aria-labelledby="gallery-heading">
      <div className="section-wrap">
        <div className="section-head">
          <h2 id="gallery-heading">Фотографии комплекса</h2>
          <p>Нажмите на любой снимок, чтобы открыть просмотр крупным планом.</p>
        </div>
        <ImageGallery
          title="Фотографии ЖК Mercato"
          images={images}
          className={styles.galleryGrid}
          thumbnailClassName={styles.galleryCard}
          thumbnailWidth={640}
          thumbnailHeight={420}
        />
      </div>
    </section>
  );
}
