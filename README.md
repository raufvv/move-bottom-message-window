# move-bottom-message-window 
A plugin for RPG Maker MV game that moves the bottom message window to a preferred position by pressing **F8**.
## Installation
1. Download the source code by clicking the **Code** button, then select **Download ZIP**.
2. Extract the ZIP file.
3. Copy the **MoveBottomMessageWindow.js** into your game's **plugins** folder (located inside the **js** folder).
4. Open the **plugins.js** file in the **js** folder and add the following entry at the end of the file. 

    ```js
    $plugins.push({
        name: "MoveBottomMessageWindow",
        status: true,
        description: "",
        parameters: {}
    });
    ```
## Usage
Press the **F8** or **Fn** + **F8** to move the bottom message window. You can adjust its position by modifying this line in the **MoveBottomMessageWindow.js** file.
```js
const TARGET_VALUE = 350;
```
Change <code>350</code> to adjust the position.