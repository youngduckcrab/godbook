---
title: 로빈슨–셴스테드 대응
summary: 타블로에 글자를 하나씩 넣는 절차로 단어와 타블로의 쌍을 일대일로 잇고, 표준 타블로의 개수의 제곱의 합이 n! 임을 증명한다. 타블로의 첫째 행의 길이와 행의 개수가 단어의 가장 긴 단조증가 부분열과 순감소 부분열의 길이라는 것, 역치환이 두 타블로를 맞바꾼다는 것을 증명하고, 대합의 개수를 센다.
concepts:
  - one-row-insertion
  - row-insertion-into-tableau
  - robinson-schensted-correspondence
  - longest-increasing-subsequence-and-first-row
  - longest-decreasing-subsequence-and-number-of-rows
  - monotone-subsequences-from-tableaux
  - symmetry-of-robinson-schensted
  - number-of-involutions-in-symmetric-group
---

이 단원은 1단원의 [[young-diagram|영 그림]]과 [[standard-young-tableau|표준 타블로]], [[semistandard-young-tableau|준표준 타블로]]만 알면 읽을 수 있습니다. 표현은 나오지 않습니다. 글자를 넣고 빼는 절차 하나를 정하고, 그것으로 단어와 타블로를 셉니다.

[[one-row-insertion|행 하나에 넣기]]는 작아지지 않게 늘어선 글자들 사이에 새 글자를 끼우는 규칙입니다. 새 글자는 자기보다 큰 첫 글자를 밀어내고 그 자리에 앉습니다. 밀려난 글자를 알면 되돌릴 수 있다는 것이 뒤의 모든 일의 바탕입니다. [[row-insertion-into-tableau|타블로에 넣기]]는 밀려난 글자를 아래 행에 넣기를 되풀이합니다. 결과가 다시 준표준 타블로이고 칸이 하나 늘어난다는 것, 늘어난 칸을 알면 되돌릴 수 있다는 것을 증명합니다.

[[robinson-schensted-correspondence|로빈슨–셴스테드 대응]]은 단어의 글자를 차례로 넣어 얻은 타블로와, 칸이 생긴 차례를 적은 타블로를 짝짓습니다. 단어 하나와 이런 쌍 하나가 정확히 맞으므로, 단어를 세면 타블로에 관한 등식이 나옵니다. 내용이 정해진 단어를 세면 코스트카 수와 $f^\lambda$의 곱의 합이 되고, 순열을 세면 $f^\lambda$의 제곱의 합이 $n!$이 됩니다.

이 대응은 개수만 맞추는 것이 아닙니다. [[longest-increasing-subsequence-and-first-row|가장 긴 증가 부분열과 첫째 행]]은 타블로의 모양이 단어의 성질을 읽어 준다는 것을 보입니다. 첫째 행의 길이는 단어에서 차례를 지키며 골라낼 수 있는 가장 긴 단조증가 부분열의 길이입니다.

[[longest-decreasing-subsequence-and-number-of-rows|가장 긴 감소 부분열과 행의 개수]]는 세로 방향을 읽습니다. 행의 개수는 가장 긴 순감소 부분열의 길이입니다. 첫째 행에서 밀려난 글자를 차례로 적은 단어가 나머지 행을 정한다는 사실을 여기서 증명하고, 이 단어로 한 행씩 내려가며 귀납합니다. 가로와 세로의 길이를 알면 칸의 개수를 견줄 수 있습니다. [[monotone-subsequences-from-tableaux|타블로로 보는 단조 부분열]]은 그렇게 해서 [[erdos-szekeres-monotone-subsequence|에르되시–세케레시의 단조 부분열 정리]]를 다시 증명합니다. 진술은 같고 증명이 다릅니다. 긴 단조 부분열이 없는 가장 긴 치환이 몇 개인지도 함께 나옵니다.

끝의 두 항목은 치환만 다룹니다. [[symmetry-of-robinson-schensted|로빈슨–셴스테드 대응의 대칭]]은 역치환의 두 타블로가 원래의 두 타블로를 맞바꾼 것임을 증명합니다. 글자를 넣은 타블로와 차례를 적은 타블로는 만드는 방법이 전혀 다르므로, 절차만 보아서는 짐작하기 어려운 사실입니다. 치환을 평면의 점으로 보고 점의 사슬로 첫째 행을 다시 읽으면 두 타블로가 같은 구실을 한다는 것이 드러납니다. [[number-of-involutions-in-symmetric-group|대합의 개수]]는 그 따름입니다. 두 번 하면 제자리로 돌아오는 치환은 두 타블로가 같은 치환이고, 그래서 $f^\lambda$를 제곱하지 않고 더한 합이 그런 치환의 개수가 됩니다.
