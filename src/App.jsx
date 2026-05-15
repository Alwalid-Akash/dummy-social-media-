import { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import Header from './components/header';
import Footer from './components/footer';
import Sidebar from './components/sidebar';
import CreatePost from './components/createpost';
import PostList from './components/postlist';
import PostListProvider from './store/post-list-store';

function App() {
  const [selectedTab, setSelectedTab] = useState('home');

  return (
    <PostListProvider>

      <div className='app-container'>

        <Sidebar
          selectedTab={selectedTab}
          setselectedTab={setSelectedTab}
        />

        <div className='content'>

          <Header />

          {selectedTab === 'home' ? (
            <PostList />
          ) : (
            <CreatePost />
          )}

          <Footer />

        </div>
      </div>

    </PostListProvider>
  );
}


export default App;