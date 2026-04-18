(function(win, doc){
    var docEl = doc.documentElement,
        resizeEvt = 'orientationchange' in window ? 'orientationchange' : 'resize',
        refresh = function () { 
            var w = docEl.clientWidth,
                dpr = win.devicePixelRatio || 1;
            
            var maxWidth = 1440;
            var minWidth = 375;
            var designWidth = 750;
            
            if (w > maxWidth) {
                docEl.style.fontSize = 100 * (maxWidth / designWidth) + 'px';
            } else if (w < minWidth) {
                docEl.style.fontSize = 100 * (minWidth / designWidth) + 'px';
            } else {
                docEl.style.fontSize = 100 * (w / designWidth) + 'px';
            }

            function setBodyFontSize () {
                if (doc.body) {
                    doc.body.style.fontSize = '16px';
                }else {
                    doc.addEventListener('DOMContentLoaded', refresh)
                }
            }
            setBodyFontSize();  
        };
    refresh();

    if (!doc.addEventListener) return;
    win.addEventListener(resizeEvt, refresh, false);
})(window, document);