import { useCallback, useEffect, useState } from 'react';
import { DADA_DIALOGUES } from './data/ghumakkadData';
import { useHashRouter } from './utils/router';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GhumakkadCharacter } from './components/GhumakkadCharacter';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { ExperienceDetailPage, ExperiencesPage } from './pages/ExperiencesPage';
import { HiddenGemsPage } from './pages/HiddenGemsPage';
import { StoriesPage } from './pages/StoriesPage';
import { AboutPage } from './pages/AboutPage';
import { ExploreSearchPage } from './pages/ExploreSearchPage';

function App() {
  const { route, navigate } = useHashRouter();
  const [dadaContext, setDadaContext] = useState('load');
  const [dadaMinimized, setDadaMinimized] = useState(false);

  const handleDadaContext = useCallback((ctx) => {
    setDadaContext(ctx);
  }, []);

  const handleNavigate = useCallback(
    (to) => {
      const first = to.replace(/^\/+/, '').split(/[/?]/)[0] || '';
      if (first === 'hidden-gems') {
        handleDadaContext('hiddenGem');
      } else if (first === 'stories') {
        handleDadaContext('stories');
      } else if (first === 'destinations' || first === 'explore') {
        handleDadaContext('destination');
      } else if (first === '') {
        handleDadaContext('load');
      }
      navigate(to);
    },
    [handleDadaContext, navigate]
  );

  const renderPage = () => {
    const [first, second] = route.segments;

    if (!first) {
      return <HomePage onNavigate={handleNavigate} onDadaContext={handleDadaContext} />;
    }

    if (first === 'destinations') {
      if (second) {
        return (
          <DestinationDetailPage
            destinationId={second}
            onNavigate={handleNavigate}
            onDadaContext={handleDadaContext}
          />
        );
      }
      return (
        <DestinationsPage
          key={route.query.world || 'all'}
          initialWorld={route.query.world || 'All'}
          onNavigate={handleNavigate}
          onDadaContext={handleDadaContext}
        />
      );
    }

    if (first === 'experiences') {
      if (second) {
        return (
          <ExperienceDetailPage
            experienceId={second}
            onNavigate={handleNavigate}
            onDadaContext={handleDadaContext}
          />
        );
      }
      return <ExperiencesPage onNavigate={handleNavigate} onDadaContext={handleDadaContext} />;
    }

    if (first === 'hidden-gems') {
      return <HiddenGemsPage onNavigate={handleNavigate} onDadaContext={handleDadaContext} />;
    }

    if (first === 'stories') {
      return (
        <StoriesPage
          storyId={second || null}
          onNavigate={handleNavigate}
          onDadaContext={handleDadaContext}
        />
      );
    }

    if (first === 'about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }

    if (first === 'explore') {
      return <ExploreSearchPage onNavigate={handleNavigate} onDadaContext={handleDadaContext} />;
    }

    return <HomePage onNavigate={handleNavigate} onDadaContext={handleDadaContext} />;
  };

  const activeDialogue = DADA_DIALOGUES[dadaContext] || DADA_DIALOGUES.load;
  const showFloatingCompanion = Boolean(route.segments[1]);

  useEffect(() => {
    const [first] = route.segments;
    const titles = {
      destinations: 'Explore Places across India — Ghumakkad Dada',
      experiences: 'Travel Experiences — Ghumakkad Dada',
      'hidden-gems': "Dada's Tips & Hidden Gems — Ghumakkad",
      stories: 'Travel Stories — Ghumakkad Dada',
      about: 'About Ghumakkad & Ghumakkad Dada',
      explore: 'Ask Dada & Plan My Trip — Ghumakkad',
    };
    document.title = titles[first] || 'Ghumakkad — Discover · Wander · Experience';
  }, [route.segments]);

  return (
    <div className="ghumakkad-shell">
      <ScrollToTop pathname={route.path} />
      <Navbar currentPath={route.path} onNavigate={handleNavigate} />

      <main key={route.path} className="page-transition">
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} onDadaContext={handleDadaContext} />

      {showFloatingCompanion && (
        <GhumakkadCharacter
          mode="idle"
          variant="floating"
          dialogue={activeDialogue}
          minimized={dadaMinimized}
          onToggleMinimize={() => setDadaMinimized((prev) => !prev)}
          onNavigateExplore={() => handleNavigate('/explore')}
        />
      )}
    </div>
  );
}

export default App;
