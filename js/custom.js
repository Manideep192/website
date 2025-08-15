var _____WB$wombat$assign$function_____ = function(name) {return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name)) || self[name]; };
if (!self.__WB_pmw) { self.__WB_pmw = function(obj) { this.__WB_source = obj; return this; } }
{
  let window = _____WB$wombat$assign$function_____("window");
  let self = _____WB$wombat$assign$function_____("self");
  let document = _____WB$wombat$assign$function_____("document");
  let location = _____WB$wombat$assign$function_____("location");
  let top = _____WB$wombat$assign$function_____("top");
  let parent = _____WB$wombat$assign$function_____("parent");
  let frames = _____WB$wombat$assign$function_____("frames");
  let opener = _____WB$wombat$assign$function_____("opener");

var $jQ = jQuery.noConflict();





// Fade Hover Effect

$jQ(function() {

	$jQ(".post_thumbnail").hover(function() {

		$jQ(this).stop().animate({

			opacity: "0.6",

		},150);

	},function() {

		$jQ(this).stop().animate({

			opacity: "1",

		},150);

	});

});





// Flickr Fade Animation

$jQ(function() {

	$jQ(".flickr_badge_wrapper img").hover(function() {

		$jQ(".flickr_badge_wrapper img").stop().animate({

			opacity: "0.2",

		});

		$jQ(this).stop().animate({

			opacity: "1",

		});

	},function() {

		$jQ(".flickr_badge_wrapper img").stop().animate({

			opacity: "1",

		});

	});

});

}
/*
     FILE ARCHIVED ON 19:30:16 Apr 16, 2022 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 07:04:15 Jul 14, 2025.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.822
  exclusion.robots: 0.043
  exclusion.robots.policy: 0.027
  esindex: 0.014
  cdx.remote: 220.961
  LoadShardBlock: 390.009 (3)
  PetaboxLoader3.datanode: 282.883 (5)
  PetaboxLoader3.resolve: 553.038 (3)
  load_resource: 546.593 (2)
*/