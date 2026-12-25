const repositoryList = document.querySelector("#repositories");
const statusMessage = document.querySelector("#status");

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load starred repositories (${response.status}).`);
    }

    return response.json();
  })
  .then((repositories) => {
    if (!Array.isArray(repositories)) {
      throw new Error("The starred repositories data is not a list.");
    }

    const items = repositories.map((repository) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const description = document.createElement("p");
      const date = document.createElement("time");

      link.href = repository.url;
      link.textContent = repository.repository;
      description.className = "repository-description";
      description.textContent = repository.description;
      date.className = "repository-date";
      date.dateTime = repository.starred_at;
      date.textContent = `Starred on ${repository.starred_at}`;

      item.append(link, description, date);
      return item;
    });

    repositoryList.replaceChildren(...items);
    statusMessage.textContent = repositories.length
      ? ""
      : "No starred repositories yet.";
  })
  .catch((error) => {
    statusMessage.textContent = error.message;
  });
