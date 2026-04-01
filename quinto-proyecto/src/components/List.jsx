import InputText from "./InputText";
const List = () => {
    const buttonClases = "px-4 py-2 text-xs md:text-base rounded-md bg-stone-500 text-stone-200 hover:bg-stone-400 hover:rounded-2xl hover:cursor-pointer transition-all duration-800 ease-in-out"
  return (
    <div className="w-[35rem] mt-16">
      <menu className="flex items-center justify-center gap-4 my-4">
        <li>
          <button
            className={buttonClases}
          >
            cancelar
          </button>
        </li>
        <li>
          <button
            className={buttonClases}
          >
            guardar
          </button>
        </li>
      </menu>
      <div>
        <InputText labetText='nombre'/> 
        <InputText labetText='descripcion' isTextArea/> 
        <InputText labetText='fecha creacion'/> 
      </div>
    </div>
  );
};
export default List;
