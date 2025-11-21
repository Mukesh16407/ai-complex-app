import React from "react";

export const ChatArea = () => {
  return (
    <div className="bg-chatarea h-full p-5 flex flex-col">
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          {/* <Menu
            className="text-white flex lg:hidden cursor-pointer"
            onClick={() => setShowSidebar(true)}
          /> */}
          <h1 className="text-xl font-bold text-yellow-500">MK-GPT</h1>
        </div>
        {/* <UserButton /> */}
      </div>

      <div className="flex flex-col justify-between flex-1">
        {/* <Messages messages={messages} isLoading={isLoading} /> */}

        <form className="relative">
          <input
            name="prompt"
            // value={input}
            // onChange={handleInputChange}
            id="input"
            placeholder="Type something..."
            autoComplete="off"
            required
            className="bg-sidebar p-5 w-full focus:outline-none focus:border-gray-500 focus:border rounded text-gray-300 text-sm"
          />
          {/* <Button
            htmlType="submit"
            disabled={input.length === 0}
            ghost
            className="absolute right-1 bottom-4 border-none"
          >
            <Send
              className={`${
                input.length > 0 ? "text-gray-300" : "text-gray-700"
              }`}
            />
          </Button> */}
        </form>
      </div>

      {/* {showSidebar && (
        <Drawer
          onClose={() => setShowSidebar(false)}
          open={showSidebar}
          placement="left"
        >
          <Sidebar setShowSidebar={setShowSidebar} />
        </Drawer>
      )} */}
    </div>
  );
};
