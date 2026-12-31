---
title: 선형화로 안정화하기
title_en: Feedback Stabilization by Linearization
aliases: [선형 되먹임에 의한 국소 안정화, 국소 안정화, local stabilization, stabilization by linear feedback]
kind: theorem
field: control-theory
msc: ["93D15", "93B52", "93B18"]
level: undergrad
summary: 선형화를 안정하게 만드는 되먹임 행렬은 원래의 비선형 제어계의 평형점도 점근 안정하게 만든다. 제어로 바꿀 수 없는 고윳값의 실수부가 양수이면 연속미분가능한 되먹임으로는 평형점을 안정하게 만들 수 없다.
requires: [local-controllability-by-linearization, equilibrium-and-stability, asymptotic-stability-by-linearization, instability-by-linearization, complex-roots-of-characteristic-polynomial, eigenvalues-of-complexified-real-matrix, determinant-of-transpose, chain-rule-for-total-derivative, continuously-differentiable-maps-are-locally-lipschitz, continuously-differentiable-map, open-set-in-metric-space]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.3.1 소절, Theorem 18, p.62; Theorem 19 와 그 앞의 설명, Example 13, p.63"
    checked: original
    note: "출처는 A + BK 가 후르비츠 행렬이면 Theorem 18 에 의해 비선형 제어계가 국소적으로 안정화된다고 설명하고, 칼만의 조건이 성립하는 경우를 Theorem 19 로 적는다. (1)은 그 설명에 지수적으로 줄어드는 부등식을 더한 것이다. Theorem 18 은 실수부가 양수인 고윳값이 있으면 국소 점근 안정이 아니라는 것도 적으며, (2)는 이것을 되먹임을 넣은 방정식에 쓰는 것과 이어진다. Example 13 은 수레에 세운 거꾸로 선 진자를 선형 되먹임으로 안정하게 만든다. 제어의 값이 허용된 집합에 들도록 가까운 곳만 보아야 한다는 말은 출처의 같은 쪽에도 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$\Omega \subseteq \mathbb{R}^n$, $V \subseteq \mathbb{R}^m$, $f : \Omega \times V \to \mathbb{R}^n$, $x_*$, $u_*$와 $(x_*, u_*)$에서의 선형화의 행렬 $A$, $B$는 [[local-controllability-by-linearization|선형화와 국소 제어가능성]]의 것이다. 곧 $\Omega$와 $V$는 [[open-set-in-metric-space|열린집합]]이고 $f$는 [[continuously-differentiable-map|연속미분가능]]하며 $f(x_*, u_*) = 0$이다. 선형화의 제어가능성은 가정하지 않는다. [[equilibrium-and-stability|평형점, 점근 안정, 불안정]]은 자율 연립 방정식의 것이고, 행렬의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]은 그 항목의 것이다. 다음이 성립한다.

1. (선형 되먹임) $K$가 $m \times n$ 실행렬이고 $A + BK$의 특성다항식의 모든 복소수 근의 실수부가 음수라 하자. $\Omega_K = \{x \in \Omega : u_* + K(x - x_*) \in V\}$는 $x_*$를 품는 열린집합이고, $x_*$는 $\Omega_K$에서의 방정식
   $$
   x' = f(x, u_* + K(x - x_*))
   $$
   의 점근 안정인 평형점이다. 또 양수 $\delta$, $C$, $\kappa$가 있어, $\lVert x_0 - x_* \rVert < \delta$인 $x_0$에서 출발한 해 $x(t)$는 모든 $t \ge 0$에서 정의되고
   $$
   \begin{aligned}
   &\lVert x(t) - x_* \rVert \\
   &\quad \le C\exp(-\kappa t)\lVert x_0 - x_* \rVert
   \end{aligned}
   $$
   이다.
2. (바꿀 수 없는 고윳값) 복소수 $\lambda$와 $w \in \mathbb{C}^n$이 $\operatorname{Re} \lambda > 0$, $w \ne 0$이고
   $$
   A^Tw = \lambda w, \qquad B^Tw = 0
   $$
   이라 하자. 그러면 $x_*$를 품는 $\Omega$의 열린 부분집합 $\Omega'$과 $k(x_*) = u_*$인 연속미분가능한 $k : \Omega' \to V$를 어떻게 잡아도, $x_*$는 $\Omega'$에서의 방정식 $x' = f(x, k(x))$의 불안정인 평형점이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$, $V \subseteq \mathbb{R}^m$, $f : \Omega \times V \to \mathbb{R}^n$, $x_*$, $u_*$ and the matrices $A$, $B$ of the linearization at $(x_*, u_*)$ be as in the item on linearization and local controllability. That is, $\Omega$ and $V$ are open, $f$ is continuously differentiable and $f(x_*, u_*) = 0$. We do not assume that the linearization is controllable. Equilibria, asymptotic stability and instability are those of autonomous systems, and the complex roots of the characteristic polynomial of a matrix are as defined there. The following hold.

1. (Linear feedback) Let $K$ be a real $m \times n$ matrix such that all complex roots of the characteristic polynomial of $A + BK$ have negative real part. The set $\Omega_K = \{x \in \Omega : u_* + K(x - x_*) \in V\}$ is open and contains $x_*$, and $x_*$ is an asymptotically stable equilibrium of the equation
   $$
   x' = f(x, u_* + K(x - x_*))
   $$
   on $\Omega_K$. Moreover there are positive $\delta$, $C$, $\kappa$ such that the solution $x(t)$ starting at any $x_0$ with $\lVert x_0 - x_* \rVert < \delta$ is defined for all $t \ge 0$ and
   $$
   \begin{aligned}
   &\lVert x(t) - x_* \rVert \\
   &\quad \le C\exp(-\kappa t)\lVert x_0 - x_* \rVert.
   \end{aligned}
   $$
2. (Eigenvalues that cannot be moved) Let a complex number $\lambda$ and $w \in \mathbb{C}^n$ satisfy $\operatorname{Re} \lambda > 0$, $w \ne 0$ and
   $$
   A^Tw = \lambda w, \qquad B^Tw = 0.
   $$
   Then, for every open subset $\Omega'$ of $\Omega$ containing $x_*$ and every continuously differentiable $k : \Omega' \to V$ with $k(x_*) = u_*$, $x_*$ is an unstable equilibrium of the equation $x' = f(x, k(x))$ on $\Omega'$.
:::

## 직관

손바닥 위에 세운 막대를 생각해 봅시다. 막대가 기운 만큼, 그리고 기우는 빠르기만큼 손을 움직이는 간단한 규칙이면 막대를 세워 둘 수 있습니다. 규칙을 정할 때에는 선형화한 방정식만 보고 행렬 $K$를 골랐더라도, 막대가 거의 곧게 서 있는 동안에는 그 규칙이 진짜 막대에도 통합니다. (1)이 그것을 보장합니다.

(2)는 통하지 않는 경우입니다. $B^Tw = 0$은 제어가 $w$ 방향으로는 아무 영향도 주지 못한다는 뜻이고, $A^Tw = \lambda w$는 그 방향의 성분이 저 혼자 $\exp(\lambda t)$처럼 움직인다는 뜻입니다. $\operatorname{Re} \lambda > 0$이면 그 성분은 커지는데 제어로는 막을 수 없습니다. 되먹임을 비선형으로 바꾸어도 평형점의 가까이에서 이 사정은 달라지지 않습니다.

$\operatorname{Re} \lambda = 0$인 경우는 비어 있습니다. 이때에는 선형화만으로 답이 정해지지 않고, 되먹임을 넣은 방정식의 더 높은 차수의 항을 보아야 합니다.

## 증명

:::idea
되먹임을 넣은 방정식을 평형점에서 선형화하면 $A + BK$ 꼴의 행렬이 나온다. 여기에 자율 연립 방정식의 선형화 판정을 쓴다.
:::

:::hint
$x$에서의 값이 $f(x, k(x))$인 사상의 $x_*$에서의 야코비 행렬을 연쇄법칙으로 구한다.
:::

:::hint
(2)에서는 $(A + BK)^Tw$를 계산한다. 행렬과 그 전치행렬의 특성다항식은 같다.
:::

:::proof
$\Omega'$이 $x_*$를 품는 $\Omega$의 열린 부분집합이고 $k : \Omega' \to V$가 연속미분가능하며 $k(x_*) = u_*$라 하자. $F(x) = f(x, k(x))$로 정한 $F : \Omega' \to \mathbb{R}^n$은 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]에 의해 연속미분가능하고, $L = [Dk(x_*)]$라 하면
$$
[DF(x_*)] = A + BL \qquad (1)
$$
이다. [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]의 (4)에 의해 $F$는 평형점과 점근 안정의 가정을 만족하고, $F(x_*) = f(x_*, u_*) = 0$이므로 $x_*$는 $x' = F(x)$의 평형점이다.

**(1)** $x$에서의 값이 $u_* + K(x - x_*)$인 사상은 연속이고 $V$는 열린집합이므로 $\Omega_K$는 열린집합이다. $u_* \in V$이므로 $x_* \in \Omega_K$이다. $k(x) = u_* + K(x - x_*)$로 두면 $L = K$이고, 식 (1)에 의해 $[DF(x_*)] = A + BK$이다. [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)과 (2)에서 결론이 나온다.

**(2)** $k$가 (2)의 것이고 $M = A + BL$이라 하자. $M^T = A^T + L^TB^T$이므로
$$
M^Tw = A^Tw + L^TB^Tw = \lambda w
$$
이다. $w \ne 0$이므로 $\lambda$는 $M^T$를 복소 행렬로 본 것의 고윳값이고, [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)에 의해 $M^T$의 특성다항식의 복소수 근이다. 모든 실수 $s$에서 $M^T - sI_n = (M - sI_n)^T$이므로 [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $M^T$와 $M$의 특성다항식은 같다. 따라서 $\lambda$는 $[DF(x_*)] = M$의 특성다항식의 복소수 근이고 실수부가 양수이다. [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $x_*$는 불안정이다.
:::

## 예시와 반례

:::example[거꾸로 선 진자 세우기]
$x_1' = x_2$, $x_2' = \sin x_1 + u$이고 $x_* = (0, 0)$, $u_* = 0$이라 합시다. $K = (-2, -2)$로 두면
$$
A + BK = \begin{pmatrix} 0 & 1 \\ -1 & -2 \end{pmatrix}
$$
이고 특성다항식의 근은 $-1$뿐입니다. 되먹임 $u = -2x_1 - 2x_2$를 넣은 방정식 $x_2' = \sin x_1 - 2x_1 - 2x_2$에서 원점은 점근 안정입니다.
:::

:::counterexample[실수부가 0 인 바꿀 수 없는 고윳값]
$n = m = 1$이고 $f(x, u) = -x^3$이라 합시다. $(0, 0)$에서 $A = 0$, $B = 0$이고 $\lambda = 0$, $w = 1$입니다. 제어가 아무 일도 하지 않지만 $x' = -x^3$의 $0$은 점근 안정입니다. $f(x, u) = x^3$이면 선형화는 똑같은데 $0$은 어떤 되먹임으로도 불안정합니다. 그래서 (2)에서 $\operatorname{Re} \lambda > 0$을 $\operatorname{Re} \lambda \ge 0$으로 바꿀 수 없습니다.
:::

:::counterexample[먼 곳에서 출발한 해]
$n = m = 1$이고 $f(x, u) = u + x^2$이라 합시다. $A = 0$, $B = 1$이고 $K = -1$이면 닫힌 고리는 $x' = -x + x^2$입니다. $0$은 점근 안정이지만 $1$도 평형점이고, $1$보다 큰 곳에서 출발한 해는 $0$으로 오지 않습니다. (1)은 $x_*$의 가까이에서만 결론을 줍니다.
:::

:::counterexample[선형화가 안정화되지 않아도 안정화되는 제어계]
$n = m = 1$이고 $f(x, u) = u^3$이라 합시다. $(0, 0)$에서 $A = B = 0$이므로 어떤 $K$로도 $A + BK = 0$이고 (1)을 쓸 수 없습니다. 그러나 $u = -x$를 넣으면 $x' = -x^3$이고 $0$은 점근 안정입니다. (1)의 조건은 충분조건이지 필요조건이 아닙니다.
:::

## 확인 질문

:::check[(2)에서 k(x*) = u* 라는 조건을 빼면 결론이 거짓이 될 수 있는가?]
그렇습니다. $n = m = 1$, $f(x, u) = x(1 - u)$, $x_* = 0$, $u_* = 0$이면 $A = 1$, $B = 0$이므로 $\lambda = 1$, $w = 1$로 (2)의 가정이 성립합니다. 그런데 상수인 되먹임 $k(x) = 2$를 쓰면 $x' = -x$이고 $0$은 점근 안정입니다. $k(0) = 2$이므로 $(0, 0)$이 아니라 $(0, 2)$에서 선형화한 행렬을 보아야 합니다.
:::

:::check[(1)의 δ 는 K 를 바꾸면 달라질 수 있는가?]
달라질 수 있습니다. $f(x, u) = u + x^2$에서 $u = -ax$, $a > 0$을 쓰면 닫힌 고리는 $x' = -ax + x^2$이고, $x < a$에서 출발한 해만 $0$으로 갑니다. $a$를 크게 잡으면 $0$으로 끌려오는 범위가 넓어집니다. 이 정리는 $\delta$의 크기를 말해 주지 않습니다.
:::
