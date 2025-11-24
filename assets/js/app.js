
const cl = console.log;

const formId = document.getElementById("formId");
const TitleC = document.getElementById("Title");
const ContentC = document.getElementById("Content");
const userIdC = document.getElementById("userId");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");
const postContainer = document.getElementById("postContainer");
const loder = document.getElementById("loder");


function loader(flag) {
    if (flag) {
        loder.classList.remove("d-none");
    } else {
        loder.classList.add("d-none");
    }
}

function snackbar(title, icon) {
    Swal.fire({
        title,
        icon,
        timer: 2000
    })
}



let BASE_URL = "https://jsonplaceholder.typicode.com";
let POST_URL = `${BASE_URL}/posts`;



function fetchAllData() {
    loader(true)
    let xhr = new XMLHttpRequest();

    xhr.open("GET", POST_URL);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let data = JSON.parse(xhr.response)
            creatCard(data);
        } else {
            snackbar("Something Went wrong !!!", "error")
        }
        loader(false)
    }

    xhr.send(null);
}

fetchAllData()


const creatCard = (arr) => {
    let result = arr.map(post => {
        return `
                 <div class="card mb-3 bg-white rounded" id="${post.id}">
                     <div class="card-header">
                        <h3 class="m-0">${post.title}</h3>
                     </div>
                     <div class="card-body">
                        <p>
                           ${post.body}
                        </p>
                     </div>
                     <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
                     </div>
                  </div>
        `
    }).join("")
    postContainer.innerHTML = result;
}



const onsubmitEvent = (eve) => {
    eve.preventDefault();

    loader(true)

    let cardObj = {
        title: TitleC.value,
        body: ContentC.value,
        userId: userIdC.value
    }

    formId.reset();

    let xhr = new XMLHttpRequest();

    xhr.open("POST", POST_URL);

    xhr.onload = function () {
        if (xhr.status === 201) {
            let res = JSON.parse(xhr.response);

            let card = document.createElement("div");
            card.id = res.id;
            card.className = "card mb-3 bg-white rounded";
            card.innerHTML = `
                            <div class="card-header">
                        <h3 class="m-0">${cardObj.title}</h3>
                     </div>
                     <div class="card-body">
                        <p>
                           ${cardObj.body}
                        </p>
                     </div>
                     <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
                     </div>
            `;
            postContainer.append(card);
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("cardScrolle");
            setTimeout(() => card.classList.remove("cardScrolle"), 1400);
            snackbar("New post is Created Successfully!!!", "success");

        } else {
            snackbar("Something Went wrong !!!", "error")
        }
        loader(false)
    }

    xhr.send(JSON.stringify(cardObj));

}


function onRemove(ele) {
    loader(true)

    loader(true)
    Swal.fire({
        title: "Do you want to remove the Movie?",
        showCancelButton: true,
        confirmButtonText: "Remove",
        denyButtonText: `Remove`,
        confirmButtonColor: "#e03131"
    }).then((result) => {
        if (result.isConfirmed) {

            let REMOVE_ID = ele.closest(".card").id;

            let REMOVE_URL = `${POST_URL}/${REMOVE_ID}`;

            let xhr = new XMLHttpRequest();

            xhr.open("DELETE", REMOVE_URL);

            xhr.onload = function () {
                if (xhr.status >= 200 && xhr.status < 300) {
                    let res = xhr.response;
                    ele.closest(".card").remove();
                    snackbar(`The id with id ${REMOVE_ID} remove successfully`)
                } else {
                    snackbar("Something Went wrong !!!", "error")
                }

                loader(false)
            }

            xhr.send(null);



        }

        loader(false)

    });

}


function onEdit(ele) {
    loader(true)

    document.querySelectorAll(".btn-outline-danger").forEach(btn => {
        btn.classList.remove("d-none");
    });

    let EDIT_ID = ele.closest(".card").id;
    localStorage.setItem("EDIT_ID", EDIT_ID);

    let EDIT_URL = `${POST_URL}/${EDIT_ID}`;

    let xhr = new XMLHttpRequest();

    xhr.open("GET", EDIT_URL);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response)

            TitleC.value = res.title;
            ContentC.value = res.body;
            userIdC.value = res.userId;

            submitBtn.classList.add("d-none");
            updateBtn.classList.remove("d-none");

            const selectCard = ele.closest(".card");
            const removeBtn = selectCard.querySelector(".btn-outline-danger");
            if (removeBtn) removeBtn.classList.add("d-none");


            TitleC.focus();
            formId.scrollIntoView({ behavior: "smooth", block: "center" });

        } else {
            snackbar("Something Went wrong !!!", "error")
        }

        loader(false)
    }

    xhr.send(null);
}

function onupdateEvent() {
    loader(true)
    let UPDATE_ID = localStorage.getItem("EDIT_ID");

    let UPDATE_URL = `${POST_URL}/${UPDATE_ID}`;

    let updateObj = {
        title: TitleC.value,
        body: ContentC.value,
        userId: userIdC.value,
        id: UPDATE_ID
    }

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", UPDATE_URL);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response)

            let card = document.getElementById(UPDATE_ID);

            card.querySelector("h3").innerText = updateObj.title;
            card.querySelector("p").innerText = updateObj.body;

            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("cardScrolle");
            setTimeout(() => card.classList.remove("cardScrolle"), 1600);


            formId.reset()
            submitBtn.classList.remove("d-none");
            updateBtn.classList.add("d-none");
            snackbar(" post Updated Successfully!!!", "success");
        } else {
            snackbar("Something Went wrong !!!", "error")
        }
        loader(false);
    }


    xhr.send(JSON.stringify(updateObj));
    formId.reset()
}




updateBtn.addEventListener("click", onupdateEvent);
formId.addEventListener("submit", onsubmitEvent);


