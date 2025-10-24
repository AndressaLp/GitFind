import HeaderComponent from "../components/HeaderComponent";
import background from "../assets/background.png";
import InputComponent from "../components/InputComponent";
import ButtonComponent from "../components/ButtonComponent";
import ItemListComponent from "../components/ItemListComponent";
import { useState } from "react";

function Home() {
  const [user, setUser] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [repos, setRepos] = useState(null);

  const handleGetData = async () => {
    const userData = await fetch(`https://api.github.com/users/${user}`);
    const newUser = await userData.json();

    if(newUser.name){
      const {avatar_url, name, bio, login} = newUser;
      setCurrentUser({avatar_url, name, bio, login});

      const reposData = await fetch(`https://api.github.com/users/${user}/repos`);
      const newRepos = await reposData.json();

      if(newRepos.length){
        setRepos(newRepos);
      }
    }
  }

  return (
    <div className="w-full">
      <HeaderComponent/>
      <div className="relative flex items-start justify-end max-md:justify-center">
        <img className="h-screen left-0 -z-10 fixed" src={background} alt="Logo do GitHub" />
        <div className="w-3/5 max-md:w-4/5 mr-[90px] max-md:mr-0 mt-10 text-white">
          <div className="flex max-md:justify-center">
            <InputComponent value={user} onChange={event => setUser(event.target.value)} placeholder={"@usuario"}/>
            <ButtonComponent text={"Buscar"} onClick={handleGetData}/>
          </div>
          {currentUser?.name ? (
            <>
            <div className="flex my-10 max-md:flex-col max-md:items-center">
              <img className="rounded-full w-32 h-32 border-2 border-[#E5E5E5] mr-8 max-md:mr-0" src={currentUser.avatar_url} alt="Imagem de perfil do GitHub" />
              <div className="text-[#999999]">
                <h3 className="text-2xl max-md:text-xl">{currentUser.name}</h3>
                <span className="text-xs block">@{currentUser.login}</span>
                <p className="text-xs mt-5">{currentUser.bio}</p>
              </div>
            </div>
            <hr className="text-[#E5E5E533]"/>
            </>
          ) : null}
          {repos?.length ? (
            <>
            <div>
              <h2 className="text-3xl text-white my-3 text-center font-bold">Repositórios</h2>
              {repos.map(repo => (
                <ItemListComponent title={repo.name} description={repo.description}/>
              ))}
            </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default Home