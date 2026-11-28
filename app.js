let students = ['Munim', 'Sahil', 'Ayan', 'Mustafa', 'Faizan'];
let userName = prompt('Enter your name');
let student;
let index;

for(let i = 0; i < students.length; i++) {
    if(userName === students[i]){
        student = students[i];
        index = i;
        break;
    };
};

if(student){
    alert('Welcome! You are allowed');
    console.log('Access granted');
    console.log('index of student :', index);
}else{
    alert('Sorry! You are not allowed');
    console.log('Access denied');
};
