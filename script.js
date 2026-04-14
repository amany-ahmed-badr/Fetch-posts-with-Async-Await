const postsWrapper = document.getElementById("posts-wrapper");

async function initApp() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        const list = data.slice(0, 5);

        for (const item of list) {
            const article = document.createElement("div");
            article.className = "post-item";

            article.innerHTML = `
                <div class="user-box">
                    <div class="user-img"></div>
                    <div class="user-name">User ${item.userId}</div>
                </div>
                <div class="post-content">
                    <h2>${item.title}</h2>
                    <p>${item.body}</p>
                </div>
                <div class="replies-section">
                    <p style="font-size:12px; color:#888;">Loading...</p>
                </div>
            `;

            postsWrapper.appendChild(article);
            getComments(item.id, article);
        }
    } catch (e) {
        console.log(e);
    }
}

async function getComments(id, parent) {
    try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`);
        const comments = await res.json();
        const area = parent.querySelector(".replies-section");
        area.innerHTML = "";

        comments.forEach(c => {
            const div = document.createElement("div");
            div.className = "reply-card";
            const name = c.email.split('@')[0];
            div.innerHTML = `<b>${name}</b>: ${c.body}`;
            area.appendChild(div);
        });
    } catch (e) {
        parent.querySelector(".replies-section").innerHTML = "";
    }
}

initApp();