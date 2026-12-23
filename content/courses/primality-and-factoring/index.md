---
title: 소수 판정과 소인수분해 알고리즘
title_en: Primality Testing and Integer Factorization Algorithms
summary: 자연수가 소수인지 알아내는 절차와 합성수의 인수를 찾는 절차를 정리로 세운다. 페르마 판정과 카마이클 수에서 시작해 밀러–라빈 판정의 1/4 어림, n − 1 의 인수로 하는 판정, 루카스–레머 판정, AKS 판정이 옳다는 것을 증명하고, 정수의 인수분해 방법과 유한체 위의 다항식의 인수분해와 제곱근 구하기를 다룬다.
level: undergrad
order: 60
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, abstract-algebra, analysis-intro, riemann-integral, group-actions-and-sylow, polynomials-fields-and-galois, field-theory-2, combinatorics-and-graphs, ring-theory-2, analytic-number-theory-intro, elliptic-curves-intro, linear-algebra-2, discrete-probability]
status: in-progress
planned_units:
  - 페르마 판정과 카마이클 수
  - 솔로베이–슈트라센 판정과 밀러–라빈 판정
  - AKS 판정
  - 정수의 인수분해
  - 유한체 위의 인수분해와 제곱근
---

$561$이 소수인지 알려면 작은 수로 하나씩 나누어 보면 됩니다. $3$으로 나누어지므로 금방 끝납니다. 그런데 수백 자리의 수라면 나누어 볼 수가 너무 많습니다. 이 강의는 인수를 하나도 찾지 않고도 합성수라는 것을 알아내는 방법, 소수라는 것을 증명하는 방법, 그리고 합성수의 인수를 실제로 찾는 방법을 다룹니다. 각 방법을 절차로 적고, 그 절차가 내놓는 답이 왜 맞는지를 정리로 증명합니다.

여덟 단원으로 이루어집니다. 첫째 단원은 모든 절차가 쓰는 계산의 횟수와, 법 $n$에서 $1$의 제곱근의 개수를 셉니다. 둘째와 셋째 단원은 페르마의 작은 정리를 거꾸로 쓰는 판정과 그 한계인 카마이클 수, 그리고 그 한계를 넘는 솔로베이–슈트라센 판정과 밀러–라빈 판정을 다룹니다. 이 판정들은 합성수를 놓칠 수 있지만, 놓치는 밑이 전체의 얼마를 넘지 않는지를 증명합니다. 넷째와 다섯째 단원은 $n - 1$이나 $n + 1$의 인수를 알 때 $n$이 소수라는 것을 증명하는 판정이고, 여섯째 단원의 AKS 판정은 아무 자연수에나 쓸 수 있는 판정입니다. 일곱째 단원은 정수의 인수를 찾는 방법을, 마지막 단원은 유한체 위의 다항식을 인수분해하고 법 $p$의 제곱근을 구하는 방법을 다룹니다.

절차가 하는 일의 양은 나눗셈이나 곱셈의 횟수를 식으로 센 것만 정리로 적습니다. 실제로 걸리는 시간을 정리로 말하지 않고, 책에서 그런 말을 하면 출처의 말로만 옮깁니다. 확률은 유한개의 밑에서 하나를 고르게 뽑을 때의 비율이라는 뜻으로만 씁니다. 이 사이트는 정수의 나눗셈 기호를 쓰지 않으므로 홀수는 $2m + 1$로, $n - 1$의 약수는 $n - 1 = qm$의 꼴로 적습니다.

내용은 Alexandros Gerbessiotis 의 *Lectures notes on number theory for computer science*(출처 항목 `gerbessiotis-number-theory-for-computer-science`), René Schoof 의 *Four primality testing algorithms*(출처 항목 `schoof-four-primality-testing-algorithms`), William Stein 의 *Elementary Number Theory*(출처 항목 `stein-elementary-number-theory`)와 여러 공개 문서를 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 절차의 실행 시간, 일반화된 리만 가설에 기대는 판정, 카마이클 수가 얼마나 많은지, 원분체나 타원곡선을 쓰는 소수 판정, 수체 체, 폴리그–헬먼 방법, 암호의 안전성은 다루지 않습니다.
