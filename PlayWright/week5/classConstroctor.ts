class Student{
    studentName:string;
    course:string;

    constructor (stname:string,cname:string){
        this.studentName=stname;
        this.course=cname
    }
    displayDetails(){
        console.log(`name of the student ${this.studentName}`);
        console.log(`name of the course taken ${this.course}`);

    }

}

const st001= new Student('Abhishek','Typescript');
const st002= new Student('Venkat sai','Playwright');

st001.displayDetails();
st002.displayDetails();