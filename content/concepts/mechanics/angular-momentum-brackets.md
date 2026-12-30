---
title: 각운동량과 케플러 보존량의 푸아송 괄호
title_en: Poisson Brackets of Angular Momentum and the Kepler Integrals
aliases: [각운동량의 괄호, 라플라스–룽게–렌츠 벡터의 괄호, 케플러 문제의 숨은 대칭, angular momentum Poisson brackets, hidden symmetry of the Kepler problem]
kind: theorem
field: mechanics
msc: ["70H05", "70F05", "17B81"]
level: undergrad
summary: 각운동량의 성분끼리의 푸아송 괄호는 외적과 같은 관계를 만족하고, 각운동량과의 괄호가 0 인 함수는 회전해도 값이 변하지 않는 함수이다. 케플러 문제에서는 각운동량과 라플라스–룽게–렌츠 벡터의 괄호가 다시 이 둘과 에너지로 적히고, 에너지가 음수인 곳에서 서로 괄호가 0 인 회전 대수 두 개로 나뉜다.
requires: [poisson-bracket, first-integrals-and-hamiltonian-symmetry, hamiltonian-system-in-phase-space, laplace-runge-lenz-vector, cross-product, rotation-about-an-axis, su2-and-so3-lie-algebras, lie-algebra, open-set-in-metric-space, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, chain-rule-along-a-curve, derivative-and-monotonicity, standard-inner-product, norm-in-inner-product-space, square-root-exists, smooth-map-on-a-subset, derivative-along-solutions]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "6.2.4 소절, Example 6.12, 식 (6.46)–(6.49), pp.120–121; 문제 6.4, p.122; 부록의 문제 10.9 풀이, 식 (A.239)–(A.241), p.272"
    checked: original
    note: "출처는 각운동량의 성분과 자리, 운동량, 각운동량의 성분 사이의 괄호를 레비치비타 기호로 적어 문제로 내고, 중심력의 해밀토니안과의 괄호가 0 이라는 것과 각운동량이 회전을 만든다는 것을 성분 하나로 계산한다. 이 항목은 임의의 두 벡터와의 내적으로 적어 외적 하나로 나타낸다. 부록의 풀이는 자리의 성분과 라플라스–룽게–렌츠 벡터의 성분의 괄호를 계산하고, 이 항목의 (5)는 라플라스–룽게–렌츠 벡터의 성분끼리의 괄호를 계산한다."
  - ref: cannas-symplectic-geometry
    loc: "5.6절의 회전의 예, pp.74–75"
    checked: original
    note: "출처는 회전군이 자리와 운동량에 함께 작용할 때 반대칭행렬을 ℝ³ 의 벡터와 같게 보고, 그 작용의 벡터장과 모멘트 사상이 자리와 운동량의 외적임을 적는다. 그 벡터장은 (1)의 ⟨a, L⟩ 의 해밀턴 벡터장과 같은 식이고, (2)는 이 작용과 괄호의 관계이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.5절 The Kepler problem, 식 (8.88), (8.89), Theorem 8.12, p.248; 연습문제 8.13, p.242"
    checked: original
    note: "출처는 상대 운동의 각운동량의 세 성분 사이의 괄호를 적고, 세 성분은 서로 괄호가 0 이 아니지만 각운동량의 제곱과는 0 이라는 것에서 이체 문제의 제일적분의 묶음을 고른다. (3)과 반례 '각운동량의 세 성분은 서로 괄호가 0 이 아니다'가 다루는 내용이다. 연습문제 8.13은 중심력에서 각운동량이 보존됨을 보이라는 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^6$의 원소를 $q, p \in \mathbb{R}^3$으로 나누어 $(q, p)$로 쓴다. $\times$는 [[cross-product|외적]], $\{F, G\}$는 [[poisson-bracket|푸아송 괄호]], $X_F$는 [[hamiltonian-system-in-phase-space|해밀턴 벡터장]], $\operatorname{Rot}(u, s)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]이다.
$$
\mathbf{L}(q, p) = q \times p
$$
로 두고, $a \in \mathbb{R}^3$과 사상 $\mathbf{V} : \mathcal{D} \to \mathbb{R}^3$에 대하여 $(q, p)$에서의 값이 $\langle a, \mathbf{V}(q, p) \rangle$인 함수를 $\langle a, \mathbf{V} \rangle$로 쓴다. 첫 자리를 $q$, 둘째 자리를 $p$로 보내는 사상도 $q$, $p$로 쓴다. $\mathbb{R}^6$의 [[open-set-in-metric-space|열린집합]] $\mathcal{D}$가 단위벡터 $u \in \mathbb{R}^3$에 대하여 "모든 $(q, p) \in \mathcal{D}$와 실수 $s$에서 $(\operatorname{Rot}(u, s)q, \operatorname{Rot}(u, s)p) \in \mathcal{D}$"이면 $\mathcal{D}$가 $u$ 둘레의 회전에 닫혀 있다고 한다. 다음이 성립한다. $a, b \in \mathbb{R}^3$이다.

1. (각운동량과의 괄호) $\mathcal{D}$가 $\mathbb{R}^6$의 열린집합이고 $F : \mathcal{D} \to \mathbb{R}$가 [[k-times-continuously-differentiable|연속미분가능]]하면
   $$
   \begin{aligned}
   \{\langle a, \mathbf{L} \rangle, F\} &= -\langle F_q, a \times q \rangle \\
   &\quad - \langle F_p, a \times p \rangle
   \end{aligned}
   $$
   이다. $X_{\langle a, \mathbf{L} \rangle}(q, p) = (a \times q, a \times p)$이다. 특히 $\mathbb{R}^6$에서
   $$
   \begin{aligned}
   \{\langle a, \mathbf{L} \rangle, \langle b, q \rangle\} &= \langle a \times b, q \rangle, \\
   \{\langle a, \mathbf{L} \rangle, \langle b, p \rangle\} &= \langle a \times b, p \rangle, \\
   \{\langle a, \mathbf{L} \rangle, \langle b, \mathbf{L} \rangle\} &= \langle a \times b, \mathbf{L} \rangle
   \end{aligned}
   $$
   이다. 성분으로 쓰면 $\{L_1, L_2\} = L_3$, $\{L_2, L_3\} = L_1$, $\{L_3, L_1\} = L_2$이다.
2. (회전과 괄호) $u$가 단위벡터이고 $\mathcal{D}$가 $u$ 둘레의 회전에 닫혀 있으며 $F : \mathcal{D} \to \mathbb{R}$가 연속미분가능하다고 하자. $\{\langle u, \mathbf{L} \rangle, F\} = 0$인 것은 정확히 모든 $(q, p) \in \mathcal{D}$와 실수 $s$에서
   $$
   \begin{aligned}
   &F(\operatorname{Rot}(u, s)q, \operatorname{Rot}(u, s)p) \\
   &\quad = F(q, p)
   \end{aligned}
   $$
   일 때이다.
3. (중심력) $J$가 $(0, \infty)$에 포함된 열린집합이고 $U : J \to \mathbb{R}$가 두 번 연속미분가능하며 $m$이 양수라 하자. $\lVert q \rVert \in J$인 $(q, p)$ 전체의 집합에서 $H(q, p) = \tfrac{1}{2m}\lVert p \rVert^2 + U(\lVert q \rVert)$라 하면
   $$
   \begin{gathered}
   \{\langle a, \mathbf{L} \rangle, H\} = 0, \\
   \{\lVert \mathbf{L} \rVert^2, H\} = 0, \\
   \{\langle a, \mathbf{L} \rangle, \lVert \mathbf{L} \rVert^2\} = 0
   \end{gathered}
   $$
   이다. 셋째 식은 $\mathbb{R}^6$ 전체에서 성립한다.
4. (두 성분이면 충분하다) $\mathcal{D}$가 $\mathbb{R}^6$의 열린집합이고 $H : \mathcal{D} \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $\langle a, \mathbf{L} \rangle$과 $\langle b, \mathbf{L} \rangle$이 $x' = X_H(x)$의 제일적분이면 $\langle a \times b, \mathbf{L} \rangle$도 그렇다. 특히 $L_1$과 $L_2$가 제일적분이면 $L_3$도 제일적분이다.
5. (케플러 문제) $k$가 양수이고 $\mathcal{D} = \{(q, p) \in \mathbb{R}^6 : q \ne 0\}$이며, $E$와
   $$
   \mathbf{A}(q, p) = p \times (q \times p) - \frac{k}{\lVert q \rVert}q
   $$
   가 [[laplace-runge-lenz-vector|케플러 문제]]의 에너지와 라플라스–룽게–렌츠 벡터라 하자(질량은 $1$이고, 그 항목의 $a$, $b$가 여기의 $q$, $p$이다). $\mathcal{D}$에서
   $$
   \begin{aligned}
   &\{\langle a, \mathbf{L} \rangle, E\} = 0, \\
   &\{\langle a, \mathbf{A} \rangle, E\} = 0, \\
   &\{\langle a, \mathbf{L} \rangle, \langle b, \mathbf{A} \rangle\} \\
   &\quad = \langle a \times b, \mathbf{A} \rangle, \\
   &\{\langle a, \mathbf{A} \rangle, \langle b, \mathbf{A} \rangle\} \\
   &\quad = -2E\langle a \times b, \mathbf{L} \rangle
   \end{aligned}
   $$
   이다.
6. (에너지가 음수인 곳) (5)의 설정에서 $\mathcal{D}_- = \{(q, p) \in \mathcal{D} : E(q, p) < 0\}$은 열린집합이다. 그 위에서 $\mathbf{B} = \mathbf{A}/\sqrt{-2E}$, $\mathbf{S} = \tfrac{1}{2}(\mathbf{L} + \mathbf{B})$, $\mathbf{T} = \tfrac{1}{2}(\mathbf{L} - \mathbf{B})$라 하면
   $$
   \begin{aligned}
   \{\langle a, \mathbf{S} \rangle, \langle b, \mathbf{S} \rangle\} &= \langle a \times b, \mathbf{S} \rangle, \\
   \{\langle a, \mathbf{T} \rangle, \langle b, \mathbf{T} \rangle\} &= \langle a \times b, \mathbf{T} \rangle, \\
   \{\langle a, \mathbf{S} \rangle, \langle b, \mathbf{T} \rangle\} &= 0
   \end{aligned}
   $$
   이고 $\lVert \mathbf{S} \rVert^2 = \lVert \mathbf{T} \rVert^2 = -k^2/(8E)$이다. 따라서 [[su2-and-so3-lie-algebras|𝔰𝔬(3)]]의 원소 $K_a$에 $\langle a, \mathbf{S} \rangle$를 짝지으면 $\mathfrak{so}(3)$에서 푸아송 괄호의 (7)의 리 대수 $C^\infty(\mathcal{D}_-)$로 가는 [[lie-algebra|리 대수 준동형]]이고, $\mathbf{T}$로도 그렇다.
:::

:::english
Write points of $\mathbb{R}^6$ as $(q, p)$ with $q, p \in \mathbb{R}^3$, and let $\mathbf{L}(q, p) = q \times p$. For $a \in \mathbb{R}^3$ and a map $\mathbf{V}$ into $\mathbb{R}^3$, $\langle a, \mathbf{V}\rangle$ denotes the function with value $\langle a, \mathbf{V}(q, p)\rangle$. (1) For continuously differentiable $F$ on an open $\mathcal{D} \subseteq \mathbb{R}^6$, $\{\langle a, \mathbf{L}\rangle, F\} = -\langle F_q, a \times q\rangle - \langle F_p, a \times p\rangle$, and $X_{\langle a, \mathbf{L}\rangle}(q, p) = (a \times q, a \times p)$. In particular the brackets of $\langle a, \mathbf{L}\rangle$ with $\langle b, q\rangle$, $\langle b, p\rangle$, $\langle b, \mathbf{L}\rangle$ are $\langle a \times b, q\rangle$, $\langle a \times b, p\rangle$, $\langle a \times b, \mathbf{L}\rangle$; in components $\{L_1, L_2\} = L_3$ and cyclically. (2) Let $u$ be a unit vector and let $\mathcal{D}$ be closed under $(q, p) \to (\operatorname{Rot}(u, s)q, \operatorname{Rot}(u, s)p)$ for all $s$. Then $\{\langle u, \mathbf{L}\rangle, F\} = 0$ exactly when $F$ is unchanged by all these rotations. (3) For a central force Hamiltonian $H = \lVert p\rVert^2/(2m) + U(\lVert q\rVert)$, with $U$ twice continuously differentiable on an open subset $J$ of $(0, \infty)$, the functions $\langle a, \mathbf{L}\rangle$, $\lVert\mathbf{L}\rVert^2$, $H$ have pairwise zero brackets; the bracket of the first two vanishes on all of $\mathbb{R}^6$. (4) If $\langle a, \mathbf{L}\rangle$ and $\langle b, \mathbf{L}\rangle$ are first integrals of $x' = X_H(x)$, so is $\langle a \times b, \mathbf{L}\rangle$; in particular $L_3$ is a first integral if $L_1$ and $L_2$ are. (5) For the Kepler problem ($q \ne 0$, mass $1$) with energy $E$ and Laplace–Runge–Lenz vector $\mathbf{A}$, the functions $\langle a, \mathbf{L}\rangle$ and $\langle a, \mathbf{A}\rangle$ have zero bracket with $E$, $\{\langle a, \mathbf{L}\rangle, \langle b, \mathbf{A}\rangle\} = \langle a \times b, \mathbf{A}\rangle$, and $\{\langle a, \mathbf{A}\rangle, \langle b, \mathbf{A}\rangle\} = -2E\langle a \times b, \mathbf{L}\rangle$. (6) On the open set where $E < 0$ put $\mathbf{B} = \mathbf{A}/\sqrt{-2E}$, $\mathbf{S} = \tfrac{1}{2}(\mathbf{L} + \mathbf{B})$, $\mathbf{T} = \tfrac{1}{2}(\mathbf{L} - \mathbf{B})$. Then $\mathbf{S}$ and $\mathbf{T}$ each satisfy the relations of $\mathbf{L}$, their mutual brackets vanish, and $\lVert\mathbf{S}\rVert^2 = \lVert\mathbf{T}\rVert^2 = -k^2/(8E)$. Hence $K_a \to \langle a, \mathbf{S}\rangle$ and $K_a \to \langle a, \mathbf{T}\rangle$ are Lie algebra homomorphisms from $\mathfrak{so}(3)$ to the smooth functions on that set.
:::

## 직관

$\langle u, \mathbf{L} \rangle$을 해밀토니안으로 삼은 방정식은 $q' = u \times q$, $p' = u \times p$입니다. 자리와 운동량이 $u$ 둘레로 함께 도는 운동입니다. 그래서 어떤 함수와 $\langle u, \mathbf{L} \rangle$의 괄호는 그 함수를 돌렸을 때 값이 변하는 빠르기이고, 괄호가 $0$인 것은 돌려도 값이 그대로인 것입니다.

$\langle b, q \rangle$처럼 벡터와 내적한 함수를 돌리면 벡터 $b$를 반대로 돌린 것과 같습니다. 그 빠르기가 외적 $a \times b$로 나타나고, $q$와 $p$와 $\mathbf{L}$이 모두 같은 규칙을 따릅니다. $\mathbf{A}$도 $q$와 $p$에서 회전과 어울리는 연산만으로 만든 벡터이므로 $\mathbf{L}$과의 괄호는 계산하기 전에 짐작할 수 있습니다.

$\mathbf{A}$의 성분끼리의 괄호는 그렇지 않습니다. 회전만으로는 알 수 없고 계산해야 합니다. 결과에 에너지가 들어 있어서, 에너지의 부호에 따라 모습이 달라집니다. 에너지가 음수이면 $\mathbf{A}$의 길이를 다시 정해서 $\mathbf{L}$과 똑같은 규칙을 따르는 벡터 두 개 $\mathbf{S}$, $\mathbf{T}$를 얻습니다. 눈에 보이는 회전 대칭 말고 회전 대칭 하나가 더 있는 셈입니다.

## 증명

:::idea
(1)은 $\langle a, q \times p \rangle$의 두 그래디언트가 $p \times a$와 $a \times q$라는 것이고, (2)는 $u$ 둘레의 회전이 $\langle u, \mathbf{L} \rangle$의 해밀턴 방정식의 해라는 것이다. (5)는 $\langle a, \mathbf{A} \rangle$를 $w\langle a, q \rangle - d\langle a, p \rangle$로 쓰고 곱의 규칙으로 편다. $w$와 $d$는 회전해도 변하지 않는 함수이다.
:::

:::hint
$\langle a, q \times p \rangle = \langle q, p \times a \rangle = \langle p, a \times q \rangle$이다.
:::

:::hint
(5)에서 $w = \lVert p \rVert^2 - k/\lVert q \rVert$, $d = \langle q, p \rangle$로 두고 $\{w, \langle b, q \rangle\}$, $\{w, \langle b, p \rangle\}$, $\{w, d\}$를 먼저 구한다.
:::

:::proof
**(1)** 외적의 (2)에 의해 $\langle a, q \times p \rangle = \langle p \times a, q \rangle = \langle a \times q, p \rangle$이므로 $\langle a, \mathbf{L} \rangle$의 $q$에 대한 그래디언트는 $p \times a$, $p$에 대한 그래디언트는 $a \times q$이다. 따라서 $X_{\langle a, \mathbf{L} \rangle} = (a \times q, a \times p)$이고
$$
\begin{aligned}
&\{\langle a, \mathbf{L} \rangle, F\} \\
&\quad = \langle p \times a, F_p \rangle - \langle a \times q, F_q \rangle
\end{aligned}
$$
이다. $F = \langle b, q \rangle$이면 $F_q = b$, $F_p = 0$이고 $-\langle b, a \times q \rangle = -\langle b \times a, q \rangle = \langle a \times b, q \rangle$이다. $\langle b, p \rangle$도 같다. $F = \langle b, \mathbf{L} \rangle$이면 $F_q = p \times b$, $F_p = b \times q$이다. [[lie-algebra|리 대수]]의 (4)의 (i)과 외적의 (2)에 의해
$$
\begin{aligned}
&\langle p \times b, a \times q \rangle \\
&\quad = \langle p, b \times (a \times q) \rangle \\
&\quad = \langle b, q \rangle\langle p, a \rangle - \langle b, a \rangle\langle p, q \rangle
\end{aligned}
$$
이고, 같은 식에서 $\langle b \times q, a \times p \rangle = \langle b, a \rangle\langle q, p \rangle - \langle b, p \rangle\langle q, a \rangle$이다. 둘을 더해 부호를 바꾸면
$$
\begin{aligned}
&\{\langle a, \mathbf{L} \rangle, \langle b, \mathbf{L} \rangle\} \\
&\quad = \langle a, q \rangle\langle b, p \rangle - \langle b, q \rangle\langle a, p \rangle \\
&\quad = \langle a \times b, q \times p \rangle \qquad (\ast)
\end{aligned}
$$
이다. 마지막 등식은 첫 등식에서 쓴 $\langle x \times y, z \times t \rangle = \langle x, z \rangle\langle y, t \rangle - \langle x, t \rangle\langle y, z \rangle$이다. 성분의 식은 외적의 (8)에서 나온다.

**(2)** $(q, p) \in \mathcal{D}$이고 $x(s) = (\operatorname{Rot}(u, s)q, \operatorname{Rot}(u, s)p)$라 하자. 축과 각으로 정한 회전의 (2)의 식을 $s$로 미분하면
$$
\begin{aligned}
&\bigl(\operatorname{Rot}(u, s)q\bigr)' \\
&\; = -(\sin s)q + (\cos s)(u \times q) \\
&\qquad + (\sin s)\langle u, q \rangle u \\
&\; = u \times \operatorname{Rot}(u, s)q
\end{aligned}
$$
이다. 마지막 등식은 $u \times (u \times q) = \langle u, q \rangle u - q$와 $u \times u = 0$에서 나온다. $p$도 같으므로 $x' = X_{\langle u, \mathbf{L} \rangle}(x)$이고, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)와 (1)에 의해
$$
(F \circ x)'(s) = -\{\langle u, \mathbf{L} \rangle, F\}(x(s))
$$
이다. 괄호가 $0$이면 $F \circ x$는 상수함수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)) $x(0) = (q, p)$이다. 거꾸로 $F \circ x$가 상수함수이면 $s = 0$에서 $\{\langle u, \mathbf{L} \rangle, F\}(q, p) = 0$이고, $(q, p)$는 임의이다.

**(3)** $H$는 두 번 연속미분가능하고 그 정의역은 모든 단위벡터 둘레의 회전에 닫혀 있다. $\operatorname{Rot}(u, s)$는 직교행렬이므로(회전의 (4)) $\lVert q \rVert$와 $\lVert p \rVert$는 회전해도 변하지 않고, (2)에 의해 $\{\langle u, \mathbf{L} \rangle, H\} = 0$이다. $a = \lVert a \rVert u$인 단위벡터 $u$가 있으므로 모든 $a$에서 첫 식이 성립한다. $\lVert \mathbf{L} \rVert^2 = L_1^2 + L_2^2 + L_3^2$이므로 곱의 규칙에 의해 둘째 식이 나온다. 외적의 (6)에 의해 $\operatorname{Rot}(u, s)q \times \operatorname{Rot}(u, s)p = \operatorname{Rot}(u, s)(q \times p)$이므로 $\lVert \mathbf{L} \rVert^2$도 회전해도 변하지 않고, (2)에 의해 셋째 식이 나온다.

**(4)** $\langle a, \mathbf{L} \rangle$, $\langle b, \mathbf{L} \rangle$은 다항식이므로 두 번 연속미분가능하다. [[first-integrals-and-hamiltonian-symmetry|제일적분과 해밀토니안의 대칭]]의 (2)와 (1)을 쓰면 된다. $e_1 \times e_2 = e_3$이다.

**(5)** $r = \lVert q \rVert$, $w = \lVert p \rVert^2 - k/r$, $d = \langle q, p \rangle$라 하고, $c \in \mathbb{R}^3$에 대하여 $q_c = \langle c, q \rangle$, $p_c = \langle c, p \rangle$로 줄여 쓴다. $p \times (q \times p) = \lVert p \rVert^2q - \langle p, q \rangle p$이므로
$$
\langle a, \mathbf{A} \rangle = wq_a - dp_a
$$
이다. $E = \tfrac{1}{2}\lVert p \rVert^2 - k/r$는 $m = 1$, $U(r) = -k/r$인 (3)의 $H$이므로 첫 식이 성립한다. $E$의 해밀턴 방정식은 $q' = p$, $p' = -kr^{-3}q$이므로 그 해마다 $q$는 케플러 문제의 해이고 $q' = p$이다. 라플라스–룽게–렌츠 벡터의 (1)에 의해 $\langle a, \mathbf{A} \rangle$는 해를 따라 일정하므로 제일적분이고, $\{\langle a, \mathbf{A} \rangle, E\} = 0$이다.

$w$와 $d$는 모든 회전에서 변하지 않으므로 (2)에 의해 $\langle a, \mathbf{L} \rangle$과의 괄호가 $0$이다. 곱의 규칙과 (1)에 의해
$$
\begin{aligned}
&\{\langle a, \mathbf{L} \rangle, wq_b - dp_b\} \\
&\quad = wq_{a \times b} - dp_{a \times b} \\
&\quad = \langle a \times b, \mathbf{A} \rangle
\end{aligned}
$$
이다.

마지막 식을 보이자. $w_q = kr^{-3}q$, $w_p = 2p$, $d_q = p$, $d_p = q$이므로 괄호의 정의에서
$$
\begin{gathered}
\{q_a, p_b\} = \langle a, b \rangle, \\
\{w, q_b\} = -2p_b, \quad \{w, p_b\} = kr^{-3}q_b, \\
\{d, q_b\} = -q_b, \quad \{d, p_b\} = p_b, \\
\{w, d\} = kr^{-1} - 2\lVert p \rVert^2
\end{gathered}
$$
이고 $\{q_a, q_b\} = \{p_a, p_b\} = 0$이다. $\delta = q_ap_b - q_bp_a$로 두자. 곱의 규칙을 되풀이해 쓰면
$$
\begin{aligned}
&\{wq_a, wq_b\} \\
&\; = wq_b\{q_a, w\} + wq_a\{w, q_b\} \\
&\; = 2w(p_aq_b - q_ap_b) = -2w\delta, \\
&\{dp_a, dp_b\} \\
&\; = dp_b\{p_a, d\} + dp_a\{d, p_b\} = 0
\end{aligned}
$$
이고
$$
\begin{aligned}
&\{wq_a, dp_b\} \\
&\; = wd\langle a, b \rangle + wq_ap_b \\
&\qquad + \{w, d\}q_ap_b + kdr^{-3}q_aq_b
\end{aligned}
$$
이다. 마지막 식의 둘째 항은 $wp_b\{q_a, d\}$에서 왔다. $\{dp_a, wq_b\} = -\{wq_b, dp_a\}$이므로 이 식에서 $a$와 $b$를 바꾸어 빼면 대칭인 두 항이 지워지고
$$
\begin{aligned}
&\{wq_a, dp_b\} + \{dp_a, wq_b\} \\
&\quad = (w + \{w, d\})\delta = -\lVert p \rVert^2\delta
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\{wq_a - dp_a, wq_b - dp_b\} \\
&\quad = -2w\delta + \lVert p \rVert^2\delta \\
&\quad = \bigl(-\lVert p \rVert^2 + 2kr^{-1}\bigr)\delta = -2E\delta
\end{aligned}
$$
이고, ($\ast$)에 의해 $\delta = \langle a \times b, \mathbf{L} \rangle$이다.

**(6)** $E$는 연속이므로 $\mathcal{D}_-$는 열린집합이고, [[smooth-map-on-a-subset|매끄러운 사상]]의 (4)와 (8)에 의해 그 위에서 $\mathbf{B}$, $\mathbf{S}$, $\mathbf{T}$의 성분은 매끄럽다. $\{\cdot, E\}$가 $\langle a, \mathbf{L} \rangle$과 $\langle a, \mathbf{A} \rangle$에서 $0$이므로 푸아송 괄호의 (2)의 마지막 식에 의해 $1/\sqrt{-2E}$과의 괄호도 $0$이다. 곱의 규칙과 (5)에 의해
$$
\begin{aligned}
\{\langle a, \mathbf{L} \rangle, \langle b, \mathbf{B} \rangle\} &= \langle a \times b, \mathbf{B} \rangle, \\
\{\langle a, \mathbf{B} \rangle, \langle b, \mathbf{B} \rangle\} &= \langle a \times b, \mathbf{L} \rangle
\end{aligned}
$$
이다. 첫 식에서 $a$와 $b$를 바꾸면 $\{\langle a, \mathbf{B} \rangle, \langle b, \mathbf{L} \rangle\} = -\langle b \times a, \mathbf{B} \rangle = \langle a \times b, \mathbf{B} \rangle$이다. $\sigma$, $\tau$가 $1$이거나 $-1$일 때 쌍선형에 의해
$$
\begin{aligned}
&\{\langle a, \mathbf{L} + \sigma\mathbf{B} \rangle, \langle b, \mathbf{L} + \tau\mathbf{B} \rangle\} \\
&\quad = (1 + \sigma\tau)\langle a \times b, \mathbf{L} \rangle \\
&\qquad + (\sigma + \tau)\langle a \times b, \mathbf{B} \rangle
\end{aligned}
$$
이다. $\tfrac{1}{4}$을 곱하면 $\sigma = \tau$일 때 앞의 두 식, $\sigma = -\tau$일 때 셋째 식이다. 라플라스–룽게–렌츠 벡터의 (2), (3)에 의해 $\langle \mathbf{L}, \mathbf{B} \rangle = 0$이고
$$
\begin{aligned}
\lVert \mathbf{B} \rVert^2 &= \frac{k^2 + 2E\lVert \mathbf{L} \rVert^2}{-2E} \\
&= -\frac{k^2}{2E} - \lVert \mathbf{L} \rVert^2
\end{aligned}
$$
이므로 $\lVert \mathbf{S} \rVert^2 = \lVert \mathbf{T} \rVert^2 = \tfrac{1}{4}(\lVert \mathbf{L} \rVert^2 + \lVert \mathbf{B} \rVert^2) = -k^2/(8E)$이다. 𝔰𝔬(3) 항목의 (2)에 의해 $K_a$에 $a$를 짝짓는 사상은 전단사인 선형사상이고 $[K_a, K_b] = K_{a \times b}$이므로 마지막 문장이 나온다. $\square$
:::

## 예시와 반례

:::example[등방 진동자]
$m = \omega = 1$인 $H = \tfrac{1}{2}(\lVert p \rVert^2 + \lVert q \rVert^2)$은 $\mathbb{R}^6$ 전체에서 회전해도 변하지 않으므로 (2)에 의해 모든 $\langle a, \mathbf{L} \rangle$과의 괄호가 $0$입니다. (3)은 $\lVert q \rVert > 0$인 곳만 다루지만, (2)를 바로 쓰면 원점도 문제가 되지 않습니다.
:::

:::example[한 축 둘레로만 대칭인 퍼텐셜]
$H = \tfrac{1}{2}\lVert p \rVert^2 + q_3$은 $e_3$ 둘레의 회전에서 변하지 않으므로 $L_3$은 제일적분입니다. $\{L_1, H\} = \{L_1, q_3\} = -q_2$이므로 $L_1$은 제일적분이 아닙니다. (4)에 의해 이런 $H$에서는 $L_1$과 $L_2$가 함께 제일적분일 수 없습니다.
:::

:::counterexample[각운동량의 세 성분은 서로 괄호가 0 이 아니다]
중심력에서 $L_1$, $L_2$, $L_3$은 모두 제일적분이지만 $\{L_1, L_2\} = L_3$은 $0$이 아닌 함수입니다. 서로 괄호가 $0$인 제일적분을 셋 고르려면 $H$, $\lVert \mathbf{L} \rVert^2$, $L_3$처럼 잡아야 합니다. (3)이 그 셋의 괄호가 $0$이라는 것입니다.
:::

:::example[원 궤도]
케플러 문제에서 $\mathbf{A} = 0$인 점을 생각합시다. (6)에 의해 그 점에서 $\mathbf{S} = \mathbf{T} = \tfrac{1}{2}\mathbf{L}$이고 $\lVert \mathbf{L} \rVert^2 = -k^2/(2E)$입니다. 예컨대 $k = 1$이고 $q = (1, 0, 0)$, $p = (0, 1, 0)$이면 $E = -\tfrac{1}{2}$, $\mathbf{L} = (0, 0, 1)$, $\mathbf{A} = 0$입니다. 이런 점에서도 $\mathbf{A}$의 성분끼리의 괄호는 $-2E\langle a \times b, \mathbf{L} \rangle$로, $0$이 아닐 수 있습니다. 괄호는 함수의 값이 아니라 그래디언트로 정해지기 때문입니다.
:::

## 확인 질문

:::check[에너지가 0 인 곳에서 A 의 성분끼리의 괄호는 얼마인가?]
(5)에 $E = 0$을 넣으면 $0$입니다. 다만 $E = 0$인 점의 집합은 열린집합이 아니므로, 이것은 그 점들에서 괄호의 값이 $0$이라는 말이고 어떤 열린집합에서 $\mathbf{A}$의 성분들의 괄호가 $0$인 함수라는 말은 아닙니다.
:::

:::check[L₁ 과 L₂ 의 값을 둘 다 고정하고 L₃ 의 해밀턴 방정식을 따라 움직일 수 있는가?]
$L_1 = L_2 = 0$일 때만 그렇습니다. $L_3$의 해밀턴 방정식의 해를 따라 $L_1$의 변화율은 $\{L_1, L_3\} = -L_2$이고 $L_2$의 변화율은 $\{L_2, L_3\} = L_1$입니다. $e_3$ 둘레로 돌면 $\mathbf{L}$도 함께 돌기 때문입니다.
:::
