const rules={
course:v=>/^[A-Z]{3,4}\\d{3}$/i.test(v.trim())?"":"Use 3 or 4 letters followed by 3 digits.",
type:v=>["Quiz","Lab","Assignment","Midterm","Final"].includes(v)?"":"Choose an assessment type.",
obtained:v=>Number.isInteger(Number(v))&&v!==""&&Number(v)>=0&&Number(v)<=200?"":"Marks obtained must be a whole number from 0 to 200.",
total:v=>Number.isInteger(Number(v))&&v!==""&&Number(v)>=1&&Number(v)<=200?"":"Total must be a whole number from 1 to 200.",
date:v=>v&&v<=new Date().toISOString().slice(0,10)?"":"Date must not be in the future."
};
function validateRecord(r){const errors={};for(const [key,rule] of Object.entries(rules)){const msg=rule(String(r[key]??""));if(msg)errors[key]=msg}if(!errors.obtained&&!errors.total&&Number(r.obtained)>Number(r.total))errors.obtained="Marks obtained cannot be more than the total.";return errors}
