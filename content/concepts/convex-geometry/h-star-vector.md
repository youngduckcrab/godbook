---
title: h*-벡터
title_en: The h*-Vector
aliases: [h 별 벡터, 에르하르트 급수, h*-다항식, h-star vector, h*-polynomial, Ehrhart series, delta-vector]
kind: theorem
field: convex-geometry
msc: ["52B20", "05A15"]
level: undergrad
summary: "에르하르트의 정리가 주는 0 이상의 정수들을 차례로 늘어놓은 것이 h*-벡터이다. 이것은 격자점의 수의 생성함수를 유리식 꼴로 적을 때의 분자의 계수이고, 격자점의 수 몇 개로 거꾸로 계산된다. 단체에서는 평행육면체 하나의 격자점을 높이별로 센 것이 된다."
requires: [ring, ring-examples, polynomial-ring, formal-power-series, invertible-formal-power-series, coefficients-of-powers-of-geometric-series, binomial-coefficient, binomial-theorem, geometric-simplex, direction-space-of-a-convex-set, invertible-matrix-over-a-domain, regular-triangulation-of-a-polytope, half-open-decomposition, lattice-points-of-a-half-open-cone, lattice-polytope-and-counting-function, ehrhart-theorem]
proof: full
sources:
  - ref: braun-unimodality-ehrhart
    loc: "2.1 절, p.3; 2.1 절 Lemma 2, p.4; 2.2 절 Example 2, p.5"
    checked: original
    note: "출처는 생성함수의 분자를 h*-다항식, 그 계수의 벡터를 h*-벡터라 하고, δ 로 쓰는 문헌도 있다고 적는다. (2)가 이 정의와 이 항목의 정의가 같다는 것이다. Lemma 2 는 격자 단체의 h*-벡터가 평행육면체의 격자점을 첫 좌표로 센 수라는 것이고 (5)와 같다. 예시 '안에 격자점이 하나 있는 삼각형' 은 Example 2 의 단체에서 차원이 2 인 것을 (1, 1) 만큼 옮긴 것이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절, 식 (24), p.89; Theorem 5.4.1 의 증명 개요 Step 1, p.89–90; Proposition 5.4.3, p.91"
    checked: original
    note: "출처는 h*-다항식을 생성함수의 분자로 정한다. (5)는 단체에서 생성함수를 평행육면체의 격자점의 높이로 적는 출처의 Step 1 이다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "1 절, h*-다항식을 정하는 문단, p.1–2; 2.2 절, p.6"
    checked: original
    note: "출처는 h*-다항식을 차수가 d 이하이고 생성함수의 등식을 만족하는 하나뿐인 다항식으로 정한다. 계수의 벡터를 h*-벡터, 생성함수를 Ehrhart series 라 부르는 것은 p.2 에 있다. (1)의 식은 p.6 에 h_1 의 기하적인 뜻으로 적혀 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이고 $P \subseteq \mathbb{R}^N$은 [[lattice-polytope-and-counting-function|격자 다포체]]이며 $d = \dim P$는 [[direction-space-of-a-convex-set|차원]]이다. $L_P$와 높이는 그 항목의 것이고, $h^*_0(P), \dots, h^*_d(P)$는 [[ehrhart-theorem|에르하르트의 정리]]의 $0$ 이상인 정수이다. $C(n, k)$는 [[binomial-coefficient|이항계수]]이다.

**h\*-벡터.** 길이 $d + 1$인 정수의 열
$$
h^*(P) = \bigl(h^*_0(P), \dots, h^*_d(P)\bigr)
$$
를 $P$의 **h\*-벡터**($h^*$-vector)라 한다. 다음이 성립한다.

1. (둘째 자리) $d \ge 1$이면 $h^*_1(P) = L_P(1) - d - 1$이다. $d = 0$이면 $L_P(1) = 1$이다. 따라서 언제나 $L_P(1) \ge d + 1$이다.
2. (생성함수) 정수 계수의 [[formal-power-series|형식적 멱급수환]] $\mathbb{Z}[[X]]$에서
   $$
   \begin{aligned}
   &\sum_{n \ge 0} L_P(n) X^n \\
   &\quad = \Bigl(\sum_{i=0}^{d} h^*_i(P) X^i\Bigr) (1 - X)^{-(d+1)}
   \end{aligned}
   $$
   이다. 또 $g \in \mathbb{Z}[[X]]$가 $\sum_{n \ge 0} L_P(n) X^n = g\,(1 - X)^{-(d+1)}$을 만족하면 $g = \sum_{i=0}^{d} h^*_i(P) X^i$이다.
3. (거꾸로 계산하기) $0 \le i \le d$이면
   $$
   \begin{aligned}
   &h^*_i(P) \\
   &\quad = \sum_{j=0}^{i} (-1)^j\,C(d + 1, j)\,L_P(i - j)
   \end{aligned}
   $$
   이다. $i > d$이면 오른쪽의 합은 $0$이다.
4. (분해와 격자를 지키는 사상에 상관없다) $h^*(P)$는 차원 $d$와 함수 $L_P$로 정해지고, 단체 분할이나 극점의 번호, 기준점을 고르는 방법에 상관없다. $M \in GL_N(\mathbb{Z})$이고 $b \in \mathbb{Z}^N$이며 $T(x) = Mx + b$이면 $h^*(T(P)) = h^*(P)$이다.
5. (단체) $P$가 [[geometric-simplex|기하적 단체]]이고 $\operatorname{ext} P = \{v_0, \dots, v_d\}$이며 원소가 $d + 1$개라 하자. $(v_0, 1), \dots, (v_d, 1)$은 일차독립이고, 모든 $j$에서 $0 \le \lambda_j < 1$인 실수 $\lambda_j$들로 $\sum_{j=0}^{d} \lambda_j (v_j, 1)$로 쓰이는 점 전체의 집합을 $\Pi$라 하면, $0 \le i \le d$인 모든 $i$에서 $h^*_i(P)$는 $\Pi \cap \mathbb{Z}^{N+1}$에서 높이가 $i$인 점의 수이다. 특히 $h^*_0(P) + \cdots + h^*_d(P) = |\Pi \cap \mathbb{Z}^{N+1}|$이다.
:::

:::english
$N$ is a natural number, $P \subseteq \mathbb{R}^N$ is a lattice polytope and $d = \dim P$ is its dimension. $L_P$ and heights are those of that entry, and $h^*_0(P), \dots, h^*_d(P)$ are the integers at least $0$ of Ehrhart's theorem. $C(n, k)$ is the binomial coefficient.

**The h\*-vector.** The sequence of integers of length $d + 1$
$$
h^*(P) = \bigl(h^*_0(P), \dots, h^*_d(P)\bigr)
$$
is called the **h\*-vector** of $P$. The following hold.

1. (The second entry) If $d \ge 1$, then $h^*_1(P) = L_P(1) - d - 1$. If $d = 0$, then $L_P(1) = 1$. Hence always $L_P(1) \ge d + 1$.
2. (Generating function) In the ring $\mathbb{Z}[[X]]$ of formal power series with integer coefficients,
   $$
   \begin{aligned}
   &\sum_{n \ge 0} L_P(n) X^n \\
   &\quad = \Bigl(\sum_{i=0}^{d} h^*_i(P) X^i\Bigr) (1 - X)^{-(d+1)}.
   \end{aligned}
   $$
   Moreover, if $g \in \mathbb{Z}[[X]]$ satisfies $\sum_{n \ge 0} L_P(n) X^n = g\,(1 - X)^{-(d+1)}$, then $g = \sum_{i=0}^{d} h^*_i(P) X^i$.
3. (Computing backwards) If $0 \le i \le d$, then
   $$
   \begin{aligned}
   &h^*_i(P) \\
   &\quad = \sum_{j=0}^{i} (-1)^j\,C(d + 1, j)\,L_P(i - j).
   \end{aligned}
   $$
   If $i > d$, the sum on the right is $0$.
4. (Independence of the decomposition and of maps preserving the lattice) $h^*(P)$ is determined by the dimension $d$ and the function $L_P$, and does not depend on the choice of a triangulation, of a numbering of the extreme points or of a reference point. If $M \in GL_N(\mathbb{Z})$, $b \in \mathbb{Z}^N$ and $T(x) = Mx + b$, then $h^*(T(P)) = h^*(P)$.
5. (Simplices) Let $P$ be a geometric simplex with $\operatorname{ext} P = \{v_0, \dots, v_d\}$, a set of $d + 1$ elements. Then $(v_0, 1), \dots, (v_d, 1)$ are linearly independent, and if $\Pi$ is the set of all points written as $\sum_{j=0}^{d} \lambda_j (v_j, 1)$ with real numbers $\lambda_j$ such that $0 \le \lambda_j < 1$ for all $j$, then for all $i$ with $0 \le i \le d$, $h^*_i(P)$ is the number of points of height $i$ in $\Pi \cap \mathbb{Z}^{N+1}$. In particular, $h^*_0(P) + \cdots + h^*_d(P) = |\Pi \cap \mathbb{Z}^{N+1}|$.
:::

## 직관

에르하르트 다항식의 계수는 정수가 아닐 수 있고 음수일 수도 있어서 무엇을 세는 수인지 알기 어렵습니다. h\*-벡터는 같은 정보를 $0$ 이상인 정수로 적은 것입니다. $L_P$를 이항계수 $C(n + d - i, d)$들의 합으로 쓴 계수이므로, 다항식을 다른 기저로 적은 것이라고 보아도 됩니다.

생성함수로 보면 더 간단합니다. $(1 - X)^{-(d+1)}$은 생성원 $d + 1$개를 되풀이해 더하는 방법의 수를 모아 놓은 급수이고, 여기에 $X^i$를 곱하는 것은 높이 $i$에서 출발하는 것입니다. 출발점들의 높이를 모아 놓은 것이 분자입니다. 양쪽에 $(1 - X)^{d+1}$을 곱하면 출발점만 남으므로, $L_P(0), \dots, L_P(d)$만 알면 h\*-벡터를 계산할 수 있습니다. 이것이 (3)입니다.

## 증명

:::idea
$X^i (1 - X)^{-(d+1)}$의 $n$차 계수는 $n \ge i$이면 $C(n - i + d, d)$이고 $n < i$이면 $0$이다. 이것은 에르하르트의 정리의 이항계수와 같으므로 생성함수의 식이 나온다. 나머지는 이 식에 $(1 - X)^{d+1}$을 곱하거나, 에르하르트의 정리의 유일성과 (3)을 쓴 것이다.
:::

:::hint
단체에서는 단체 분할의 가장 큰 조각이 하나뿐이고, 반열린 분해에서 $I_A = \emptyset$인 조각이 반드시 하나 있습니다.
:::

:::proof
**(1)의 증명.** $d \ge 1$이면 에르하르트의 정리의 (2)에 $n = 1$을 넣는다. $i \ge 2$이면 $0 \le d + 1 - i < d$이므로 $C(d + 1 - i, d) = 0$이다. $C(d, d) = 1$이고 $C(d + 1, d) = C(d + 1, 1) = d + 1$이며 $h^*_0(P) = 1$이므로 $L_P(1) = d + 1 + h^*_1(P)$이다. $d = 0$이면 같은 식에 의해 $L_P(1) = h^*_0(P)\,C(1, 0) = 1$이다. $h^*_1(P) \ge 0$이므로 마지막 문장이 나온다.

**(2)의 증명.** $\mathbb{Z}$는 단위원을 갖는 가환[[ring|환]]이다([[ring-examples|환의 예]]의 (1)). [[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 (2)를 $k = d + 1$에 쓰면 $(1 - X)^{-(d+1)}$의 $n$차 계수는 $C(n + d, d)$이다. 형식적 멱급수환의 (4)에 의해 $X^i (1 - X)^{-(d+1)}$의 $n$차 계수는 $n \ge i$이면 $C(n - i + d, d)$이고 $n < i$이면 $0$이다. $0 \le i \le d$이고 $0 \le n < i$이면 $0 \le n + d - i < d$이므로 $C(n + d - i, d) = 0$이다. 따라서 어느 경우에나 이 계수는 $C(n + d - i, d)$이다. $h^*_i(P)$를 곱해 $0 \le i \le d$에서 더하면 오른쪽의 $n$차 계수는 에르하르트의 정리의 (2)에 의해 $L_P(n)$이다.

$(1 - X)^{-(d+1)}$은 [[invertible-formal-power-series|가역]]이므로, $g$가 조건을 만족하면 두 식의 양쪽에 $(1 - X)^{d+1}$을 곱해 $g = \sum_{i=0}^{d} h^*_i(P) X^i$를 얻는다.

**(3)의 증명.** (2)의 식에 $(1 - X)^{d+1}$을 곱하면 $\sum_{i=0}^{d} h^*_i(P) X^i = (1 - X)^{d+1} \sum_{n \ge 0} L_P(n) X^n$이다. [[binomial-theorem|이항정리]]의 1을 $a = -X$, $b = 1$에 쓰면 $(1 - X)^{d+1}$의 $j$차 계수는 $0 \le j \le d + 1$에서 $(-1)^j\,C(d + 1, j)$이고, $j > d + 1$이면 양쪽이 $0$이므로 이 식은 모든 $j \ge 0$에서 맞다. 곱의 $i$차 계수를 적으면 오른쪽의 합이다. [[polynomial-ring|다항식]] $\sum_{i=0}^{d} h^*_i(P) X^i$의 $i$차 계수는 $i \le d$이면 $h^*_i(P)$이고 $i > d$이면 $0$이다.

**(4)의 증명.** 첫 문장은 (3)에서 나온다. 격자 다포체와 세는 함수의 (3)에 의해 $\dim T(P) = \dim P$이고 $L_{T(P)} = L_P$이며 $T(P)$는 격자 다포체이므로([[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 $GL_N(\mathbb{Z})$), 둘째 문장은 첫 문장에서 나온다.

**(5)의 증명.** [[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (5)에 의해 모든 $\omega$가 $P$의 구별하는 무게이고, 이때 단체 분할은 $\operatorname{ext} P$의 공집합이 아닌 부분집합 전체이다. 그 가운데 원소가 $d + 1$개인 것은 $A = \operatorname{ext} P$ 하나이다. $q$가 [[half-open-decomposition|반열린 분해]]의 기준점이면 그 항목의 (4)에 의해 $I_A = \emptyset$이다. 따라서 에르하르트의 정리의 (3)의 $\Pi_A$는 $\Pi$이고, 이것은 [[lattice-points-of-a-half-open-cone|반열린 단체 뿔의 격자점]]의 $\Pi_\emptyset$이다. 일차독립은 반열린 분해의 (6)이고, $h^*_i(P)$에 관한 문장은 에르하르트의 정리의 (3)이다. $\Pi \cap \mathbb{Z}^{N+1}$의 점의 높이는 모두 $0$ 이상 $d$ 이하이므로 더하면 마지막 등식이 나온다.
:::

## 예시와 반례

:::example[선분]
$g$가 자연수이고 $P = [0, g] \subseteq \mathbb{R}^1$이면 $d = 1$이고 $L_P(n) = gn + 1$입니다. (1)에 의해 $h^*_1(P) = (g + 1) - 2 = g - 1$이므로 $h^*(P) = (1, g - 1)$입니다. (5)로 세어도 같습니다. 생성원 $(0, 1)$과 $(g, 1)$의 평행육면체의 격자점은 원점과, 계수가 $1 - \tfrac{k}{g}$, $\tfrac{k}{g}$인 $(k, 1)$($1 \le k \le g - 1$)입니다.
:::

:::example[안에 격자점이 하나 있는 삼각형]
$P = \operatorname{conv}\{(0, 0), (1, 2), (2, 1)\}$은 단체입니다. $(0, 0, 1)$, $(1, 2, 1)$, $(2, 1, 1)$이 만드는 $\Pi$의 격자점은 원점과, 계수가 모두 $\tfrac{1}{3}$인 $(1, 1, 1)$, 계수가 모두 $\tfrac{2}{3}$인 $(2, 2, 2)$입니다. 높이가 $0$, $1$, $2$이므로 $h^*(P) = (1, 1, 1)$입니다. 따라서
$$
\begin{aligned}
L_P(n) &= C(n + 2, 2) + C(n + 1, 2) \\
&\quad + C(n, 2) \\
&= \frac{3}{2}n^2 + \frac{3}{2}n + 1
\end{aligned}
$$
입니다. (3)으로 되짚으면 $L_P(1) = 4$, $L_P(2) = 10$에서 $h^*_1(P) = 4 - 3 = 1$, $h^*_2(P) = 10 - 3 \cdot 4 + 3 = 1$입니다.
:::

:::counterexample[격자점의 수가 같은 두 다각형]
$[0, 1]^2$과 앞의 삼각형은 모두 격자점이 $4$개이고 (1)에 의해 $h^*_1$은 둘 다 $1$입니다. 그러나 $h^*([0, 1]^2) = (1, 1, 0)$이고 삼각형은 $(1, 1, 1)$입니다. $2$배로 늘리면 격자점이 $9$개와 $10$개로 갈라집니다. $P$의 격자점의 수만으로는 h\*-벡터가 정해지지 않습니다.
:::

## 확인 질문

:::check[한 점과 격자를 지키는 사상]
$P$가 격자점 하나로 된 다포체이면 h\*-벡터와 (2)의 식은 무엇입니까?

---

$d = 0$이므로 $h^*(P) = (1)$이고, $L_P(n) = 1$이므로 (2)는 $\sum_{n \ge 0} X^n = (1 - X)^{-1}$입니다. 모든 격자점은 평행이동으로 원점에 옮겨지므로, (4)에 의해 답이 점에 상관없다는 것도 알 수 있습니다.
:::

:::check[3차원에서 격자점이 셋인 경우]
$3$차원 격자 다포체 $P$에서 $L_P(1) = 3$일 수 있습니까?

---

없습니다. (1)에 의해 $L_P(1) \ge 4$입니다. $3$차원 다포체는 극점이 $4$개 이상이고 격자 다포체의 극점은 격자점이라는 것으로도 알 수 있습니다.
:::
