---
title: 행렬 지수와 상수계수 연립
summary: 실행렬과 복소 행렬의 행렬 지수를 성분마다의 급수로 정의해 수렴을 보이고, 조르당 행렬과 닮음으로 그 성분을 구해 실행렬 A 에서 exp(tA) 의 각 성분이 어떤 함수들의 일차결합인지 밝힌다. 이어서 exp(tA) 를 t 로 미분하고, 지수 법칙·역행렬·행렬식을 보인 뒤 상수계수 선형 연립 방정식의 해를 행렬 지수로 쓴다. 끝으로 실고윳값의 고유벡터와 복소수 고윳값의 고유벡터에서 실수 해를 얻어 exp(tA) 를 계산한다.
concepts:
  - matrix-exponential
  - matrix-exponential-and-jordan-form
  - derivative-of-matrix-exponential
  - properties-of-matrix-exponential
  - constant-coefficient-linear-system
  - eigenvalue-method
  - real-solutions-for-complex-eigenvalues
  - matrix-exponential-examples
---

1단원의 지수 성장 방정식 $y' = ky$의 해는 $\exp(kx)$의 상수배였습니다. 계수 $k$ 자리에 정사각행렬 $A$가 오는 연립 방정식 $x' = Ax$에서도 같은 꼴의 답을 쓰려면 먼저 행렬의 지수 $\exp(tA)$가 무엇인지 정해야 합니다. 이 단원은 급수와 멱급수 강의의 지수 급수, 복소 선형대수 8단원의 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]과 [[complex-jordan-normal-form|복소 조르당 표준형]]을 씁니다.

[[matrix-exponential|행렬 지수]]는 $\exp(a) = 1 + a + a^2/2! + a^3/3! + \cdots$의 $a$ 자리에 행렬을 넣고, 행렬의 급수를 성분마다의 수의 급수로 읽어 정의합니다. 성분의 절댓값이 $L$ 이하인 $n \times n$ 행렬은 한 번 곱할 때마다 성분이 많아야 $nL$배가 되므로, 행렬의 노름을 따로 정하지 않고 수의 지수 급수와의 비교만으로 수렴을 얻습니다. 실행렬은 복소 행렬로 옮겨야 조르당 꼴을 늘 가지므로 실행렬과 복소 행렬을 함께 다루고, 두 지수가 $\iota$로 맞는다는 것을 보입니다. 닮은 행렬과 곱의 순서를 바꿀 수 있는 행렬에서의 성질도 이 항목에 있습니다.

[[matrix-exponential-and-jordan-form|행렬 지수와 조르당 꼴]]은 조르당 행렬의 거듭제곱의 성분을 이항계수로 구하고, 성분마다 급수를 더해 조르당 행렬의 지수를 얻습니다. 출처는 이 계산에 교환하는 두 행렬의 지수의 곱셈 법칙을 쓰지만, 여기서는 그 법칙 없이 성분을 직접 더합니다. 닮음으로 일반 행렬의 지수를 조르당 행렬의 지수로 옮기면, 실행렬 $A$에서 $\exp(tA)$의 각 성분은 $t$의 거듭제곱과 $\exp(at)$, $\cos(bt)$, $\sin(bt)$를 곱한 함수들의 실수 일차결합이 됩니다. 여기서 $a + bi$는 $A$의 특성다항식의 복소수 근입니다.

이제 $\exp(tA)$를 $t$의 함수로 봅니다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]은 각 성분이 모든 실수에서 수렴하는 멱급수라는 것에서, 멱급수의 항별 미분으로 $\exp(tA)$의 도함수가 $A\exp(tA) = \exp(tA)A$임을 보입니다. 미분은 실행렬의 지수에만 하고, 복소 행렬의 지수는 대수적인 계산에만 씁니다.

[[properties-of-matrix-exponential|행렬 지수의 성질]]은 그 도함수와 4단원의 행렬해의 유일성으로 곱의 순서를 바꿀 수 있는 두 행렬의 지수 법칙 $\exp(t(A + B)) = \exp(tA)\exp(tB)$를 보입니다. 앞 항목의 계산과 달리 여기서는 미분방정식이 증명의 도구입니다. 그 특별한 경우로 $\exp(tA)$는 늘 가역이고 역행렬이 $\exp(-tA)$이며, [[liouville-formula|리우빌 공식]]으로 $\det \exp(tA) = \exp(t \operatorname{tr} A)$를 얻습니다.

[[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]은 계수가 상수 실행렬 $A$이면 4단원의 $\Psi(t, s)$가 $\exp((t - s)A)$라는 것을 보입니다. 그러면 초깃값 문제의 해, 해 전체, 비동차 방정식의 매개변수 변환 공식이 모두 행렬 지수로 쓰입니다. 계수가 시각에 따라 바뀌면 $\Psi(t, 0)$이 계수를 $0$부터 $t$까지 적분한 행렬의 지수와 다를 수 있습니다.

남은 세 항목에서는 $\exp(tA)$를 실제로 계산합니다. [[eigenvalue-method|고윳값 방법]]은 실고윳값 $\lambda$에 속하는 고유벡터 $v$에서 해 $\exp(\lambda t)v$를 얻고, $A$가 실수 위에서 대각화 가능하면 $\exp(tA)$가 대각행렬의 지수로 바뀐다는 것을 보입니다. 서로 다른 실고윳값이 $n$개이면 늘 이 경우입니다.

실행렬의 특성다항식이 허수부가 $0$이 아닌 복소수 근 $a + bi$를 가지면 그 근은 실수가 아니므로 실고유벡터에서 해를 얻을 수 없습니다. [[real-solutions-for-complex-eigenvalues|복소수 고윳값에서 얻는 실수 해]]는 복소수 고유벡터 $z = \iota(u) + i\,\iota(w)$의 식을 실수 식 두 개로 나누어, $\exp(at)$, $\cos(bt)$, $\sin(bt)$로 된 일차독립인 실수 해 두 개를 얻습니다. 복소수 값 곡선은 미분하지 않습니다.

[[matrix-exponential-examples|행렬 지수의 예]]는 이 두 방법으로 $2 \times 2$ 행렬의 지수를 구하고, 뒤아멜 공식으로 비동차 방정식 하나를 풀며, 고윳값이 같아도 행렬 지수가 다를 수 있다는 것을 봅니다.
