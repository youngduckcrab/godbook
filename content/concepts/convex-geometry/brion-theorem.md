---
title: 브리옹의 정리
title_en: Brion's Theorem
aliases: [브리옹 정리, 브리옹 공식, 꼭짓점 뿔, 접뿔, Brion's formula, Brion theorem, vertex cone, tangent cone of a polytope]
kind: theorem
field: convex-geometry
msc: ["52B20", "05A15"]
level: undergrad
summary: "극점이 모두 격자점인 다포체에서, 극점마다 그 자리에서 다포체 쪽으로 뻗은 뿔의 격자점 급수를 만든다. 모든 뿔의 급수를 유한하게 만드는 인수를 하나 곱하면, 뿔들의 급수의 합은 다포체의 격자점 급수에 같은 인수를 곱한 것과 같다. 그런 0 이 아닌 인수는 극점의 차로 적을 수 있다."
requires: [polytope, extreme-point, convex-hull-of-a-set, direction-space-of-a-convex-set, geometric-simplex, convex-function, maximum-of-finite-set, integral-domain, field-of-fractions, binomial-coefficient-identities, compact-metric-closed-and-bounded, lattice-points-on-a-segment, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, module, submodule, regular-triangulation-of-a-polytope, purity-of-the-regular-triangulation, half-open-decomposition, lattice-points-of-a-half-open-cone, lattice-point-series-of-cones]
proof: full
sources:
  - ref: beck-haase-sottile-brion
    loc: "첫머리의 예와 정리의 진술, p.1–3; 'Proofs' 절의 Theorem 7과 Lemma 8, p.7, Theorem 9와 그 뒤의 일반 다포체의 증명, p.8"
    checked: original
    note: "출처는 꼭짓점 뿔의 급수를 유리함수로 보내는 가군 준동형을 만들고(Theorem 7), 직선을 품는 뿔이 0으로 가는 것(Lemma 8)과 단체의 면마다의 뿔의 교대합(Theorem 9)에서 단체의 경우를 얻는다. 일반 다포체는 단체로 나눈 뒤 조금 늘이고 옮겨 어느 벽에도 격자점이 놓이지 않게 해서 넓힌다. 이 항목은 유리함수 대신 공통으로 곱하는 원소로 진술하고, 늘이고 옮기는 대신 반열린 분해를 쓴다. 교대합은 반열린 단체에 바로 쓰는데, 닫힌 단체에서는 Theorem 9의 등식이 된다. 출처는 꼭짓점 뿔을 모서리 방향이 생성하는 뿔로 적고, 이 항목은 다포체의 점들로 정한다. 출처 p.2는 모서리의 방향이 유리수이면 된다고 적으며, 이 항목은 극점이 격자점인 경우만 다룬다. 예시 '길이가 2인 선분'은 출처 p.1의 구간 [1, 5]의 계산과, 예시 '삼각형 하나'와 확인 질문 '단위 정사각형'은 p.2의 사각형의 계산과 같은 발상이다."
  - ref: koppe-verdoolaege-half-open
    loc: "3.2 절, 식 (28), p.12"
    checked: original
    note: "출처는 브리옹의 정리를 인용해, 부등식의 오른쪽 변이 매개변수인 다포체의 생성함수를 꼭짓점마다의 뿔의 생성함수의 합으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이고 $P \subseteq \mathbb{R}^N$은 [[extreme-point|극점]]이 모두 [[lattice-points-on-a-segment|격자점]]인 [[polytope|다포체]]이다. 곧 $\operatorname{ext} P \subseteq \mathbb{Z}^N$이다. $P$의 [[direction-space-of-a-convex-set|차원]]은 $N$보다 작아도 되고 $0$이어도 된다. $m = |\operatorname{ext} P|$라 하고 번호를 붙여 $\operatorname{ext} P = \{v_1, \dots, v_m\}$으로 쓴다. 받침이 유한한 형식 급수의 환 $\mathcal{A}_N$, 그 원소 $z^w$, 집합 $X$의 격자점 급수 $[X]$는 [[lattice-point-series-of-cones|격자점의 형식 급수]]의 것이다.

**꼭짓점 뿔.** $v \in \operatorname{ext} P$에 대하여
$$
\begin{aligned}
T_v(P) = \{&v + t(y - v) : \\
&y \in P,\ t \ge 0\}
\end{aligned}
$$
로 두고 $v$에서의 $P$의 **꼭짓점 뿔**(vertex cone)이라 한다. $t$는 실수이다. $P \subseteq T_v(P)$이다.

1. (꼭짓점 뿔의 모양) $v \in \operatorname{ext} P$, $x \in \mathbb{R}^N$이라 하자.
   - (i) $x \in T_v(P)$인 것은 정확히, 어떤 실수 $s_0 > 0$이 있어 $0 < s \le s_0$인 모든 $s$에서 $v + s(x - v) \in P$일 때이다.
   - (ii) $T_v(P)$는 $0$ 이상인 실수 $c_1, \dots, c_m$으로 $v + \sum_{j=1}^{m} c_j(v_j - v)$로 쓰이는 점 전체의 집합이다.
2. (차를 없애는 원소) $u_P$를 $1 \le i < j \le m$인 모든 $(i, j)$에 걸친 $1 - z^{v_j - v_i}$의 곱이라 하자. $u_P \ne 0$이고
   $$
   u_P \Bigl([P] - \sum_{v \in \operatorname{ext} P} [T_v(P)]\Bigr) = 0
   $$
   이다.
3. (브리옹의 정리) $g \in \mathcal{A}_N$이고 모든 $v \in \operatorname{ext} P$에서 $g[T_v(P)] \in \mathcal{A}_N$이면
   $$
   \sum_{v \in \operatorname{ext} P} g[T_v(P)] = g[P]
   $$
   이다.
4. (유한하게 만드는 원소) $1 \le i \le m$이면
   $$
   \begin{aligned}
   &\Bigl(\,\prod_{j \in \{1, \dots, m\} - \{i\}} (1 - z^{v_j - v_i})\Bigr) \\
   &\qquad \cdot [T_{v_i}(P)] \in \mathcal{A}_N
   \end{aligned}
   $$
   이다. 따라서 $i \ne j$인 모든 $(i, j)$에 걸친 $1 - z^{v_j - v_i}$의 곱을 $g_P$라 하면, $g_P \ne 0$이고 $g = g_P$는 (3)의 가정을 만족한다.
:::

:::english
$N$ is a natural number and $P \subseteq \mathbb{R}^N$ is a polytope all of whose extreme points are lattice points, that is, $\operatorname{ext} P \subseteq \mathbb{Z}^N$. The dimension of $P$ may be less than $N$ and may be $0$. Let $m = |\operatorname{ext} P|$ and number the extreme points as $\operatorname{ext} P = \{v_1, \dots, v_m\}$. The ring $\mathcal{A}_N$ of formal series with finite support, its elements $z^w$, and the lattice point series $[X]$ of a set $X$ are those of the entry on formal series over lattice points.

**Vertex cones.** For $v \in \operatorname{ext} P$ put
$$
\begin{aligned}
T_v(P) = \{&v + t(y - v) : \\
&y \in P,\ t \ge 0\}
\end{aligned}
$$
and call it the **vertex cone** of $P$ at $v$. Here $t$ is real. We have $P \subseteq T_v(P)$.

1. (Shape of the vertex cones) Let $v \in \operatorname{ext} P$ and $x \in \mathbb{R}^N$.
   - (i) $x \in T_v(P)$ exactly when there is a real number $s_0 > 0$ such that $v + s(x - v) \in P$ for all $s$ with $0 < s \le s_0$.
   - (ii) $T_v(P)$ is the set of all points written as $v + \sum_{j=1}^{m} c_j(v_j - v)$ with real numbers $c_1, \dots, c_m \ge 0$.
2. (An element killing the difference) Let $u_P$ be the product of $1 - z^{v_j - v_i}$ over all $(i, j)$ with $1 \le i < j \le m$. Then $u_P \ne 0$ and
   $$
   u_P \Bigl([P] - \sum_{v \in \operatorname{ext} P} [T_v(P)]\Bigr) = 0.
   $$
3. (Brion's theorem) If $g \in \mathcal{A}_N$ and $g[T_v(P)] \in \mathcal{A}_N$ for all $v \in \operatorname{ext} P$, then
   $$
   \sum_{v \in \operatorname{ext} P} g[T_v(P)] = g[P].
   $$
4. (An element making the series finite) If $1 \le i \le m$, then
   $$
   \begin{aligned}
   &\Bigl(\,\prod_{j \in \{1, \dots, m\} - \{i\}} (1 - z^{v_j - v_i})\Bigr) \\
   &\qquad \cdot [T_{v_i}(P)] \in \mathcal{A}_N.
   \end{aligned}
   $$
   Hence, if $g_P$ is the product of $1 - z^{v_j - v_i}$ over all $(i, j)$ with $i \ne j$, then $g_P \ne 0$ and $g = g_P$ satisfies the hypothesis of (3).
:::

## 직관

다포체의 한 극점에 아주 가까이 서면 그 극점에 모인 면들만 보이고 나머지는 보이지 않습니다. 꼭짓점 뿔은 이때 보이는 모양을 끝없이 늘인 것입니다. 브리옹의 정리는 극점마다 본 모양만 모아도 다포체 전체의 격자점 목록을 되찾을 수 있다고 말합니다.

그냥 더하면 맞지 않습니다. 선분 $[0, 2]$의 두 꼭짓점 뿔은 $0$에서 오른쪽으로 가는 반직선과 $2$에서 왼쪽으로 가는 반직선이고, 둘을 더하면 선분의 점은 두 번, 나머지 점은 한 번 세어집니다. 곧 남는 것은 모든 자리에 $1$이 적힌 직선 하나입니다. 이 직선은 한 칸 밀어도 그대로이므로 $1 - z$를 곱하면 사라집니다.

높은 차원에서도 남는 것은 한 격자 방향으로 밀어도 변하지 않는 집합들의 급수를 더하고 뺀 것뿐이고, 그 방향은 집합마다 다를 수 있습니다. 이런 것은 $0$이 아닌 인수를 곱해 없앨 수 있습니다((2)). 양쪽이 모두 유한한 급수가 되면 정역 안의 이야기가 되므로, 없애려고 곱한 인수를 다시 지울 수 있습니다((3)).

극점이 모두 격자점인 다포체를 이 강의의 7단원에서는 [[lattice-polytope-and-counting-function|격자 다포체]]라 부릅니다. 거기서는 다포체를 늘여 가며 격자점의 개수를 세고, 여기서는 다포체를 그대로 두고 격자점의 목록을 봅니다.

## 증명

:::idea
반열린 분해의 조각마다 그 조각의 부등식 가운데 몇 개를 버린 집합들을 만든다. 모든 부분집합에 걸친 교대합은 $0$이다. 아무것도 버리지 않은 것이 조각 자신이다. 한 극점의 좌표에 대한 부등식만 버리면 그 극점을 지나는 벽들만 남아 뿔이 된다. 둘 이상을 버린 것은 두 극점의 차만큼 밀어도 변하지 않는다. 한 극점을 지나는 뿔들을 모으면 다포체의 꼭짓점 뿔이 된다.
:::

:::hint
단체에서 꼭짓점 $u$의 무게중심 좌표에 대한 부등식은 $u$의 맞은편 벽에 대한 것입니다. 꼭짓점 $v$의 좌표에 대한 부등식 하나만 버리면 무엇이 남습니까?
:::

:::hint
$x$가 꼭짓점 뿔에 들면 $v + s(x - v)$는 작은 $s$에서 다포체에 듭니다. 이 점이 반열린 분해의 어느 조각에 드는지 봅니다. 무게중심 좌표는 $s$의 일차식입니다.
:::

:::proof
**(1)의 증명.** (i) $x = v + t(y - v)$, $y \in P$, $t \ge 0$이라 하자. $t = 0$이면 $x = v$이고 모든 $s$에서 $v + s(x - v) = v \in P$이다. $t > 0$이면 $0 < s \le t^{-1}$일 때 $v + s(x - v) = (1 - st)v + sty$이고, $0 < st \le 1$이고 $P$는 볼록이므로 이 점은 $P$에 든다. 거꾸로 어떤 $s > 0$에서 $y = v + s(x - v) \in P$이면 $x = v + s^{-1}(y - v) \in T_v(P)$이다.

(ii) $y \in P = \operatorname{conv}(\operatorname{ext} P)$([[polytope|다포체]]의 (1)의 (ii))이면 합이 $1$인 $0$ 이상의 실수 $\mu_1, \dots, \mu_m$으로 $y = \sum_j \mu_j v_j$이고([[convex-hull-of-a-set|볼록 껍질]]의 (1)의 (i)), $v + t(y - v) = v + \sum_j t\mu_j(v_j - v)$이다. 거꾸로 $c_1, \dots, c_m \ge 0$이고 $t = \sum_j c_j$라 하자. $t = 0$이면 모든 $c_j = 0$이고 점은 $v$이다. $t > 0$이면 $y = \sum_j t^{-1}c_j v_j \in P$이고 $v + \sum_j c_j(v_j - v) = v + t(y - v)$이다.

**조각과 뿔.** $d = \dim P$라 하고 $E$를 [[half-open-decomposition|반열린 분해]]의 것, 곧 $p \in P$에 대한 $p + \operatorname{Dir} P$라 하자. [[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (1)의 (ii)에 의해 $P$의 구별하는 무게 $\omega$가 있고, 반열린 분해의 (1)에 의해 기준점 $q$가 있다. 이 둘이 정하는 $\mathcal{K}^{(d)}$, $\beta_{A,u}$, $I_A$, $H_A$를 쓴다. $A \in \mathcal{K}^{(d)}$는 $\operatorname{ext} P$의 부분집합이고 원소가 $d + 1$개이다. $A \in \mathcal{K}^{(d)}$이고 $F \subseteq A$일 때, 다음을 만족하는 $x \in E$ 전체의 집합을 $K_{A,F}$라 하자.

- 모든 $u \in A - F$에서 $\beta_{A,u}(x) \ge 0$이고, $u \in I_A - F$이면 $\beta_{A,u}(x) > 0$이다.

$K_{A,\emptyset} = H_A$이다. $\beta_{A,u}$는 [[convex-function|아핀 함수]]이다. [[purity-of-the-regular-triangulation|차원이 가장 높은 단체로 덮기]]를 줄여 순수성 항목이라 부른다. $x \in E$이면 그 항목의 (4)의 (i)에 의해 $\sum_{u \in A} \beta_{A,u}(x) = 1$이고 $\sum_{u \in A} \beta_{A,u}(x)\,u = x$이다.

**(가) 교대합.** $A \in \mathcal{K}^{(d)}$이면 $\mathcal{S}_N$에서
$$
\sum_{F \subseteq A} (-1)^{|F|}\,[K_{A,F}] = 0
$$
임을 보이자. 합은 $A$의 부분집합 전체에 걸친다. 격자점 $x$에서의 값을 본다. $x \notin E$이면 모든 항의 값이 $0$이다. $x \in E$라 하고, $\beta_{A,u}(x) < 0$이거나, $\beta_{A,u}(x) = 0$이고 $u \in I_A$인 $u \in A$ 전체의 집합을 $J$라 하자. $x \in K_{A,F}$인 것은 정확히 $J \subseteq F$일 때이다. $\beta_{A,u}(x)$들의 합이 $1$이므로 $\beta_{A,u}(x) > 0$인 $u$가 있고, 그 $u$는 $J$에 들지 않는다. 곧 $A - J \ne \emptyset$이다. $J \subseteq F \subseteq A$인 $F$는 $L \subseteq A - J$에 대한 $J \cup L$로 정확히 한 번씩 나오므로, $x$에서의 값은
$$
\begin{aligned}
&\sum_{J \subseteq F \subseteq A} (-1)^{|F|} \\
&\quad = (-1)^{|J|} \sum_{L \subseteq A - J} (-1)^{|L|} = 0
\end{aligned}
$$
이다. 마지막 등호는 [[binomial-coefficient-identities|이항계수의 항등식]]의 (6)이다. 그 항목의 합은 실수의 합이지만, 정수를 실수로 보는 함수가 덧셈군의 준동형이므로 정수의 합과 같은 수이다([[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (5)의 (i)).

$F = \emptyset$인 항과 $|F| = 1$인 항을 옮겨 적으면
$$
[H_A] = \sum_{v \in A} [K_{A,\{v\}}] + R_A
$$
이다. 여기서 $R_A$는 $F \subseteq A$, $|F| \ge 2$인 모든 $F$에 걸친 $(-1)^{|F| - 1}[K_{A,F}]$의 합이다. 그런 $F$가 없으면 $R_A = 0$이다.

**(나) $u_P R_A = 0$이다.** $F \subseteq A$이고 $|F| \ge 2$라 하자. $v_i, v_j \in F$이고 $i < j$인 $i$, $j$가 있다. $w = v_j - v_i$로 두자. $w \in \operatorname{Dir} P$이므로 $x \in E$인 것과 $x + w \in E$인 것은 같은 말이다. $u \in A - F$이면 $u$는 $v_i$도 $v_j$도 아니므로 순수성 항목의 (4)의 (iii)에 의해 $\beta_{A,u}(v_i) = \beta_{A,u}(v_j) = 0$이다. $\beta_{A,u}$는 선형사상에 상수를 더한 것이므로
$$
\begin{aligned}
&\beta_{A,u}(x + w) \\
&\quad = \beta_{A,u}(x) + \beta_{A,u}(v_j) - \beta_{A,u}(v_i) \\
&\quad = \beta_{A,u}(x)
\end{aligned}
$$
이다. 따라서 $w + K_{A,F} = K_{A,F}$이고, 격자점의 형식 급수의 (5)의 (ii)에 의해 $(1 - z^w)[K_{A,F}] = 0$이다. $u_P$는 $1 - z^w$를 인수로 가지므로([[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 (6)의 (iii)) $u_P[K_{A,F}] = 0$이다. 이런 항들을 더하고 뺀 것이 $R_A$이므로 $u_P R_A = 0$이다.

**(다) 꼭짓점 뿔의 분해.** $v \in \operatorname{ext} P$이면 $T_v(P)$는, $v \in A$인 $A \in \mathcal{K}^{(d)}$에 대한 $K_{A,\{v\}}$들의 서로소인 합집합임을 보이자. $P \subseteq E$이고 $\operatorname{Dir} P$는 부분공간이므로 $T_v(P) \subseteq E$이다. $x \in E$를 하나 잡고, 실수 $s$에 대하여 $x_s = v + s(x - v) = (1 - s)v + sx$로 두자. $x_s \in E$이고 $A \in \mathcal{K}^{(d)}$, $u \in A$이면
$$
\begin{aligned}
&\beta_{A,u}(x_s) \\
&\quad = (1 - s)\beta_{A,u}(v) + s\beta_{A,u}(x)
\end{aligned}
$$
이다. 다음을 만족하는 $s_1 > 0$이 있다. 이 수는 $x$에 따라 달라도 된다.

- (ㄱ) $v \in A$이고 $0 < s \le s_1$이면, $x_s \in H_A$인 것은 정확히 $x \in K_{A,\{v\}}$일 때이다.
- (ㄴ) $v \notin A$이고 $0 < s \le s_1$이면 $x_s \notin H_A$이다.

(ㄱ) $v \in A$라 하자. $u \in A$, $u \ne v$이면 $\beta_{A,u}(v) = 0$이므로 $\beta_{A,u}(x_s) = s\beta_{A,u}(x)$이고, $s > 0$이면 이 값은 $\beta_{A,u}(x)$와 부호가 같다(하나가 $0$이면 다른 것도 $0$이다). $u = v$이면 $\beta_{A,v}(v) = 1$이므로 $\beta_{A,v}(x_s) = 1 - s(1 - \beta_{A,v}(x))$이고, $0 < s\,(2 + |\beta_{A,v}(x)|) \le 1$이면 이 값은 양수이다. 그런 $s$에서 $H_A$의 조건 가운데 $v$에 대한 것은 저절로 성립하고, 나머지는 $K_{A,\{v\}}$의 조건과 같다.

(ㄴ) $v \notin A$라 하자. $\{v\} \in \mathcal{K}_\omega$이고(단체 분할의 (2)), 단체 분할의 (4)에 의해 $\{v\} = \operatorname{conv}\{v\} \subseteq \operatorname{conv} A$인 것은 정확히 $v \in A$일 때이다. 따라서 $v \notin \operatorname{conv} A$이고, 순수성 항목의 (4)의 (ii)에 의해 $\beta_{A,u}(v) < 0$인 $u \in A$가 있다. $b = -\beta_{A,u}(v) > 0$으로 두면
$$
\beta_{A,u}(x_s) \le -b + s\bigl(b + |\beta_{A,u}(x)|\bigr)
$$
이다. $0 < s \le b\,\bigl(2(b + |\beta_{A,u}(x)|)\bigr)^{-1}$이면 오른쪽은 $-\tfrac{b}{2}$ 이하이므로 음수이고 $x_s \notin H_A$이다.

$\mathcal{K}^{(d)}$는 유한집합이다. $A \in \mathcal{K}^{(d)}$마다 (ㄱ)이나 (ㄴ)에서 얻은 한계를 하나씩 식으로 정하고(ㄴ에서는 $\beta_{A,u}(v) < 0$인 $u$ 전체에 대한 한계 가운데 가장 작은 것을 쓴다) 그 최솟값을 $s_1$으로 둔다. 유한 개의 양수의 최솟값이므로 $s_1 > 0$이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1과 5).

$x \in T_v(P)$라 하자. (1)의 (i)의 $s_0$에 대하여 $s$를 $s_0$과 $s_1$ 가운데 크지 않은 쪽으로 두면 $x_s \in P$이다. 반열린 분해의 (2)에 의해 $x_s \in H_A$인 $A$가 정확히 하나 있다. (ㄴ)에 의해 $v \in A$이고, (ㄱ)에 의해 $x \in K_{A,\{v\}}$이다. $v \in A'$이고 $x \in K_{A',\{v\}}$이면 (ㄱ)에 의해 $x_s \in H_{A'}$이므로 $A' = A$이다. 거꾸로 $v \in A$이고 $x \in K_{A,\{v\}}$이면 $x_{s_1} \in H_A \subseteq P$이므로 (1)의 (i)의 증명의 끝에서 본 대로 $x \in T_v(P)$이다.

**(2)의 증명.** $i < j$이면 $v_j - v_i \ne 0$이므로 격자점의 형식 급수의 (3)의 (ii)에 의해 $u_P \ne 0$이다. $P$는 $H_A$들의 서로소인 합집합이므로, 격자점의 형식 급수의 (5)의 (i)과 (가), (다)에 의해
$$
\begin{aligned}
[P] &= \sum_{A \in \mathcal{K}^{(d)}} [H_A] \\
&= \sum_{A \in \mathcal{K}^{(d)}} \sum_{v \in A} [K_{A,\{v\}}] + R \\
&= \sum_{v \in \operatorname{ext} P} [T_v(P)] + R
\end{aligned}
$$
이다. 여기서 $R = \sum_{A \in \mathcal{K}^{(d)}} R_A$이고, 마지막 등호에서는 $v \in A$인 쌍 $(A, v)$에 걸친 합을 $v$마다 모았다([[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (8)). (나)에 의해 $u_P R = 0$이다.

**(3)의 증명.** (2)의 $R$을 쓰자. $P$는 콤팩트이므로 유계이고(다포체의 (1)의 (i), [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합]]의 3) $[P] \in \mathcal{A}_N$이다. 따라서
$$
gR = g[P] - \sum_{v \in \operatorname{ext} P} g[T_v(P)]
$$
은 $\mathcal{A}_N$의 원소이다. [[module|가군]] $\mathcal{S}_N$에서 $u_P(gR) = (u_P g)R = g(u_P R) = 0$이다. $u_P$와 $gR$은 모두 [[integral-domain|정역]] $\mathcal{A}_N$에 들고 $u_P \ne 0$이므로 $gR = 0$이다.

**(4)의 증명.** $v = v_i$라 하고 $G = \prod_{j \ne i} (1 - z^{v_j - v})$로 두자. (다)에 의해 $[T_v(P)]$는 $v \in A$인 $A \in \mathcal{K}^{(d)}$에 대한 $[K_{A,\{v\}}]$의 합이고 $\mathcal{A}_N$은 [[submodule|부분가군]]이므로, 그런 $A$마다 $G[K_{A,\{v\}}] \in \mathcal{A}_N$임을 보이면 된다.

$d = 0$이면 $A = \{v\}$이고 $K_{A,\{v\}} = E = \{v\}$이므로 $[K_{A,\{v\}}] = z^v \in \mathcal{A}_N$이다. $d \ge 1$이라 하자. $u \in A - \{v\}$에 대한 $u - v$들은 일차독립이다. $\sum_{u} c_u(u - v) = 0$이면 $u$에 $c_u$를, $v$에 $-\sum_u c_u$를 준 계수의 합이 $0$이고 그 일차결합도 $0$이므로, $A$의 [[geometric-simplex|기하적 독립]](단체 분할의 (2))에 의해 모든 $c_u = 0$이다. $x \in E$이면
$$
x = v + \sum_{u \in A - \{v\}} \beta_{A,u}(x)(u - v)
$$
이다. 거꾸로 실수 $\lambda_u$($u \in A - \{v\}$)들로 $x = v + \sum_u \lambda_u(u - v)$이면 $x \in E$이고, 순수성 항목의 (4)의 (i)의 유일성에 의해 $\beta_{A,u}(x) = \lambda_u$이다. 따라서 $K_{A,\{v\}}$는 $v + K$이다. 여기서 $K$는 $u - v$($u \in A - \{v\}$)들이 생성하고 $u \in I_A - \{v\}$의 계수가 양수여야 하는 [[lattice-points-of-a-half-open-cone|반열린 단체 뿔]]이다. 격자점의 형식 급수의 (6)에 의해, $u \in A - \{v\}$에 걸친 $1 - z^{u - v}$의 곱을 $G'$이라 하면 $G'[K_{A,\{v\}}] \in \mathcal{A}_N$이다. $A \subseteq \operatorname{ext} P$이므로 $G$는 $G'$과 $\mathcal{A}_N$의 원소의 곱이고(유한집합 위의 곱의 (6)의 (ii)) $G[K_{A,\{v\}}] \in \mathcal{A}_N$이다.

$g_P$의 인수는 모두 $0$이 아니므로 $g_P \ne 0$이다. $i$마다 $g_P$는 $\prod_{j \ne i}(1 - z^{v_j - v_i})$와 $\mathcal{A}_N$의 원소의 곱이므로 $g_P[T_{v_i}(P)] \in \mathcal{A}_N$이다.
:::

:::remark[분수로 적은 꼴]
이 정리는 흔히 유리함수의 등식으로 적습니다. $\mathcal{A}_N$은 정역이므로 [[field-of-fractions|분수체]] $\operatorname{Frac} \mathcal{A}_N$이 있습니다. $g \ne 0$이고 모든 $v$에서 $g[T_v(P)] \in \mathcal{A}_N$일 때 $\sigma_v$를 분자가 $g[T_v(P)]$이고 분모가 $g$인 분수라 하겠습니다. $g'$도 이런 원소이면 $g'(g[T_v(P)]) = g(g'[T_v(P)])$이므로, 분수체의 (1)에 의해 $\sigma_v$는 $g$를 어떻게 잡든 같습니다. (3)의 양변을 $g$로 나누면 $\operatorname{Frac} \mathcal{A}_N$에서 모든 $v$에 걸친 $\sigma_v$의 합이 $[P]$와 같다는 등식이 됩니다.
:::

## 예시와 반례

:::example[길이가 2인 선분]
$N = 1$이고 $\mathbb{Z}^1$의 점과 $\mathbb{R}^1$의 점을 그 값인 수로 적겠습니다. $P = [0, 2]$, $v_1 = 0$, $v_2 = 2$이면 $T_0(P)$는 $0$ 이상인 수 전체, $T_2(P)$는 $2$ 이하인 수 전체입니다. $z^k$은 $k$에서만 값이 $1$인 급수입니다.

자리마다 세면 $[T_0(P)] + [T_2(P)]$의 값은 $0, 1, 2$에서 $2$이고 나머지 정수에서 $1$입니다. 그러므로 $[P] - [T_0(P)] - [T_2(P)] = -[\mathbb{R}^1]$이고, $u_P = 1 - z^2$를 곱하면 $0$이 됩니다.

$g = 1 - z$를 넣어 봅시다. $g[T_0(P)] = 1$입니다. $[T_2(P)]$의 값은 $2$ 이하에서 $1$이고 $z[T_2(P)]$의 값은 $3$ 이하에서 $1$이므로 $g[T_2(P)] = -z^3$입니다. 둘의 합은
$$
1 - z^3 = (1 - z)(1 + z + z^2)
$$
이고, $1 + z + z^2 = [P]$입니다.
:::

:::example[삼각형 하나]
$P = \operatorname{conv}\{(0, 0), (2, 0), (0, 1)\}$의 격자점은 $(0, 0)$, $(1, 0)$, $(2, 0)$, $(0, 1)$ 넷입니다. $x = z^{(1,0)}$, $y = z^{(0,1)}$로 쓰고, 이 둘의 음의 거듭제곱도 $x^{-1} = z^{(-1,0)}$처럼 쓰면 $[P] = 1 + x + x^2 + y$입니다.
$$
g = (1 - x)(1 - y)(1 - x^2y^{-1})
$$
으로 두면 세 꼭짓점에서 다음을 얻습니다.

- $(0, 0)$: 생성원이 $(1, 0)$, $(0, 1)$이고 평행육면체의 격자점이 원점뿐이므로 $g[T_{(0,0)}(P)] = 1 - x^2y^{-1}$입니다.
- $(2, 0)$: 생성원 $(-1, 0)$, $(-2, 1)$에서도 원점뿐이므로 $(1 - x^{-1})(1 - x^{-2}y)[T_{(2,0)}(P)] = x^2$입니다. $(1 - x)(1 - x^2y^{-1})$은 $(1 - x^{-1})(1 - x^{-2}y)$에 $x^3y^{-1}$을 곱한 것이므로 $g[T_{(2,0)}(P)] = x^5y^{-1}(1 - y)$입니다.
- $(0, 1)$: 생성원 $(0, -1)$, $(2, -1)$의 평행육면체에는 원점과 $(1, -1)$이 있으므로 $(1 - y^{-1})(1 - x^2y^{-1})[T_{(0,1)}(P)] = y + x$입니다. $1 - y = -y(1 - y^{-1})$이므로 $g[T_{(0,1)}(P)] = -y(x + y)(1 - x)$입니다.

셋을 더하면
$$
\begin{aligned}
&1 - x^2y^{-1} + x^5y^{-1} - x^5 \\
&\quad - xy - y^2 + x^2y + xy^2
\end{aligned}
$$
이고, $g(1 + x + x^2 + y)$를 전개해도 같은 식이 됩니다.
:::

:::counterexample[인수를 곱하지 않은 합]
(3)에서 $g[T_v(P)] \in \mathcal{A}_N$이라는 가정을 빼면 안 됩니다. $P = [0, 2]$에서 $g = 1$이면 $[T_0(P)] + [T_2(P)]$의 $1$에서의 값은 $2$이고 $[P]$의 $1$에서의 값은 $1$입니다. $g = 1$은 $\mathcal{A}_1$에 들지만 $[T_0(P)]$의 받침은 무한집합이므로 가정을 만족하지 않습니다.
:::

:::example[극점이 아닌 점에서 만든 집합]
$P = [0, 2]$에서 극점이 아닌 $1$에서도 같은 식으로 집합을 만들면 $\{1 + t(y - 1) : y \in P,\ t \ge 0\} = \mathbb{R}^1$입니다. $1 - z$를 곱하면 $0$이므로 이것을 더해도 $g = 1 - z$에서 등식은 바뀌지 않습니다. 반대로 극점 $2$의 뿔을 빼면 왼쪽은 $1$이고 오른쪽은 $1 - z^3$이어서 등식이 깨집니다.
:::

## 확인 질문

:::check[한 점]
$P = \{v\}$이고 $v \in \mathbb{Z}^N$이면 (2), (3), (4)는 무엇을 말합니까?

---

$m = 1$이고 $T_v(P) = \{v\} = P$입니다. $u_P$와 $g_P$는 빈 곱 $1$이고, (2)의 괄호 안은 $[P] - [P] = 0$입니다. $[T_v(P)] = z^v \in \mathcal{A}_N$이므로 (3)은 모든 $g \in \mathcal{A}_N$에서 $gz^v = gz^v$라는 말입니다.
:::

:::check[단위 정사각형]
$P = [0, 1]^2$에서 $x = z^{(1,0)}$, $y = z^{(0,1)}$이고 $g = (1 - x)(1 - y)$입니다. 네 꼭짓점 $v$에서 $g[T_v(P)]$를 구하고 (3)을 확인하십시오.

---

$(0, 0)$에서는 $1$입니다. $(1, 0)$의 뿔은 첫째 좌표가 $1$ 이하이고 둘째 좌표가 $0$ 이상인 점 전체입니다. $(1 - x^{-1})(1 - y)$를 곱하면 $x$이고 $1 - x = -x(1 - x^{-1})$이므로 $g$를 곱하면 $-x^2$입니다. 같은 방법으로 $(0, 1)$에서는 $-y^2$, $(1, 1)$에서는 $x^2y^2$입니다. 합은 $1 - x^2 - y^2 + x^2y^2 = (1 - x^2)(1 - y^2)$이고, 이것은 $(1 - x)(1 - y)(1 + x)(1 + y) = g[P]$입니다.
:::
