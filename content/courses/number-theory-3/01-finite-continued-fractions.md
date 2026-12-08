---
title: 유한 연분수
summary: 실수의 바닥을 정의하고, 유한 연분수의 값을 마지막 항에서부터 재귀로 정의한 뒤, 뒤쪽 항을 값으로 바꾸는 식과 값의 크기를 진술한다. 수렴분수의 분자와 분모를 점화식으로 정해 수렴분수가 pₖ/qₖ 라는 것과 마지막에 실수를 붙인 값의 식을 보이고, 행렬식 항등식에서 이웃한 수렴분수의 차, 단순 연분수의 기약성과 분모의 증가를 얻는다. 수렴분수가 값의 아래위를 번갈아 오간다는 것, 항을 거꾸로 늘어놓는 뒤집기 공식, 모든 유리수가 정확히 두 가지로 유한 단순 연분수로 쓰인다는 것을 보이고 예로 확인한다.
concepts:
  - floor-function
  - finite-continued-fraction
  - continued-fraction-convergents
  - convergent-determinant-identity
  - convergents-alternate
  - continued-fraction-reversal
  - rationals-as-finite-continued-fractions
  - finite-continued-fraction-examples
---

이 단원은 정수론 입문 전체와 해석학 입문 1단원의 실수의 순서와 [[archimedean-property|아르키메데스 성질]], 2단원의 [[absolute-value|절댓값]], 3단원의 [[recursion-theorem|재귀 정리]]와 [[power-of-a-real-number|실수의 거듭제곱]]을 먼저 읽는다고 가정합니다. 조합론과 그래프 이론 4단원의 [[two-term-recurrence|두 항으로 정하는 점화식]]과 [[fibonacci-numbers|피보나치 수]], 다항식환과 체 3단원의 [[rational-numbers-field|유리수체]]의 기약분수 꼴도 한 번씩 씁니다.

[[floor-function|바닥 함수]]는 실수 $x$ 이하인 가장 큰 정수 $\lfloor x \rfloor$입니다. 아르키메데스 성질이 그런 정수가 꼭 하나 있다는 것을 이미 증명해 두었으므로, 이 항목은 그 정수에 이름을 붙이고 $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$, 정수를 더할 때의 성질, 나눗셈 정리의 몫과의 일치를 정리합니다. 음수에서 바닥은 소수점 아래를 버린 수와 다릅니다.

[[finite-continued-fraction|유한 연분수]] $[a_0; a_1, \dots, a_n]$의 값은 마지막 항부터 "항에 바로 안쪽 값의 역수를 더한다"를 되풀이해 정합니다. 역수를 취할 수 있도록 $a_1, \dots, a_n$은 양수로 두고, 첫 항 $a_0$은 음수여도 됩니다. 항이 정수가 아니어도 되지만, $a_0$이 정수이고 나머지 항이 자연수인 단순 연분수에서는 첫 항이 곧 값의 바닥입니다. 다만 $[a_0; 1] = a_0 + 1$은 그 예외이고, 항이 둘 이상이고 마지막 항이 $1$이면 그 항을 앞 항에 합쳐 같은 값을 항이 하나 적은 연분수로 쓸 수 있습니다.

[[continued-fraction-convergents|수렴분수와 점화식]]은 값을 앞에서부터 계산하는 길입니다. $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$로 정하면 $k$번째 수렴분수 $[a_0; \dots, a_k]$는 $p_k/q_k$이고, 마지막에 양의 실수 $t$를 붙인 값은 $\dfrac{t p_k + p_{k-1}}{t q_k + q_{k-1}}$입니다. $p_k$, $q_k$는 앞의 항 $a_0, \dots, a_k$에만 기대므로 무한히 이어지는 항의 열에서도 같은 식으로 정해집니다.

[[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 중심은 $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k+1}$입니다. 여기서 이웃한 수렴분수의 차가 $\pm \dfrac{1}{q_k q_{k-1}}$이라는 것과, 단순 연분수의 수렴분수 $p_k/q_k$가 기약분수 꼴이라는 것이 나옵니다. 단순 연분수의 분모 $q_k$는 적어도 피보나치 수 $F_{k+1}$만큼 커지고, 모든 항이 $1$일 때 정확히 $F_{k+1}$입니다.

[[convergents-alternate|수렴분수의 교대]]는 차의 부호를 읽은 것입니다. 값 $x$와 $k$번째 수렴분수의 차의 부호는 $(-1)^k$이므로 짝수 번째 수렴분수는 아래에서, 홀수 번째 수렴분수는 위에서 $x$로 다가가고, 마지막이 아닌 $k$번째 수렴분수와 $x$의 거리는 $\dfrac{1}{q_k q_{k+1}}$을 넘지 않습니다. 마지막 항을 키울 때 값이 커지는지 작아지는지도 그 항의 번호의 홀짝으로 정해집니다.

[[continued-fraction-reversal|연분수의 뒤집기 공식]]은 항을 거꾸로 늘어놓은 연분수의 분자와 분모가 원래 것의 $p_k$, $p_{k-1}$, $q_k$, $q_{k-1}$을 바꿔 놓은 것이라는 사실입니다. 이로부터 $\dfrac{p_k}{p_{k-1}} = [a_k; a_{k-1}, \dots, a_0]$($a_0 > 0$일 때)과 $\dfrac{q_k}{q_{k-1}} = [a_k; a_{k-1}, \dots, a_1]$이 나옵니다. 증명에는 앞에 항을 하나 붙인 연분수의 분자와 분모를 주는 식을 씁니다.

[[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]에서 유리수를 연분수로 펼치는 일은 [[euclidean-algorithm|유클리드 호제법]] 그 자체입니다. 마지막 항이 $2$ 이상이거나 항이 하나인 표현은 하나뿐이고, 마지막 항 $a_n$을 $a_n - 1, 1$로 나눈 표현이 하나 더 있어서 모든 유리수는 정확히 두 가지로 쓰입니다. 두 표현은 마지막 번호의 홀짝이 다릅니다. [[finite-continued-fraction-examples|유한 연분수의 예]]에서 $\tfrac{67}{24}$, $-\tfrac{17}{5}$, $\tfrac{7}{30}$으로 이 단원의 진술들을 실제 수에 대어 봅니다.
