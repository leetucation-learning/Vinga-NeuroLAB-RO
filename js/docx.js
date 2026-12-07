/* Generator .docx minimal (Office Open XML) cu JSZip — fișa de prezentare a echipei, cu sigle și ilustrația echipei */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function loadScript(src) {
    return new Promise(function (ok, ko) {
      if (window.JSZip) return ok();
      var s = document.createElement('script'); s.src = src; s.onload = function () { ok(); }; s.onerror = ko; document.head.appendChild(s);
    });
  }
  function run(text, o) {
    o = o || {};
    var pr = '<w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>' + (o.b ? '<w:b/>' : '') + (o.i ? '<w:i/>' : '') +
      (o.color ? '<w:color w:val="' + o.color + '"/>' : '') + '<w:sz w:val="' + (o.sz || 22) + '"/></w:rPr>';
    var parts = String(text == null ? '' : text).split('\n');
    return parts.map(function (t, i) { return '<w:r>' + pr + (i ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + esc(t) + '</w:t></w:r>'; }).join('');
  }
  function para(inner, o) {
    o = o || {};
    var pPr = '<w:pPr><w:spacing w:before="' + (o.before || 0) + '" w:after="' + (o.after == null ? 120 : o.after) + '"/>' +
      (o.align ? '<w:jc w:val="' + o.align + '"/>' : '') + (o.border ? '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="4" w:color="9FB7C4"/></w:pBdr>' : '') +
      (o.shade ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.shade + '"/>' : '') + '</w:pPr>';
    return '<w:p>' + pPr + inner + '</w:p>';
  }
  function drawing(rid, id, cx, cy) {
    return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + id + '" name="Imagine ' + id + '"/>' +
      '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
      '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="' + id + '" name="img' + id + '"/><pic:cNvPicPr/></pic:nvPicPr>' +
      '<pic:blipFill><a:blip r:embed="' + rid + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm>' +
      '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
  }
  function fetchBin(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });
  }
  function dataURLtoBin(d) {
    var b = atob(d.split(',')[1]), u = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return u.buffer;
  }
  function dims(src) {
    return new Promise(function (ok) {
      var im = new Image(); im.onload = function () { ok([im.naturalWidth, im.naturalHeight]); }; im.onerror = function () { ok([4, 3]); }; im.src = src;
    });
  }
  /* doc: {logo, partners, title, subtitle, fields:[[k,v]], intro, sections:[{q,hint,a}], photos:[{src,label}], notes:[[k,v]], footer} */
  window.DOCX = {
    build: function (doc, base) {
      base = base || '';
      return loadScript((window.NEURO_VENDOR && window.NEURO_VENDOR.jszip) || (base + 'vendor/jszip.min.js')).then(function () {
        var media = [], body = '', did = 1;
        function addImage(bin, ext, wcm, w, h) {
          var n = media.length + 1, rid = 'rIdImg' + n, cx = Math.round(wcm * 360000), cy = Math.round(cx * h / w);
          media.push({ name: 'image' + n + '.' + ext, bin: bin, rid: rid });
          return drawing(rid, did++, cx, cy);
        }
        var jobs = [];
        function img(url, wcm) {
          return (url.indexOf('data:') === 0 ? Promise.resolve(dataURLtoBin(url)) : fetchBin(url)).then(function (bin) {
            return dims(url).then(function (d) { return { bin: bin, w: d[0], h: d[1], ext: /png/i.test(url) ? 'png' : 'jpeg', wcm: wcm }; });
          }).catch(function () { return null; });
        }
        if (doc.logo) jobs.push(img(doc.logo, 6.2)); else jobs.push(Promise.resolve(null));
        if (doc.partners) jobs.push(img(doc.partners, 16)); else jobs.push(Promise.resolve(null));
        (doc.photos || []).forEach(function (p) { jobs.push(img(p.src, p.wcm || 5.2)); });
        return Promise.all(jobs).then(function (res) {
          var logo = res[0], partners = res[1], photos = res.slice(2);
          if (logo) body += para(addImage(logo.bin, logo.ext, logo.wcm, logo.w, logo.h), { after: 200 });
          body += para(run(doc.title, { b: true, sz: 36, color: '5B21B6' }), { after: 60 });
          if (doc.subtitle) body += para(run(doc.subtitle, { sz: 22, color: '2C7A37' }), { after: 240, border: true });
          (doc.fields || []).forEach(function (f) { body += para(run(f[0] + ': ', { b: true }) + run(f[1] || '……………………………………………'), { after: 80 }); });
          if (doc.intro) body += para(run(doc.intro, { i: true, sz: 20, color: '5E5E5A' }), { before: 160, after: 160 });
          (doc.sections || []).forEach(function (s, i) {
            body += para(run((i + 1) + '. ' + s.q, { b: true, sz: 24, color: '5B21B6' }), { before: 200, after: 40 });
            if (s.hint) body += para(run(s.hint, { i: true, sz: 18, color: '5E5E5A' }), { after: 60 });
            body += para(run(s.a || ' '), { after: 120, border: true });
          });
          var okPhotos = photos.filter(Boolean);
          if (okPhotos.length) {
            body += para(run(doc.photosTitle || 'Imagini', { b: true, sz: 24, color: '5B21B6' }), { before: 240, after: 80 });
            body += para(okPhotos.map(function (p) { return addImage(p.bin, p.ext, p.wcm, p.w, p.h) + run('  '); }).join(''), { after: 60 });
            body += para(run((doc.photos || []).map(function (p) { return p.label; }).join('  ·  '), { sz: 18, color: '5E5E5A' }), { after: 160 });
          }
          (doc.notes || []).forEach(function (f) { body += para(run(f[0] + ': ', { b: true }) + run(f[1] || ''), { after: 80 }); });
          if (partners) body += para(addImage(partners.bin, partners.ext, partners.wcm, partners.w, partners.h), { before: 360, after: 80, align: 'center' });
          if (doc.footer) body += para(run(doc.footer, { sz: 16, color: '5E5E5A' }), { align: 'center' });
          var docXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">' +
            '<w:body>' + body + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>';
          var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            '<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
            media.map(function (m) { return '<Relationship Id="' + m.rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/' + m.name + '"/>'; }).join('') + '</Relationships>';
          var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
            '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="22"/><w:lang w:val="ro-RO"/></w:rPr></w:rPrDefault>' +
            '<w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
            '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>';
          var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
            '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
            '<Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/>' +
            '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
            '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
            '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>';
          var root = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
            '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>';
          var core = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">' +
            '<dc:title>' + esc(doc.title) + '</dc:title><dc:creator>NeuroLab · Laboratorul Viitorului la Vinga</dc:creator><dc:language>ro-RO</dc:language></cp:coreProperties>';
          var z = new window.JSZip();
          z.file('[Content_Types].xml', ct); z.file('_rels/.rels', root); z.file('docProps/core.xml', core);
          z.file('word/document.xml', docXml); z.file('word/styles.xml', styles); z.file('word/_rels/document.xml.rels', rels);
          media.forEach(function (m) { z.file('word/media/' + m.name, m.bin); });
          return z.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
        });
      });
    }
  };
})();
