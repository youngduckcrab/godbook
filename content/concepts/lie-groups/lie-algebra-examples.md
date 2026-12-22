---
title: 행렬군의 리 대수의 예
title_en: Examples of Lie Algebras of Matrix Groups
aliases: [하이젠베르크 리 대수, 유클리드 군의 리 대수, 아핀 군의 리 대수, 회전과 행렬 지수, 로드리그 회전 공식, Heisenberg Lie algebra, Rodrigues rotation formula]
kind: proposition
field: lie-groups
msc: ["22E15", "15A16"]
level: undergrad
summary: 하이젠베르크 군, 아핀 군, 유클리드 군, 유한군의 리 대수를 구한다. 축이 u이고 각이 θ인 회전은 외적의 행렬에 θ를 곱한 것의 지수이고, SU(2) 에서도 같은 꼴의 식이 성립한다. exp(X) 가 군에 든다고 X 가 리 대수에 드는 것은 아니다.
proof: full
requires: [lie-algebra-of-a-matrix-group, matrix-exponential, matrix-group-examples, rotation-about-an-axis, quaternion, lie-algebras-of-classical-groups, complex-matrix-exponential-laws, rank-nullity-theorem, rotation-group, one-parameter-subgroup, derivatives-of-cosine-and-sine, unit-quaternions, closed-matrix-group]
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 2절 Computing the Exponential of a Matrix, 2.1소절의 예, 2.2소절 (p.30); 5절 The Lie Algebra of a Matrix Lie Group, Definition 3.13 다음의 설명 (p.37), 5.8소절 (p.39), 5.9소절 (p.39–40); 10절 Exercises, Exercise 5 (p.51), Exercise 17 (p.52); Chapter 4 The Baker-Campbell-Hausdorff Formula, 1절, Theorem 4.1 (p.54), 5절 Exercises, Exercise 1 (p.65–66)"
    checked: original
    note: "(1)의 리 대수와 지수의 식은 5.8소절과 2.2소절에 있고, 지수가 전단사라는 것은 Exercise 17 이다. (2)의 유클리드 군은 5.9소절이고, 이 항목은 아핀 군을 함께 다룬다. (6)은 p.37 의 설명과 Exercise 5 가 예를 찾으라고 하는 상황이다. (3)의 지수는 2.1소절의 예이고, (6)의 X 는 그 예에서 a = 2π 인 것이다. 예시 '하이젠베르크 군에서 두 지수를 곱하기' 는 Chapter 4 의 Theorem 4.1 과 그 장의 Exercise 1 이 다루는 곱이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]]의 것이고 $[X, Y] = XY - YX$이다. 하이젠베르크 군 $\operatorname{Heis}$, 아핀 군, 유클리드 군과 $\begin{pmatrix} A & v \\ 0 & 1 \end{pmatrix}$ 꼴의 표기는 [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 것이다. $X \in M_{n \times n}(\mathbb{R})$와 $v \in \mathbb{R}^n$에 대하여 $\begin{pmatrix} X & v \\ 0 & 0 \end{pmatrix}$은 그 표기에서 마지막 행을 모두 $0$으로 바꾼 행렬이다. $K_a$와 $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\mathbf{1}$과 $\widehat{v}$는 [[quaternion|사원수]], $\mathfrak{so}(n)$은 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 것이다.

1. (하이젠베르크 군) 실수 $a, b, c$에 대하여 $N(a, b, c) = \begin{pmatrix} 0 & a & b \\ 0 & 0 & c \\ 0 & 0 & 0 \end{pmatrix}$으로 쓰면
   $$
   \begin{aligned}
   &\operatorname{Lie}(\operatorname{Heis}) \\
   &\ = \{N(a, b, c) : a, b, c \in \mathbb{R}\}
   \end{aligned}
   $$
   이고 그 차원은 $3$이다. 또
   $$
   \begin{aligned}
   &\exp(N(a, b, c)) \\
   &\ = \begin{pmatrix} 1 & a & b + \frac{1}{2}ac \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix}, \\
   &[N(a, b, c), N(a', b', c')] \\
   &\ = N(0, ac' - a'c, 0)
   \end{aligned}
   $$
   이다. $\exp$를 $\operatorname{Lie}(\operatorname{Heis})$로 제한한 함수는 $\operatorname{Lie}(\operatorname{Heis})$에서 $\operatorname{Heis}$로의 전단사이다.
2. (아핀 군과 유클리드 군) $n$이 자연수이면 아핀 군의 리 대수는 $X \in M_{n \times n}(\mathbb{R})$, $v \in \mathbb{R}^n$인 $\begin{pmatrix} X & v \\ 0 & 0 \end{pmatrix}$ 전체이고, 유클리드 군의 리 대수는 그 가운데 $X \in \mathfrak{so}(n)$인 것 전체이다. 차원은 차례로 $n^2 + n$과 $\frac{1}{2}n(n + 1)$이다.
3. (평면의 회전) 실수 $\theta$에 대하여
   $$
   \begin{aligned}
   &\exp\begin{pmatrix} 0 & -\theta \\ \theta & 0 \end{pmatrix} \\
   &\ = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
   \end{aligned}
   $$
   이다.
4. (공간의 회전) $u \in \mathbb{R}^3$이 단위벡터이고 $\theta$가 실수이면
   $$
   \exp(\theta K_u) = \operatorname{Rot}(u, \theta)
   $$
   이다. 따라서 $a \in \mathbb{R}^3$, $a \ne 0$이면 $\exp(K_a) = \operatorname{Rot}(\lVert a \rVert^{-1}a, \lVert a \rVert)$이고, $\exp(K_0) = I_3$이다.
5. (단위 사원수) $u \in \mathbb{R}^3$이 단위벡터이고 $\varphi$가 실수이면
   $$
   \begin{aligned}
   &\exp(\varphi\,\widehat{u}) \\
   &\ = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}
   \end{aligned}
   $$
   이다.
6. (한 번만 군에 드는 지수) $G = \{I_2\}$이고 $X = \begin{pmatrix} 0 & -2\pi \\ 2\pi & 0 \end{pmatrix}$이면 $\exp(X) \in G$이지만 $X \notin \operatorname{Lie}(G)$이다.
7. (유한군) $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이고 $G$가 $GL_n(F)$의 부분군이면서 유한집합이면 $\operatorname{Lie}(G) = \{O\}$이다.
:::

:::english
The Lie algebra $\operatorname{Lie}(G)$ of a closed matrix group, the matrix exponential, the Heisenberg group, the affine and Euclidean groups, $K_a$, $\operatorname{Rot}(u, \theta)$, $\mathbf{1}$, $\widehat{v}$ and $\mathfrak{so}(n)$ are those of the corresponding entries, and $[X, Y] = XY - YX$. For $X \in M_{n \times n}(\mathbb{R})$ and $v \in \mathbb{R}^n$, $\begin{pmatrix} X & v \\ 0 & 0 \end{pmatrix}$ is the $(n + 1) \times (n + 1)$ matrix whose last row is $0$.

1. (Heisenberg group) Write $N(a, b, c) = \begin{pmatrix} 0 & a & b \\ 0 & 0 & c \\ 0 & 0 & 0 \end{pmatrix}$ for real $a, b, c$. Then $\operatorname{Lie}(\operatorname{Heis}) = \{N(a, b, c) : a, b, c \in \mathbb{R}\}$, which has dimension $3$, and
   $$
   \begin{aligned}
   &\exp(N(a, b, c)) \\
   &\ = \begin{pmatrix} 1 & a & b + \frac{1}{2}ac \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix}, \\
   &[N(a, b, c), N(a', b', c')] \\
   &\ = N(0, ac' - a'c, 0).
   \end{aligned}
   $$
   The restriction of $\exp$ is a bijection from $\operatorname{Lie}(\operatorname{Heis})$ onto $\operatorname{Heis}$.
2. (Affine and Euclidean groups) For a natural number $n$ the Lie algebra of the affine group consists of all $\begin{pmatrix} X & v \\ 0 & 0 \end{pmatrix}$ with $X \in M_{n \times n}(\mathbb{R})$ and $v \in \mathbb{R}^n$, and that of the Euclidean group of those with $X \in \mathfrak{so}(n)$. Their dimensions are $n^2 + n$ and $\frac{1}{2}n(n + 1)$.
3. (Plane rotations) For real $\theta$,
   $$
   \begin{aligned}
   &\exp\begin{pmatrix} 0 & -\theta \\ \theta & 0 \end{pmatrix} \\
   &\ = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}.
   \end{aligned}
   $$
4. (Rotations of space) If $u \in \mathbb{R}^3$ is a unit vector and $\theta$ is real then $\exp(\theta K_u) = \operatorname{Rot}(u, \theta)$. Hence $\exp(K_a) = \operatorname{Rot}(\lVert a \rVert^{-1}a, \lVert a \rVert)$ for $a \in \mathbb{R}^3$, $a \ne 0$, and $\exp(K_0) = I_3$.
5. (Unit quaternions) If $u \in \mathbb{R}^3$ is a unit vector and $\varphi$ is real then $\exp(\varphi\,\widehat{u}) = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$.
6. (An exponential in the group only once) If $G = \{I_2\}$ and $X = \begin{pmatrix} 0 & -2\pi \\ 2\pi & 0 \end{pmatrix}$, then $\exp(X) \in G$ but $X \notin \operatorname{Lie}(G)$.
7. (Finite groups) If $F$ is $\mathbb{R}$ or $\mathbb{C}$ and $G$ is a finite subgroup of $GL_n(F)$, then $\operatorname{Lie}(G) = \{O\}$.
:::

## 직관

회전목마가 일정한 빠르기로 돌 때, 탄 사람의 위치를 말하는 방법은 둘입니다. 하나는 "지금까지 몇 도 돌았다"이고, 다른 하나는 "지금 이 방향으로 이만큼 빠르게 움직이고 있다"입니다. (3), (4), (5)는 두 방법을 잇습니다. $K_u$는 축 $u$ 둘레로 빠르기 $1$로 돌 때의 속도를 주는 행렬이고, 시간 $\theta$만큼 돌면 각이 $\theta$인 회전이 됩니다. 증명도 이 말을 그대로 옮깁니다. 돌고 있는 회전과 $K_u$의 지수는 둘 다 시간을 더하면 행렬이 곱해지는 연속인 움직임이고 출발할 때의 속도가 같으므로 같은 움직임입니다.

(6)은 시계의 바늘과 같습니다. 한 시간마다 분침을 보면 늘 같은 자리에 있어서 멈춘 것처럼 보입니다. 리 대수는 모든 시각을 보므로 이런 착각을 하지 않습니다.

(1)의 지수에 붙은 $\frac{1}{2}ac$는 $\exp$가 "$I$를 더하는 것"과 다르다는 표시입니다. 이 군에서는 $N(a, b, c)$를 세 번 곱하면 $O$가 되므로 지수의 급수가 세 항에서 끝나고, 모든 원소의 로그를 손으로 적을 수 있습니다.

## 증명

:::idea
리 대수를 구할 때는 $\exp(tX)$의 성분 가운데 $t$에 상관없이 일정한 것을 미분해 $X$의 그 자리가 $0$임을 얻는다. (3), (4), (5)는 오른쪽이 한 매개변수 부분군임을 확인하고 $0$에서의 미분계수를 읽는다. (7)은 유한집합 안에서 연속으로 움직이는 점은 잠시 동안 움직이지 못한다는 것이다.
:::

:::hint
$\gamma(\theta) = \operatorname{Rot}(u, \theta)$는 $\gamma(\theta + \varphi) = \gamma(\theta)\gamma(\varphi)$를 만족한다. $\gamma(\theta) = \exp(\theta X)$인 $X$를 찾으려면 무엇을 계산하면 되는가?
:::

:::proof
[[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (6)에 의해 $t$에서의 값이 $\exp(tX)$인 함수는 $0$에서 미분가능하고 미분계수가 $X$이다. 따라서 $\exp(tX)$의 어떤 성분이 $t$에 대해 상수이면 $X$의 그 성분은 $0$이다. 이것을 (가)라 하자.

**(1)의 증명.** $N = N(a, b, c)$이면 $N^2 = N(0, ac, 0)$이고 $N^3 = O$이다. 행렬 지수의 (8)에 의해 $\exp(N) = I_3 + N + \frac{1}{2}N^2$이고, 이것이 진술의 식이다. $tN(a, b, c) = N(ta, tb, tc)$이므로 모든 실수 $t$에서 $\exp(tN) \in \operatorname{Heis}$이고 $N \in \operatorname{Lie}(\operatorname{Heis})$이다. 거꾸로 모든 $t$에서 $\exp(tX) \in \operatorname{Heis}$이면 $\exp(tX)$의 대각성분과 그 아래의 성분은 상수이므로 (가)에 의해 $X$는 $N(a, b, c)$ 꼴이다. $N(a, b, c)N(a', b', c') = N(0, ac', 0)$이므로 괄호의 식이 나온다. $N(1, 0, 0)$, $N(0, 1, 0)$, $N(0, 0, 1)$이 기저이므로 차원은 $3$이다.

세 수가 $p, q, r$인 $\operatorname{Heis}$의 원소, 곧 $(1, 2)$, $(1, 3)$, $(2, 3)$ 성분이 $p, q, r$인 원소가 $\exp(N(a, b, c))$인 것은 정확히 $a = p$, $c = r$, $b = q - \frac{1}{2}pr$일 때이다. 그러므로 $\exp$는 전단사이다.

**(2)의 증명.** $Z = \begin{pmatrix} X & v \\ 0 & 0 \end{pmatrix}$라 하자. 블록으로 곱하면 자연수 $m$에 대한 귀납법으로 $Z^m$의 왼쪽 위 $n \times n$ 자리는 $X^m$이고 마지막 행은 $0$이다. 따라서 $\exp(tZ)$의 왼쪽 위 자리는 $\exp(tX)$이고 마지막 행은 $0, \dots, 0, 1$이다. $\exp(tX)$는 가역이므로 $\exp(tZ)$는 아핀 군의 원소이고 $Z$는 아핀 군의 리 대수에 든다. 거꾸로 모든 $t$에서 $\exp(tZ)$가 아핀 군의 원소이면 마지막 행이 상수이므로 (가)에 의해 $Z$의 마지막 행은 $0$이고, $Z$는 위의 꼴이다.

유클리드 군은 아핀 군에 포함되므로 그 리 대수의 원소도 위의 꼴이고, 그런 $Z$가 유클리드 군의 리 대수에 드는 것은 정확히 모든 $t$에서 $\exp(tX) \in \operatorname{O}(n)$일 때이다. 고전적인 행렬군의 리 대수의 (3)에 의해 이것은 $X \in \mathfrak{so}(n)$이라는 것과 같다. $Z$를 $X$로 보내는 선형사상의 핵은 $\mathbb{R}^n$과 동형이므로, [[rank-nullity-theorem|차원 정리]]와 고전적인 행렬군의 리 대수의 (5)에 의해 차원은 $n^2 + n$과 $\frac{1}{2}n(n - 1) + n = \frac{1}{2}n(n + 1)$이다.

**(3)의 증명.** 오른쪽 행렬을 $\gamma(\theta)$로 쓰자. $\exp(i(\theta + \varphi)) = \exp(i\theta)\exp(i\varphi)$이므로 [[rotation-group|직교군과 회전군]]의 (4)의 (i)에 의해 $\gamma(\theta + \varphi) = \gamma(\theta)\gamma(\varphi)$이다. 성분이 $\theta$의 미분가능한 함수이므로 $\gamma$는 연속이고 [[one-parameter-subgroup|한 매개변수 부분군]]이다. $\cos'(0) = 0$이고 $\sin'(0) = 1$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)) $\gamma'(0) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이다. 한 매개변수 부분군의 (2)에 의해 $\gamma(\theta) = \exp(\theta\gamma'(0))$이다.

**(4)의 증명.** $\gamma(\theta) = \operatorname{Rot}(u, \theta)$라 하자. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (4)와 (5)의 (i)에 의해 $\gamma$의 값은 가역이고 $\gamma(\theta + \varphi) = \gamma(\theta)\gamma(\varphi)$이다. 정의식 $I_3 + (\sin\theta)K_u + (1 - \cos\theta)K_uK_u$에서 $\gamma$는 미분가능하고 $\gamma'(0) = \cos(0) K_u + \sin(0) K_uK_u = K_u$이다. 따라서 $\gamma$는 한 매개변수 부분군이고 $\gamma(\theta) = \exp(\theta K_u)$이다. $a \ne 0$이면 $u = \lVert a \rVert^{-1}a$, $\theta = \lVert a \rVert$로 두어 $K_a = \theta K_u$이고, $K_0 = O$이다.

**(5)의 증명.** [[unit-quaternions|단위 사원수와 SU(2)]]의 (5)에 의해 오른쪽을 $\varphi$의 함수로 본 $\gamma$는 연속인 군 준동형이다. $\gamma'(0) = -\sin(0)\mathbf{1} + \cos(0)\widehat{u} = \widehat{u}$이므로 $\gamma(\varphi) = \exp(\varphi\,\widehat{u})$이다.

**(6)의 증명.** (3)에 $\theta = 2\pi$를 넣으면 $\exp(X) = I_2$이다. 고전적인 행렬군의 리 대수의 (1)에 의해 $\operatorname{Lie}(G) = \{O\}$이고 $X \ne O$이다.

**(7)의 증명.** 유한집합인 부분군은 닫힌 행렬군이다([[closed-matrix-group|닫힌 행렬군]]의 (2)). $X \in \operatorname{Lie}(G)$라 하자. $G$가 유한집합이므로 $A \in G$이고 $A \ne I_n$이면 $\lVert A - I_n \rVert_F \ge \varepsilon$인 실수 $\varepsilon > 0$이 있다. $t$에서의 값이 $\exp(tX)$인 함수는 연속이므로 $\delta > 0$이 있어 $|t| < \delta$이면 $\lVert \exp(tX) - I_n \rVert_F < \varepsilon$이고, 따라서 $\exp(tX) = I_n = \exp(tO)$이다. 복소 행렬 지수의 법칙의 (7)에 의해 $X = O$이다.
:::

## 예시와 반례

:::example[하이젠베르크 군에서 두 지수를 곱하기]
$X = N(1, 0, 0)$, $Y = N(0, 0, 1)$이면 (1)의 식에서 $\exp(X)\exp(Y)$의 $(1, 3)$ 성분은 $1$이고 $\exp(Y)\exp(X)$의 $(1, 3)$ 성분은 $0$입니다. $\exp(X + Y)$의 $(1, 3)$ 성분은 두 값의 한가운데인 $\frac{1}{2}$입니다. $[X, Y] = N(0, 1, 0)$이므로 $\exp(X)\exp(Y) = \exp(X + Y + \frac{1}{2}[X, Y])$입니다. 이 군에서는 이 식이 오차 없이 성립합니다.
:::

:::example[평면의 회전과 평행이동을 섞은 움직임]
$n = 2$인 유클리드 군에서 $X = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $v = (1, 0)$으로 두고 $Z = \begin{pmatrix} X & v \\ 0 & 0 \end{pmatrix}$라 합시다. $p = (0, 1)$이면 $Xp + v = (-1, 0) + (1, 0) = 0$이므로 점 $p$는 $\exp(tZ)$가 정하는 움직임에서 제자리에 있습니다. 회전과 평행이동을 동시에 하는 이 움직임은 점 $p$를 중심으로 하는 회전입니다.
:::

:::counterexample[같은 회전을 주는 서로 다른 두 행렬]
단위벡터 $u$에 대하여 $\exp(2\pi K_u) = \operatorname{Rot}(u, 2\pi) = I_3 = \exp(O)$입니다. $K_u \ne O$이므로 $\exp$는 $\mathfrak{so}(3)$에서 단사가 아닙니다. (1)의 하이젠베르크 군에서는 단사입니다.
:::

:::counterexample[행렬의 원소마다 지수를 취한 것]
$\begin{pmatrix} 0 & -\theta \\ \theta & 0 \end{pmatrix}$의 성분마다 실수의 지수함수를 취하면 대각성분이 $1$이 됩니다. $\theta = \frac{\pi}{2}$일 때 (3)의 대각성분은 $0$이므로 두 행렬은 다릅니다. 행렬 지수는 성분마다 계산하는 것이 아닙니다.
:::

## 확인 질문

:::check[$\exp(K_a)$가 단위행렬인 $a \in \mathbb{R}^3$을 모두 구하라.]
$a = 0$이면 $\exp(K_0) = I_3$입니다. $a \ne 0$이면 $\exp(K_a)$는 각이 $\lVert a \rVert$인 회전이므로, 축과 각으로 정한 회전의 (5)의 (iii)에 의해 $\lVert a \rVert \in 2\pi\mathbb{Z}$일 때입니다. 따라서 $\lVert a \rVert$가 $0, 2\pi, 4\pi, \dots$ 가운데 하나인 $a$ 전체입니다.
:::

:::check[(6)의 $X$는 어떤 군의 리 대수에는 드는가?]
듭니다. $X^T = -X$이므로 $X \in \mathfrak{so}(2) = \operatorname{Lie}(\operatorname{SO}(2))$입니다. $X$가 리 대수에 드는지는 어느 군을 보느냐에 달려 있습니다.
:::
