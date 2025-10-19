/* Alien Saver - Bitmap Title Font Renderer */
(function(global){
  var atlas = new Image();
  atlas.src = 'assets/fonts/alien_title_atlas.png';
  var glyphs = null;
  fetch('assets/fonts/alien_title_map.json').then(r=>r.json()).then(d=>{ glyphs = d.glyphs; });

  function drawTitleText(ctx, text, x, y, scale) {
    if(!glyphs || !atlas.complete) {
      // fallback: system font until atlas loads
      ctx.save();
      ctx.font = "bold " + Math.floor(40*scale) + "px AlienSaver, Bangers, sans-serif";
      ctx.fillStyle = "#00FF9A";
      var w = ctx.measureText(text).width;
      ctx.fillText(text, x - w/2, y);
      ctx.restore();
      return;
    }
    ctx.save();
    var cursorX = x;
    for (var i=0;i<text.length;i++) {
      var ch = text[i].toUpperCase();
      var g = glyphs[ch] || glyphs[' '];
      var dw = Math.floor(g.w*scale), dh = Math.floor(g.h*scale);
      ctx.drawImage(atlas, g.x, g.y, g.w, g.h, cursorX, y - dh, dw, dh);
      cursorX += dw * 0.9; // tight kerning
    }
    ctx.restore();
  }

  global.__AS_drawTitleText = drawTitleText;
})(window);