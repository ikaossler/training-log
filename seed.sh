#!/bin/bash
# Resets the shared demo list and adds example training.
# Run with: bash seed.sh

API="https://shelf-api-mu.vercel.app/api/ika-o"

add() {
  curl -s -X POST "$API/items" -H "Content-Type: application/json" -d "$1" > /dev/null
}

echo "Emptying the list..."
curl -s -X POST "$API/reset" > /dev/null

echo "Adding examples..."
add '{"title":"Yoga","subtitle":"At home","category":"Flexibility","status":"Active","rating":4,"notes":"A short session every morning. Good for my back."}'
add '{"title":"Strength training","subtitle":"Gym","category":"Strength","status":"Active","rating":5,"notes":"Three times a week. Slowly adding weight to my squats."}'
add '{"title":"Pilates","subtitle":"Online","category":"Flexibility","status":"Active","rating":3,"notes":"Following videos at home on rest days."}'
add '{"title":"Bouldering","subtitle":"Class / Studio","category":"Strength","status":"Want to try","rating":null,"notes":"A friend goes every week. Want to join her."}'
add '{"title":"Swimming","subtitle":"Pool","category":"Cardio","status":"Want to try","rating":null,"notes":"Want to get better at front crawl."}'
add '{"title":"Running","subtitle":"Outdoors","category":"Cardio","status":"Paused","rating":4,"notes":"Taking a break during the dark winter months."}'
add '{"title":"Dance","subtitle":"Class / Studio","category":"Cardio","status":"Paused","rating":5,"notes":"Loved it. Paused when the course ended."}'
add '{"title":"Crossfit","subtitle":"Gym","category":"Strength","status":"Quit","rating":2,"notes":"Tried it for a month. Too stressful for me."}'

echo "Done!"