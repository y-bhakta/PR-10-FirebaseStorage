import React, { useEffect, useState } from 'react'
import { db } from './firestore';
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';

const App = () => {
  const [data, setData] = useState({});
  const [list, setList] = useState([]);
  const handelChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });     
  }
  const createDocs = async () => {
    try {
      await addDoc(collection(db, 'books'), { data });
    } catch (error) {
      console.log(error);
    }
  }
  const getAlldata = async () => {
    try {
      const res = await getDocs(collection(db, 'books'));
      let temp = [];
      res.forEach((doc) => {
        let docc = doc.data();
        temp.push({ ...docc.data, id: doc.id });
      });
      setList(temp);
    } catch (error) {
      console.log(error);
    }
  };
  const handelSubmit = (e) => {
    e.preventDefault();
    if(data.id){
      handelUpdate(data.id,data);
    }else{
      createDocs();
    }
    getAlldata();
    setData({});
  }
  const handelDelete=async(id,collectionName)=>{
    try {
      await deleteDoc(doc(db,collectionName,id));
      getAlldata();     
    } catch (error) {
      console.log(error);
    }
  }
  const handelUpdate=async(id,updatedData)=>{
    try {
      const docRef=doc(db,'books',id);
      delete updatedData.id;
      let res= await updateDoc(docRef,{data: updatedData});
      console.log(res); 
    } catch (error) {
      console.log(error);      
    }
  }
  const handelEdit=(id)=>{
    let data=list.find(val=> val.id===id);
    setData(data);
  }
  useEffect(() => {
    getAlldata();    
  }, [])
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mt-3">
            <h2>Book Store...</h2>
          </div>
        </div>
      </div>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form method='post' onSubmit={handelSubmit}>
              <div className="mb-3">
                <label htmlFor="title" className="form-label">Book Title</label>
                <input type="text" className="form-control" id="title" aria-describedby="emailHelp" value={data.title || ''} onChange={handelChange} name='title' />
              </div>
              <div className="mb-3">
                <label htmlFor="author" className="form-label">Author</label>
                <input type="text" className="form-control" id="author" value={data.author || ''} onChange={handelChange} name='author' />
              </div>
              <div className="mb-3">
                <label htmlFor="price" className="form-label">price</label>
                <input type="text" className="form-control" id="price" value={data.price || ''} onChange={handelChange} name='price' />
              </div>
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          </div>
        </div>
      </div>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <table className='table table-bordered table-striped table-hover'>
              <thead>
                <tr>
                  <th>Sr No.</th>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  list.map((val, i) => {
                    return (
                      <tr key={val.id}>
                        <td>{i + 1}</td>
                        <td>{val.title}</td>
                        <td>{val.author}</td>
                        <td>{val.price}</td>
                        <td>
                          <button className="btn btn-outline-danger" onClick={()=> handelDelete(val.id,'books')}>Delete</button>
                          {" "}
                          <button className="btn btn-outline-success" onClick={()=> handelEdit(val.id)} >Edit</button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
