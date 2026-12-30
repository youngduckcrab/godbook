---
title: 자연 라그랑지언과 라그랑주 방정식
title_en: Natural Lagrangians and Lagrange's Equations
aliases: [라그랑지언, 자연 라그랑지언, 라그랑주 방정식, 자리에 따라 달라지는 질량 행렬, 일반화 좌표, 일반화 속도, natural Lagrangian, Lagrangian, Lagrange's equations of motion, position-dependent mass matrix, generalized coordinates]
kind: definition
field: mechanics
msc: ["70H03", "34A12"]
level: undergrad
summary: 운동에너지에서 퍼텐셜 에너지를 뺀 함수에서 운동방정식을 얻는 라그랑주 방정식을 임의의 구간 위에서 정의한다. 질량 행렬이 자리에 따라 달라져도 이 방정식은 가속도에 대해 풀리는 2계 방정식이어서, 처음 상태가 운동을 하나로 정하고 에너지가 보존된다. 질량 행렬이 상수이면 뉴턴 방정식이고, 곡면의 제1 기본 형식이면 측지선의 방정식이다.
requires: [standard-inner-product, k-times-continuously-differentiable, k-times-continuously-differentiable-curve, open-set-in-metric-space, rn-identifications-and-concatenation, interval, positive-definite-matrix, vector-fields-and-forms, euler-lagrange-for-several-functions, compact-space, derivative-along-solutions, equilibrium-and-stability, newton-equation-of-motion, regular-parametrized-surface, first-fundamental-form, geodesic-on-a-parametrized-surface, chain-rule-along-a-curve, curves-and-mean-value-inequality, rules-for-k-times-continuously-differentiable-maps, finite-sum-of-reals, continuous-partials-imply-differentiable, continuously-differentiable-maps-are-locally-lipschitz, maximal-solution, flow-of-an-autonomous-system, derivative-and-monotonicity, geodesics-as-extremals]
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.1.2 소절, 식 (1.5), (1.6) (p.24); 1.3절, 식 (1.45) (p.38); 6.1절, 식 (6.8), (6.9) (p.109), 식 (6.10) (p.110)"
    checked: original
    note: "출처는 작용의 정류점으로 라그랑주 방정식을 얻고, 6.1절에서 질량을 계량에서 떼어 낸 꼴로 성분식을 계산한 뒤 계량의 역행렬을 곱해 크리스토펠 기호로 적는다. 이 항목은 끝점이 없는 구간에서도 쓰도록 방정식 자체를 정의로 두고, 질량을 질량 행렬에 넣어 적으며, 미분가능한 횟수와 최대 해를 함께 진술한다. 에너지의 보존은 출처와 같이 속도와 운동량의 곱에서 라그랑지언을 뺀 양을 미분해 보인다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, 식 (8.37), (8.38) (p.239), 연습문제 8.8 (p.241)"
    checked: original
    note: "출처는 질량을 대각성분으로 하는 상수 행렬의 라그랑지언에서 오일러–라그랑주 방정식이 뉴턴 방정식임을 적는다. (7)의 경우이다. 연습문제 8.8은 자리에 따라 달라지는 양의 정부호 행렬의 이차형식의 제곱근과, 그 이차형식의 절반을 두 라그랑지언으로 놓고, 제곱근 쪽의 극값곡선을 측지선이라 부른다. 이차형식의 절반이 이 항목에서 W = 0인 경우의 라그랑지언이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처의 절 이름과 쪽수, 경계 경우에서 거짓이던 직관과 예의 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 노름을 준다. $\mathbb{R}^{1+2n}$의 원소를 $(t, q, v)$로 쓴다. 첫 자리가 실수 $t$이고 다음 $n$개의 자리가 $q \in \mathbb{R}^n$, 마지막 $n$개의 자리가 $v \in \mathbb{R}^n$이다. $k$번 연속미분가능한 함수와 사상은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이고, $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다.

**라그랑지언.** $\mathcal{D}$가 $\mathbb{R}^{1+2n}$의 [[open-set-in-metric-space|열린집합]]이고 $\mathcal{L} : \mathcal{D} \to \mathbb{R}$가 연속미분가능하다고 하자. $1 \le i \le n$에서 $\mathcal{L}_{q_i} = \partial_{1+i}\mathcal{L}$, $\mathcal{L}_{v_i} = \partial_{1+n+i}\mathcal{L}$로 쓰고, 이것들을 성분으로 하는 사상 $\mathcal{D} \to \mathbb{R}^n$을 $\mathcal{L}_q$, $\mathcal{L}_v$로 쓴다. $\mathcal{L}_v$도 연속미분가능하면 $\mathcal{L}$을 $\mathcal{D}$ 위의 **라그랑지언**(Lagrangian)이라 한다. 두 번 연속미분가능한 $\mathcal{L}$은 라그랑지언이다. $S$가 $\mathbb{R}^{2n}$의 열린집합일 때 함수 $\mathcal{L} : S \to \mathbb{R}$는 $q \frown v \in S$인 $(t, q, v)$ 전체의 집합에서 $(t, q, v)$에서의 값이 $\mathcal{L}(q, v)$인 함수로 본다($q \frown v$는 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 것이다).

**라그랑주 방정식.** $\mathcal{L}$이 $\mathcal{D}$ 위의 라그랑지언이고 $I$가 [[interval|구간]]이라 하자. 두 번 연속미분가능한 곡선 $q : I \to \mathbb{R}^n$이 모든 $t \in I$에서 $(t, q(t), q'(t)) \in \mathcal{D}$를 만족하면 $q$가 $\mathcal{D}$ 안에 있다고 한다. 이때 $t$에서의 값이 $\mathcal{L}_v(t, q(t), q'(t))$인 곡선은 미분가능하다. $\mathcal{D}$ 안에 있는 $q$가 모든 $t \in I$에서
$$
\begin{aligned}
&\bigl(\mathcal{L}_v(t, q, q')\bigr)' \\
&\quad = \mathcal{L}_q(t, q, q')
\end{aligned}
$$
를 만족하면 $q$를 $I$ 위의 **라그랑주 방정식**(Lagrange's equation)의 **해**라 한다. 왼쪽은 곡선 전체를 $t$로 미분한 것이고 오른쪽은 편도함수의 값이다.

**자연 라그랑지언.** $U$는 $\mathbb{R}^n$의 열린집합이고, $q \in U$마다 $n \times n$ [[positive-definite-matrix|양의 정부호]] 대칭행렬 $\mathsf{G}(q)$가 주어져 그 $(i, j)$ 성분 $g_{ij} : U \to \mathbb{R}$가 모두 두 번 연속미분가능하며, $W : U \to \mathbb{R}$도 두 번 연속미분가능하다고 하자. $U \frown \mathbb{R}^n = \{q \frown v : q \in U,\ v \in \mathbb{R}^n\}$에서
$$
\begin{aligned}
\mathcal{L}(q, v) &= \tfrac{1}{2}\langle \mathsf{G}(q)v, v \rangle - W(q), \\
E(q, v) &= \tfrac{1}{2}\langle \mathsf{G}(q)v, v \rangle + W(q)
\end{aligned}
$$
로 정한다. $\mathcal{L}$을 $\mathsf{G}$를 **질량 행렬**, $W$를 **퍼텐셜 에너지**로 하는 **자연 라그랑지언**(natural Lagrangian)이라 하고, $E$를 그 **에너지**라 한다. $U = \emptyset$이어도 된다.

다음이 성립한다. (2)부터 $\mathcal{L}$은 위의 자연 라그랑지언이고, $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다.

1. (변분 문제의 극값곡선) $\mathcal{L}$이 $\mathcal{D}$ 위의 라그랑지언이고 $q : I \to \mathbb{R}^n$이 $\mathcal{D}$ 안에 있는 두 번 연속미분가능한 곡선이라 하자. $q$가 라그랑주 방정식의 해인 것은 정확히, $I$에 포함된 모든 닫힌구간 $[a, b]$에서 $q|_{[a, b]}$가 [[euler-lagrange-for-several-functions|여러 미지함수의 오일러–라그랑주 방정식]]의 뜻으로 $\mathcal{L}$의 극값곡선일 때이다.
2. (편도함수) $\mathcal{L}$과 $E$는 두 번 연속미분가능하고, 모든 $q \in U$, $v \in \mathbb{R}^n$과 $i$, $j$에서
   $$
   \begin{aligned}
   &\mathcal{L}_v(q, v) = \mathsf{G}(q)v, \\
   &\partial_{n+j}\mathcal{L}_{v_i}(q, v) = g_{ij}(q), \\
   &\mathcal{L}_{q_i}(q, v) \\
   &\; = \tfrac{1}{2}\sum_{j=1}^{n}\sum_{k=1}^{n} \partial_i g_{jk}(q)\,v_jv_k \\
   &\qquad - \partial_i W(q), \\
   &\langle \mathcal{L}_v(q, v), v \rangle - \mathcal{L}(q, v) \\
   &\; = E(q, v)
   \end{aligned}
   $$
   이다. 여기서 $\partial_{n+j}$는 $U \frown \mathbb{R}^n$에서 $v_j$에 대한 편도함수이다.
3. (성분식) 값이 모두 $U$에 있는 두 번 연속미분가능한 곡선 $q : I \to \mathbb{R}^n$이 해인 것은 정확히, 모든 $t \in I$와 $i \in \{1, \dots, n\}$에서
   $$
   \begin{aligned}
   &\sum_{j=1}^{n} g_{ij}(q)\,q_j'' \\
   &\; + \sum_{j=1}^{n}\sum_{k=1}^{n} \bigl(\partial_k g_{ij}(q) \\
   &\qquad\quad - \tfrac{1}{2}\partial_i g_{jk}(q)\bigr)q_j'q_k' \\
   &\quad = -\partial_i W(q)
   \end{aligned}
   $$
   일 때이다.
4. (1계 방정식) $a \in U$, $b \in \mathbb{R}^n$에 대하여 $i$번째 성분이
   $$
   \begin{aligned}
   &\mathbf{s}_i(a, b) \\
   &\; = \sum_{j=1}^{n}\sum_{k=1}^{n} \bigl(\partial_k g_{ij}(a) \\
   &\qquad\quad - \tfrac{1}{2}\partial_i g_{jk}(a)\bigr)b_jb_k \\
   &\qquad + \partial_i W(a)
   \end{aligned}
   $$
   인 벡터를 $\mathbf{s}(a, b) \in \mathbb{R}^n$이라 하고 $f(a \frown b) = b \frown \bigl(-\mathsf{G}(a)^{-1}\mathbf{s}(a, b)\bigr)$라 하자. $U \frown \mathbb{R}^n$은 $\mathbb{R}^{2n}$의 열린집합이고 $f : U \frown \mathbb{R}^n \to \mathbb{R}^{2n}$은 연속미분가능하다. $k$가 자연수이고 모든 $g_{ij}$와 $W$가 $k + 1$번 연속미분가능하면 $f$는 $k$번 연속미분가능하다. $q$가 $I$ 위의 라그랑주 방정식의 해이면 $q \frown q'$은 $x' = f(x)$의 해이고, $x = q \frown v$가 $I$ 위의 $x' = f(x)$의 해이면($q$, $v$는 $\mathbb{R}^n$의 곡선) $v = q'$이고 $q$는 라그랑주 방정식의 해이다.
5. (처음 상태와 최대 해) $t_0$이 실수이고 $a \in U$, $b \in \mathbb{R}^n$이라 하자.
   - (i) $t_0 \in J$, $q(t_0) = a$, $q'(t_0) = b$인 구간 $J$ 위의 해 $q$로서, 같은 처음 조건을 만족하는 구간 $I'$ 위의 모든 해 $z$에 대하여 $I' \subseteq J$이고 $z = q|_{I'}$인 것이 정확히 하나 있다. 이 $q$를 **최대 해**라 한다. $J$는 최댓값도 최솟값도 갖지 않는다.
   - (ii) $q : J \to \mathbb{R}^n$이 최대 해이고 $K$가 $U \frown \mathbb{R}^n$의 [[compact-space|콤팩트 부분집합]]이며 $t_1 \in J$라 하자. $t_1 \le t$인 모든 $t \in J$에서 $q(t) \frown q'(t) \in K$이면 $J$는 위로 유계가 아니다. $t \le t_1$인 모든 $t \in J$에서 그러하면 $J$는 아래로 유계가 아니다.
6. (에너지와 평형점) $q$가 해이면 $E(q(t), q'(t))$는 $t$에 무관하다. $E$는 (4)의 방정식 $x' = f(x)$의 [[derivative-along-solutions|제일적분]]이다. $a \frown b$가 $x' = f(x)$의 [[equilibrium-and-stability|평형점]]인 것은 정확히 $b = 0$이고 $\operatorname{grad} W(a) = 0$일 때이다.
7. (상수인 질량 행렬) 모든 $q \in U$에서 $\mathsf{G}(q) = \mathsf{M}$이라 하자. 그러면 $\mathcal{L}$의 라그랑주 방정식의 해는 [[newton-equation-of-motion|뉴턴 방정식]] $\mathsf{M}q'' = -\operatorname{grad} W(q)$의 해와 같다.
8. (측지선) $n = 2$이고 $\mathbf{x} : U \to \mathbb{R}^3$이 세 번 연속미분가능한 [[regular-parametrized-surface|정칙 매개 곡면]]이며, $\mathsf{G}(q)$가 [[first-fundamental-form|제1 기본 형식]]의 행렬 $\mathbf{I}_{\mathbf{x}}(q)$이고 $W = 0$이라 하자. 값이 모두 $U$에 있는 두 번 연속미분가능한 곡선 $c : I \to \mathbb{R}^2$가 라그랑주 방정식의 해인 것은 정확히 $c$가 $\mathbf{x}$의 [[geodesic-on-a-parametrized-surface|측지선]]일 때이다.
:::

:::english
Let $n$ be a natural number. Write elements of $\mathbb{R}^{1+2n}$ as $(t, q, v)$ with $t$ real and $q, v \in \mathbb{R}^n$.

Lagrangian. Let $\mathcal{D} \subseteq \mathbb{R}^{1+2n}$ be open and $\mathcal{L} : \mathcal{D} \to \mathbb{R}$ continuously differentiable, and let $\mathcal{L}_q, \mathcal{L}_v : \mathcal{D} \to \mathbb{R}^n$ be the maps whose components are the partial derivatives in $q_i$ and in $v_i$. If $\mathcal{L}_v$ is also continuously differentiable, $\mathcal{L}$ is called a Lagrangian on $\mathcal{D}$; every twice continuously differentiable $\mathcal{L}$ is one. A function on an open $S \subseteq \mathbb{R}^{2n}$ is regarded as a function of $(t, q, v)$ not depending on $t$.

Lagrange's equation. A twice continuously differentiable curve $q : I \to \mathbb{R}^n$ on an interval $I$ lies in $\mathcal{D}$ if $(t, q(t), q'(t)) \in \mathcal{D}$ for all $t$; then $\mathcal{L}_v(t, q(t), q'(t))$ is differentiable in $t$. Such a $q$ is a solution on $I$ of Lagrange's equation if $(\mathcal{L}_v(t, q, q'))' = \mathcal{L}_q(t, q, q')$ for all $t \in I$.

Natural Lagrangian. Let $U \subseteq \mathbb{R}^n$ be open, let $\mathsf{G}(q)$ be a positive definite symmetric matrix for each $q \in U$ with twice continuously differentiable entries $g_{ij}$, and let $W : U \to \mathbb{R}$ be twice continuously differentiable. On $U \frown \mathbb{R}^n$ put $\mathcal{L}(q, v) = \tfrac{1}{2}\langle \mathsf{G}(q)v, v \rangle - W(q)$ and $E(q, v) = \tfrac{1}{2}\langle \mathsf{G}(q)v, v \rangle + W(q)$. We call $\mathcal{L}$ the natural Lagrangian with mass matrix $\mathsf{G}$ and potential energy $W$, and $E$ its energy. $U = \emptyset$ is allowed.

The following hold; from (2) on, $\mathcal{L}$ is the natural Lagrangian above.

1. (Extremals) Let $\mathcal{L}$ be a Lagrangian on $\mathcal{D}$ and $q : I \to \mathbb{R}^n$ a twice continuously differentiable curve lying in $\mathcal{D}$. Then $q$ is a solution of Lagrange's equation if and only if for every closed interval $[a, b] \subseteq I$ the restriction $q|_{[a,b]}$ is an extremal of $\mathcal{L}$ in the sense of the calculus of variations.
2. (Partial derivatives) $\mathcal{L}$ and $E$ are twice continuously differentiable; $\mathcal{L}_v(q, v) = \mathsf{G}(q)v$, $\partial \mathcal{L}_{v_i}/\partial v_j = g_{ij}(q)$, $\mathcal{L}_{q_i}(q, v) = \tfrac{1}{2}\sum_{j,k} \partial_i g_{jk}(q)v_jv_k - \partial_i W(q)$, and $\langle \mathcal{L}_v(q, v), v \rangle - \mathcal{L}(q, v) = E(q, v)$.
3. (Components) A twice continuously differentiable curve $q : I \to \mathbb{R}^n$ with values in $U$ is a solution if and only if $\sum_j g_{ij}(q)q_j'' + \sum_{j,k}(\partial_k g_{ij}(q) - \tfrac{1}{2}\partial_i g_{jk}(q))q_j'q_k' = -\partial_i W(q)$ for all $t \in I$ and all $i$.
4. (First-order equation) Let $\mathbf{s}(a, b) \in \mathbb{R}^n$ have components $\sum_{j,k}(\partial_k g_{ij}(a) - \tfrac{1}{2}\partial_i g_{jk}(a))b_jb_k + \partial_i W(a)$ and put $f(a \frown b) = b \frown (-\mathsf{G}(a)^{-1}\mathbf{s}(a, b))$. Then $U \frown \mathbb{R}^n$ is open in $\mathbb{R}^{2n}$ and $f$ is continuously differentiable; it is $k$ times continuously differentiable if all $g_{ij}$ and $W$ are $k + 1$ times continuously differentiable ($k \ge 1$). If $q$ solves Lagrange's equation on $I$, then $q \frown q'$ solves $x' = f(x)$; if $q \frown v$ solves $x' = f(x)$ on $I$, then $v = q'$ and $q$ solves Lagrange's equation.
5. (Initial states and maximal solutions) Let $t_0$ be real, $a \in U$, $b \in \mathbb{R}^n$. (i) There is exactly one solution $q$ on an interval $J \ni t_0$ with $q(t_0) = a$, $q'(t_0) = b$ such that every solution $z$ on an interval $I'$ with the same initial conditions satisfies $I' \subseteq J$ and $z = q|_{I'}$. It is called the maximal solution, and $J$ has neither a maximum nor a minimum. (ii) Let $q : J \to \mathbb{R}^n$ be a maximal solution, $K$ a compact subset of $U \frown \mathbb{R}^n$ and $t_1 \in J$. If $q(t) \frown q'(t) \in K$ for all $t \in J$ with $t_1 \le t$, then $J$ is not bounded above; if this holds for all $t \in J$ with $t \le t_1$, then $J$ is not bounded below.
6. (Energy and equilibria) $E(q(t), q'(t))$ is independent of $t$ for every solution $q$, and $E$ is a first integral of $x' = f(x)$. A point $a \frown b$ is an equilibrium of $x' = f(x)$ if and only if $b = 0$ and $\operatorname{grad} W(a) = 0$.
7. (Constant mass matrix) If $\mathsf{G}(q) = \mathsf{M}$ for all $q \in U$, the solutions of Lagrange's equation of $\mathcal{L}$ are exactly the solutions of Newton's equation $\mathsf{M}q'' = -\operatorname{grad} W(q)$.
8. (Geodesics) Let $n = 2$, let $\mathbf{x} : U \to \mathbb{R}^3$ be a three times continuously differentiable regular parametrized surface, let $\mathsf{G}(q)$ be the matrix $\mathbf{I}_{\mathbf{x}}(q)$ of its first fundamental form, and let $W = 0$. A twice continuously differentiable curve $c : I \to \mathbb{R}^2$ with values in $U$ is a solution of Lagrange's equation if and only if it is a geodesic of $\mathbf{x}$.
:::

## 직관

뉴턴 방정식은 직교좌표에서 가장 간단합니다. 그런데 진자처럼 각 하나로 자리가 정해지는 운동을 각으로 적으면, 같은 각속도라도 실제 속도는 각을 어떻게 잡았는지에 따라 달라집니다. 이 사정을 담은 것이 자리에 따라 달라지는 질량 행렬 $\mathsf{G}(q)$입니다. $\tfrac{1}{2}\langle \mathsf{G}(q)v, v \rangle$는 자리 $q$에서 좌표가 $v$의 빠르기로 변할 때의 운동에너지입니다.

질량 행렬이 자리에 따라 달라지면 "질량 곱하기 가속도가 힘"이라는 식을 그대로 쓸 수 없습니다. 운동량 $\mathsf{G}(q)q'$을 미분하면 $\mathsf{G}(q)q''$ 말고도 $\mathsf{G}$가 변해서 생기는 항이 나오고, 운동에너지를 자리로 미분한 항도 더해집니다. (3)의 $q_j'q_k'$이 든 항이 그것입니다. 라그랑주 방정식은 이 항들을 외우지 않고 $\mathcal{L}$ 하나를 미분해서 얻는 방법입니다.

두 가지 미분을 구별해야 합니다. $\mathcal{L}_q$와 $\mathcal{L}_v$는 $q$와 $v$를 서로 무관한 변수로 보고 한 편미분이고, 바깥의 프라임은 곡선 $q(t)$와 $q'(t)$를 넣은 다음 $t$로 한 미분입니다.

변분법에서는 두 끝점을 고정하고 적분을 정류로 만드는 곡선을 찾아서 같은 방정식을 얻습니다((1)). 여기에서는 끝점 대신 처음 자리와 처음 속도를 줍니다. 그래서 방정식을 임의의 구간에서 정하고, 해가 하나로 정해지는지를 상미분방정식의 정리로 묻습니다. $\mathsf{G}(q)$가 가역이라는 것이 여기서 쓰입니다. 가속도에 대해 풀 수 있어야 보통의 미분방정식이 되기 때문입니다.

## 증명

:::idea
$\mathcal{L}_v = \mathsf{G}(q)v$를 곡선을 따라 미분하면 성분식이 나온다. $\mathsf{G}(q)$가 가역이므로 $q''$에 대해 풀어 연속미분가능한 오른쪽을 가진 1계 방정식으로 바꾸고, 최대 해의 정리를 쓴다. 에너지는 $\langle \mathcal{L}_v, v \rangle - \mathcal{L}$이므로 이것을 미분하면 라그랑주 방정식의 양변의 차만 남는다.
:::

:::hint
$\sum_j g_{ij}(q)q_j'$을 $t$로 미분하라. $g_{ij}(q(t))$의 도함수는 연쇄법칙으로 $\sum_k \partial_k g_{ij}(q)q_k'$이다.
:::

:::hint
(6)은 성분식을 쓰지 말고 $\langle \mathcal{L}_v(q, q'), q' \rangle - \mathcal{L}(q, q')$을 미분하라. $q''$이 든 두 항이 지워진다.
:::

:::proof
아래에서 "연쇄법칙 (n)", "곡선 (n)", "규칙 (n)"은 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]], [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호이다. 합의 기호는 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

**정의가 뜻을 갖는 것.** $\mathcal{L}$이 두 번 연속미분가능하면 k번 연속미분가능한 함수의 (2)의 (i)에 의해 $\mathcal{L}_{v_i}$는 연속미분가능하므로 $\mathcal{L}$은 라그랑지언이다. $q : I \to \mathbb{R}^n$이 $\mathcal{D}$ 안에 있는 두 번 연속미분가능한 곡선이면, $t$에서의 값이 $(t, q(t), q'(t))$인 곡선은 연속미분가능하고 $\mathcal{L}_v$는 연속미분가능하므로 [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (3)과 연쇄법칙 (1)에 의해 $\mathcal{L}_v(t, q, q')$은 미분가능하다. $S$가 $\mathbb{R}^{2n}$의 열린집합이면 $q \frown v \in S$인 $(t, q, v)$ 전체의 집합은 선형사상의 역상이므로 열린집합이다.

**(1)** $q$가 $\mathcal{D}$ 안에 있으므로 $t$에서의 값이 $\mathcal{L}_v(t, q, q')$인 곡선은 $I$에서 미분가능하고, 닫힌구간 $[a, b] \subseteq I$로 제한해도 도함수의 값이 같다. 여러 미지함수의 오일러–라그랑주 방정식의 (2)에 의해, 연속미분가능한 $q|_{[a, b]}$가 극값곡선인 것은 정확히 $[a, b]$의 모든 점에서 $(\mathcal{L}_v(t, q, q'))' = \mathcal{L}_q(t, q, q')$일 때이다. $I$의 모든 점은 $I$에 포함된 어떤 닫힌구간에 들므로 결론이 나온다.

**(2)** $\mathcal{L}(q, v) = \tfrac{1}{2}\sum_{j}\sum_{k} g_{jk}(q)v_jv_k - W(q)$이고 $g_{jk}$, $W$, 좌표 함수가 두 번 연속미분가능하므로 규칙 (1), (2), (5)에 의해 $\mathcal{L}$도 그렇다. $E$도 같다. $v_i$로 미분하면
$$
\begin{aligned}
&\tfrac{1}{2}\sum_{k=1}^{n} g_{ik}(q)v_k + \tfrac{1}{2}\sum_{j=1}^{n} g_{ji}(q)v_j \\
&\quad = \sum_{j=1}^{n} g_{ij}(q)v_j
\end{aligned}
$$
이다($\mathsf{G}(q)$는 대칭이다). 이것을 $v_j$로 미분하면 $g_{ij}(q)$이고, $\mathcal{L}$을 $q_i$로 미분하면 셋째 식이다. 넷째 식은 $\langle \mathsf{G}(q)v, v \rangle - \tfrac{1}{2}\langle \mathsf{G}(q)v, v \rangle + W(q)$를 정리한 것이다.

**(3)** (2)에 의해 $\mathcal{L}_{v_i}(q, q') = \sum_j g_{ij}(q)q_j'$이다. 연쇄법칙 (2)에 의해 $(g_{ij}(q))' = \sum_k \partial_k g_{ij}(q)q_k'$이므로
$$
\begin{aligned}
&\bigl(\mathcal{L}_{v_i}(q, q')\bigr)' \\
&= \sum_{j=1}^{n} g_{ij}(q)\,q_j'' \\
&\quad + \sum_{j=1}^{n}\sum_{k=1}^{n} \partial_k g_{ij}(q)\,q_j'q_k'
\end{aligned}
$$
이다. 이것이 (2)의 $\mathcal{L}_{q_i}(q, q')$과 같다는 식을 옮겨 적으면 성분식이다.

**(4)** $U \frown \mathbb{R}^n$이 열린집합인 것은 뉴턴 방정식과 상태공간의 (1)의 첫 문장이다. $g_{ij}$와 $W$가 $k + 1$번 연속미분가능하면 그 편도함수는 $k$번 연속미분가능하므로 규칙 (1), (2), (5)에 의해 $\mathbf{s}$의 성분은 $k$번 연속미분가능하다. 양의 정부호 행렬의 (6)의 (i)에 의해 $\det \mathsf{G}(a) \ne 0$이므로 규칙 (8)에 의해 $\mathsf{G}(a)^{-1}$의 성분도 $k$번 연속미분가능하다. 따라서 규칙 (2), (4)에 의해 $f$는 $k$번 연속미분가능하다. 가정이 $k = 1$의 경우를 준다.

$q$가 해이면 (3)에 의해 $\mathsf{G}(q)q'' = -\mathbf{s}(q, q')$이므로 $(q \frown q')' = q' \frown q'' = f(q \frown q')$이다. 거꾸로 $q \frown v$가 $x' = f(x)$의 해이면 $q' = v$이고 $v' = -\mathsf{G}(q)^{-1}\mathbf{s}(q, v)$이다. $q$와 $v$는 연속이므로 $v'$도 연속이고 $q$는 두 번 연속미분가능하다. $\mathsf{G}(q)q'' = -\mathbf{s}(q, q')$이므로 (3)에 의해 $q$는 해이다.

**(5)** $f$는 연속미분가능하므로 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. 그 항목의 (1)에 의해 초깃값 문제 $x' = f(x)$, $x(t_0) = a \frown b$의 최대 해 $x : J \to \mathbb{R}^{2n}$이 있고 $J$는 최댓값도 최솟값도 갖지 않는다. (4)에 의해 $x = q \frown q'$이고 $q$는 처음 조건을 만족하는 해이다. $z : I' \to \mathbb{R}^n$이 같은 처음 조건의 해이면 $z \frown z'$은 같은 초깃값 문제의 해이므로 [[maximal-solution|최대 해]]의 (2)에 의해 $I' \subseteq J$이고 $z = q|_{I'}$이다. 이런 성질을 가진 해가 둘이면 서로 상대의 제한이므로 같다.

(ii) 평형점과 점근 안정의 (2)에 의해, $t$에서의 값이 $x(t + t_0)$인 곡선은 $a \frown b$에서 출발한 최대 해이고 정의역은 $\{t - t_0 : t \in J\}$이다. 여기에 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i), (ii)를 쓰면 된다.

**(6)** $q$가 해이면 (2)에 의해 $E(q, q') = \langle \mathcal{L}_v(q, q'), q' \rangle - \mathcal{L}(q, q')$이다. 곡선 (3)과 연쇄법칙 (2)로 미분하면
$$
\begin{aligned}
&\langle (\mathcal{L}_v)', q' \rangle + \langle \mathcal{L}_v, q'' \rangle \\
&\quad - \langle \mathcal{L}_q, q' \rangle - \langle \mathcal{L}_v, q'' \rangle \\
&= \langle (\mathcal{L}_v)' - \mathcal{L}_q, q' \rangle = 0
\end{aligned}
$$
이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $E(q, q')$은 상수이다. (4)에 의해 $x' = f(x)$의 해는 모두 $q \frown q'$ 꼴이므로 해를 따른 도함수와 제일적분의 (2)에 의해 $E$는 제일적분이다. $f(a \frown b) = 0$인 것은 $b = 0$이고 $\mathbf{s}(a, b) = 0$인 것과 같고, $\mathbf{s}(a, 0) = \operatorname{grad} W(a)$이다.

**(7)** $g_{ij}$가 상수이면 그 편도함수가 $0$이므로 (3)의 성분식은 $\mathsf{M}q'' = -\operatorname{grad} W(q)$이다. $\operatorname{grad} W$는 연속미분가능하므로 이것은 뉴턴 방정식이고, 그 해는 뉴턴 방정식과 상태공간의 (1)의 (iii)에 의해 두 번 연속미분가능하다.

**(8)** $\mathbf{x}$가 세 번 연속미분가능하므로 제1 기본 형식의 계수는 두 번 연속미분가능한 함수의 곱의 합이고 두 번 연속미분가능하다. 제1 기본 형식의 (3)에 의해 $\mathbf{I}_{\mathbf{x}}(q)$는 양의 정부호 대칭행렬이므로 $\mathcal{L}$은 자연 라그랑지언이고, [[geodesics-as-extremals|극값곡선으로 본 측지선]]의 $L$과 같은 함수이다. 그 항목의 (1)에 의해 닫힌구간 위에서 극값곡선인 것과 측지선인 것은 같다. 측지선의 조건은 $t$마다의 조건이므로 $c$가 측지선인 것은 $I$에 포함된 모든 닫힌구간으로 제한한 것이 측지선인 것과 같다. (1)을 쓰면 결론이 나온다.
:::

## 예시와 반례

:::example[변수가 하나일 때]
$n = 1$이면 $\mathsf{G}(q)$는 양수인 함수 $g$ 하나이고 $\mathcal{L}(q, v) = \tfrac{1}{2}g(q)v^2 - W(q)$입니다. (3)의 식은 $g(q)q'' + g'(q)(q')^2 - \tfrac{1}{2}g'(q)(q')^2 = -W'(q)$, 곧
$$
g(q)q'' + \tfrac{1}{2}g'(q)(q')^2 = -W'(q)
$$
입니다. $U = \{q : q > 0\}$, $g(q) = q^2$, $W = 0$이면 $q^2q'' + q(q')^2 = 0$이고, 이것은 $q\,(qq')' = 0$이므로 $(\tfrac{1}{2}q^2)'' = 0$입니다. 따라서 해는 $q = \sqrt{\alpha + \beta t}$ 꼴이고 $\beta \ne 0$이면 유한한 시각에 $U$의 끝 $0$에 이르러 끝납니다. 퍼텐셜 에너지가 없어도 최대 해가 모든 시각에서 있다고 할 수 없습니다.
:::

:::counterexample[속도의 제곱이 든 항을 빠뜨리면]
$\mathcal{L}$에서 $\mathsf{G}(q)q'' = -\operatorname{grad} W(q)$를 읽어 내고 싶어질 수 있지만, $\mathsf{G}$가 상수가 아니면 일반적으로 틀린 식입니다. 위의 예에서 $q(t) = 1 + t$($-1 < t$)는 $q'' = 0$이므로 $g(q)q'' = 0$을 만족합니다. 그러나 에너지 $\tfrac{1}{2}q^2(q')^2 = \tfrac{1}{2}(1 + t)^2$이 일정하지 않으므로 (6)에 의해 라그랑주 방정식의 해가 아닙니다.
:::

:::counterexample[질량 행렬이 양의 정부호가 아니면]
$n = 1$이고 $\mathcal{L}(q, v) = -W(q)$, 곧 $g = 0$이라 합시다. $\mathcal{L}$은 두 번 연속미분가능하므로 라그랑지언이지만 라그랑주 방정식은 $0 = -W'(q)$입니다. $W(q) = q$이면 해가 하나도 없고, $W = 0$이면 두 번 연속미분가능한 모든 곡선이 해입니다. (5)와 같은 존재와 유일성은 가속도에 대해 풀 수 있다는 것에서 나옵니다.
:::

## 확인 질문

:::check[에너지가 일정한 두 번 연속미분가능한 곡선은 라그랑주 방정식의 해인가?]
일반적으로 아닙니다. $n = 1$이라도 상수 곡선 $q(t) = a$의 에너지는 $W(a)$로 일정하지만, $W'(a) \ne 0$이면 해가 아닙니다. (6)의 계산은 $\langle (\mathcal{L}_v)' - \mathcal{L}_q, q' \rangle = 0$만 주고, $q' = 0$인 시각에는 아무것도 말하지 않습니다.
:::

:::check[$W$에 상수를 더하면 라그랑주 방정식이 달라지는가? $\mathcal{L}$에 양수를 곱하면 어떤가?]
둘 다 해가 달라지지 않습니다. 상수를 더하면 $\mathcal{L}_q$와 $\mathcal{L}_v$가 그대로이고, 양수 $\alpha$를 곱하면 방정식의 양변에 $\alpha$가 곱해집니다. 다만 에너지는 상수만큼, 또는 $\alpha$배로 달라집니다.
:::
