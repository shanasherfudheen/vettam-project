export function paginateElement(
  sourceEl,
  pageWidthPx,
  pageHeightPx,
  pagePaddingPx
) {
  // pageHeightPx includes padding; compute available content height
  const availableH = pageHeightPx - pagePaddingPx * 2 - 44; // subtract header+footer area approximated

  // Create a container to work with clones
  const working = document.createElement("div");
  working.style.width = pageWidthPx + "px";
  working.style.position = "absolute";
  working.style.visibility = "hidden";
  working.style.top = "0";
  working.style.left = "0";
  document.body.appendChild(working);

  // clone nodes and iterate, filling pages
  const pages = [];
  let currentPage = document.createElement("div");
  const currentContent = document.createElement("div");
  currentPage.appendChild(currentContent);
  working.appendChild(currentPage);

  // helper to measure
  const fits = (el) => {
    return el.scrollHeight <= availableH;
  };

  const children = Array.from(sourceEl.childNodes);

  for (let node of children) {
    // shallow clone
    let clone = node.cloneNode(true);
    currentContent.appendChild(clone);

    if (!fits(currentContent)) {
      // remove the last appended node
      currentContent.removeChild(clone);

      // if the node is a text-containing inline block (e.g., P), try splitting
      if (
        node.nodeType === Node.ELEMENT_NODE &&
        node.innerText &&
        node.innerText.length > 40
      ) {
        // attempt greedy word-by-word split into the available space
        const words = node.innerText.split(" ");
        let part = "";
        let i = 0;
        while (i < words.length) {
          part += (part ? " " : "") + words[i];
          clone = node.cloneNode(true);
          clone.innerText = part;
          currentContent.appendChild(clone);
          if (!fits(currentContent)) {
            currentContent.removeChild(clone);
            // finish current page
            pages.push(currentPage.cloneNode(true));
            // new page
            currentPage = document.createElement("div");
            currentContent = document.createElement("div");
            currentPage.appendChild(currentContent);
            // continue with remaining words
            part = "";
          } else {
            i++;
          }
        }

        if (part) {
          // leftover fits
        }
      } else {
        // finish current page and start a new page with this node
        pages.push(currentPage.cloneNode(true));
        currentPage = document.createElement("div");
        currentContent = document.createElement("div");
        currentPage.appendChild(currentContent);
        currentContent.appendChild(clone);

        // if still doesn't fit alone (very large element), we'll allow overflow for this prototype
        if (!fits(currentContent)) {
          // allow overflow: push as-is and continue
        }
      }
    }
  }

  // push the last page
  pages.push(currentPage.cloneNode(true));

  document.body.removeChild(working);
  return pages;
}
