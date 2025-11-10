let availableKeywords = [
  'Abiona Israel',
  'What is HTML',
  'What is CSS',
  'Easy WebDev',
  'What are languages to know to become Front-End Developer',
  'What are languages to know to become Back-End Developer',
  'How to create a functioning website',
  'How to become a full-stack developer',
  'Where to learn coding online',
  'React Javascript',
  'Javascript',
  'App for graphic design',
];

const resultsBox = document.querySelector(".result-box");
const searchBox = document.getElementById("search-box");

searchBox.onkeyup = function(){
  let result = [];
  let input = searchBox.value;
  if(input.length){
    result = availableKeywords.filter((keyword)=>{
      return keyword.toLowerCase().includes(input.toLowerCase());
    });
    console.log(result);
  }
  display(result);
  if(!result.length){
    resultsBox.innerHTML = '';
  }
}

function display(result){
  const content = result.map((list)=>{
    return "<li onclick=selectInput(this)>" + list + "</li>";
  });
  resultsBox.innerHTML = "<ul>" + content.join('') + "</ul>";
}

function selectInput(list){
  searchBox.value  = list.innerHTML;
  resultsBox.innerHTML = '';
}
