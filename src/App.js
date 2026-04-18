import './App.css';
import Users from './components/Users/Users.jsx'
import { Success }  from './components/Success/Success.jsx'
import {useState, useEffect} from 'react';

function App() {
  const [searchValue, setSearchValue] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [users, setUsers] = useState([])
  const [isInvites, setIsInvites] = useState([])
  const [success, setSuccess] = useState(false)
  const onChangeSearchValue = (event) => {
    setSearchValue(event.target.value)
  }
  useEffect(() => { 
    try{
      fetch('https://reqres.in/api/users', {headers: {
        'x-api-key': 'reqres_8a6533847a5447e1a0536fef79036713'
      }}) .then(res => res.json()) .then(json => { setUsers(json.data);console.log(json.data) }).catch((err) => { console.log(err); }) }
    finally{
      setIsLoading(false)
    }
  },[]);
  const onClickInvites = (id) => {
    if (isInvites.includes(id)) {
        setIsInvites(prev => prev.filter(_id => _id !== id))
    } else {
        setIsInvites(prev => [...prev, id]);
    }
  }
  const onClickSendInvites = () => {
    setSuccess(true)
  }
  return (
    <div className="App"> 
      {success ? <Success count={isInvites.length}/> : <Users items={users} isLoading={isLoading} searchValue={searchValue} onChangeSearchValue={onChangeSearchValue} onClickInvites={onClickInvites} isInvites={isInvites} onClickSendInvites={onClickSendInvites}/>}
    </div>
  );
}

export default App;
