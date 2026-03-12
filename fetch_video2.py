import urllib.request
import re

url = 'https://www.youtube.com/results?search_query=server+room+loop+background'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    matches = re.findall(r'\"videoId\":\"([^\"]+)\"', html)
    # Filter out duplicates
    unique_matches = list(dict.fromkeys(matches))
    if unique_matches:
        for m in unique_matches[:5]:
            print(m)
    else:
        print("No videoId found")
except Exception as e:
    print(e)
