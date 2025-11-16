import { getAllStories, saveStories } from "../../utils/idb";

export default class BookmarkPage {
  async render() {
    return `
      <section class="container view" id="bookmark-view" aria-live="polite">
        <h1>Bookmark Stories</h1>
        <p id="status">Memuat bookmark...</p>
        <ul id="bookmark-list" class="items-list"></ul>
      </section>
    `;
  }

  async afterRender() {
    const status = document.getElementById("status");
    const list = document.getElementById("bookmark-list");

    try {
      let all = await getAllStories();

      // 🔥 FILTER: hanya ambil story yang bookmarked
      const bookmarked = all.filter((item) => item.bookmarked === true);

      if (!bookmarked.length) {
        status.textContent = "Tidak ada story yang disukai.";
        return;
      }

      status.textContent = `Menampilkan ${bookmarked.length} story yang disukai.`;

      list.innerHTML = "";

      bookmarked.forEach((s, idx) => {
        const createdRaw = s.createdAt || s.created_at || s.created || "";
        const createdText = createdRaw
          ? new Date(createdRaw).toLocaleString()
          : "";

        const photoSrc =
          s.imageData || s.photoUrl || s.photo || "/placeholder.svg";

        const li = document.createElement("li");
        li.className = "list-item";
        li.dataset.idx = idx;

        li.innerHTML = `
          <div style="display:flex; gap:8px;">
            <img src="${photoSrc}" alt="${s.name}" style="width:72px; height:72px; object-fit:cover; border-radius:6px;" />
            <div>
              <strong>${s.name || "Anonymous"}</strong><br>
              <small>${s.description || ""}</small><br>
              <small style="color:var(--muted);">${createdText}</small><br>
              <button class="btn-remove-bookmark" data-id="${s.id}">
                Hapus dari Bookmark
              </button>
            </div>
          </div>
        `;

        list.appendChild(li);
      });

      // 🔥 Handler: hapus dari bookmark
      const removeButtons = document.querySelectorAll(".btn-remove-bookmark");
      removeButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.id;

          // update data di IndexedDB
          const updated = await getAllStories();
          const newList = updated.map((item) =>
            item.id === id
              ? { ...item, bookmarked: false }
              : item
          );

          await saveStories(newList);

          // refresh halaman
          this.afterRender();
        });
      });
    } catch (err) {
      console.error("Failed to load bookmarks:", err);
      status.textContent = "Gagal memuat bookmark.";
    }
  }
}