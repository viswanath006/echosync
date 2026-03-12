import urllib.request
import re

url = 'https://www.youtube.com/watch?v=d-NX6iukeSU'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    title = re.search(r'<title>(.*?)</title>', html).group(1)
    print("d-NX6iukeSU:", title)
except:
    pass

url = 'https://www.youtube.com/watch?v=jvXHLtb2yB4'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    title = re.search(r'<title>(.*?)</title>', html).group(1)
    print("jvXHLtb2yB4:", title)
except:
    pass

