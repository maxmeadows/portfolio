// Wait for the document to load before running the script 
(function ($) {
  
  // We use some Javascript and the URL #fragment to hide/show different parts of the page
  // https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#Linking_to_an_element_on_the_same_page
  $(window).on('load hashchange', function(){
    
    // First hide all content regions, then show the content-region specified in the URL hash 
    // (or if no hash URL is found, default to first menu item)
    $('.content-region').hide();
    
    // Remove any active classes on the main-menu
    $('.main-menu a').removeClass('active');
    var region = location.hash.toString() || $('.main-menu a:first').attr('href');
    
    // Now show the region specified in the URL hash
    $(region).show();
    
    // Highlight the menu link associated with this region by adding the .active CSS class
    $('.main-menu a[href="'+ region +'"]').addClass('active'); 

    // Alternate method: Use AJAX to load the contents of an external file into a div based on URL fragment
    // This will extract the region name from URL hash, and then load [region].html into the main #content div
    // var region = location.hash.toString() || '#first';
    // $('#content').load(region.slice(1) + '.html')
    
  });
  
})(jQuery);

(function () {
  var box = document.getElementById('lightbox');
  var bigImg = document.getElementById('lightbox-img');
  var caption = document.getElementById('lightbox-caption');
  if (!box || !bigImg || !caption) return;

  function openBox(img) {
    bigImg.src = img.src;
    bigImg.alt = img.alt;

    // Use the figcaption if the image is in a figure, otherwise the alt text
    var fig = img.closest('figure');
    var figCap = fig ? fig.querySelector('figcaption') : null;
    caption.textContent = figCap ? figCap.textContent : img.alt;

    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
  }

  function closeBox() {
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('img.zoomable').forEach(function (img) {
    img.addEventListener('click', function () { openBox(img); });
  });

  box.addEventListener('click', closeBox);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeBox();
  });
})();
