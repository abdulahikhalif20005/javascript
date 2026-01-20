
//division

var divkoobaad = document.createComment('div');
divkoobaad.innerhtml = '<p> p-gan wuxuu ku jiraa DIV element-iga</p>';
document.body.appendChild(divkoobaad);

document.body.removeChild(divkoobaad);

var spanElement = document.createElement('span');
spanElement.textContent = 'div Element-iga hortiisa span element-igan gali'
document.body.insertBefore(spanElement, divkoobaad);

var divlabaad = document.createElement('div');
divlabaad.textContent = 'Qoraalka ku jira divlabaad';
document.body.appendChild(divlabaad, divkoobaad);






 