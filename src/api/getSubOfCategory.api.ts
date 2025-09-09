export default async function getSubOfCategory(id:string){
let res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`);
let {data} = await res.json();


return data
}