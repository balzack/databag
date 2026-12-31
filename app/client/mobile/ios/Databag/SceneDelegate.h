#import <UIKit/UIKit.h>

// iOS 27 requires a scene delegate. RCTAppDelegate still builds its window
// during application:didFinishLaunchingWithOptions:, and this delegate moves
// that root view controller onto the scene's window.
@interface SceneDelegate : UIResponder <UIWindowSceneDelegate>
@property (nonatomic, strong) UIWindow *window;
@end
