function Profile(props){
    return(
      <div>
          <h2>Perfil </h2>
          <p>Nombre {props.name}</p>
          <p>Edad {props.age}</p>
          <p>Profesion {props.profession}</p>
      </div>
    );
}

export default profile;