import urllib.request
import re

url = 'https://www.youtube.com/results?search_query=data+center+background+loop'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    matches = re.findall(r'\"videoId\":\"([^\"]+)\"', html)
    if matches:
        print(matches[0])
    else:
        print("No videoId found")
except Exception as e:
    print(e)
