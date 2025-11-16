import { getAllStories, saveStories } from "../../utils/idb.js";

const BookmarkPage = {
  async render() {
    return `
      <section class="container view" id="bookmark-view">
        <h1>Bookmark Stories</h1>
        <div id="bookmark-list" class="stories-container"></div>
      </section>
    `;
  },

  async afterRender() {
    const container = document.getElementById("bookmark-list");

    const stories = (await getAllStories()) || [];

    // Only include stories explicitly marked as bookmarked
    const bookmarked = stories.filter((s) => s && s.bookmarked);

    if (!bookmarked || bookmarked.length === 0) {
      container.innerHTML = `
        <p style="text-align:center; margin-top:30px;">Belum ada story yang disukai / disimpan.</p>
      `;
      return;
    }

    container.innerHTML = bookmarked
      .map(
        (s) => `
        <div class="story-card">
          <h3>${s.name || "Tanpa nama"}</h3>
          <img src="${s.photoUrl || s.photo || ""}" alt="${
          s.name
        }" class="story-image" />

          <p>${s.description || ""}</p>

          <button class="btn-delete-bookmark" data-id="${s.id}">
            Hapus Bookmark
          </button>
        </div>
      `
      )
      .join("");

    // Unset bookmarked flag instead of deleting the entire record
    document.querySelectorAll(".btn-delete-bookmark").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        try {
          const all = (await getAllStories()) || [];
          const target = all.find((x) => x && x.id === id);
          if (target) {
            const updated = Object.assign({}, target, { bookmarked: false });
            await saveStories([updated]);
          }
        } catch (e) {
          // ignore errors
        }

        btn.parentElement.remove();

        if (container.children.length === 0) {
          container.innerHTML = `<p style="text-align:center; margin-top:30px;">Belum ada story yang disukai / disimpan.</p>`;
        }
      });
    });
  },
};

export default BookmarkPage;
