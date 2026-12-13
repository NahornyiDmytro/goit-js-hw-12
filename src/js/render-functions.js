import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const loadMoreBtn = document.querySelector('.load-more');

const lightbox = GLightbox({
  selector: '.gallery-link',
});

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `
  <li class="gallery-item">
    <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
      <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
    </a>
    <ul class="info">
      <li class="info-item"><span class="info-label">Likes</span><span class="info-value">${likes}</span></li>
      <li class="info-item"><span class="info-label">Views</span><span class="info-value">${views}</span></li>
      <li class="info-item"><span class="info-label">Comments</span><span class="info-value">${comments}</span></li>
      <li class="info-item"><span class="info-label">Downloads</span><span class="info-value">${downloads}</span></li>
    </ul>
  </li>`
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
}

export function showLoadMoreButton() {
  loadMoreBtn.classList.add('is-visible');
}

export function hideLoadMoreButton() {
  loadMoreBtn.classList.remove('is-visible');
}
