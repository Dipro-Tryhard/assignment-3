/** Problem -01 ( Divide the Asset ) */
var area = 800;

  if( area>0 && area<=10^9){
  var area=area/2;
  console.log(area);
  }



  /** Problem -02 ( Cycle or Laptop ) */
var money = 10000;

  if( money>0 && money<=10^9){
    if( money>=25000){
    console.log('Laptop');}

    else if( money>=10000 && money<25000){
     console.log('Cycle');}
        
    else{ console.log('Chocolate');}
  }




   /** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;

if(lastDay>3 && lastDay<=30){
  for(var day=1; day<=lastDay; day++ ){ 
    if(day %3 === 0)
    {console.log( day,'- medicine' );}

      else{ console.log(day,'- rest');} }
  }



  /** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";

if( fileName.startsWith('#')|| fileName.endsWith('.pdf')||  fileName.endsWith('.docx') ){
    console.log('Store');}
else{ console.log('Delete');}    


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };

var email= student.name + student.roll + '.'+ student.department + '@ph.ac.bd';
console.log(email);



/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;

if( startingSalary<=10^6 && experience<=50){
var currentSalary=startingSalary;
for( var i=0; i<experience; i++){
    currentSalary= currentSalary+(currentSalary*0.05);
}
console.log(currentSalary.toFixed(2));}
