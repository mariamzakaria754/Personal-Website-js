const inputData = document.querySelector(".input-data");

const submitButton = document.querySelector(".submit-button");
// const imgE1 = document.querySelector(".img");
// const nameE1 = document.getElementById("name");
// const bioE1 = document.getElementById("bio");
// const linkedinEl = document.getElementById("linkedin_username");
// const followersE1 = document.getElementById("followers");

// async function getUsersDate(username) {
//   if (!username) {
//     throw new Error("username is mandatory");
//   }
//   let response = await fetch(`https://api.github.com/users/${username}`);
//   if (!response.ok) {
//     throw new Error("User not found");
//   }
//   return await response.json();
// }
// submitButton.addEventListener("click", async () => {
//   const username = inputData.value;
//   try {
//     const data = await getUsersDate(username);

//     imgE1.src = data.avatar_url;
//     nameE1.textContent = data.name || "No name";
//     bioE1.textContent = data.bio || "No bio";
//     linkedinEl.innerHTML = data.blog
//       ? `<a href="${data.html_url}" target="_blank">GitHub Profile</a>`
//       : "No linkedin";
//     followersE1.textContent = data.followers || "No followers";

//     console.log(data);
//   } catch (err) {
//     console.log(err);
//     alert(err.message);
//   }
// });

// خل اخر

const DATA = [
  { id: "avatar_url", isImage: true },
  { id: "name" },
  { id: "bio" },
  { id: "linkedin_username" },
  { id: "followers" },
];

submitButton.addEventListener("click", async (event) => {
  event.preventDefault();
  const username = inputData.value;
  try {
    let result = await getUsersData(username);
    // fillData({ id: "img", data: result.avatar_url, isImage: true });
    // fillData({ id: "name", data: result.name });
    // fillData({ id: "bio", data: result.bio });
    // fillData({ id: "linkedin_username", data: result.linkedin_username });
    // fillData({ id: "followers", data: result.followers });
    DATA.forEach((item) => {
      fillData({ ...item, data: result[item.id] });
    });
  } catch (err) {
    alert(err);
  }
});

// const getUsersData = async (username) => {
//   let response = await fetch(`https://api.github.com/users/${username}`);
//   return await response.json();
// };

async function getUsersData(username) {
  let response = await fetch(`https://api.github.com/users/${username}`);
  if (response.ok) {
    return await response.json();
  } else {
    return Promise.reject(new Error("This username is not found"));
    // throw new Error(404);
  }
}

const fillData = ({ id, data, isImage }) => {
  const element = document.querySelector(`#${id}`);
  if (!isImage) {
    element.textContent = data;
  } else {
    element.src = data;
  }
};
