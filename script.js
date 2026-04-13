async function loadPosts() {
    let res = await fetch('https://jsonplaceholder.typicode.com/posts');
    let data = await res.json();

    let container = document.getElementById("posts");

    data.slice(0, 4).forEach(post => {
        let div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <img src="https://picsum.photos/200" />
            <div id="comments-${post.id}">Loading comments...</div>
        `;

        container.appendChild(div);

        loadComments(post.id);
    });
}

async function loadComments(id) {
    let res = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`);
    let data = await res.json();

    let commentDiv = document.getElementById(`comments-${id}`);

    commentDiv.innerHTML = data.slice(0, 2)
        .map(c => `<p>${c.email}: ${c.body}</p>`)
        .join('');
}

function addPost() {
    let title = document.getElementById("title").value;
    let body = document.getElementById("body").value;
    let image = document.getElementById("image").value;

    let div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
        <h3>${title}</h3>
        <p>${body}</p>
        <img src="${image || 'https://picsum.photos/200'}" />
    `;

    document.getElementById("posts").prepend(div);
}

loadPosts();