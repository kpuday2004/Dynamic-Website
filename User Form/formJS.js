let myForm=document.getElementById("myForm");
let nameErrMsg=document.getElementById("nameErrorMessage");
let nameEl=document.getElementById("name");
let emailErrMsg=document.getElementById("emailErrorMessage");
let emailEl=document.getElementById("email");
let statusEl=document.getElementById("status");
let genderMaleEl=document.getElementById("genderMale");
let genderFemaleEl=document.getElementById("genderFemale");

let formData={
    name:"",
    email:"",
    status:"Active",
    gender:"Male"
};

nameEl.addEventListener('change', function(event){
    if(event.target.value===""){
        nameErrMsg.textContent="Required*";
    } else{
        nameErrMsg.textContent="";
    }
    formData.name=event.target.value;
});

emailEl.addEventListener('change', function(event){
    if(event.target.value===""){
        emailErrMsg.textContent="Required*";
    } else{
        emailErrMsg.textContent="";
    }
    formData.email=event.target.value;
});

statusEl.addEventListener("change",function(event){
    formData.status=event.target.value;
});

genderMaleEl.addEventListener("change",function(event){
    formData.gender=event.target.value;
});

genderFemaleEl.addEventListener("change",function(event){
    formData.gender=event.target.value;
});

function submitFormData(formData){
    let options={
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            Accept:"application/json",
            Authorization:"Bearer 2c849306cddc45621978e1d75adba740e5e2431b8cb574f5bd4606af712af933"
        },
        body:JSON.stringify(formData)
    };

    let url="https://gorest.co.in/public-api/users";
    
    fetch(url, options)
    .then(function(response){
        return response.json();
    })
    .then(function(jsonData){
        if(jsonData.code===422){
            if(jsonData.data[0].message==="has already been taken" && jsonData.data[0].field==="email"){
                emailErrMsg.textContent="Email Already Exists";
            }
        }
        console.log(jsonData);
    });
}

myForm.addEventListener('submit',function(event){
    event.preventDefault();
    if(formData.name==="" || formData.email===""){
        alert("Form not filled");
    }

    submitFormData(formData);
});