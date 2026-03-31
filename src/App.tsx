import { Router, Route, Switch } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import Home from "@/pages/Home";

function App() {
  return (
    <Router hook={useHashLocation}>
      <div className="flex flex-col h-screen bg-background text-foreground">
        <Switch>
          <Route path="/" component={Home} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
