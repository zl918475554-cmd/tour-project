(function() {
    'use strict';

    var Magnifier = function(options) {
        this.options = {
            selector: '.tour figure img, figure.tour img, .scenery figure img',
            zoomLevel: 2.5,
            magnifierWidth: 200,
            magnifierHeight: 200
        };

        for (var key in options) {
            if (options.hasOwnProperty(key)) {
                this.options[key] = options[key];
            }
        }

        this.init();
    };

    Magnifier.prototype.init = function() {
        var self = this;
        var images = document.querySelectorAll(this.options.selector);
        
        images.forEach(function(img) {
            var container = img.closest('figure');
            if (!container) return;
            
            container.style.position = 'relative';
            container.style.cursor = 'crosshair';
            
            var magnifier = document.createElement('div');
            magnifier.className = 'magnifier';
            magnifier.style.width = self.options.magnifierWidth + 'px';
            magnifier.style.height = self.options.magnifierHeight + 'px';
            magnifier.style.display = 'none';
            magnifier.style.overflow = 'hidden';
            magnifier.style.border = '3px solid #fff';
            magnifier.style.backgroundColor = '#fff';
            magnifier.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';
            magnifier.style.position = 'absolute';
            magnifier.style.zIndex = '1000';
            magnifier.style.pointerEvents = 'none';
            magnifier.style.borderRadius = '4px';
            
            var magnifiedImg = document.createElement('img');
            magnifiedImg.src = img.src;
            magnifiedImg.style.position = 'absolute';
            magnifiedImg.style.display = 'block';
            
            magnifier.appendChild(magnifiedImg);
            document.body.appendChild(magnifier);
            
            img.dataset.magnifier = magnifier;
            img.dataset.magnifiedImg = magnifiedImg;
            img.dataset.zoomLevel = self.options.zoomLevel;
            
            container.addEventListener('mouseenter', function(e) {
                self.showMagnifier(img, magnifier, magnifiedImg);
            });
            
            container.addEventListener('mousemove', function(e) {
                self.moveMagnifier(e, img, magnifier, magnifiedImg);
            });
            
            container.addEventListener('mouseleave', function(e) {
                self.hideMagnifier(magnifier);
            });
        });
    };

    Magnifier.prototype.showMagnifier = function(img, magnifier, magnifiedImg) {
        var rect = img.getBoundingClientRect();
        var zoomLevel = parseFloat(img.dataset.zoomLevel);
        
        magnifiedImg.style.width = (rect.width * zoomLevel) + 'px';
        magnifiedImg.style.height = (rect.height * zoomLevel) + 'px';
        
        magnifier.style.display = 'block';
    };

    Magnifier.prototype.hideMagnifier = function(magnifier) {
        magnifier.style.display = 'none';
    };

    Magnifier.prototype.moveMagnifier = function(e, img, magnifier, magnifiedImg) {
        var rect = img.getBoundingClientRect();
        var zoomLevel = parseFloat(img.dataset.zoomLevel);
        var magnifierWidth = magnifier.offsetWidth;
        var magnifierHeight = magnifier.offsetHeight;
        
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        
        var magnifierX = e.clientX + 20;
        var magnifierY = e.clientY + 20;
        
        var windowWidth = window.innerWidth;
        var windowHeight = window.innerHeight;
        
        if (magnifierX + magnifierWidth > windowWidth) {
            magnifierX = e.clientX - magnifierWidth - 20;
        }
        if (magnifierY + magnifierHeight > windowHeight) {
            magnifierY = e.clientY - magnifierHeight - 20;
        }
        
        magnifier.style.left = magnifierX + 'px';
        magnifier.style.top = (magnifierY + window.pageYOffset) + 'px';
        
        var bgX = (x / rect.width) * 100;
        var bgY = (y / rect.height) * 100;
        
        bgX = Math.max(0, Math.min(100, bgX));
        bgY = Math.max(0, Math.min(100, bgY));
        
        var imgX = -(bgX * (rect.width * zoomLevel) / 100) + (magnifierWidth / 2);
        var imgY = -(bgY * (rect.height * zoomLevel) / 100) + (magnifierHeight / 2);
        
        magnifiedImg.style.left = imgX + 'px';
        magnifiedImg.style.top = imgY + 'px';
    };

    if (typeof window !== 'undefined') {
        window.Magnifier = Magnifier;
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                new Magnifier();
            });
        } else {
            new Magnifier();
        }
    }
})();
