export default function Sidebar({ selectedTab, setselectedTab }) {

  const handleOnclick = (tabName) => {
    setselectedTab(tabName);
  };
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark"
      style={{ width: '280px', minHeight: '100vh' }}
    >

      <span className="fs-4 mb-3">Sidebar</span>

      <hr />

      <ul className="nav nav-pills flex-column mb-auto">

        <li
          className="nav-item"
          onClick={() => handleOnclick("home")}
        >
          <a
            href="#"
            className={`nav-link ${selectedTab === 'home' ? 'active' : 'text-white'
              }`}
          >
            Home
          </a>
        </li>

        <li
          className="nav-item"
          onClick={() => handleOnclick("create-post")}
        >
          <a
            href="#"
            className={`nav-link ${selectedTab === 'create-post'
              ? 'active'
              : 'text-white'
              }`}
          >
            Create Post
          </a>
        </li>

      </ul>
    </div>
  );
}