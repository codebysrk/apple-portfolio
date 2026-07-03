const Background = ({ children }) => {
  return (
    <div className="relative h-screen w-full bg-[url('https://images.unsplash.com/photo-1687042277586-971369d3d241?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat">
      {children}
    </div>
  );
};

export default Background;
