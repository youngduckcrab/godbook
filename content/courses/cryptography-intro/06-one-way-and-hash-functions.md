---
title: 일방향 함수와 해시함수
summary: 계산하기는 쉽고 거꾸로 풀기는 어려운 함수를 정의하고, 그런 순열이 있으면 의사난수 생성기가 나온다는 것을 증명한다. 열쇠를 공개해도 충돌을 찾기 어려운 해시족을 정의하고, 이것으로 긴 메시지와 많은 값을 짧은 단어 하나로 줄이는 두 방법을 다룬다.
concepts:
  - one-way-function
  - one-way-functions-and-circuits
  - hard-core-predicate
  - goldreich-levin-theorem
  - pseudorandom-generator-from-one-way-permutation
  - collision-resistant-hash-function
  - merkle-damgard-construction
  - merkle-tree
---

의사난수 생성기와 의사난수 함수는 "있으면 무엇을 할 수 있는가"를 말해 주지만, 무엇에서 얻는지는 말해 주지 않습니다. 이 단원의 앞부분은 더 소박한 재료에서 출발합니다. [[one-way-function|일방향 함수]]는 값을 계산하기는 쉬워도 그 값을 갖는 입력을 되찾기는 어려운 함수입니다. 이런 함수가 있다는 것은 증명되지 않았고, [[one-way-functions-and-circuits|일방향 함수와 NP의 회로]]는 그 증명이 얼마나 어려운 일인지를 말해 줍니다. 점근적으로 일방향인 다항 시간 함수를 하나라도 찾아 증명하면 $\mathsf{P} \ne \mathsf{NP}$가 따라 나옵니다.

입력 전체를 되찾기 어렵다고 해서 입력의 글자 하나하나가 숨겨지는 것은 아닙니다. [[hard-core-predicate|하드코어 비트]]는 함숫값을 보고도 동전 던지기보다 잘 맞힐 수 없는 한 글자입니다. [[goldreich-levin-theorem|골드라이히–레빈 정리]]는 어떤 일방향 함수에서든 입력을 조금 늘리면 그런 글자를 만들 수 있다고 말합니다. 그 글자를 순열의 값 뒤에 붙이면 한 글자 긴 의사난수가 되고, 되풀이하면 원하는 길이가 됩니다. [[pseudorandom-generator-from-one-way-permutation|일방향 순열로 만든 의사난수 생성기]]가 이 길의 끝입니다.

뒷부분의 주인공은 해시함수입니다. 긴 단어를 짧은 단어로 줄이면 값이 같은 두 입력이 반드시 있습니다. [[collision-resistant-hash-function|충돌 저항 해시족]]은 그런 두 입력을 찾기 어렵다는 조건이고, 생일 공격은 출력의 길이가 이 조건에 거는 한계입니다.

정해진 길이만 줄이는 해시족 하나로 긴 메시지를 줄이는 방법은 둘입니다. [[merkle-damgard-construction|머클–담고르 구성]]은 블록을 차례로 섞어 넣고, [[merkle-tree|머클 나무]]는 두 개씩 짝지어 올라갑니다. 앞의 방법은 간단하고, 뒤의 방법은 많은 값 가운데 하나만 꺼내 확인할 수 있습니다. 두 증명은 모두 "끝에서 같고 처음에서 다르면 사이의 어디에선가 충돌이 난다"는 한 가지 생각입니다. 두 구성은 뒤에서 긴 메시지에 서명하고 서명을 여러 번 하는 데 쓰입니다.
