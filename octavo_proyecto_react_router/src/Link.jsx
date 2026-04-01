import { BUTTONS, EVENTS } from "./const";

export function navigate(href) {
  window.history.pushState({}, "", href); //actualizamos url
  //crear un evento personalizado para avisar que hemos cambiado la url
  const navigationEvent = new Event(EVENTS.PUSHSTATE);
  window.dispatchEvent(navigationEvent);
}

export function Link({ target, to, ...props }) {
  const handleClick = (event) => {
    const isMainEvent = event.button === BUTTONS.primary; // primary click
    const isModifiedEvent =
      event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;
    const isManageableEvent = target === undefined || target === "_self";

    if (isMainEvent && isManageableEvent && !isModifiedEvent) {
      event.preventDefault(); //solo nos interesa que no recargue pagina cuando haga el SPA
      navigate(to); // navegación con SPA
      window.scrollTo(0, 0);
    }
  };

  return <a onClick={handleClick} href={to} target={target} {...props} />;
}
