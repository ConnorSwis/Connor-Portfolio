import { Desktop } from "../components/Desktop";
import { RouteLink } from "../components/RouteLink";
import { Window } from "../components/Window";

export function NotFoundPage() {
  return (
    <Desktop>
      <Window title="Not found" titleAs="span">
        <h1>404: Page not found</h1>
        <p>There is no project at this address.</p>
        <div className="actions">
          <RouteLink className="btn btn-primary" to="/">
            Back to the home page
          </RouteLink>
        </div>
      </Window>
    </Desktop>
  );
}
