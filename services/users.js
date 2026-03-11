class users{
    
    async function add_post(title,content){
    let blog = new blogSchema({title,content});
    await blog.save();
    }
}