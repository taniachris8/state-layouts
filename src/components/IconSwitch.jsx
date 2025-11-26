export function IconSwitch({ icon, onSwitch }) {
  return (
    <>
      {icon === "view_module" ? (
        <span onClick={() => onSwitch("view_list")} className="material-icons">
          view_list
        </span>
      ) : (
        <span
          onClick={() => onSwitch("view_module")}
          className="material-icons">
          view_module
        </span>
      )}
    </>
  );
}
