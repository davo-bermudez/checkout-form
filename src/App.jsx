import { useState } from 'react';
import './App.css';
import {useForm} from 'react-hook-form'
import Receipt from './components/receipt';


function App() {

  const {register, formState: {errors}, handleSubmit, reset} = useForm()

  const [data, setData] = useState(null)

  const changeData = (formData)=>{
    console.log('data:', formData)
  }

  const onSubmit = (formData)=>{
    console.log(formData)
    setData(formData)
    reset()
  }

  const onClick = ()=>{
    setData("")

  }

  return (

    <div className="form-container">
      <div className="form-card">
        <h1 className="form-title">Receipt Form</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="form">
          <div className="form-group">
            <label htmlFor="nombre" className="form-label">Name:</label>
            <input
              type="text"
              {...register('name' , {
                required: true,
                minLength: 8,
              })}
              className="form-input"
            />
              {errors.name?.type === 'required' && <p>please fill this input to continue</p>}
              {errors.name?.type === 'minLength' && <p>please fill it with at least 8 chracters</p>}
          </div>
          <div className="form-group">
            <label htmlFor="correo" className="form-label">Email:</label>
            <input
              type="email"
              {...register('email', {
                required: true,
                pattern: '^(.+)@(\\S+)$'
              })}
              className="form-input"
            />
            {errors.email?.type === 'required' && <p>please fill this input to continue</p>}
            {errors.email?.type === 'pattern' && <p>email format is not correct</p>}
          </div>
          <div className="form-group">
            <label htmlFor="direccion" className="form-label">Address:</label>
            <input
              type="text"
              {...register('address', {
                required: true,
                minLength: 10,
              })}
              className="form-input"
            />
            {errors.address?.type === 'required' && <p>please fill this input to continue</p>}
            {errors.address?.type === 'minLength' && <p>please fill it with at least 10 chracters</p>}
          </div>
          <div className="form-group">
            <label htmlFor="telefono" className="form-label">Phone Number:</label>
            <input
              type="tel"
              {...register('phone' , {
                required: true,
                minLength: 10,
                maxLength: 10,
              })}
              className="form-input"
            />
            {errors.phone?.type === 'required' && <p>please fill this input to continue</p>}
            {errors.phone?.type === 'minLength' && <p>please fill it with exactly 10 digits</p>}
            {errors.phone?.type === 'maxLength' && <p>please fill it with exactly 10 digits</p>}
          </div>
          <button 
            type="submit" 
            className="form-button"
          >
            pay
          </button>
        </form>
      </div>
      
        {
          data && (

            <div className='Receipt-Cont'>
              <div className='Receipt'>
                <h1 className='Receipt-text'>Purchase</h1>
                <h1 className='Receipt-text'>summary</h1>
                <div className='Receipt-info'>
                  <Receipt
                  name={data.name}
                  address={data.address}
                  email={data.email}
                  phone={data.phone}
                  />
                </div>
                <button onClick={onClick}>Delete Receipt</button>
              </div>
            </div>
          )
        }
      </div>
  );
}

export default App;
