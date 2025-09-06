let searchInput=document.getElementById("searchInput");
let searchResults=document.getElementById("searchResults");
let spinner=document.getElementById("spinner");

function createAndAppendResult(result){
    //creating result item
    let resultElement=document.createElement("div");
    resultElement.classList.add("result-item");
    searchResults.append(resultElement);
    let {link, title, description}=result;

    //creating title element
    let titleElement=document.createElement("a");
    titleElement.href=link;
    titleElement.target="_blank";
    titleElement.textContent=title;
    titleElement.classList.add("result-title");
    resultElement.appendChild(titleElement);

    //creating break element
    let breakElement1=document.createElement("br");
    resultElement.appendChild(breakElement1);

    //creating url element
    let linkElement=document.createElement("a");
    linkElement.href=link;
    linkElement.target="_blank";
    linkElement.textContent=link;
    linkElement.classList.add("result-url");
    resultElement.appendChild(linkElement);

    //appending break element again
    let breakElement2=document.createElement("br");
    resultElement.appendChild(breakElement2);

    //creating description element
    let descriptionElement=document.createElement("p");
    descriptionElement.classList.add("link-description");
    descriptionElement.textContent=description;
    resultElement.appendChild(descriptionElement);
}

function display(searchData){
    spinner.classList.toggle("d-none");
    for(let result of searchData){
        createAndAppendResult(result);
    }
}

function searchWiki(event){
    if(event.key==="Enter"){
        spinner.classList.toggle("d-none");
        searchResults.textContent="";
        let searchValue=searchInput.value;
        let url="https://apis.ccbp.in/wiki-search?search="+searchValue;
        let options={
            method:"GET",
        };
        fetch(url,options)
        .then(function(response){
            return response.json();
        })
        .then(function(jsonData){
            let {search_results}=jsonData;
            display(search_results);
        })
        .catch(function (error) {
            spinner.classList.add("d-none");
            console.error("Fetch error:", error);
            alert("Something went wrong. Please try again.");
        });

    }
}

searchInput.addEventListener("keydown", searchWiki);
