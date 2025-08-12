
let arr = [10, 20, 30, 40, 50];
document.getElementById("Array").textContent = JSON.stringify(arr);
// document.getElementById("originalArray").textContent;

function getValue() {
  let val = document.getElementById("userValue").value;
  return val === "" ? null : Number(val);
}

function display(result, description) {
  document.getElementById("output").innerHTML = `
      <strong>${description}</strong><br><br>
      Array: ${JSON.stringify(arr)}<br>
      Result: ${JSON.stringify(result)}
    `;
}

function demoPush() {
  let a = [...arr];
  let val = getValue();
  // if (val !== null) a.push(val);
  a.push(val);
  display(a, `Push (add ${val} to end)`);
}

function demoPop() {
  let a = [...arr];
  a.pop();
  display(a, "Pop (remove last element)");
}

function demoUnshift() {
  let a = [...arr];
  let val = getValue();
  if (val !== null) a.unshift(val);
  display(a, `Unshift (add ${val} to beginning)`);
}

function demoShift() {
  let a = [...arr];
  a.shift();
  display(a, "Shift (remove first element)");
}

function demoMap() {
  let result = arr.map(x => x * 2);
  display(result, "Map (multiply each by 2)");
}

function demoFilter() {
  let val = getValue();
  let result = val !== null ? arr.filter(x => x > val) : arr;
  display(result, `Filter (values > ${val})`);
}

function demoFind() {
  let val = getValue();
  let result = val !== null ? arr.find(x => x > val) : undefined;
  display(result, `Find (first value > ${val})`);
}


function demoSort() {
  let result = [...arr].sort((a, b) => b - a);
  display(result, "Sort (descending order)");
}

function demoReverse() {
  let result = [...arr].reverse();
  display(result, "Reverse array");
}


function demoSlice() {
  let result = arr.slice(1, 4);
  display(result, "Slice (index 1 to 3)");
}

function demoSplice() {
  let a = [...arr];
  let val = getValue();
  if (val !== null) a.splice(2, 1, val);
  display(a, `Splice (replace index 2 with ${val})`);
}

function demoConcat() {
  let val = getValue();
  let result = val !== null ? arr.concat([val]) : arr;
  display(result, `Concat with [${val}]`);
}

function demoToString() {
  // let result = arr.toString();
  let result = [...arr].toString();
  let val = getValue();
  display(result, "toString(convert array to string)");
}
function demoDelete() {
  let a = [...arr].delete;
  let val = getValue();
  // let count=3;
  // if (val !== undefined && Number.isInteger(val) && val >= 0 && val < a.length) {
  //   delete a[val];
  // }
    delete arr[1];
    display(a, "delete");
}

function demoreduce(){
  let result=[...arr].reduce;
  let val=getValue();
}
function demoReduce() {
    let result = arr.reduce((acc, curr) => acc + curr, 0); 
    display(result, "Reduce (sum of all elements)");
  }

