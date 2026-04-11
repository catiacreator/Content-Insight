import { Switch, Route, Router as WouterRouter } from "wouter";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import Inspiracao from "./pages/Inspiracao";
import Conteudo from "./pages/Conteudo";
import Tempo from "./pages/Tempo";
import Crescer from "./pages/Crescer";
import Monetizar from "./pages/Monetizar";
import Reels from "./pages/Reels";
import Seguranca from "./pages/Seguranca";
import Links from "./pages/Links";
import Fontes from "./pages/Fontes";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/inspiracao" component={Inspiracao} />
        <Route path="/conteudo" component={Conteudo} />
        <Route path="/tempo" component={Tempo} />
        <Route path="/crescer" component={Crescer} />
        <Route path="/monetizar" component={Monetizar} />
        <Route path="/reels" component={Reels} />
        <Route path="/seguranca" component={Seguranca} />
        <Route path="/links" component={Links} />
        <Route path="/fontes" component={Fontes} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <LanguageProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </LanguageProvider>
  );
}

export default App;
