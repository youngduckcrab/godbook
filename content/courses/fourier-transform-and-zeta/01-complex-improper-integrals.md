---
title: 복소수값 이상적분과 급감소함수
summary: 복소수값 함수의 이상적분을 한 끝이나 양 끝이 이상인 구간에서 한꺼번에 정의하고, 치환과 부분적분, 그리고 극한·급수·다른 적분과 이상적분의 순서를 바꾸는 세 정리를 증명한다. 끝으로 이 강의에서 다룰 두 가지 함수, 알맞게 감소하는 함수와 급감소함수를 정의한다.
concepts:
  - improper-integral-of-complex-valued-function
  - calculus-of-complex-valued-improper-integrals
  - limits-of-improper-integrals
  - termwise-integration-of-improper-integrals
  - swapping-improper-integrals
  - function-of-moderate-decrease
  - rapidly-decreasing-function
---

이상적분 강의는 실함수의 이상적분을 다룹니다. 진동하는 지수함수 $\exp(-2\pi i x\xi)$를 곱해 적분하려면 값이 복소수인 함수의 이상적분이 필요하고, 구간도 $\mathbb{R}$ 전체, $(0, \infty)$, $[1, \infty)$, $(0, 1]$이 번갈아 나옵니다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]은 이 구간들을 "이상적분의 구간"이라는 한 이름으로 묶고, 실수부와 허수부로 이상적분을 정한 뒤 선형성, 비교, 구간 나누기를 세 꼴의 구간에서 한꺼번에 증명합니다. 이 항목에서 가장 많이 쓰이는 것은 누르는 함수의 꼬리로 오차를 재는 (8)입니다.

[[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]은 계산 도구입니다. 변수를 옮기고, 늘이고, 뒤집고, 역수로 바꾸는 식과, 양 끝값으로 쓰는 부분적분이 들어 있습니다. 뒤의 세 정리와 서로 기대지 않으므로 먼저 두었습니다.

그다음 세 항목은 순서를 바꾸는 정리입니다. [[limits-of-improper-integrals|이상적분과 극한의 순서]]는 모든 항을 한꺼번에 누르는 함수가 있을 때, [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]은 절댓값의 적분을 모두 더해도 유한할 때, [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]는 두 변수의 함수가 $y$만의 함수나 곱 $u(x)v(y)$로 눌릴 때 쓸 수 있습니다. 세 증명의 뼈대는 같습니다. 넓은 닫힌구간에서는 이미 아는 정리를 쓰고, 바깥은 꼬리의 어림에 맡깁니다.

세 정리는 가정이 성립하지 않으면 결론이 거짓이 될 수 있습니다. 항목마다 순서를 바꾸면 값이 달라지는 예를 하나씩 계산해 두었습니다. 정리를 쓸 때는 어떤 함수가 누르고 있는지, 그 함수의 이상적분이 수렴하는지를 먼저 적어 보기를 권합니다.

단원의 끝 두 항목은 푸리에 변환을 정의할 함수를 고릅니다. [[function-of-moderate-decrease|알맞게 감소하는 함수]]는 $\frac{A}{1 + x^2}$으로 눌리는 연속함수입니다. 누르는 함수가 늘 같은 꼴이므로 위의 세 정리의 가정을 확인하는 일이 상수 $A$ 하나를 찾는 일로 줄어듭니다. [[rapidly-decreasing-function|급감소함수]]는 몇 번이든 미분하고 $x$를 몇 번이든 곱해도 유계인 함수이고, $\exp(-\pi t x^2)$이 대표입니다. 앞의 것은 정의와 어림에, 뒤의 것은 미분과 곱셈을 되풀이하는 증명에 씁니다.
