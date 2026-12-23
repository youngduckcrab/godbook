---
title: 정보이론 입문
title_en: Introduction to Information Theory
summary: 유한집합 위의 확률분포가 얼마나 흩어져 있는지를 재는 수인 엔트로피에서 시작하는 강의입니다. 조건부 엔트로피와 상대 엔트로피, 상호정보량의 부등식을 세우고, 접두 부호와 허프만 부호, 고정 길이 자료 압축의 한계, 채널 용량과 채널 부호화 정리, 유형의 방법을 차례로 다룹니다.
level: undergrad
order: 44
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, riemann-integral, series-and-power-series, improper-integrals, multivariable-analysis, number-theory-3, combinatorics-and-graphs, discrete-probability, convexity-and-linear-programming, mathematical-logic-intro, coding-theory, abstract-algebra, polynomials-fields-and-galois, markov-chains]
status: in-progress
planned_units:
  - 엔트로피
  - 여러 함수의 엔트로피와 상대 엔트로피
  - 정보 부등식과 세기
  - 가변 길이 부호
  - 점근 등분배와 자료 압축
  - 채널과 용량
  - 채널 부호화 정리
  - 유형의 방법
---

글자가 네 개인 글을 $0$과 $1$로 옮겨 적는다고 합시다. 네 글자가 똑같이 자주 나오면 글자마다 두 자리를 쓰는 것이 자연스럽습니다. 그런데 한 글자가 대부분을 차지하면, 그 글자에 짧은 이름을 주어 전체 길이를 줄일 수 있습니다. 얼마나 줄일 수 있을까요? 답은 글자들의 확률만으로 정해지는 수 하나, 곧 확률분포의 **엔트로피**(entropy)가 말해 줍니다. 이 강의는 이 수를 정의하고, 그것이 압축과 통신의 한계로 나타나는 까닭을 증명합니다.

앞부분에서는 도구를 만듭니다. 먼저 엔트로피와 그 범위, 묶어서 볼 때의 성질을 다루고, 함수가 여럿일 때의 조건부 엔트로피와 상호정보량, 두 분포의 차이를 재는 상대 엔트로피를 정의합니다. 여기서 나오는 부등식들은 확률이 아닌 세는 문제에도 쓰입니다.

뒷부분은 세 가지 물음에 답합니다. 글자마다 길이가 다른 부호를 주면 평균 길이를 어디까지 줄일 수 있는가? 긴 기호열을 한꺼번에 줄이면 몇 자리가 필요한가? 글자가 잘못 전해지기도 하는 채널로 보내면서도 틀릴 확률을 작게 하려면 얼마나 천천히 보내야 하는가? 끝으로 기호열을 글자의 개수로 나누어 세는 유형의 방법으로, 드문 일의 확률이 얼마나 빨리 작아지는지를 다룹니다.

내용은 Klaas Landsman 의 *The Okinawa Lectures on Entropy*(출처 항목 `landsman-okinawa-lectures-on-entropy`)를 바탕으로 하고, 단원마다 다른 해설과 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 글자의 집합, 곧 **알파벳**(alphabet)은 늘 공집합이 아닌 유한집합입니다. 수리논리 입문 강의에서 언어의 기호를 모아 놓은 알파벳과 낱말은 같지만 뜻은 다릅니다. 로그는 자연로그 $\ln$만 씁니다. 비트로 센 값은 이 강의의 값을 $\ln 2$로 나눈 것입니다. 글자를 끝없이 늘어놓은 열의 확률은 말하지 않고, 길이 $n$인 기호열의 확률을 자연수 $n$마다 따로 다룹니다.

이산 확률 강의의 확률변수와 기댓값, 약한 큰 수의 법칙을 배웠다고 가정합니다. 해석학에서는 리만 적분 강의의 로그와 지수, 볼록집합과 선형계획법 강의의 볼록함수를 씁니다. 그 밖에 빌리는 것은 항목마다 선행 항목으로 적습니다.
