function multiplyValue(value:number,multiplier:number=2){
   
   return value * multiplier

}



type different= string | number | boolean;

type ReturnType = string| number;

function processInput(value:different):ReturnType{
if(typeof value == "string"){
    return value.trim().toLowerCase()
}
if(typeof value == "number"){
    return value * 10
}
if(typeof value == "boolean"){
 return value ? "Active" : "Inactive"
}
}








function formatCoordinate(newTuple: readonly [number, number, string]):string{
const longitude = newTuple[0];
const latitude = newTuple[1];
const locationName = newTuple[2]
return `Location: ${locationName} (${latitude}, ${longitude}))`
}







function concatenateArrays<T>(...arrays: T[][]):T[]{
return [].concat(...arrays);
}












interface Course {
    title:string;
    students:number;
    isPublished:boolean;
}

function getPopularCourses(course:Course[],minStudents:number):Course[]{
return course.filter((course) =>{
    if(course.isPublished === true && course.students >= minStudents){
    return true
    }else{
        return false
    }
})
}










function pluckValues<T, K extends keyof T>(items: T[],key: K):T[K][]{
    return items.map((item)=>{
     return item[key];
    })

}




class Employee{
 protected name:string;
 private baseSalary:number;

 constructor(name:string, baseSalary:number){
 this.name = name,
 this.baseSalary = baseSalary
 }

 getDetails(){
    return `Employee: ${this.name} Base Salary:${this.baseSalary}`
 }
}

 class Manager extends Employee{
    private department:string;

    constructor(name:string,baseSalary:number,department:string){
        super(name,baseSalary);
        this.department = department;
    }
    getRoleInfo(){
        return `Manager of ${this.department}: ${this.name}`
    }
 }






async function validateAgeAsync(age:number):Promise<string>

{
return new Promise((resolve, reject)=>{
    if(age >= 18){
        setTimeout(()=>{
            resolve("Access Granted");
        },1000);
    }else{
        reject (new Error("Access Denied: Must be 18 or older"));
    }
})
}

