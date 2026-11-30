#pragma once
#include "raylib.h"
#include <string>
namespace nth {
class Window {
 public:
  Window(int width,int height,const char* title){SetConfigFlags(FLAG_WINDOW_RESIZABLE|FLAG_MSAA_4X_HINT);InitWindow(width,height,title);SetTargetFPS(60);}
  bool shouldClose() const{return WindowShouldClose();}
  Vector2 mousePosition() const{return GetMousePosition();}
  void beginFrame() const{BeginDrawing();}
  void clear(Color c) const{ClearBackground(c);}
  void endFrame() const{EndDrawing();}
  void close() const{if(IsWindowReady())CloseWindow();}
  ~Window(){close();}
};
inline bool hovered(Vector2 p,Rectangle r){return CheckCollisionPointRec(p,r);}
inline void drawRoundedRectangle(Rectangle r,float round,int segments,Color c){DrawRectangleRounded(r,round,segments,c);}
inline void drawRoundedBorder(Rectangle r,float round,int segments,float width,Color c){DrawRectangleRoundedLinesEx(r,round,segments,width,c);}
inline void drawText(const std::string& s,Vector2 p,float size,Color c){DrawTextEx(GetFontDefault(),s.c_str(),p,size,1.0f,c);}
inline Texture2D loadTexture(const char* p){return LoadTexture(p);}
inline void unloadTexture(Texture2D t){if(t.id)UnloadTexture(t);}
inline void drawTexture(Texture2D t,Rectangle r,Color c){DrawTexturePro(t,Rectangle{0,0,static_cast<float>(t.width),static_cast<float>(t.height)},r,Vector2{0,0},0,c);}
}
