---
title: 유계 제어의 도달집합
title_en: Reachable Sets with Bounded Controls
aliases: [유계 제어, 제약이 있는 제어의 도달집합, bounded control, accessible set with control constraints]
kind: proposition
field: control-theory
msc: ["93B03", "93C05"]
level: undergrad
summary: 제어의 성분마다 크기를 1 이하로 묶었을 때 원점에서 시간 T 에 갈 수 있는 점의 집합은 대칭인 유계 볼록집합이고, 도달가능한 부분공간 안에서 원점 둘레의 공을 포함한다. 시간이 늘어도 이 집합은 줄지 않고, 늘어난 시간이 짧으면 조금만 커진다.
requires: [linear-control-system, reachable-set-and-controllability, controllability-gramian, kalman-rank-condition, piecewise-c1-function, properties-of-matrix-exponential, derivative-of-matrix-exponential, matrix-valued-functions, norm-in-inner-product-space, orthogonal-complement, operator-norm, convex-set, extreme-value-theorem, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.1.2 소절 With control constraints, Proposition 1 (p.12); 1.1.3 소절 Geometry of accessible sets, Theorem 5 와 그 증명 (pp.18–19)"
    checked: original
    note: "출처 Theorem 5(p.18)는 값이 콤팩트 집합 Ω 에 드는 제어의 도달집합이 콤팩트이고 볼록이며 시각에 연속으로 달라진다고 진술한다. 제어는 L^∞ 함수이고 계수는 시각에 따라 달라도 된다. 이 항목은 조각마다 연속인 제어, 상수인 A 와 B, Ω = [−1, 1]^m 인 경우에 볼록성, 유계, 시각에 따른 변화를 다루고, 콤팩트성은 '도달집합의 콤팩트성과 경계의 제어'에서 따로 증명한다. (2)의 공은 출처 Proposition 1(p.12), 곧 0 이 Ω 의 안쪽 점이고 칼만의 조건이 성립하면 시간 T 의 도달집합이 e^{TA}x₀ 의 근방을 포함한다는 것을 도달가능한 부분공간 안에서 말한 것이다. (4)는 출처의 하우스도르프 거리에 관한 연속을 상수를 밝혀 적은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 열이 $b_1, \dots, b_m$인 $n \times m$ 실행렬이다. 제어와 상태, 제어계 $x' = Ax + Bu$는 [[linear-control-system|선형 제어계]]의 것이고, $\mathcal{R}$은 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간이다. 행렬 지수 $\exp(tA)$를 $e^{tA}$로 쓰고, $\lVert \cdot \rVert$는 $\mathbb{R}^n$의 [[norm-in-inner-product-space|노름]]이다. 성분이 조각마다 연속인 함수의 적분은 성분마다의 적분이다.

**유계 제어.** $T > 0$이라 하자. $[0, T]$ 위의 제어 $u = (u_1, \dots, u_m)$이 유한 개의 시각을 빼고 모든 $i$에서 $|u_i(s)| \le 1$을 만족할 때 $u$를 **유계 제어**(bounded control)라 한다. 이 이름은 늘 상한이 $1$이라는 뜻으로 쓴다.

**유계 제어의 도달집합.** $T > 0$이면
$$
\begin{aligned}
\mathsf{K}_T = \Bigl\{ &\int_0^T e^{(T - s)A}Bu(s)\,ds : \\
&u\text{는 } [0, T] \text{ 위의 유계 제어} \Bigr\}
\end{aligned}
$$
라 하고 $\mathsf{K}_0 = \{0\}$이라 한다. $A$와 $B$를 밝힐 때는 $\mathsf{K}_T(A, B)$로 쓴다. 다음이 성립한다. $S$, $T$는 $0$ 이상인 실수이다.

1. (시간을 뒤집은 꼴) $T > 0$이면
   $$
   \begin{aligned}
   &\mathsf{K}_T = \Bigl\{ \int_0^T e^{rA}Bv(r)\,dr : \\
   &\quad v\text{는 } [0, T] \text{ 위의 유계 제어} \Bigr\}
   \end{aligned}
   $$
   이다.
2. (모양) $\mathsf{K}_T$는 [[convex-set|볼록집합]]이고 유계이며 $\mathcal{R}$에 포함된다. $x \in \mathsf{K}_T$이면 $-x \in \mathsf{K}_T$이다. $T > 0$이면 $\rho > 0$이 있어 $\lVert z \rVert \le \rho$인 모든 $z \in \mathcal{R}$이 $\mathsf{K}_T$에 든다. 따라서 $T > 0$이면 $\mathsf{K}_T$는 $\mathcal{R}$을 생성한다.
3. (시간을 잇기) $\mathsf{K}_{S + T} = \{x + e^{SA}y : x \in \mathsf{K}_S,\ y \in \mathsf{K}_T\}$이다. 특히 $S \le T$이면 $\mathsf{K}_S \subseteq \mathsf{K}_T$이다.
4. (시간이 조금 다를 때) $T_0 > 0$이면 $0 \le r \le T_0$인 모든 $r$에서 $\sum_{i=1}^{m} \lVert e^{rA}b_i \rVert \le c$인 실수 $c$가 있다. 그런 $c$와 $0 \le S \le T \le T_0$에 대하여, $x \in \mathsf{K}_T$이면 $\lVert x - y \rVert \le c(T - S)$인 $y \in \mathsf{K}_S$가 있다. 특히 $x \in \mathsf{K}_T$이면 $\lVert x \rVert \le cT$이다.
5. (두 점 사이) $T > 0$이고 $x_0, x_1 \in \mathbb{R}^n$이라 하자. 상태를 시간 $T$에 $x_0$에서 $x_1$로 보내는 유계 제어가 있는 것은 정확히
   $$
   x_1 - e^{TA}x_0 \in \mathsf{K}_T
   $$
   일 때이다.
6. (열을 나누기) $I \subseteq \{1, \dots, m\}$이고, $B_I$는 $i \notin I$인 열 $b_i$를 모두 $0$으로 바꾼 행렬, $B'$은 $i \in I$인 열 $b_i$를 모두 $0$으로 바꾼 행렬이라 하자. 그러면 $\mathsf{K}_T(A, B) = \{x + y : x \in \mathsf{K}_T(A, B_I),\ y \in \mathsf{K}_T(A, B')\}$이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, and $B$ a real $n \times m$ matrix with columns $b_1, \dots, b_m$. Controls, states and the control system $x' = Ax + Bu$ are those of the entry on linear control systems, and $\mathcal{R}$ is the reachable subspace of the Kalman rank condition. We write $e^{tA}$ for $\exp(tA)$, and $\lVert \cdot \rVert$ is the norm of $\mathbb{R}^n$. Integrals of functions with piecewise continuous components are taken componentwise.

**Bounded controls.** Let $T > 0$. A control $u = (u_1, \dots, u_m)$ on $[0, T]$ is called a **bounded control** if, except at finitely many times, $|u_i(s)| \le 1$ for all $i$. The name always refers to the bound $1$.

**Reachable set with bounded controls.** For $T > 0$ let
$$
\begin{aligned}
\mathsf{K}_T = \Bigl\{ &\int_0^T e^{(T - s)A}Bu(s)\,ds : \\
&u \text{ a bounded control on } [0, T] \Bigr\},
\end{aligned}
$$
and let $\mathsf{K}_0 = \{0\}$. We write $\mathsf{K}_T(A, B)$ when $A$ and $B$ are to be shown. The following hold; $S$, $T$ are real numbers $\ge 0$.

1. (Reversed time) If $T > 0$, then
   $$
   \begin{aligned}
   &\mathsf{K}_T = \Bigl\{ \int_0^T e^{rA}Bv(r)\,dr : \\
   &\quad v \text{ a bounded control on } [0, T] \Bigr\}.
   \end{aligned}
   $$
2. (Shape) $\mathsf{K}_T$ is convex, bounded and contained in $\mathcal{R}$. If $x \in \mathsf{K}_T$, then $-x \in \mathsf{K}_T$. If $T > 0$, there is $\rho > 0$ such that every $z \in \mathcal{R}$ with $\lVert z \rVert \le \rho$ lies in $\mathsf{K}_T$. Hence $\mathsf{K}_T$ spans $\mathcal{R}$ if $T > 0$.
3. (Joining times) $\mathsf{K}_{S + T} = \{x + e^{SA}y : x \in \mathsf{K}_S,\ y \in \mathsf{K}_T\}$. In particular $\mathsf{K}_S \subseteq \mathsf{K}_T$ if $S \le T$.
4. (Slightly different times) If $T_0 > 0$, there is a real number $c$ with $\sum_{i=1}^{m} \lVert e^{rA}b_i \rVert \le c$ for all $0 \le r \le T_0$. For such a $c$ and $0 \le S \le T \le T_0$, every $x \in \mathsf{K}_T$ has a $y \in \mathsf{K}_S$ with $\lVert x - y \rVert \le c(T - S)$. In particular $\lVert x \rVert \le cT$ for $x \in \mathsf{K}_T$.
5. (Between two points) Let $T > 0$ and $x_0, x_1 \in \mathbb{R}^n$. There is a bounded control steering the state from $x_0$ to $x_1$ in time $T$ if and only if $x_1 - e^{TA}x_0 \in \mathsf{K}_T$.
6. (Splitting the columns) Let $I \subseteq \{1, \dots, m\}$, let $B_I$ be obtained from $B$ by replacing all columns $b_i$ with $i \notin I$ by $0$, and let $B'$ be obtained by replacing all columns $b_i$ with $i \in I$ by $0$. Then $\mathsf{K}_T(A, B) = \{x + y : x \in \mathsf{K}_T(A, B_I),\ y \in \mathsf{K}_T(A, B')\}$.
:::

## 직관

실제의 엔진은 낼 수 있는 힘에 한계가 있습니다. 힘에 한계가 없으면 갈 수 있는 곳이 부분공간 $\mathcal{R}$ 전체이고 시간은 아무리 짧아도 됩니다. 한계를 두면 사정이 달라집니다. 짧은 시간에는 가까운 곳에만 갈 수 있습니다. $\mathsf{K}_T$는 원점에서 출발해 시간 $T$를 정확히 썼을 때 갈 수 있는 곳을 모은 것입니다.

이 집합은 물웅덩이가 번지는 것처럼 자랍니다. 시간이 늘어도 줄지 않고((3)), 잠깐 사이에는 조금만 커집니다((4)). (3)의 "줄지 않는다"는 원점에 가만히 있을 수 있기 때문에 성립합니다. 처음에 제어를 $0$으로 두고 기다리다가 뒤늦게 출발하면 되기 때문입니다. 출발점이 원점이 아니면 기다리는 동안 상태가 저절로 움직이므로, 이 말이 통하지 않을 수 있습니다.

(5)는 두 점 사이의 문제를 원점에서 출발하는 문제로 바꿉니다. 제어를 하지 않았을 때의 도착점 $e^{TA}x_0$과 목표 $x_1$의 차이를 제어가 메워야 하고, 메울 수 있는 차이의 전체가 $\mathsf{K}_T$입니다.

## 증명

:::idea
적분은 제어에 대하여 선형이므로 볼록성과 대칭성은 제어의 볼록성과 대칭성에서 나온다. 원점 둘레의 공은 그람 행렬로 만든 제어의 크기가 목표의 크기에 비례한다는 것으로 얻는다. 시간에 관한 것은 뒤집은 꼴 (1)에서 적분 구간을 나누면 된다.
:::

:::hint
(3)과 (4)에서 $\int_0^T e^{(T-s)A}Bu(s)\,ds$를 그대로 쓰면 $T$가 피적분함수에도 들어 있어 번거롭습니다. (1)의 꼴에서는 $T$가 적분 구간에만 나옵니다.
:::

:::hint
(2)의 공은 [[controllability-gramian|제어가능성 그람 행렬]] $W_T$로 만드세요. $z \in \mathcal{R}$이면 $W_T\zeta = z$인 $\zeta$를 $z$에 대해 선형으로 정할 수 있습니다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. $t$에서의 값이 $e^{tA}$인 행렬값 함수는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 연속이다. 따라서 $u$가 제어이면 $e^{(T-s)A}Bu(s)$의 성분은 조각 (2)에 의해 조각마다 연속이다.

**보조 사실 (노름과 적분).** $\gamma$가 $[a, b]$ 위의 $\mathbb{R}^n$ 값 함수이고 성분이 조각마다 연속이며, $g$는 $[a, b]$ 위의 조각마다 연속인 실함수이고, 유한 개의 점을 빼고 $\lVert \gamma(s) \rVert \le g(s)$라 하자. 그러면 $\bigl\lVert \int_a^b \gamma \bigr\rVert \le \int_a^b g$이다. $z = \int_a^b \gamma$라 하자. $z = 0$이면 조각 (3)의 (iii)에 의해 오른쪽이 $0$ 이상이다. $z \ne 0$이면 $\nu = \lVert z \rVert^{-1}z$로 두고 조각 (3)의 (ii), (iii)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면 $\lVert z \rVert = \langle \nu, z \rangle = \int_a^b \langle \nu, \gamma(s) \rangle\,ds \le \int_a^b g$이다.

**(1)** $f$가 $[0, T]$ 위의 조각마다 연속인 실함수이면, $r$에서의 값이 $f(T - r)$인 함수 $g$도 조각마다 연속이고 $\int_0^T g = \int_0^T f$이다. 실제로 $w(r) = \int_0^r g + \int_0^{T - r} f$는 조각 (7)에 의해 조각마다 연속미분가능하고, 유한 개의 점을 빼고 $w'(r) = f(T - r) - f(T - r) = 0$이므로 조각 (6)에 의해 상수함수이다. $w(T) = \int_0^T g$이고 $w(0) = \int_0^T f$이다. 이것을 $e^{(T-s)A}Bu(s)$의 성분에 쓰면, $v(r) = u(T - r)$에 대하여
$$
\begin{aligned}
&\int_0^T e^{(T - s)A}Bu(s)\,ds \\
&\quad = \int_0^T e^{rA}Bv(r)\,dr
\end{aligned}
$$
이다. $u$가 유계 제어인 것은 정확히 $v$가 유계 제어일 때이고, $u(s) = v(T - s)$이므로 모든 유계 제어 $v$가 이렇게 얻어진다.

**(6)** $T = 0$이면 두 쪽이 $\{0\}$이다. $T > 0$이라 하자. $Bu = B_Iu + B'u$이므로 $\mathsf{K}_T(A, B)$의 원소는 오른쪽 집합에 든다. 거꾸로 $x$가 유계 제어 $u$로, $y$가 유계 제어 $w$로 주어지면, $i \in I$에서 $u_i$, $i \notin I$에서 $w_i$를 $i$번째 성분으로 하는 유계 제어 $q$에 대하여 $Bq = B_Iu + B'w$이므로 $x + y \in \mathsf{K}_T(A, B)$이다.

**(3)** $S = 0$이거나 $T = 0$이면 $\mathsf{K}_0 = \{0\}$과 $e^{0A} = I_n$에 의해 분명하다. $S, T > 0$이라 하자. $v$가 $[0, S + T]$ 위의 유계 제어이면 조각 (3)의 (ii)와 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (2)에 의해
$$
\begin{aligned}
&\int_0^{S + T} e^{rA}Bv(r)\,dr \\
&\quad = \int_0^S e^{rA}Bv(r)\,dr \\
&\qquad + e^{SA}\int_0^T e^{rA}Bv(S + r)\,dr
\end{aligned}
$$
이다. 둘째 적분에서는 변수를 $S$만큼 옮겼다(조각 (12)). $v$를 $[0, S]$로 제한한 것과 $r$에서의 값이 $v(S + r)$인 함수는 유계 제어이므로, (1)에 의해 왼쪽은 $x + e^{SA}y$ 꼴이다. 거꾸로 $[0, S]$ 위의 유계 제어와 $[0, T]$ 위의 유계 제어가 주어지면 둘을 이어 붙여 $[0, S + T]$ 위의 유계 제어 $v$를 만들 수 있고, 같은 식에 의해 $x + e^{SA}y$ 꼴의 모든 점이 $\mathsf{K}_{S + T}$에 든다. $S \le T$이면 $\mathsf{K}_T = \{x + e^{SA}y : x \in \mathsf{K}_S,\ y \in \mathsf{K}_{T - S}\}$이고 $0 \in \mathsf{K}_{T - S}$이므로 $\mathsf{K}_S \subseteq \mathsf{K}_T$이다.

**(4)** $r$에서의 값이 $\sum_{i=1}^{m}\lVert e^{rA}b_i \rVert$인 함수는 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 $[0, T_0]$에서 최댓값을 갖는다. 이것을 $c$로 잡으면 된다. $S = T$이면 $y = x$로 둔다. $S < T$이고 $x = \int_0^T e^{rA}Bv(r)\,dr$라 하자. $S > 0$이면 $y = \int_0^S e^{rA}Bv(r)\,dr$, $S = 0$이면 $y = 0$으로 두면 $y \in \mathsf{K}_S$이고 $x - y = \int_S^T e^{rA}Bv(r)\,dr$이다. 유한 개의 $r$를 빼고
$$
\begin{aligned}
\lVert e^{rA}Bv(r) \rVert &= \Bigl\lVert \sum_{i=1}^{m} v_i(r)e^{rA}b_i \Bigr\rVert \\
&\le \sum_{i=1}^{m} \lVert e^{rA}b_i \rVert \le c
\end{aligned}
$$
이므로 보조 사실에 의해 $\lVert x - y \rVert \le c(T - S)$이다. $S = 0$이면 $y = 0$이므로 $\lVert x \rVert \le cT$이다.

**(2)** $T = 0$이면 처음 두 문장은 $\mathsf{K}_0 = \{0\}$에 대한 것으로 분명하다. $T > 0$이라 하자. $u$, $w$가 유계 제어이고 $0 \le t \le 1$이면 $(1 - t)u + tw$와 $-u$도 유계 제어이다. 적분은 제어에 대하여 선형이므로 $\mathsf{K}_T$는 볼록이고 $x$와 함께 $-x$를 품는다. 유계인 것은 (4)이다. [[reachable-set-and-controllability|도달집합과 제어가능성]]의 $\mathcal{R}_T$의 정의에 의해 $\mathsf{K}_T \subseteq \mathcal{R}_T$이고, 칼만의 계수 조건의 (1)에 의해 $\mathcal{R}_T = \mathcal{R}$이다.

$W_T$를 [[controllability-gramian|제어가능성 그람 행렬]]이라 하자. $W_T$는 대칭행렬이고 $\operatorname{Col} W_T = \mathcal{R}$이다. $z \in \mathcal{R}$이고 $W_Tz = 0$이면, 모든 $\zeta$에서 $\langle z, W_T\zeta \rangle = \langle W_Tz, \zeta \rangle = 0$이므로 $z \in \mathcal{R} \cap \mathcal{R}^\perp = \{0\}$이다([[orthogonal-complement|직교 여공간]]의 (2)). 따라서 $W_T$는 유한차원 공간 $\mathcal{R}$에서 $\mathcal{R}$로 가는 단사인 선형사상이고, 역사상 $L : \mathcal{R} \to \mathcal{R}$를 갖는다. $L$ 앞에 $\mathcal{R}$로의 직교사영을 합성한 $\mathbb{R}^n$의 선형사상의 [[operator-norm|연산자 노름]]을 $a$라 하면 모든 $z \in \mathcal{R}$에서 $\lVert Lz \rVert \le a\lVert z \rVert$이다. $z \in \mathcal{R}$에 대하여
$$
u(s) = B^Te^{(T - s)A^T}Lz
$$
로 정한 연속인 제어 $u$는 $\int_0^T e^{(T-s)A}Bu(s)\,ds = W_TLz = z$를 만족한다. $c$를 $T_0 = T$에 대한 (4)의 수라 하면
$$
\begin{aligned}
|u_i(s)| &= |\langle e^{(T - s)A}b_i, Lz \rangle| \\
&\le ca\lVert z \rVert
\end{aligned}
$$
이다. 그러므로 $\rho = (ca + 1)^{-1}$로 두면 $\lVert z \rVert \le \rho$인 모든 $z \in \mathcal{R}$에서 $u$는 유계 제어이고 $z \in \mathsf{K}_T$이다. $0$이 아닌 $z \in \mathcal{R}$은 $\mathsf{K}_T$의 원소 $\rho\lVert z \rVert^{-1}z$의 상수배이므로 $\mathsf{K}_T$는 $\mathcal{R}$을 생성한다.

**(5)** 선형 제어계의 (1)에 의해, 처음 상태가 $x(0) = x_0$인 상태는 $x(T) = e^{TA}x_0 + \int_0^T e^{(T-s)A}Bu(s)\,ds$를 만족한다. 이것이 $x_1$과 같은 유계 제어 $u$가 있는 것은 정확히 $x_1 - e^{TA}x_0 \in \mathsf{K}_T$일 때이다.
:::

## 예시와 반례

:::example[상태가 하나인 두 제어계]
$n = m = 1$이라 하고 $x' = u$를 봅시다. $\int_0^T u$가 가질 수 있는 값은 $-T$ 이상 $T$ 이하인 모든 수이므로 $\mathsf{K}_T = [-T, T]$입니다. 시간이 늘면 한없이 커집니다.

$x' = -x + u$에서는 $e^{rA} = e^{-r}$이고 $\int_0^T e^{-r}\,dr = 1 - e^{-T}$이므로 $\mathsf{K}_T = [-(1 - e^{-T}), 1 - e^{-T}]$입니다. 시간이 늘면 커지지만 어느 $T$에서도 $(-1, 1)$을 벗어나지 못합니다. 이 계는 제어가능하지만, 유계 제어로는 원점에서 $1$에 갈 수 없습니다.
:::

:::example[두 방향을 따로 미는 제어계]
$A$가 $2 \times 2$ 영행렬이고 $B = I_2$이면 $\mathsf{K}_T$는 정사각형 $\{(x, y) : |x| \le T,\ |y| \le T\}$입니다. $I = \{1\}$로 (6)을 쓰면 이 정사각형은 가로 선분 $\{(x, 0) : |x| \le T\}$의 점과 세로 선분 $\{(0, y) : |y| \le T\}$의 점을 더한 것 전체입니다.
:::

:::counterexample[원점이 아닌 곳에서 출발하는 경우]
$x' = x + u$와 출발점 $x_0 = 2$를 봅시다. $\int_0^T e^r\,dr = e^T - 1$이므로, 시간 $T$에 유계 제어로 갈 수 있는 점은 $[2e^T - (e^T - 1),\ 2e^T + (e^T - 1)] = [e^T + 1,\ 3e^T - 1]$입니다. $T$가 $0$에 가까우면 이 구간은 $2$ 가까이에 있고, $T = 2$이면 왼쪽 끝이 $e^2 + 1 > 8$입니다. 출발점이 원점이 아니면 시간이 더 있다고 해서 앞서 갈 수 있던 곳에 다시 갈 수 있는 것은 아닙니다.
:::

## 확인 질문

:::check[A 가 2×2 영행렬이고 B 의 열이 (3, 4) 하나일 때 𝖪₁ 은 무엇인가요?]
$A$가 영행렬이므로 $\int_0^1 Bu = \bigl(\int_0^1 u\bigr)(3, 4)$이고, $\int_0^1 u$는 $[-1, 1]$의 모든 값을 가집니다. 따라서 $\mathsf{K}_1$은 $(-3, -4)$와 $(3, 4)$를 잇는 선분입니다. $\mathcal{R}$은 $(3, 4)$가 생성하는 직선이고, (2)의 $\rho$로는 $5$까지 잡을 수 있습니다.
:::

:::check[B 의 모든 열이 0 이면 (2)는 무엇을 말하나요?]
$\mathcal{R} = \{0\}$이고 모든 $T$에서 $\mathsf{K}_T = \{0\}$입니다. $\mathcal{R}$의 점 가운데 노름이 $\rho$ 이하인 것은 $0$뿐이므로 (2)는 $0 \in \mathsf{K}_T$라는 말입니다.
:::
