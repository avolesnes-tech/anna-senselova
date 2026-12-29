/* Slovenská typografia: jednopísmenové predložky a spojky (k, s, v, z, o, u, a, i)
   nezostanú na konci riadka. Texty v HTML sa nemenia, funguje to aj pre nové. */
(function () {
  if (document.documentElement.lang.slice(0, 2) !== 'sk') return;
  var skip = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|CODE|PRE)$/;
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var node;
  while ((node = walker.nextNode())) {
    if (skip.test(node.parentNode.nodeName)) continue;
    var text = node.nodeValue;
    var fixed = text.replace(/(^|[\s(„])([ksvzouai])[ \n]+(?=\S)/gi, '$1$2\u00A0');
    if (fixed !== text) node.nodeValue = fixed;
  }
})();
