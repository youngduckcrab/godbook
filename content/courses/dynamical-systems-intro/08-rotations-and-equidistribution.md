---
title: 원의 회전과 등분포
summary: 실수열의 항에서 바닥을 뺀 값이 어느 구간에나 그 길이만큼의 비율로 들어갈 때 법 1로 등분포라 하고, 이것을 연속인 주기함수의 평균과 지수합의 평균으로 판정한다. 바일의 등분포 판정법으로 α 가 무리수일 때 nα 와 n²α 가 등분포임을 증명하고, 그 결과로 2 의 거듭제곱의 첫째 자리 숫자의 비율을 구한다. 끝으로 어느 구간에나 항이 무한히 많이 들어가지만 등분포는 아닌 수열 ln n/ln 2 를 다룬다.
concepts:
  - equidistributed-sequence
  - weyl-criterion
  - equidistribution-of-irrational-rotations
  - equidistribution-of-squares
  - leading-digits-of-powers
  - dense-but-not-equidistributed
---

둘레가 $1$인 원 위에서 점이 한 번에 $\alpha$만큼 옮겨 갑니다. $n$걸음 뒤의 자리는 $n\alpha$에서 온 바퀴를 떼어 낸 수, 곧 $n\alpha - \lfloor n\alpha \rfloor$입니다. $\lfloor x \rfloor$은 정수론 3 강의의 [[floor-function|바닥 함수]]입니다. 이 단원은 점이 원의 어느 부분을 얼마나 자주 찾아가는지를 묻습니다. 푸리에 급수 강의의 [[periodic-function|주기함수]]와 [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]], 복소수 강의의 [[complex-finite-sum|복소수의 유한 합]]을 씁니다.

[[equidistributed-sequence|법 1로 등분포인 수열]]은 이 물음에 쓸 말을 정합니다. 수열의 처음 $N$개 가운데 구간 $[a, b)$에 자리가 놓이는 것의 비율이, $N$이 커질 때 구간의 길이 $b - a$로 가면 등분포입니다. 모든 구간에서 그래야 합니다. 개수를 세는 이 정의는 계산에 쓰기 어려우므로, 같은 항목에서 연속인 $1$-주기함수 $u$에 대하여 $u(x_n)$의 평균이 $\int_0^1 u$로 간다는 조건과 같은 말임을 증명합니다. 구간의 끝에서 값이 뛰는 함수를 사다리꼴 모양의 연속함수 둘 사이에 끼우는 것이 그 증명입니다.

[[weyl-criterion|바일의 등분포 판정법]]은 한 걸음 더 나아갑니다. 연속인 주기함수는 삼각다항식으로 얼마든지 가깝게 근사되므로, 모든 $u$ 대신 $\exp(2\pi i k x)$만 보아도 됩니다. 여기서 $k$는 $0$이 아닌 정수입니다. 이제 등분포를 보이는 일은 지수함수의 합이 항의 개수 $N$에 비해 작다는 것을 보이는 일이 됩니다.

첫 수확이 [[equidistribution-of-irrational-rotations|nα 의 등분포]]입니다. $x_n = n\alpha$이면 지수합은 등비합이고, $\alpha$가 무리수이면 공비가 $1$이 아니므로 합이 $N$과 상관없는 수로 눌립니다. $\alpha$가 유리수이면 점이 몇 자리만 되풀이해 밟으므로 등분포가 아닙니다. 그래서 $n\alpha$가 등분포인 것은 정확히 $\alpha$가 무리수일 때입니다.

[[equidistribution-of-squares|n²α 의 등분포]]에서는 지수합이 더는 등비합이 아닙니다. 합의 절댓값의 제곱을 펼쳐 간격이 $j$인 두 항의 곱끼리 모으면, $(m + j)^2 - m^2 = 2mj + j^2$이 $m$에 대한 일차식이라 간격마다 등비합이 나타납니다. 등비합의 어림이 나쁜 간격 $j$는 드물다는 것을 앞 항목의 등분포로 보입니다.

[[leading-digits-of-powers|2의 거듭제곱의 첫째 자리 숫자]]는 $n\alpha$의 등분포를 수의 십진 표현에 씁니다. 로그를 잡으면 $2^n$이 $M$으로 시작한다는 조건이 $\alpha = \ln 2/\ln 10$에 대하여 $n\alpha - \lfloor n\alpha \rfloor$이 어떤 구간에 든다는 조건으로 바뀝니다. 그 구간의 길이가 곧 비율이고, 첫째 자리가 $1$인 비율은 약 $0.301$입니다.

[[dense-but-not-equidistributed|조밀하지만 등분포가 아닌 수열]]은 "모든 구간을 찾아간다"와 "길이만큼 자주 찾아간다"의 차이를 보입니다. $\ln n/\ln 2$는 $n$이 두 배가 될 때마다 원을 한 바퀴 돕니다. 바퀴마다 걸음이 촘촘해져 어느 구간도 빠뜨리지 않지만, 한 바퀴에 드는 항의 수도 두 배씩 늘어서 비율이 한 값에 자리 잡지 못합니다.
