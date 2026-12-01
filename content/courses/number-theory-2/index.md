---
title: 정수론 2
title_en: Number Theory II
summary: 법 n에서의 위수와 원시근, 원시근이 있는 법, 이산로그, 이차잉여와 르장드르 기호, 가우스 보조정리, 가우스 합과 이차 상호법칙, 야코비 기호를 다루는 강의입니다.
level: undergrad
order: 8
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois]
status: in-progress
planned_units:
  - 응용과 야코비 기호
---

정수론 입문은 합동식의 계산과 오일러 정리, 페르마의 소정리, 윌슨 정리를 다뤘습니다. 이 강의는 그 다음으로, 법 $n$과 서로소인 수를 거듭제곱할 때 생기는 규칙과 제곱수를 법으로 다루는 이차잉여를 살펴봅니다. 앞부분은 법 $n$에서의 위수와 원시근, 곧 법 $n$과 서로소인 모든 수를 한 수의 거듭제곱으로 나타낼 수 있는 경우를 다루고, 뒷부분은 법이 소수일 때 어떤 수가 제곱수와 합동인지를 묻는 이차잉여와 르장드르 기호, 그리고 두 홀수 소수 $p$, $q$ 사이의 이차 상호법칙을 다룹니다.

정수론 입문, 추상대수, 군의 작용과 실로우 정리, 다항식환과 체에서 배운 것 위에 서 있습니다. 법 $n$의 단원군 $U(n)$과 원소의 위수, 순환군의 생성원, 유한체의 곱셈군이 순환군이라는 것처럼 앞 강의에서 증명한 것은 그대로 인용하고 다시 만들지 않습니다. 정수의 $0$제곱 $a^0 = 1$은 군의 작용과 실로우 정리의 "소수의 거듭제곱과 그 약수"에서 정한 것을 씁니다.

내용은 William Stein 의 *Elementary Number Theory: Primes, Congruences, and Secrets*(출처 항목 `stein-elementary-number-theory`)의 2–4장을 바탕으로 합니다. 출처가 증명을 연습문제로 돌리거나 넘긴 곳은 직접 증명하고, 출처와 증명이나 정의가 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리를 쓰지 않습니다. 정수의 나눗셈 기호를 쓰지 않으므로 홀수인 소수 $p$의 $(p - 1)/2$ 대신 $p = 2m + 1$인 자연수 $m$을 씁니다.
