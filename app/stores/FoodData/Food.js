import { defineStore } from "pinia";
export const useFoodData = defineStore('food', {
  state: () => ({
    foodData: [],
    error: null,
  }),
  getters: {},
  actions: {
    async getFoodData() {
      try {
        const response = await fetch("http://localhost:8080/api/v4/food/get");
        const data = await response.json();
        this.foodData = data.getFoodData;
      } catch (error) {
            console.error("Error fetching food data:", error);
        this.error = error;
      }
    },
    //for creating data
    async createFoodData(formData){
    try {
      const response=await fetch('http://localhost:8080/api/v4/food/create',{
        method:"POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify(formData)
      })
      const data=await response.json();
      this.foodData.push(data.createFoodData)
    } 
    catch (error) {
      console.error('data is not created',error)
    }
    },
    //for deleting data
    async deleteFoodData(id){
      try {
        const response=await fetch(`http://localhost:8080/api/v4/food/delete/${id}`,{
          method:"DELETE",
        })
        this.foodData=this.foodData.filter((f)=>f._id !==id)
      } catch (error) {
         console.log('data is not dleted',error)
      }
    },
    async editFooddata(id){
      try {
      const response=await fetch(`http://localhost:8080/api/v4/food/update/${id}`,{
        method:"PUT",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify(id)
      })
      const data=await response.json()
      this.foodData.findIndex(data.updateFoodData)
      } catch (error) {
        console.error('data is not deleted',error)
      }
    }
  },
});
