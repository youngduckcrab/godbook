---
title: 브루크–라이저–촐라 정리
title_en: Bruck–Ryser–Chowla Theorem
aliases: [브룩–라이저–촐라 정리, BRC 정리, 대칭 설계의 존재에 관한 필요조건, Bruck-Ryser-Chowla theorem, BRC theorem]
kind: theorem
field: combinatorics
msc: ["05B05", "11E12", "05B20"]
level: undergrad
summary: 대칭 2-(v, k, λ) 설계가 있을 때 n = k − λ가 만족하는 필요조건이다. v가 짝수이면 n은 제곱수이고, v가 홀수이면 n과 λ로 쓴 이차 방정식 하나에 0이 아닌 정수해가 있다. 결합행렬이 주는 이차형식의 동치에서 비트의 소거 정리로 변수를 지워 증명한다.
proof: full
requires: [even-and-odd, prime-number, well-ordering-principle, congruence-modulo-n, rational-numbers-field, irrationality-of-square-root-of-nonsquare, sums-of-rational-squares, sum-of-two-squares-for-primes, scaled-sums-of-squares, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, determinant-over-a-commutative-ring, determinant-over-a-field, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, witt-cancellation-theorem, finite-projective-plane, bruck-ryser-theorem, block-design, symmetric-design]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.2절, Proposition 32, Theorem 33과 그 증명, Remark 34, p.18–19. 1절, Theorem 2, p.2"
    checked: original
    note: "진술은 Theorem 2 의 것이다. v 가 짝수일 때 출처는 결합행렬과 그 전치의 곱의 행렬식이 제곱수라는 것을 쓰고, v 가 홀수일 때는 nI + λJ 의 국소 불변량을 계산해 모든 소수에서 힐베르트 기호가 1 이라는 조건을 얻은 뒤, Remark 34 에서 하세의 국소–대역 원리로 정수해가 있다는 꼴로 옮긴다. 이 항목은 결합행렬에 행과 열을 하나씩 덧붙인 행렬이 주는 이차형식의 동치에서 비트의 소거 정리로 증명한다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.3절, Theorem 18.2 와 그 뒤의 말, p.196–197"
    checked: original
    note: "같은 진술을 증명 없이 적는다. 방정식은 z² = (k − λ)x² + (−1)^{(v−1)/2}λy² 의 꼴이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.2절 The Bruck-Ryser-Chowla Theorem, Proposition 2.2.1 과 그 증명, p.33–34; Theorem 2.2.1 과 그 증명, p.34–35; Remark 2.2.1, p.35; Theorem 2.2.3, p.39; Corollary 2.2.3, p.41"
    checked: original
    note: "결합행렬에 행과 열을 하나씩 덧붙여 이차형식 ⟨1, …, 1, nλ⟩와 ⟨n, …, n, λ⟩의 동치를 얻는다. 이 항목도 행과 열을 하나씩 덧붙이지만 덧붙인 성분의 부호가 다르다. 출처는 그 뒤에 판별식과 하세–민코프스키 불변량을 비교해 v 가 홀수일 때 힐베르트 기호의 조건을 얻고, Remark 2.2.1 에서 방정식의 해가 있다는 꼴로 옮긴다. 이 항목은 비트의 소거 정리를 쓴다. 예시 '사영평면의 경우'는 Corollary 2.2.3 과 같은 경우를 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
대칭 $2$-$(v, k, \lambda)$ 설계는 [[symmetric-design|대칭 설계]]의 것이고, 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻으로 $m^2$($m \in \mathbb{Z}$) 꼴의 정수이다. $\equiv$는 [[congruence-modulo-n|합동]]이다.

대칭 $2$-$(v, k, \lambda)$ 설계가 있다고 하고 $n = k - \lambda$로 두자. $n \ge 1$이다. 다음이 성립한다.

1. ($v$가 짝수) $v$가 짝수이면 $n$은 제곱수이다.
2. ($v$가 홀수) $v$가 홀수이면
   $$
   z^2 = nx^2 + (-1)^{\frac{v-1}{2}} \lambda y^2
   $$
   이고 $(x, y, z) \ne (0, 0, 0)$인 정수 $x$, $y$, $z$가 있다. 곧 다음과 같다.
   - (i) $v \equiv 1 \pmod 4$이면 $z^2 = nx^2 + \lambda y^2$이고 $x \ne 0$인 정수 $x$, $y$, $z$가 있다.
   - (ii) $v \equiv 3 \pmod 4$이면 $z^2 = nx^2 - \lambda y^2$이고 $z \ne 0$인 정수 $x$, $y$, $z$가 있다.

이 조건은 필요조건이다. 매개변수가 조건을 만족할 때 설계가 있는지에 관해서는 이 정리가 아무것도 말하지 않는다.
:::

:::english
A perfect square is an integer of the form $m^2$ with $m \in \mathbb{Z}$.

Suppose that there is a symmetric $2$-$(v, k, \lambda)$ design and put $n = k - \lambda$, so that $n \ge 1$. The following hold.

1. ($v$ even) If $v$ is even, then $n$ is a perfect square.
2. ($v$ odd) If $v$ is odd, then there are integers $x$, $y$, $z$ with $z^2 = nx^2 + (-1)^{\frac{v-1}{2}} \lambda y^2$ and $(x, y, z) \ne (0, 0, 0)$. More precisely:
   - (i) If $v \equiv 1 \pmod 4$, there are integers $x$, $y$, $z$ with $z^2 = nx^2 + \lambda y^2$ and $x \ne 0$.
   - (ii) If $v \equiv 3 \pmod 4$, there are integers $x$, $y$, $z$ with $z^2 = nx^2 - \lambda y^2$ and $z \ne 0$.

These conditions are necessary. When the parameters satisfy them, this theorem says nothing about whether a design exists.
:::

## 직관

아주 많은 짐을 양팔저울의 두 접시에 올려 균형이 맞았다고 합시다. 두 접시에서 똑같은 짐을 하나씩 짝지어 내려도 균형은 그대로입니다. 마지막에 양쪽에 두세 개만 남으면, 처음의 큰 균형이 작은 균형 하나를 뜻했다는 것을 알게 됩니다.

여기서 짐은 이차형식의 계수이고, 균형은 "변수를 유리수 계수로 바꾸면 서로 같아진다"는 동치입니다. 대칭 설계의 결합행렬 $N$은 $NN^T = nI_v + \lambda J_v$를 만족합니다. $J_v$ 때문에 이것은 대각행렬이 아닙니다. 그래서 $N$의 오른쪽과 아래에 한 줄씩을 덧붙여 $\lambda J_v$를 없앱니다. 그러면 계수가 $1, \dots, 1, -\lambda$인 접시와 $n, \dots, n, -n\lambda$인 접시가 균형을 이룹니다. $1$과 $n$은 각각 $v$개입니다.

$n$ 네 개는 $1$ 네 개로 바꿀 수 있습니다. 모든 자연수가 네 제곱수의 합이기 때문입니다. 이렇게 바꾼 뒤 양쪽의 $1$을 지우는 것이 비트의 소거 정리입니다. $v$를 $4$로 나눈 나머지에 따라 무엇이 남는지가 달라지고, 식의 부호가 갈리는 까닭이 이것입니다.

$v$가 짝수이면 동치까지 갈 것 없이 행렬식만 보면 됩니다. 한쪽 행렬식이 유리수의 제곱이므로 $n^{v+1}$이 제곱이고, $v + 1$이 홀수이므로 $n$이 제곱입니다. $v$가 홀수이면 $n^{v+1}$은 언제나 제곱이어서 행렬식은 아무것도 말해 주지 않습니다.

## 증명

:::idea
$N$에 모든 성분이 $1$인 행과 열을 덧붙인 행렬 $S$와 $D = \operatorname{diag}(1, \dots, 1, -\lambda)$에 대하여 $SDS^T$가 대각행렬이 된다. $v$가 짝수이면 행렬식을 견주고, 홀수이면 두 대각형의 동치에서 계수 $1$을 지운다.
:::

:::hint
$S$의 오른쪽 아래 성분을 $s$라 하면 $SDS^T$의 마지막 열의 위쪽 성분은 $k - \lambda s$입니다. $s$를 얼마로 잡아야 합니까?
:::

:::hint
$v \equiv 1 \pmod 4$이면 $n$ 가운데 $v - 1$개를 $1$로 바꿀 수 있습니다. $v \equiv 3 \pmod 4$이면 양쪽에 $n$을 하나씩 덧붙여 $n$이 $v + 1$개가 되게 하세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. 행렬과 이차형식은 모두 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 것이고, 위첨자 $T$는 [[matrix-product-over-a-ring|전치]]를 나타낸다. 대각형 $\mathsf{q}[a_1, \dots, a_m]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이고, 동치는 [[equivalent-quadratic-forms|이차형식의 동치]]의 것이다. [[block-design|블록 설계]]의 조건에서 $v \ge 3$, $\lambda \ge 1$이고, 대칭 설계의 (2)에 의해 $n \ge 1$, $k^2 = n + \lambda v$이다.

**덧붙인 행렬.** $N$을 이 설계의 점과 블록의 결합행렬이라 하자. $(v+1) \times (v+1)$ [[matrix-over-a-ring|행렬]] $S$를 $1 \le i, j \le v$에서
$$
\begin{aligned}
S_{i,j} &= N_{i,j}, & S_{i,v+1} &= 1, \\
S_{v+1,j} &= 1, & S_{v+1,v+1} &= \frac{k}{\lambda}
\end{aligned}
$$
로 정하고 $D = \operatorname{diag}(1, \dots, 1, -\lambda)$라 하자. $D$의 $1$은 $v$개이다. 대칭 설계의 (3)에 의해 $NN^T = nI_v + \lambda J_v$이고 $N J_v = kJ_v$, 곧 $N$의 행의 합은 모두 $k$이다. $SDS^T$의 성분은 $1 \le i, l \le v$에서 다음과 같다.
$$
\begin{aligned}
(SDS^T)_{i,l} &= (NN^T)_{i,l} - \lambda, \\
(SDS^T)_{i,v+1} &= k - \lambda \cdot \frac{k}{\lambda} = 0, \\
(SDS^T)_{v+1,v+1} &= v - \lambda \cdot \frac{k^2}{\lambda^2} \\
&= \frac{\lambda v - k^2}{\lambda} = -\frac{n}{\lambda}
\end{aligned}
$$
첫 식은 $i = l$이면 $n$이고 $i \ne l$이면 $0$이다. $SDS^T$는 대칭행렬이므로
$$
SDS^T = \operatorname{diag}\Bigl(n, \dots, n, -\frac{n}{\lambda}\Bigr)
$$
이고 $n$은 $v$개이다. 이것을 (가)라 하자.

**행렬식.** 대각화의 (1)의 (i)에 의해 $\det D = -\lambda$이고 (가)의 오른쪽의 [[determinant-over-a-commutative-ring|행렬식]]은 $-n^{v+1}/\lambda$이다. 이차형식의 동치의 (6)을 $S^T$에 쓰면 $(\det S^T)^2(-\lambda) = -n^{v+1}/\lambda$이고, $e = \lambda \det S^T$로 두면
$$
e^2 = n^{v+1}
$$
이다. 이것을 (나)라 하자. 특히 $\det S^T \ne 0$이므로 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 $S^T$은 [[invertible-matrix-over-a-field|가역]]이다.

**(1)의 증명.** $v = 2m$이라 하자. (나)에서 $n = (e/n^m)^2$이므로 $n$은 유리수의 제곱이다. [[sums-of-rational-squares|유리수의 제곱의 합]]의 (1)을 제곱 하나인 경우에 쓰면 $n$은 정수의 제곱이다.

**(2)의 증명.** 먼저 두 대각형의 동치를 얻는다. $S^T$이 가역이고 (가)의 왼쪽은 $(S^T)^T D S^T$이므로, 이차형식의 동치의 (5)의 (i)에 의해 $1$이 $v$개인 $\mathsf{q}[1, \dots, 1, -\lambda]$와 $n$이 $v$개인 $\mathsf{q}[n, \dots, n, -n/\lambda]$는 동치이다. $-n\lambda = (-n/\lambda)\lambda^2$이므로 대각화의 (4)의 (ii)에 의해 다음을 얻는다.

(다) $1$이 $v$개인 $\mathsf{q}[1, \dots, 1, -\lambda]$와 $n$이 $v$개인 $\mathsf{q}[n, \dots, n, -n\lambda]$는 동치이다.

또 $n > 0$이므로 [[scaled-sums-of-squares|배율을 곱한 제곱의 합]]의 (3)의 (iii)에 의해 다음이 성립한다.

(라) $j$가 $4$의 배수인 자연수이면 $n$이 $j$개인 $\mathsf{q}[n, \dots, n]$과 $1$이 $j$개인 $\mathsf{q}[1, \dots, 1]$은 동치이다.

*(i) $v \equiv 1 \pmod 4$인 경우.* $v \ge 3$이므로 $v \ge 5$이고 $v - 1$은 $4$의 배수인 자연수이다. (라)를 $j = v - 1$에 쓰고 대각화의 (4)의 (iv)로 $n$, $-n\lambda$를 덧붙이면, (다)의 둘째 대각형은 $1$이 $v - 1$개인 $\mathsf{q}[1, \dots, 1, n, -n\lambda]$와 동치이다. 첫째 대각형은 $1$이 $v - 1$개이고 그 뒤에 $1$, $-\lambda$가 이어지는 $\mathsf{q}[1, \dots, 1, 1, -\lambda]$이다. 계수가 모두 $0$이 아니므로 [[witt-cancellation-theorem|비트의 소거 정리]]의 (2)에 의해 처음 $v - 1$개를 지울 수 있고, $\mathsf{q}[1, -\lambda]$와 $\mathsf{q}[n, -n\lambda]$는 동치이다. 뒤의 것은 $(1, 0)$에서 값이 $n$이므로 이차형식의 동치의 (3)의 (ii)에 의해
$$
\alpha^2 - \lambda \beta^2 = n
$$
인 유리수 $\alpha$, $\beta$가 있다. $\alpha = \frac{z}{x}$, $\beta = \frac{y}{x}$인 정수 $x \ne 0$, $y$, $z$를 잡고 $x^2$을 곱하면 $z^2 = nx^2 + \lambda y^2$이다.

*(ii) $v \equiv 3 \pmod 4$인 경우.* $v + 1$은 $4$의 배수이다. 대각화의 (4)의 (iv)로 (다)의 두 대각형에 $n$을 하나씩 덧붙이고 (i)로 계수의 순서를 바꾸면, $1$이 $v$개인 $\mathsf{q}[1, \dots, 1, n, -\lambda]$와 $n$이 $v + 1$개인 $\mathsf{q}[n, \dots, n, -n\lambda]$가 동치이다. (라)를 $j = v + 1$에 쓰고 $-n\lambda$를 덧붙이면, 뒤의 것은 $1$이 $v + 1$개인 $\mathsf{q}[1, \dots, 1, -n\lambda]$와 동치이다. 양쪽에서 처음 $v$개의 $1$을 비트의 소거 정리의 (2)로 지우면 $\mathsf{q}[n, -\lambda]$와 $\mathsf{q}[1, -n\lambda]$는 동치이다. 뒤의 것은 $(1, 0)$에서 값이 $1$이므로
$$
n\alpha^2 - \lambda \beta^2 = 1
$$
인 유리수 $\alpha$, $\beta$가 있다. $\alpha = \frac{x}{z}$, $\beta = \frac{y}{z}$인 정수 $z \ne 0$, $x$, $y$를 잡고 $z^2$을 곱하면 $z^2 = nx^2 - \lambda y^2$이다.

$v \equiv 1 \pmod 4$이면 $\frac{v-1}{2}$은 짝수이고 $v \equiv 3 \pmod 4$이면 홀수이므로, 두 경우를 합치면 (2)의 첫 식이다.
:::

## 예시와 반례

:::example[사영평면의 경우]
[[symmetric-design|대칭 설계]]의 (9)에 의해 위수 $m \ge 2$인 [[finite-projective-plane|유한 사영평면]]은 $v = m^2 + m + 1$, $k = m + 1$, $\lambda = 1$인 대칭 설계입니다. $n = m$이고, $m(m + 1)$이 짝수이므로 $v$는 언제나 홀수이며 $\frac{v-1}{2} = \frac{m(m+1)}{2}$입니다.

$m \equiv 1 \pmod 4$이거나 $m \equiv 2 \pmod 4$이면 이 수는 홀수이므로 (2)의 (ii)에서 $mx^2 = y^2 + z^2$이고 $z \ne 0$인 정수가 있습니다. 그러면 $x \ne 0$이고 $m$은 두 유리수의 제곱의 합입니다. [[sums-of-rational-squares|유리수의 제곱의 합]]의 (1)에 의해 $m$은 [[sum-of-two-squares-for-primes|두 제곱수의 합]]입니다. 이것이 [[bruck-ryser-theorem|브루크–라이저 정리]]의 (1)입니다.

$m \equiv 0 \pmod 4$이거나 $m \equiv 3 \pmod 4$이면 방정식은 $z^2 = mx^2 + y^2$이고, $m$이 무엇이든 $(x, y, z) = (0, 1, 1)$이 해입니다. 이때 (2)는 위수 $m$을 막지 못합니다.
:::

:::example[있는 설계에서 확인하기]
대칭 $2$-$(16, 6, 2)$ 설계에서는 $v$가 짝수이고 $n = 4 = 2^2$입니다. 대칭 $2$-$(11, 5, 2)$ 설계에서는 $v \equiv 3 \pmod 4$이고 $n = 3$이므로 방정식은 $z^2 = 3x^2 - 2y^2$이고, $(1, 1, 1)$이 해입니다. 대칭 $2$-$(37, 9, 2)$ 설계가 있다면 $v \equiv 1 \pmod 4$, $n = 7$이므로 방정식은 $z^2 = 7x^2 + 2y^2$입니다. $(1, 1, 3)$이 해이므로 (2)는 이 매개변수를 막지 않습니다.
:::

:::counterexample[대칭이라는 가정을 뺀 (1)]
원소가 두 개인 부분집합을 모두 모은 $2$-$(4, 2, 1)$ 설계에서 $v = 4$는 짝수입니다. 한 점을 담은 블록은 $r = 3$개이고 $r - \lambda = 2$는 제곱수가 아닙니다. 블록이 $6$개여서 대칭 설계가 아니고, 결합행렬이 정사각행렬이 아니므로 $S$의 행렬식을 쓰는 증명이 시작되지 않습니다. 대칭 설계에서는 $r = k$이므로 $r - \lambda$가 곧 $n$입니다.
:::

## 역사와 맥락

Gnilke 등의 논문은 이 정리가 브루크(Bruck)와 라이저(Ryser)가 사영평면에 관해 얻은 결과를 촐라(Chowla)와 함께 모든 대칭 설계로 넓힌 것이라고 적습니다.

## 확인 질문

:::check[$v$가 짝수인 대칭 설계에 (1)을 쓰고, 그 여설계에도 (1)을 쓰면 새로운 조건을 얻습니까?]
얻지 못합니다. 여설계가 있을 때 대칭 설계의 (8)에 의해 여설계의 점의 개수는 같은 $v$이고 $(v - k) - (v - 2k + \lambda) = k - \lambda$입니다. 두 번 모두 같은 $n$이 제곱수라는 말입니다.
:::

:::check[(ii)의 증명에서 양쪽에 $n$을 덧붙이지 않고 (i)처럼 하면 어디에서 막힙니까?]
$v \equiv 3 \pmod 4$이면 $v = 4j + 3$이고, $n$ 가운데 넷씩 묶어 $1$로 바꿀 수 있는 것은 $4j$개입니다. $n$이 세 개 남고, $1$을 $4j$개 지우면 $\mathsf{q}[1, 1, 1, -\lambda]$와 $\mathsf{q}[n, n, n, -n\lambda]$의 동치가 남습니다. 틀린 말은 아니지만 변수가 네 개여서 바로 읽을 수 있는 방정식이 아닙니다.
:::
