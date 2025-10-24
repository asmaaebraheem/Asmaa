

$('#navBtn').css({
  position: 'absolute', right: '0px', top: '50%'
});

$('.icons').css('opacity', '0');
$('.copy').css('opacity', '0');
$('.nav-item').css('opacity', '0');



$('#navBtn').click(function () {

 openNav()

});



$('.close').click(function () {
closeNav();
 
})


function closeNav() {
  $('.navbar').animate({ width: '80px' }, 1000);
  $('.icons').css('opacity', '0');
  $('.copy').css('opacity', '0');
  $('.close').addClass('d-none');
  $('#navBtn').css('opacity', '1');

  $('.nav-item').animate({ opacity: '0' }, 1000);

}


function openNav() {

  $('.navbar').animate({ width: '300px' }, 1000);
  $('.icons').animate({ opacity: '1' }, 900);
  $('.copy').animate({ opacity: '1' }, 900);

  $('.nav-item').css('opacity', '0');

  $('#navBtn').css('opacity', '0');
  $('.close').removeClass('d-none');

  $('#navBtn').css({
    position: 'absolute', right: '0px', top: '50%'
  });
  $(".item1").animate({ opacity: '1', paddingTop: '15px', marginTop: '15px' }, 900, function () {

    $(".item2").animate({ opacity: '1', paddingTop: '15px' }, 900, function () {

      $(".item3").animate({ opacity: '1', paddingTop: '15px' }, 900, function () {

        $(".item4").animate({ opacity: '1', paddingTop: '15px' }, 900, function () {

          $(".item5").animate({ opacity: '1', paddingTop: '15px' }, 900, function () {

            $(".item6").animate({ opacity: '1', paddingTop: '15px' }, 900)
          })
        })
      })
    })
  });
}







//scroll nav



let moviesContainer = document.getElementById('moviesContainer');
let getMovies = document.getElementById('getMovies');
let search = document.getElementById('search');
let navLink = document.getElementsByClassName('nav-link');
let trending = document.getElementById('trending');
for (let i = 0; i < navLink.length; i++) {
  navLink[i].addEventListener('click', function (e) {
    let term = e.target.innerHTML;
    console.log(term);
    showMovie(term);
   
  });
};

let arr = [];

async function showMovie(word = 'now_playing') {
  let urlLink = await fetch(`https://api.themoviedb.org/3/movie/${word}?api_key=eba8b9a7199efdcb0ca1f96879b83c44&fbclid=IwAR32Px4_3ZTHYF-tjdSOdkN82Esd5XSCl7c0ueF0LR8urOnlJBZ4TJJdf_k`)
  if (urlLink.ok == true) {
    let showData = await urlLink.json();
  //console.log(showData)

  arr = showData.results;
  //console.log(showData.results);
  display();
  }
  
}

 showMovie();




trending.addEventListener('click',async function(){
  let urlLink1 = await fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=eba8b9a7199efdcb0ca1f96879b83c44&fbclid`)
  let showData = await urlLink1.json();
  console.log(showData)

  arr = showData.results;
  console.log(showData.results);
  display();

})



function display() {
  let str = ``;
  for (var i = 0 ; i < arr.length ; i++) {
    str += `
    <div class="col-lg-4">
    <div class="movie">
    <img src="https://image.tmdb.org/t/p/w500${arr[i].poster_path}" class="img  "/>
      <div class="whiteDiv text-center">

        <h2>${arr[i].original_title}</h2>
        <p>${arr[i].overview}.</p>
        <div>rate:<span>${arr[i].vote_average}</span></div>
        <p>${arr[i].release_date}</p>

      </div>
    </div>
  </div>`;


  }
  //console.log(str);
  moviesContainer.innerHTML = str;
}







async function searchFromApi(word) {
  
  let urlLink = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=eba8b9a7199efdcb0ca1f96879b83c44&fbclid&language=en-US&query=${word}&page=1&include_adult=false`);
 
  let result = await urlLink.json();
  console.log(result);
  arr = result.results;
  
  display();

}
//searchFromApi();

getMovies.addEventListener('keyup', function () {
  if(getMovies.value!=""){
  searchFromApi(`${getMovies.value}`);
  }
})





let arr2 = [];

function searchFromPage(word) {

  let str = ``;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].original_title.includes(word)) {
      str += `
<div class="col-lg-4">
<div class="movie">
<img src="https://image.tmdb.org/t/p/w500${arr[i].poster_path}" class="img  "/>
  <div class="whiteDiv text-center">

    <h2>${arr[i].original_title}</h2>
    <p>${arr[i].overview}.</p>
    <div>rate:<span>${arr[i].vote_average}</span></div>
    <p>${arr[i].release_date}</p>

  </div>
</div>
</div>`;
arr2.push(arr[i]);
    } else {
      moviesContainer.innerHTML = "";
    }
  }
  moviesContainer.innerHTML = str;

}

search.addEventListener('keyup', function () {
  searchFromPage(search.value);
})






let nameOfUser = document.getElementById('name');
let email = document.getElementById('email');
let phone = document.getElementById('phone');
let age = document.getElementById('age');
let password = document.getElementById('password');
let RePassword = document.getElementById('RePassword');
let alertName = document.getElementById('alertName');
let alertEmail = document.getElementById('alertEmail');
let alertPassword = document.getElementById('alertPassword');
let alertPhone = document.getElementById('alertPhone');
let alertAge = document.getElementById('alertAge');
let alertPass = document.getElementById('alertPass');




function validateName() {
  let regex = /[a-zA-z0-9]{3,}/;
  let match = regex.test(nameOfUser.value);
  if (match == true) {

    alertName.classList.add('d-none');
    console.log('correct');
    return true;
  } else if (nameOfUser.value == "") {
    alertName.classList.remove('d-none');
    return false;
  } else if (match != true) {
    alertName.classList.remove('d-none');
    console.log('invalid');
    return false;
  }

}

nameOfUser.addEventListener('keyup', function () {
  validateName();
});






function validateEmail() {
  let regex = /[a-zA-z0-9]{3,}@[a-zA-Z0-9]{3,}/;
  let match = regex.test(email.value);
  if (match == true) {

    alertEmail.classList.add('d-none');
    console.log('correct');
    return true;
  } else if (email.value == "") {
    alertEmail.classList.remove('d-none');
    return false;
  } else if (match != true) {
    alertEmail.classList.remove('d-none');
    console.log('invalid');
    return false;
  }

}

email.addEventListener('keyup', function () {
  validateEmail();
});



function validatePhone() {
  let regex = /^(010|011|012|014|015)[0-9]{8}$/;
  let match = regex.test(phone.value);
  if (match == true) {

    alertPhone.classList.add('d-none');
    console.log('correct');
    return true;
  } else if (phone.value == "") {
    alertPhone.classList.remove('d-none');
    return false;
  } else if (match != true) {
    alertPhone.classList.remove('d-none');
    console.log('invalid');
    return false;
  }

}

phone.addEventListener('keyup', function () {
  validatePhone();
});







function validateAge() {
  let regex = /^[0-9]{0,1}[0-9]{1}$/;
  let match = regex.test(age.value);
  if (match == true) {

    alertAge.classList.add('d-none');
    console.log('correct');
    return true;
  } else if (age.value == "") {
    alertAge.classList.remove('d-none');
    return false;
  } else if (match != true) {
    alertAge.classList.remove('d-none');
    console.log('invalid');
    return false;
  }

}

age.addEventListener('keyup', function () {
  validateAge();
});














function validatePassword() {
  let regex = /^(?=.*[A-Za-z])(?=.*0-9)[A-Za-z0-9]{8,}$/;
  let match = regex.test(password.value);
  if (match == true) {

    alertPassword.classList.add('d-none');
    console.log('correct');
    return true;
  } else if (email.value == "") {
    alertPassword.classList.remove('d-none');
    return false;
  } else if (match != true) {
    alertPassword.classList.remove('d-none');
    console.log('invalid');
    return false;
  }

}

password.addEventListener('keyup', function () {
  validatePassword();
});




function validateRepassword() {
  if (password.value == RePassword.value) {
    alertPass.classList.add('d-none');
    return true;
  } else {
    alertPass.classList.remove('d-none');
    return false;
  }
}

RePassword.addEventListener('keyup', function () {
  validateRepassword();
});





