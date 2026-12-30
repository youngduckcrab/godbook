---
title: 뉴턴 방정식과 상태공간
title_en: Newton's Equation of Motion and Phase Space
aliases: [뉴턴의 운동방정식, 운동방정식, 질점계, 상태공간, 질량 행렬, Newton's equation of motion, equation of motion, system of point masses, phase space, mass matrix]
kind: definition
field: mechanics
msc: ["70F10", "34A12"]
level: undergrad
summary: 힘이 자리와 속도의 연속미분가능한 함수일 때 질량 행렬과 가속도의 곱이 힘과 같다는 2계 방정식을 정의한다. 이 방정식은 자리와 속도를 이어 붙인 상태의 1계 방정식과 같고, 처음 자리와 처음 속도가 운동을 하나로 정한다. 운동이 유한한 시각에 끝나려면 상태가 모든 콤팩트 집합을 벗어나야 한다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, curves-and-mean-value-inequality, open-set-in-metric-space, positive-definite-matrix, continuously-differentiable-map, equilibrium-and-stability, compact-space, maximal-solution, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, closed-interval-is-compact, max-metric-and-product-topology, product-of-compact-spaces, maximal-solution-leaves-compact-sets, heine-borel-in-rn, finite-sum-of-reals, linear-independence, cross-product]
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.1.2 소절, 식 (1.5), (1.6) (p.24); 1.2.1 소절, 식 (1.12), (1.13)과 그 라그랑주 방정식 (p.26); 1.2.2 소절, 여러 질점의 라그랑지언 (1.25)와 운동방정식 (p.30)"
    checked: original
    note: "출처는 라그랑지언에서 출발해 라그랑주 방정식으로 질점 하나의 운동방정식과 여러 질점의 운동방정식을 얻는다. 이 항목은 라그랑지언 없이 운동방정식을 정의로 두고, 힘이 퍼텐셜에서 나오지 않거나 속도에 따라 달라지는 경우를 함께 다룬다. (1)–(4)는 상미분방정식의 존재와 유일성, 최대 해에 관한 이 사이트의 정리를 이 방정식에 옮긴 것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.1절 Newton's equations, 식 (1.5)–(1.9) (p.4)"
    checked: original
    note: "출처는 자리에만 따라 달라지는 힘을 받는 질점 하나의 운동방정식 (1.5)를 적고, 속도를 변수로 더해 1계 방정식 (1.6)으로 바꾼다. (1)은 이것을 질량 행렬이 있고 힘이 속도에 따라 달라져도 되는 경우로 적은 것이다. 예시 '고른 힘과 포물선'의 해의 식은 출처가 떨어지는 돌에 대해 얻는 (1.9)와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모 두 곳과 각속도의 이름, 설명 글의 일반 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$은 자연수이고 $\mathbb{R}^N$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $a \in \mathbb{R}^N$과 $b \in \mathbb{R}^N$을 이어 붙인 벡터 $a \frown b \in \mathbb{R}^{2N}$은 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 것이다. 곡선과 그 미분가능, 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 곡선 $y : I \to \mathbb{R}^N$이 **두 번 미분가능하다**는 것은 정확히 $y$가 미분가능하고 도함수 $y'$도 미분가능할 때이고, 이때 $y'' = (y')'$으로 쓴다.

**상태공간.** $Q$가 $\mathbb{R}^N$의 [[open-set-in-metric-space|열린집합]]일 때
$$
\begin{aligned}
Q \frown \mathbb{R}^N = \{&a \frown b : \\
&a \in Q,\ b \in \mathbb{R}^N\}
\end{aligned}
$$
을 $Q$의 **상태공간**(phase space)이라 한다. $a$를 **자리**, $b$를 **속도**라 부르고, 상태공간 위의 사상 $F$의 $a \frown b$에서의 값을 $F(a, b)$로도 쓴다. $Q = \emptyset$이어도 되고, 그러면 상태공간도 공집합이다.

**뉴턴 방정식.** $\mathsf{M}$은 $N \times N$ [[positive-definite-matrix|양의 정부호]] 대칭행렬이고, $F : Q \frown \mathbb{R}^N \to \mathbb{R}^N$은 [[continuously-differentiable-map|연속미분가능한 사상]]이다. 방정식
$$
\mathsf{M}y'' = F(y, y')
$$
을 $\mathsf{M}$을 **질량 행렬**(mass matrix), $F$를 **힘**(force)으로 하는 **뉴턴 방정식**(Newton's equation of motion)이라 한다. 구간 $I$ 위의 **해**란 두 번 미분가능하고 모든 $t \in I$에서 $y(t) \in Q$, $\mathsf{M}y''(t) = F(y(t), y'(t))$인 곡선 $y : I \to \mathbb{R}^N$이다. 해를 **운동**이라고도 부른다. $t_0$이 실수이고 $a \in Q$, $b \in \mathbb{R}^N$일 때, $t_0 \in I$이고 $y(t_0) = a$, $y'(t_0) = b$인 해를 $t_0$에서의 **처음 상태가 $a \frown b$인 해**라 한다.

**질점계.** $n$이 자연수이고 $m_1, \dots, m_n$이 양수라 하자. $a \in \mathbb{R}^{3n}$과 $i \in \{1, \dots, n\}$에 대하여, $k \in \{1, 2, 3\}$에서의 값이 $a$의 $3(i - 1) + k$에서의 값인 $\mathbb{R}^3$의 원소를 $a$의 **$i$번째 자리**라 하고 $a_i$로 쓴다. 이때 $a = a_1 \frown \cdots \frown a_n$으로 쓴다. $3(i - 1) + k$번째 대각성분이 $m_i$인 $3n \times 3n$ 대각행렬을 $\mathsf{M}_m$이라 하자. $N = 3n$, $\mathsf{M} = \mathsf{M}_m$인 뉴턴 방정식을 **질량**이 $m_1, \dots, m_n$인 **질점계**(system of point masses)의 운동방정식이라 하고, $y_i$를 $i$번째 **질점**(point mass)의 자리, $F_i$를 $i$번째 질점에 작용하는 힘이라 한다. 질점계를 말할 때 $a_i$, $y_i$, $F_i$는 실수인 성분이 아니라 $\mathbb{R}^3$의 원소이다.

다음이 성립한다.

1. (1계 방정식과 같다) $Q \frown \mathbb{R}^N$은 $\mathbb{R}^{2N}$의 열린집합이고, $f(a \frown b) = b \frown \mathsf{M}^{-1}F(a, b)$로 정한 $f : Q \frown \mathbb{R}^N \to \mathbb{R}^{2N}$은 연속미분가능하다. 따라서 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 구간 $I$ 위의 곡선에 대하여 다음이 성립한다.
   - (i) $y$가 뉴턴 방정식의 해이면 $y \frown y'$은 $x' = f(x)$의 해이다.
   - (ii) $x$가 $x' = f(x)$의 해이고 $x = y \frown v$이면($y$, $v$는 $\mathbb{R}^N$의 곡선), $v = y'$이고 $y$는 뉴턴 방정식의 해이다.
   - (iii) 해 $y$의 $y''$은 연속이다.
2. (처음 상태가 운동을 정한다) $t_0$이 실수이고 $a \in Q$, $b \in \mathbb{R}^N$이라 하자. $t_0$에서의 처음 상태가 $a \frown b$인 해 $y : J \to \mathbb{R}^N$으로서, 처음 상태가 같은 구간 $I'$ 위의 모든 해 $z$에 대하여 $I' \subseteq J$이고 $z = y|_{I'}$인 것이 정확히 하나 있다. 이 $y$를 **최대 해**라 한다. $J$는 최댓값도 최솟값도 갖지 않는 구간이다. $s$가 실수이면 $\{t + s : t \in J\}$ 위에서 $t$에서의 값이 $y(t - s)$인 곡선은 $t_0 + s$에서의 처음 상태가 $a \frown b$인 최대 해이다.
3. (끝이 있는 운동) $y : J \to \mathbb{R}^N$이 최대 해이고 $K$가 $Q \frown \mathbb{R}^N$의 [[compact-space|콤팩트 부분집합]]이라 하자. $J$가 위로 유계이면 $t_1 \in J$가 있어 $t_1 < t$인 모든 $t \in J$에서 $y(t) \frown y'(t) \notin K$이다. $J$가 아래로 유계이면 $t_1 \in J$가 있어 $t < t_1$인 모든 $t \in J$에서 $y(t) \frown y'(t) \notin K$이다.
4. (모든 시각까지 있을 조건) $y : J \to \mathbb{R}^N$이 최대 해이고 $t_1 \in J$이며 $R$가 실수라 하자. $t_1 \le t$인 모든 $t \in J$에서 $\lVert y'(t) \rVert \le R$이고, 다음 둘 가운데 하나가 성립하면 $J$는 위로 유계가 아니다.
   - (i) $Q$의 콤팩트 부분집합 $K_0$이 있어 $t_1 \le t$인 모든 $t \in J$에서 $y(t) \in K_0$이다.
   - (ii) $Q = \mathbb{R}^N$이다.

   "$t_1 \le t$"를 모두 "$t \le t_1$"로 바꾼 조건이 성립하면 $J$는 아래로 유계가 아니다.
5. (질점마다 쓰기) 질점계에서 $\mathsf{M}_m$은 양의 정부호이고, 모든 $a$, $b \in \mathbb{R}^{3n}$에서
   $$
   \begin{aligned}
   \langle a, b \rangle &= \sum_{i=1}^{n} \langle a_i, b_i \rangle, \\
   \langle \mathsf{M}_m a, b \rangle &= \sum_{i=1}^{n} m_i\langle a_i, b_i \rangle
   \end{aligned}
   $$
   이다. 곡선 $y$가 질점계의 운동방정식의 해인 것은 정확히, $y_1, \dots, y_n$이 두 번 미분가능하고 모든 $t \in I$에서 $y(t) \in Q$이며 모든 $i$에서 $m_iy_i''(t) = F_i(y(t), y'(t))$일 때이다.
:::

:::english
Let $N$ be a natural number and give $\mathbb{R}^N$ the standard inner product, its norm and the Euclidean metric. For $a, b \in \mathbb{R}^N$ let $a \frown b \in \mathbb{R}^{2N}$ be the concatenated vector. A curve $y : I \to \mathbb{R}^N$ is twice differentiable if $y$ and its derivative $y'$ are differentiable; then $y'' = (y')'$.

**Phase space.** For an open set $Q \subseteq \mathbb{R}^N$ the set $Q \frown \mathbb{R}^N = \{a \frown b : a \in Q, b \in \mathbb{R}^N\}$ is the phase space of $Q$. We call $a$ the position and $b$ the velocity, and write $F(a, b)$ for the value at $a \frown b$ of a map $F$ on the phase space. The case $Q = \emptyset$ is allowed, and then the phase space is empty.

**Newton's equation.** Let $\mathsf{M}$ be a positive definite symmetric $N \times N$ matrix and $F : Q \frown \mathbb{R}^N \to \mathbb{R}^N$ a continuously differentiable map. The equation $\mathsf{M}y'' = F(y, y')$ is Newton's equation of motion with mass matrix $\mathsf{M}$ and force $F$. A solution on an interval $I$ is a twice differentiable curve $y : I \to \mathbb{R}^N$ with $y(t) \in Q$ and $\mathsf{M}y''(t) = F(y(t), y'(t))$ for all $t \in I$; it is also called a motion. A solution with $t_0 \in I$, $y(t_0) = a$ and $y'(t_0) = b$ is said to have initial state $a \frown b$ at $t_0$.

**Systems of point masses.** Let $n$ be a natural number and $m_1, \dots, m_n > 0$. For $a \in \mathbb{R}^{3n}$ let $a_i \in \mathbb{R}^3$ be the vector whose $k$th entry is the $(3(i - 1) + k)$th entry of $a$, so that $a = a_1 \frown \cdots \frown a_n$. Let $\mathsf{M}_m$ be the $3n \times 3n$ diagonal matrix whose $(3(i - 1) + k)$th diagonal entry is $m_i$. Newton's equation with $N = 3n$ and $\mathsf{M} = \mathsf{M}_m$ is the equation of motion of a system of point masses with masses $m_1, \dots, m_n$; $y_i$ is the position of the $i$th point mass and $F_i$ the force acting on it. For such systems $a_i$, $y_i$, $F_i$ are elements of $\mathbb{R}^3$, not real components.

The following hold.

1. (Equivalence with a first-order equation) $Q \frown \mathbb{R}^N$ is open in $\mathbb{R}^{2N}$ and the map $f(a \frown b) = b \frown \mathsf{M}^{-1}F(a, b)$ is continuously differentiable, so $f$ satisfies the hypothesis of the item on equilibria and stability. For curves on an interval $I$: (i) if $y$ solves Newton's equation then $y \frown y'$ solves $x' = f(x)$; (ii) if $x = y \frown v$ solves $x' = f(x)$ then $v = y'$ and $y$ solves Newton's equation; (iii) $y''$ is continuous for every solution $y$.
2. (The initial state determines the motion) Let $t_0$ be real, $a \in Q$, $b \in \mathbb{R}^N$. There is exactly one solution $y : J \to \mathbb{R}^N$ with initial state $a \frown b$ at $t_0$ such that every solution $z$ on an interval $I'$ with the same initial state satisfies $I' \subseteq J$ and $z = y|_{I'}$. It is called the maximal solution. The interval $J$ has neither a maximum nor a minimum. For real $s$ the curve on $\{t + s : t \in J\}$ whose value at $t$ is $y(t - s)$ is the maximal solution with initial state $a \frown b$ at $t_0 + s$.
3. (Motions that end) Let $y : J \to \mathbb{R}^N$ be a maximal solution and $K$ a compact subset of $Q \frown \mathbb{R}^N$. If $J$ is bounded above, there is $t_1 \in J$ with $y(t) \frown y'(t) \notin K$ for all $t \in J$ with $t_1 < t$. If $J$ is bounded below, there is $t_1 \in J$ with $y(t) \frown y'(t) \notin K$ for all $t \in J$ with $t < t_1$.
4. (A condition for existence for all times) Let $y : J \to \mathbb{R}^N$ be a maximal solution, $t_1 \in J$ and $R$ real. If $\lVert y'(t) \rVert \le R$ for all $t \in J$ with $t_1 \le t$, and one of the following holds, then $J$ is not bounded above: (i) there is a compact subset $K_0$ of $Q$ with $y(t) \in K_0$ for all $t \in J$ with $t_1 \le t$; (ii) $Q = \mathbb{R}^N$. If the conditions hold with "$t_1 \le t$" replaced everywhere by "$t \le t_1$", then $J$ is not bounded below.
5. (Particle by particle) For a system of point masses $\mathsf{M}_m$ is positive definite, and $\langle a, b \rangle = \sum_i \langle a_i, b_i \rangle$, $\langle \mathsf{M}_m a, b \rangle = \sum_i m_i\langle a_i, b_i \rangle$ for all $a, b \in \mathbb{R}^{3n}$. A curve $y$ is a solution of the equation of motion precisely when $y_1, \dots, y_n$ are twice differentiable, $y(t) \in Q$ for all $t \in I$, and $m_iy_i''(t) = F_i(y(t), y'(t))$ for all $t \in I$ and all $i$.
:::

## 직관

뉴턴 방정식은 "질량 곱하기 가속도는 힘"이라는 식입니다. 이 강의에서는 이것을 자연에 대한 주장으로 쓰지 않고, 힘 $F$가 주어졌을 때 곡선 $y$에 거는 조건으로 씁니다. 어떤 $F$를 고르는지는 문제마다 따로 정합니다.

방정식에 두 번 미분한 $y''$이 있으므로 지금의 자리만 알아서는 앞날을 알 수 없습니다. 같은 자리에서 던져도 빠르기와 방향이 다르면 다른 길을 갑니다. 그러나 자리와 속도를 함께 알면 충분합니다. 둘을 이어 붙인 $y \frown y'$이 상태공간의 점이고, (1)은 뉴턴 방정식이 이 점의 1계 방정식과 같은 것임을 말합니다. 그래서 상미분방정식의 정리를 그대로 가져다 쓸 수 있습니다. 상태공간의 영어 이름은 phase space이고, 우리말로 위상공간이라고도 합니다. 이 사이트에서 위상공간은 열린집합이 정해진 집합의 이름이므로 여기서는 상태공간이라고 합니다.

(3)과 (4)는 운동이 언제 끝나는지에 관한 것입니다. 운동이 유한한 시각에 끝난다면 속도가 한없이 커지거나, 자리가 멀리 달아나거나, 자리가 $Q$의 가장자리로 다가가는 일이 있어야 합니다. 속도가 유계이면 유한한 시간에 멀리 달아날 수 없으므로, 전체 공간에서는 속도만 살피면 됩니다.

질량 행렬을 대각행렬로 못 박지 않은 까닭은, 자리를 다른 좌표로 적으면 대각이 아닌 양의 정부호 행렬이 나오기 때문입니다. 질점이 $n$개이면 자리는 실수 $3n$개이고, (5)는 큰 방정식 하나가 질점마다의 방정식 $n$개와 같다는 것입니다.

## 성질의 증명

:::idea
새 미지함수 $v = y'$을 두면 2계 방정식이 1계 방정식이 된다. $f$가 연속미분가능하므로 최대 해의 존재와 유일성, 콤팩트 집합을 벗어난다는 정리를 쓸 수 있고, 그 결론을 $y$의 말로 옮긴다. (4)의 (ii)에서는 속도의 한계가 유한한 시간 동안의 자리의 한계를 준다.
:::

:::proof
아래에서 "이어 붙이기 (4)", "곡선 (n)", "최대 해 (n)", "평형점 (n)"은 [[rn-identifications-and-concatenation|벡터 이어 붙이기]], [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], [[maximal-solution|최대 해]], [[equilibrium-and-stability|평형점과 점근 안정]]의 번호이다.

**(1)** $a \in Q$, $b \in \mathbb{R}^N$이라 하자. $Q$가 열린집합이므로 $\lVert x - a \rVert < r$이면 $x \in Q$인 양수 $r$가 있다. $\lVert x \frown w - a \frown b \rVert < r$이면 이어 붙이기 (4)의 (vi)에 의해 $\lVert x - a \rVert < r$이므로 $x \frown w \in Q \frown \mathbb{R}^N$이다. 이어 붙이기 (4)의 (i)에 의해 $\mathbb{R}^{2N}$의 모든 원소는 $x \frown w$ 꼴이므로 $Q \frown \mathbb{R}^N$은 열린집합이다. $\mathsf{M}$은 양의 정부호 행렬의 (6)의 (i)에 의해 가역이다. $a \frown b$를 $b$로 보내는 사상은 이어 붙이기 (4)의 (i), (ii)에 의해 선형이고, $\mathsf{M}^{-1}$을 곱하는 사상도 선형이다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (5), (4)를 $k = 1$로 쓰면 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다.

곡선의 미분은 성분마다 하는 것이므로, $y$, $v : I \to \mathbb{R}^N$에 대하여 $y \frown v$가 미분가능한 것은 정확히 $y$와 $v$가 미분가능할 때이고 그때 $(y \frown v)' = y' \frown v'$이다.

(i) $y$가 해이면 $(y \frown y')' = y' \frown y'' = y' \frown \mathsf{M}^{-1}F(y, y') = f(y \frown y')$이고 값은 $Q \frown \mathbb{R}^N$에 든다. (ii) $x = y \frown v$가 해이면 $y' \frown v' = v \frown \mathsf{M}^{-1}F(y, v)$이다. 이어 붙이기 (4)의 (i)에 의해 $y' = v$이고 $v' = \mathsf{M}^{-1}F(y, v)$이다. 따라서 $y$는 두 번 미분가능하고 $\mathsf{M}y'' = F(y, y')$이다. (iii) $y'' = \mathsf{M}^{-1}F(y, y')$은 연속인 곡선 $y \frown y'$(곡선 (2))과 연속인 사상(연속미분가능한 사상의 (3))의 합성이므로 연속이다.

**(2)** 평형점 (1)에 의해 초깃값 문제 $x' = f(x)$, $x(t_0) = a \frown b$의 최대 해 $x : J \to \mathbb{R}^{2N}$이 있고 $J$는 최댓값도 최솟값도 갖지 않는다. $x = y \frown v$로 쓰면 (1)의 (ii)에 의해 $y$는 $t_0$에서의 처음 상태가 $a \frown b$인 해이고 $x = y \frown y'$이다. $z : I' \to \mathbb{R}^N$이 처음 상태가 같은 해이면 (1)의 (i)에 의해 $z \frown z'$은 같은 초깃값 문제의 해이므로, 최대 해 (2)에 의해 $I' \subseteq J$이고 $z \frown z'$은 $x$의 제한이다. 따라서 $z = y|_{I'}$이다. 이런 성질을 가진 해가 둘이면 서로 상대의 제한이므로 같다.

$t$에서의 값이 $y(t - s)$인 곡선을 $\tilde{y}$라 하자. 연쇄법칙으로 $\tilde{y}'(t) = y'(t - s)$, $\tilde{y}''(t) = y''(t - s)$이므로 $\tilde{y}$는 해이고 $t_0 + s$에서의 처음 상태가 $a \frown b$이다. $t_0 + s$에서의 처음 상태가 $a \frown b$인 해 $z$를 $-s$만큼 옮기면 $t_0$에서의 처음 상태가 $a \frown b$인 해이므로 $y$의 제한이고, 다시 $s$만큼 옮기면 $z$는 $\tilde{y}$의 제한이다.

**(3)** $J$가 위로 유계라 하고 $\beta = \sup J$라 하자. (2)의 증명에서 $x = y \frown y'$은 $D = \mathbb{R} \times (Q \frown \mathbb{R}^N)$에서 정의된 1계 방정식의 최대 해이다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1), [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1), [[product-of-compact-spaces|두 콤팩트 공간의 곱]]의 (4)에 의해 $[t_0, \beta] \times K$는 $D$의 콤팩트 부분집합이다($t_0 \in J$이고 $J$에 최댓값이 없으므로 $t_0 < \beta$이다). [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (1)에 의해 $t_2 \in J$가 있어 $t_2 < t$인 모든 $t \in J$에서 $(t, x(t)) \notin [t_0, \beta] \times K$이다. $t_1 = \max\{t_0, t_2\}$라 하면 $t_1 < t$인 $t \in J$에서 $t \in [t_0, \beta]$이므로 $x(t) \notin K$이다. 아래로 유계인 경우는 $\alpha = \inf J$로 두고 $[\alpha, t_0] \times K$에 같은 항목의 (2)를 쓴다.

**(4)** $\lVert y'(t_1) \rVert \le R$이므로 $0 \le R$이다. $J$가 위로 유계라고 가정하고 모순을 보인다.

(i) $\lVert b \rVert \le R$인 $b \in \mathbb{R}^N$ 전체의 집합은 닫힌집합이고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. 이어 붙이기 (4)의 (vii)에 의해 $K = \{a \frown b : a \in K_0,\ \lVert b \rVert \le R\}$은 콤팩트이고 $Q \frown \mathbb{R}^N$에 포함된다. 가정에 의해 $t_1 \le t$인 모든 $t \in J$에서 $y(t) \frown y'(t) \in K$이다. 그런데 (3)에 의해 어떤 $t_2 \in J$보다 큰 모든 $t \in J$에서 $y(t) \frown y'(t) \notin K$이고, $J$에는 최댓값이 없으므로 $\max\{t_1, t_2\}$보다 큰 $t \in J$가 있어 모순이다.

(ii) $\beta = \sup J$라 하자. $t_1 < t$인 $t \in J$에서 곡선 (6)에 의해 $\lVert y(t) - y(t_1) \rVert \le R(t - t_1) \le R(\beta - t_1)$이다. 따라서 $t_1 \le t$인 모든 $t \in J$에서 $y(t)$는 중심이 $y(t_1)$이고 반지름이 $R(\beta - t_1) + 1$인 닫힌 공에 든다. 이 공은 $\mathbb{R}^N$의 콤팩트 부분집합이므로 (i)에 의해 모순이다.

아래로 유계인 경우는 부등호의 방향을 바꾸고 (3)의 뒤 문장을 쓴다.

**(5)** $a = a_1 \frown \cdots \frown a_{n}$에서 마지막 자리를 떼면 $\mathbb{R}^{3(n-1)}$의 벡터와 $a_n$을 이어 붙인 것이다($n \ge 2$). 이어 붙이기 (4)의 (iii)과 [[finite-sum-of-reals|실수의 유한 합]]의 (3)을 써서 $n$에 대한 귀납법으로 첫째 식을 얻는다. $n = 1$이면 $a_1 = a$이고 양쪽이 같다. $\mathsf{M}_m a$의 $3(i - 1) + k$에서의 값은 $m_i$에 $a$의 그 자리의 값을 곱한 것이므로 $(\mathsf{M}_m a)_i = m_ia_i$이고, 첫째 식에서 둘째 식이 나온다. $\mathsf{M}_m$은 대각성분이 모두 양수인 대각행렬이므로 양의 정부호 행렬의 (10)의 (ii)에 의해 양의 정부호이다. 곡선의 미분은 성분마다 하므로 $y$가 두 번 미분가능한 것은 정확히 모든 $y_i$가 그럴 때이고, $(\mathsf{M}_m y'')_i = m_iy_i''$이다. $\mathbb{R}^{3n}$의 두 벡터가 같은 것은 정확히 $i$번째 자리가 모두 같을 때이므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[고른 힘과 포물선]
질점 하나($n = 1$)가 $Q = \mathbb{R}^3$에서 일정한 힘을 받는다고 합시다. $g \in \mathbb{R}^3$이고 $F(a, b) = m_1g$입니다. (5)에 의해 방정식은 $m_1y'' = m_1g$, 곧 $y'' = g$입니다. $0$에서의 처음 상태가 $a \frown b$인 최대 해는
$$
y(t) = a + tb + \tfrac{1}{2}t^2g
$$
이고 $\mathbb{R}$ 전체에서 있습니다. 두 번 미분하면 $g$이고 $y(0) = a$, $y'(0) = b$이므로 (2)에 의해 이것이 그 해입니다. 질량은 답에 나타나지 않습니다. $b$와 $g$가 [[linear-independence|일차독립]]이면 자취는 포물선이고, $b = 0$이면 $a$에서 $g$ 방향으로 뻗은 반직선 위를 움직입니다. $g = 0$이면 힘이 없는 경우이고 해는 $a + tb$입니다.
:::

:::example[원점으로 당기는 힘]
$\nu$가 양수이고 $Q = \mathbb{R}^N$, $\mathsf{M} = I_N$, $F(a, b) = -\nu^2a$라 합시다. $0$에서의 처음 상태가 $a \frown b$인 최대 해는
$$
\begin{aligned}
y(t) &= (\cos \nu t)\,a \\
&\quad + \nu^{-1}(\sin \nu t)\,b
\end{aligned}
$$
입니다. 두 번 미분하면 각 항에 $-\nu^2$이 곱해지므로 $y'' = -\nu^2y$이고, $y(0) = a$, $y'(0) = b$입니다. 처음 상태가 무엇이든 $y(t + 2\pi/\nu) = y(t)$입니다.
:::

:::example[속도에 따라 달라지는 힘]
질량이 $1$인 질점 하나가 $Q = \mathbb{R}^3$에서 힘 $F(a, b) = b \times e_3$을 받는다고 합시다. $\times$는 [[cross-product|외적]]이고, $F$는 자리에는 따라 달라지지 않습니다. 실수 $c$에 대하여
$$
y(t) = (\sin t, \cos t, ct)
$$
라 하면 $y'(t) = (\cos t, -\sin t, c)$이고 $y'(t) \times e_3 = (-\sin t, -\cos t, 0) = y''(t)$입니다. 따라서 $y$는 해이고, $c \ne 0$이면 자취는 나선입니다. 힘이 속도와 늘 수직이어서 빠르기 $\lVert y'(t) \rVert = \sqrt{1 + c^2}$은 변하지 않습니다.
:::

:::counterexample[연속이지만 연속미분가능하지 않은 힘]
$N = 1$, $\mathsf{M} = I_1$이고 $\mathbb{R}^1$의 원소를 실수로 적읍시다. $F(a, b) = 12\sqrt{|a|}$는 연속이지만 $a = 0$인 점에서 $a$에 대해 미분가능하지 않습니다. 이때 $y(t) = 0$과 $y(t) = t^4$은 둘 다 $y'' = 12\sqrt{|y|}$를 만족합니다. 뒤의 것은 $y'' = 12t^2 = 12\sqrt{t^4}$입니다. 두 곡선은 $t = 0$에서 자리도 속도도 $0$으로 같습니다. 처음 상태가 운동을 정하지 못하므로 (2)가 깨집니다. $F$가 연속미분가능하다는 가정을 연속으로 줄일 수 없습니다.
:::

:::counterexample[빈틈이 있는 영역에서 끝나는 운동]
$N = 1$, $\mathsf{M} = I_1$, $F = 0$이고 $Q$가 $0$이 아닌 실수 전체라 합시다. $0$에서의 자리가 $1$, 속도가 $-1$인 최대 해는 $(-\infty, 1)$ 위의 $y(t) = 1 - t$입니다. $t = 1$이면 $y$가 $0$이 되어 $Q$를 벗어나기 때문입니다. 속도는 늘 $-1$로 유계인데도 운동이 유한한 시각에 끝납니다. (4)의 (ii)는 $Q = \mathbb{R}^N$이 아니어서 쓸 수 없고, $y(t)$가 $0$으로 다가가므로 (i)의 $K_0$도 없습니다.
:::

## 확인 질문

:::check[질점이 $n$개인 계에서 처음 상태는 실수 몇 개로 정해지는가?]
자리가 $\mathbb{R}^{3n}$의 원소이고 속도도 $\mathbb{R}^{3n}$의 원소이므로 상태공간은 $\mathbb{R}^{6n}$의 부분집합이고, 실수 $6n$개로 정해집니다. 자리의 $3n$개만으로는 운동이 정해지지 않습니다.
:::

:::check[두 운동의 자취가 한 점에서 만나면 두 운동은 같은가?]
아닙니다. 같은 자리에서 속도가 다를 수 있습니다. 힘이 $0$이면 원점을 지나는 두 직선 운동 $tb$와 $tb'$이 그런 예입니다($b \ne b'$). 어느 시각에 자리와 속도가 모두 같으면 (2)에 의해 두 해는 함께 정의된 구간에서 같습니다. 자취가 아니라 상태공간의 점이 같아야 합니다.
:::
