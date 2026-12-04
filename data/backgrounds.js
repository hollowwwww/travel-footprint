/*
 * 背景图库
 *
 * 每次打开页面会从这里取一张图：首次随机起点，之后按会话顺序切换。
 * 远程图加载失败或超时，会自动回退到 assets/bg.jpg。
 * 维护方式：增删下面的路径即可，支持 Bing 的 /th?id=... 路径或完整 URL。
 */
window.TRAVEL_BACKGROUNDS = [
  '/th?id=OHR.RFHilo_ROW7802013714_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp',
  '/th?id=OHR.SunsetPoint_ROW8066208115_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp',
  '/th?id=OHR.CairngormsSquirrel_ROW7336059810_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp',
  '/th?id=OHR.FibonacciFern_ROW6425813382_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp',
  '/th?id=OHR.GreenIceberg_ROW6926688504_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp',
  '/th?id=OHR.RedNice_ROW6800043418_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp',
  '/th?id=OHR.Megaptera_ROW6602236016_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp',
  '/th?id=OHR.MelbourneRedwoods_ROW6372871248_1920x1080.jpg&rf=LaDigue_1920x1080.jpg&pid=hp'
];
