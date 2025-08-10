console.log('Js loaded!!');
const app = Vue.createApp({
    data(){
        return{
            firstName:'',
            lastName: '',
            Age: '',
            image: '',
            temperature: '',
            wind: '',
            description: '',
            location: '',
            city: '',
            province: '',
            country: '',
            word: '',
            meaning: '',
            phonetic

        }
    },
    

})

app.mount('#app');