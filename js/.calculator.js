(function(global){
  function num(value){const n=Number(value);return Number.isFinite(n)&&n>0?n:0;}
  function calculate(data){
    const base=num(data.baseSalary), days=Math.max(1,num(data.workingDays)||22);
    const absence=num(data.absenceDays);
    const absenceDeduction=data.absenceDeduction===""||data.absenceDeduction==null
      ? (base/days)*absence : num(data.absenceDeduction);
    const fixed=["transport","basket","nuisance","performance","saturdayPay","overtimePay"]
      .reduce((sum,key)=>sum+num(data[key]),0);
    const custom=(data.customAllowances||[]).reduce((sum,item)=>sum+num(item.amount),0);
    const gross=base+fixed+custom;
    const deductions=num(data.cnas)+num(data.irg)+num(data.otherDeductions)+absenceDeduction;
    return {gross,absenceDeduction,deductions,net:gross-deductions};
  }
  global.PayflowCalculator={calculate,num};
})(window);
