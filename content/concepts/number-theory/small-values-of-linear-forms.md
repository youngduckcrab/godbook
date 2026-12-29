---
title: 일차형식의 작은 값
title_en: Small Values of Linear Forms
aliases: [일차형식의 디리클레 근사, 정수 계수 일차형식을 작게 만들기, Dirichlet's theorem on linear forms, small values of a linear form at integer points]
kind: theorem
field: number-theory
msc: ["11J13", "11H06"]
level: undergrad
summary: "계수의 크기가 Q 이하인 정수 q₀, …, qₙ 으로 q₀ + q₁θ₁ + ⋯ + qₙθₙ 의 절댓값을 Q⁻ⁿ 이하로 만들 수 있다. 1, θ₁, …, θₙ 이 유리수체 위에서 일차독립이면 0 이 아니면서 그만큼 작은 값이 무한히 많은 정수 계수에서 나온다."
proof: full
requires: [set, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, rational-numbers-field, extension-field, span-and-independence-over-a-field, archimedean-property, floor-function, power-of-a-real-number, finite-sum-of-reals, finite-product-of-reals, well-ordering-principle, matrix, matrix-vector-product, determinant, determinant-of-triangular-matrix, minkowski-theorem-examples, irrationality-by-small-integer-combinations, dirichlet-simultaneous-approximation]
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, Theorem 104 (p.112)"
    checked: original
    note: "(1)은 이 정리를 특별한 일차식들에 쓴 것이다. 어떤 일차식과 크기를 고르는지와 (2)의 유도는 이 사이트가 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\theta_1, \dots, \theta_n$은 실수이다. 절댓값은 [[absolute-value|절댓값]], 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $\mathbb{R}$를 부분체 $\mathbb{Q}$ 위의 벡터공간으로 보는 것은 [[extension-field|확대체]]의 (1)의 (i)이고($\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 것), $\mathbb{Q}$ 위에서 일차독립이라는 것은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 뜻이다. 정수 $q_0, q_1, \dots, q_n$에 대하여
$$
L(q_0, \dots, q_n) = q_0 + \sum_{i=1}^{n} q_i\theta_i
$$
로 쓴다.

1. (작은 값) $Q$가 자연수이면
   $$
   |L(q_0, \dots, q_n)| \le \frac{1}{Q^n}
   $$
   이고, 모든 $i \in \{1, \dots, n\}$에서 $|q_i| \le Q$이며, $q_1, \dots, q_n$ 가운데 적어도 하나가 $0$이 아닌 정수 $q_0, q_1, \dots, q_n$이 있다.
2. ($0$이 아닌 작은 값) 길이 $n + 1$인 열 $1, \theta_1, \dots, \theta_n$이 $\mathbb{Q}$ 위에서 일차독립이라 하자. $q_1, \dots, q_n$ 가운데 적어도 하나가 $0$이 아니고, $|q_1|, \dots, |q_n|$ 가운데 가장 큰 수를 $H$라 할 때
   $$
   0 < |L(q_0, \dots, q_n)| \le \frac{1}{H^n}
   $$
   인 정수의 열 $(q_0, q_1, \dots, q_n)$이 무한히 많다.
:::

:::english
Let $n$ be a natural number and $\theta_1, \dots, \theta_n$ real numbers. Absolute values and finite sums are as in the corresponding entries. $\mathbb{R}$ is regarded as a vector space over its subfield $\mathbb{Q}$, and linear independence over $\mathbb{Q}$ is meant in that vector space. For integers $q_0, q_1, \dots, q_n$ write
$$
L(q_0, \dots, q_n) = q_0 + \sum_{i=1}^{n} q_i\theta_i .
$$

1. (Small values) If $Q$ is a natural number, there are integers $q_0, q_1, \dots, q_n$ with
   $$
   |L(q_0, \dots, q_n)| \le \frac{1}{Q^n},
   $$
   with $|q_i| \le Q$ for every $i \in \{1, \dots, n\}$, and with at least one of $q_1, \dots, q_n$ nonzero.
2. (Small nonzero values) Suppose that the sequence $1, \theta_1, \dots, \theta_n$ of length $n + 1$ is linearly independent over $\mathbb{Q}$. Then there are infinitely many sequences $(q_0, q_1, \dots, q_n)$ of integers such that at least one of $q_1, \dots, q_n$ is nonzero and, with $H$ the largest of $|q_1|, \dots, |q_n|$,
   $$
   0 < |L(q_0, \dots, q_n)| \le \frac{1}{H^n} .
   $$
:::

## 직관

[[dirichlet-simultaneous-approximation|디리클레 동시 근사]]에서는 정수 $q$ 하나를 골라 $n$개의 수를 함께 작게 했습니다. 여기서는 거꾸로 정수 $q_1, \dots, q_n$을 여러 개 골라 수 하나를 작게 합니다. 고를 수 있는 것이 많으므로 훨씬 작은 값에 이릅니다.

얼마나 작아질지는 세어 보면 짐작할 수 있습니다. $q_1, \dots, q_n$을 $0$부터 $Q$까지에서 고르는 방법은 $(Q + 1)^n$가지입니다. 고를 때마다 $q_0$을 맞춰 $L$의 값을 $0$ 이상 $1$ 미만으로 옮깁니다. 길이 $1$인 구간에 점이 $(Q + 1)^n$개 있으니 $\frac{1}{Q^n}$보다 가까운 두 점이 있고, 두 점의 차가 $L$의 작은 값입니다.

증명은 이 셈 대신 민코프스키 정리를 씁니다. 앞 항목과 같은 정리에 다른 삼각행렬을 넣습니다.

## 증명

:::idea
$n + 1$개의 일차식 $L(q_0, \dots, q_n)$, $q_1$, …, $q_n$의 행렬은 대각성분이 $1$인 위삼각행렬입니다. 허락하는 크기를 차례로 $Q^{-n}$, $Q$, …, $Q$로 두면 곱이 $1$입니다.
:::

:::hint
(2)에서는 $Q$를 키울 때마다 해가 하나씩 나옵니다. 그 해들이 같은 것의 되풀이가 아님을 보이려면 $L$의 값이 $0$이 아니라는 것을 쓰십시오.
:::

:::proof
**1의 증명.** $Q = 1$이면 $q_1 = 1$, $q_0 = -\lfloor \theta_1 \rfloor$로 두고 나머지 $q_i$를 $0$으로 둔다. [[floor-function|바닥 함수]]의 (3)에 의해 $0 \le L(q_0, \dots, q_n) < 1$이다.

$Q \ge 2$라 하자. $M$을 첫째 행이 $(1, \theta_1, \dots, \theta_n)$이고, $2 \le j \le n + 1$이면 $j$번째 행의 $j$번째 성분이 $1$이고 나머지 성분이 $0$인 $(n+1) \times (n+1)$ 행렬이라 하자. [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3)에 의해 $\det M = 1$이다. $x = (q_0, q_1, \dots, q_n)$이면 [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $Mx$의 첫째 값은 $L(q_0, \dots, q_n)$이고 그다음 값들은 $q_1, \dots, q_n$이다. $c_1 = \frac{1}{Q^n}$, $c_2 = \cdots = c_{n+1} = Q$이면 $c_1 \cdots c_{n+1} = 1$이다. [[minkowski-theorem-examples|민코프스키 정리로 얻는 정수해]]의 (1)에 의해, $|L(q_0, \dots, q_n)| \le \frac{1}{Q^n}$이고 모든 $i \ge 1$에서 $|q_i| \le Q$인 $0$이 아닌 정수의 열 $(q_0, \dots, q_n)$이 있다.

$q_1 = \cdots = q_n = 0$이면 $|q_0| \le \frac{1}{Q^n} < 1$이므로 $q_0 = 0$이 되어 모순이다. 따라서 $q_1, \dots, q_n$ 가운데 $0$이 아닌 것이 있다.

**2의 증명.** 조건을 만족하는 열이 유한 개라고 가정하자. 그 열들에서 $|L|$의 값은 모두 양수이므로 그 값들보다 작은 양수 $\delta$가 있다(그런 열이 없으면 $\delta = 1$로 둔다). [[archimedean-property|아르키메데스 성질]]로 $\frac{1}{Q} < \delta$인 자연수 $Q$를 잡고, 이 $Q$에 대하여 (1)의 $q_0, \dots, q_n$을 잡자. 정수는 유리수이고 $q_1, \dots, q_n$ 가운데 $0$이 아닌 것이 있으므로, 일차독립의 정의에 의해 $L(q_0, \dots, q_n) \ne 0$이다. 또 $1 \le H \le Q$이므로
$$
0 < |L(q_0, \dots, q_n)| \le \frac{1}{Q^n} \le \frac{1}{H^n}
$$
이다. 곧 이 열은 조건을 만족한다. 그런데 $|L(q_0, \dots, q_n)| \le \frac{1}{Q^n} \le \frac{1}{Q} < \delta$이므로 $\delta$를 잡은 방법에 어긋난다.
:::

## 예시와 반례

:::example[$\sqrt[3]{2}$와 $\sqrt[3]{4}$의 일차형식]
$n = 2$, $\theta_1 = \sqrt[3]{2} = 1.2599\cdots$, $\theta_2 = \sqrt[3]{4} = 1.5874\cdots$라 합시다. $Q = 3$이면 $|L| \le \frac{1}{9}$인 것이 있어야 합니다. $-1 - 3\theta_1 + 3\theta_2 = -0.0175\cdots$가 그렇습니다. $Q = 8$이면 $|L| \le \frac{1}{64}$인 것이 있어야 하고, $19 - 5\theta_1 - 8\theta_2 = 0.0011\cdots$이 그렇습니다.
:::

:::example[$n = 1$일 때의 두 정리]
$n = 1$이면 $L(q_0, q_1) = q_0 + q_1\theta_1$입니다. $q_1 < 0$이면 부호를 모두 바꾸어 $1 \le q_1 \le Q$로 둘 수 있으므로, (1)은 $|q\theta_1 - p| \le \frac{1}{Q}$인 정수를 찾는 [[dirichlet-simultaneous-approximation|디리클레 동시 근사]]의 (1)과 같은 말입니다. 두 정리는 $n \ge 2$에서 갈라집니다.
:::

:::counterexample[일차독립이 아닌 $\theta_1 = \frac{1}{2}$]
$n = 1$이고 $\theta_1 = \frac{1}{2}$이면 $1$과 $\theta_1$은 $\mathbb{Q}$ 위에서 일차종속입니다. (1)은 성립하지만 $Q \ge 2$에서 $-1 + 2 \cdot \frac{1}{2} = 0$처럼 값이 $0$인 해가 끼어듭니다. $L$의 값은 모두 $\frac{1}{2}$의 정수배이므로 $0$이 아니면 $\frac{1}{2}$ 이상입니다. (2)의 부등식을 만족하려면 $H \le 2$여야 하고, 그런 열은 유한 개뿐입니다.
:::

## 확인 질문

:::check[(1)에 $q_0$의 크기에 관한 조건이 없는 까닭은 무엇인가?]
$|L| \le 1$이고 $|q_i| \le Q$이면 $|q_0| \le 1 + Q(|\theta_1| + \cdots + |\theta_n|)$이 저절로 따라 나옵니다. $q_0$은 나머지 합을 $0$ 가까이로 옮기는 정수이므로 $q_1, \dots, q_n$이 정해지면 고를 수 있는 것이 거의 없습니다.
:::

:::check[(2)로 무리수를 알아낼 수 있는가?]
$0$이 아니면서 얼마든지 작은 $L$의 값이 있으면 $\theta_1, \dots, \theta_n$ 가운데 적어도 하나는 무리수입니다. 이것은 [[irrationality-by-small-integer-combinations|작은 정수 결합과 무리수 판정]]의 (4)입니다. (2)는 일차독립이라는 더 강한 가정에서 그런 작은 값이 실제로 있고 그 크기가 $\frac{1}{H^n}$ 이하라고 말합니다.
:::
