const asyncHandler=require("express-async-handler");
const Contact=require("../models/contactModel");
//@desc Get all Contacts
//@route Get /api/contacts
//@access public

const getcontacts=asyncHandler(async(req,res)=>{
   const contacts = await Contact.find({user_id: req.user.id});
   res.status(200). json(contacts);
});

//@desc Create all Contacts
//@route POST /api/contacts
//@access private

const createcontact=asyncHandler(async(req,res)=>{
   console.log("The request body is:",req.body);
   const {name,email,phone}=req.body;
   if(!name || !email || !phone){
       res.status(400);
       throw new Error("All fields are mandatory!");
   }
   const contact = await Contact.create({
      name,
      email,
      phone,
      user_id:req.user.id,
   });
   res.status(201).json(contact);
});

//@desc Get Contacts
//@route Get /api/contacts/:id
//@access public

const getcontact=asyncHandler(async(req,res)=>{
   const contact = await Contact.findById(req.params.id);
   if(!contact){
      res.status(404);
      throw new Error("contact not found");
   }

   res.status(200). json(contact);
});


//@desc UPDATE Contacts
//@route Put /api/contacts/:id
//@access public

const updatecontact=asyncHandler(async(req,res)=>{
   const contact = await Contact.findById(req.params.id);
   if(!contact){
      res.status(404);
      throw new Error("contact not found");
   }
   if(contact.user_id.toString()!==req.user.id){
      res.status(403);
      throw new Error("User don't have permission to update other user contacts");
   }
const updatedContact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
   res.status(200). json(updatedContact);
});


//@desc DELETE all Contacts
//@route Get /api/contacts/:id
//@access public

const deletecontact=asyncHandler(async(req,res)=>{
   const contact=await Contact.findById(req.params.id);
   if(!contact){
      res.status(404);
      throw new Error("contact not found");
   }
   if(!contact.user_id.toString()===req.user.id){
      res.status(403);
      throw new Error("User don't have permission to delete other user contacts");
   }
   await contact.deleteOne({_id:req.params.id});
   res.status(200).json(contact);
});


module.exports={getcontacts,
    createcontact,
    getcontact,
    updatecontact,
    deletecontact};