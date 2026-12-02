// Minimal C ABI for the pinned Basis Universal transcoder. No embind or dynamic JS.
#include "basisu_transcoder.h"
#include <cstdint>
extern "C" int kw_transcode(const uint8_t* input, uint32_t length, uint8_t* output,
 uint32_t capacity, uint32_t width, uint32_t height, uint32_t target) {
 if(!input||!output||length<104||length>16*1024*1024||!width||!height||width>2048||height>2048)return 0;
 using namespace basist;
 transcoder_texture_format fmt;
 switch(target){
  case 0:fmt=transcoder_texture_format::cTFBC7_RGBA;break;
  case 1:fmt=transcoder_texture_format::cTFASTC_4x4_RGBA;break;
  case 2:fmt=transcoder_texture_format::cTFETC2_RGBA;break;
  case 3:fmt=transcoder_texture_format::cTFRGBA32;break;
  default:return 0;
 }
 const uint32_t units=target==3?width*height:((width+3)/4)*((height+3)/4);
 const uint32_t bytes=units*(target==3?4:16);
 if(capacity!=bytes)return 0;
 static bool initialized=false;
 if(!initialized){basisu_transcoder_init();initialized=true;}
 ktx2_transcoder decoder;
 if(!decoder.init(input,length)||!decoder.is_uastc()||decoder.get_width()!=width||decoder.get_height()!=height||decoder.get_levels()!=1||decoder.get_faces()!=1||decoder.get_layers()>1||!decoder.start_transcoding())return 0;
 if(!decoder.transcode_image_level(0,0,0,output,units,fmt))return 0;
 return static_cast<int>(bytes);
}
