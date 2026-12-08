---
title: 정수론 3
title_en: Number Theory III
summary: 바닥 함수와 유한 연분수, 수렴분수의 점화식에서 시작해 무한 연분수, 유리수에 의한 최선 근사, 이차 무리수의 주기 연분수와 라그랑주의 연분수 정리, √d 의 연분수, 펠 방정식을 다루는 강의입니다.
level: undergrad
order: 13
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, linear-algebra, analysis-intro, abstract-algebra, combinatorics-and-graphs, polynomials-fields-and-galois, ring-theory-2]
status: in-progress
---

실수 $x$에서 바닥($x$ 이하인 가장 큰 정수)을 떼고 남은 것을 뒤집는 일을 되풀이하면 $x$를 $a_0 + \cfrac{1}{a_1 + \cfrac{1}{a_2 + \cdots}}$ 꼴로 쓰게 됩니다. 이것이 연분수입니다. 이 강의는 연분수를 정의하고, 그 앞부분을 끊어 얻는 수렴분수 $p_k/q_k$가 $x$를 얼마나 잘 근사하는지, 연분수의 항이 언제 되풀이되는지, 그리고 그것으로 펠 방정식 $x^2 - dy^2 = 1$의 정수해를 어떻게 모두 찾는지를 다룹니다.

정수론 입문의 나눗셈 정리와 최대공약수, 해석학 입문의 실수의 순서와 아르키메데스 성질, 수열의 수렴 위에 서 있습니다. 실수의 계산 법칙은 선형대수의 것을, 수렴분수의 분모를 어림하는 피보나치 수는 조합론과 그래프 이론의 것을, 기약분수 꼴은 다항식환과 체의 유리수체의 것을, 음의 펠 방정식의 필요조건에 쓰는 이차잉여와 $-1$의 르장드르 기호는 정수론 2 의 것을 그대로 인용합니다. 환론 2 의 가우스 정수는 4·6단원에서 노름과 정수환을 견주는 데 씁니다.

내용은 William Stein 의 *Elementary Number Theory: Primes, Congruences, and Secrets*(출처 항목 `stein-elementary-number-theory`)의 5장과 OI Wiki 의 연분수·펠 방정식 문서(출처 항목 `oi-wiki-continued-fraction-pell`)를 바탕으로 하고, 펠 방정식에는 Aaron Greicius 의 강의 교재(출처 항목 `greicius-elementary-number-theory`)도 씁니다. 출처가 증명을 넘기거나 다르게 한 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 연분수의 값은 재귀 정리로 정의하고, 수렴분수의 분자와 분모 $p_k$, $q_k$는 늘 첨자를 붙여 쓰며 $p_{-1} = 1$, $q_{-1} = 0$에서 시작합니다.
