---
title: 에르하르트의 정리
title_en: Ehrhart's Theorem
aliases: [에르하르트 다항식, 격자점의 수는 다항식, Ehrhart polynomial, Ehrhart theorem, Stanley nonnegativity theorem]
kind: theorem
field: convex-geometry
msc: ["52B20", "05A15"]
level: undergrad
summary: "격자 다포체를 n 배로 늘릴 때 격자점의 수는 n 의 다항식이고, 그 차수는 다포체의 차원이다. 이 다항식은 이항계수들에 0 이상인 정수를 곱해 더한 꼴로 정확히 한 가지로 쓰인다. 그 정수들은 다포체를 반열린 단체로 나누었을 때 생기는 반열린 평행육면체의 격자점을 높이별로 센 수이다."
requires: [direction-space-of-a-convex-set, linear-map, linear-independence, disjoint-union-count, binomial-coefficient, factorial, number-of-multisets, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, sum-over-a-finite-set, regular-triangulation-of-a-polytope, half-open-decomposition, half-open-decomposition-examples, lattice-points-of-a-half-open-cone, lattice-polytope-and-counting-function]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절 Theorem 5.4.1 의 1, p.88; 그 증명 개요, p.89–90; 정규화한 부피의 예, p.90; Proposition 5.4.2 와 Proposition 5.4.3 의 1, p.91"
    checked: original
    note: "출처는 L_P(n) 이 차수 dim P 인 다항식의 값이라는 것을 진술하고, 단체에서는 뿔을 평행육면체로 타일처럼 덮어 증명한 뒤 삼각분할의 면의 내부를 더해 일반의 경우를 얻는다. 이 항목은 면의 내부 대신 차원이 가장 높은 단체들의 반열린 분해를 써서 모든 단체를 한꺼번에 다루고, 유리함수인 생성함수 대신 높이별 개수를 이항계수로 바로 센다. 상수항이 1 이라는 것은 출처의 Proposition 5.4.2 에 있다. Proposition 5.4.3 의 1 은 (2)의 수가 0 이상이라는 것이고, 출처는 Stanley 의 결과로 인용한다. 예시 '평면에 놓인 선분' 은 p.90 의 (1, 1) 과 (4, 7) 을 잇는 선분과 같은 발상이다."
  - ref: braun-unimodality-ehrhart
    loc: "2.1 절, p.3"
    checked: original
    note: "출처는 h*_0 = 1 인 0 이상의 정수 h*_0, …, h*_d 가 있어 생성함수가 (h*_0 + … + h*_d z^d)/(1 − z)^{d+1} 이라는 것을 Ehrhart 와 Stanley 의 정리로 적고, 이 꼴이 차수 d 인 다항식이라는 것과 같은 말이라고 한다. (2)는 같은 내용을 계수끼리의 등식으로 쓴 것이다."
  - ref: beck-sottile-irrational-proofs
    loc: "1 절 Theorem 2, p.2; 3 절의 증명, p.5–6"
    checked: original
    note: "출처의 Theorem 2 는 꼭짓점이 유리점인 다포체에서 생성함수의 분자의 계수가 0 이상이라는 것이다. 증명은 뿔을 단체 뿔로 나누고 뿔 전체를 조금 옮겨 격자점이 벽에 놓이지 않게 한다. 이 항목은 뿔을 옮기지 않고 벽을 한쪽 단체에만 준다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "1 절, p.2; 4.3 절 Theorem 4.10 의 증명, p.23"
    checked: original
    note: "출처는 에르하르트 다항식을 h*-벡터와 이항계수로 적은 (2)의 식을 밑을 바꾸는 식으로 적고, h*-벡터의 수가 0 이상인 정수라는 것을 Stanley 의 결과로 인용한다. (5)는 p.23 에서 상호 법칙에서 나온 식으로 적은 것과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이고 $P \subseteq \mathbb{R}^N$은 [[lattice-polytope-and-counting-function|격자 다포체]]이며 $d = \dim P$는 [[direction-space-of-a-convex-set|차원]]이다. $L_P$와 $L_{P^\circ}$, $(x, t)$의 높이는 그 항목의 것이고, $C(n, k)$는 [[binomial-coefficient|이항계수]]이다. $0 \le i \le d$이고 $n \ge 0$인 정수 $i$, $n$에서 $n + d - i \ge 0$이므로 $C(n + d - i, d)$가 정해진다. 다음이 성립한다.

1. (뿔의 높이별 격자점) $m$, $c$는 자연수, $e \ge 0$은 정수이고 $w_0, \dots, w_e \in \mathbb{Z}^m$은 [[linear-independence|일차독립]]이며 $I \subseteq \{0, \dots, e\}$라 하자. $K_I$와 $\Pi_I$는 이들이 정하는 [[lattice-points-of-a-half-open-cone|반열린 단체 뿔]]과 반열린 평행육면체이다. $h : \mathbb{R}^m \to \mathbb{R}$는 모든 $i$에서 $h(w_i) = c$인 [[linear-map|선형사상]]이라 하자. 정수 $n$마다 $h(y) = n$인 $y \in K_I \cap \mathbb{Z}^m$은 유한 개이고, 그 개수는
   $$
   \sum_{z} C\Bigl(\frac{n - h(z)}{c} + e,\ e\Bigr)
   $$
   이다. 여기서 $z$는 $\frac{n - h(z)}{c}$가 $0$ 이상인 정수인 $z \in \Pi_I \cap \mathbb{Z}^m$ 전체를 움직인다.
2. (에르하르트의 정리) $0$ 이상인 모든 정수 $n$에서
   $$
   L_P(n) = \sum_{i=0}^{d} h_i\,C(n + d - i,\ d)
   $$
   인 실수 $h_0, \dots, h_d$가 정확히 한 벌 있다. 이 수들은 모두 $0$ 이상인 정수이고 $h_0 = 1$이다. $h_i$를 $h^*_i(P)$로 쓴다.
3. (반열린 분해로 세기) $\omega$가 $P$의 구별하는 무게이고 $q$, $\mathcal{K}^{(d)}$, $I_A$가 [[half-open-decomposition|반열린 분해]]의 것이라 하자. $A \in \mathcal{K}^{(d)}$마다, $v \in A - I_A$이면 $0 \le \lambda_v < 1$이고 $v \in I_A$이면 $0 < \lambda_v \le 1$인 실수 $\lambda_v$들로 $\sum_{v \in A} \lambda_v (v, 1)$로 쓰이는 점 전체의 집합을 $\Pi_A$라 하자. $\Pi_A \cap \mathbb{Z}^{N+1}$은 유한집합이고 그 점의 높이는 $0$ 이상 $d$ 이하인 정수이다. $0 \le i \le d$이면 $h^*_i(P)$는 $\Pi_A \cap \mathbb{Z}^{N+1}$에서 높이가 $i$인 점의 수를 모든 $A \in \mathcal{K}^{(d)}$에 걸쳐 더한 것이다. 이 합은 $\omega$와 $q$에 상관없다.
4. (에르하르트 다항식) $0$ 이상인 모든 정수 $n$에서 $\operatorname{ehr}_P(n) = L_P(n)$인 [[polynomial-function|다항함수]] $\operatorname{ehr}_P : \mathbb{R} \to \mathbb{R}$가 정확히 하나 있다. 이것을 $P$의 **에르하르트 다항식**(Ehrhart polynomial)이라 한다. 그 [[coefficients-of-polynomial-function|차수]]는 $d$이고 상수항은 $1$이다. $d \ge 1$이면 최고차계수는
   $$
   \frac{h^*_0(P) + \cdots + h^*_d(P)}{d!}
   $$
   이고, $d = 0$이면 $\operatorname{ehr}_P$는 값이 $1$인 상수함수이다.
5. (음의 정수에서의 값) $n$이 자연수이면
   $$
   \begin{aligned}
   &\operatorname{ehr}_P(-n) \\
   &= (-1)^d \sum_{i=0}^{d} h^*_i(P)\,C(n + i - 1,\ d)
   \end{aligned}
   $$
   이다.
:::

:::english
$N$ is a natural number, $P \subseteq \mathbb{R}^N$ is a lattice polytope and $d = \dim P$ is its dimension. $L_P$, $L_{P^\circ}$ and the height of $(x, t)$ are those of that entry, and $C(n, k)$ is the binomial coefficient. For integers $i$, $n$ with $0 \le i \le d$ and $n \ge 0$ we have $n + d - i \ge 0$, so $C(n + d - i, d)$ is defined. The following hold.

1. (Lattice points of a cone by height) Let $m$, $c$ be natural numbers, $e \ge 0$ an integer, $w_0, \dots, w_e \in \mathbb{Z}^m$ linearly independent and $I \subseteq \{0, \dots, e\}$. $K_I$ and $\Pi_I$ are the half-open simplicial cone and the half-open parallelepiped determined by them. Let $h : \mathbb{R}^m \to \mathbb{R}$ be a linear map with $h(w_i) = c$ for all $i$. For each integer $n$ there are finitely many $y \in K_I \cap \mathbb{Z}^m$ with $h(y) = n$, and their number is
   $$
   \sum_{z} C\Bigl(\frac{n - h(z)}{c} + e,\ e\Bigr).
   $$
   Here $z$ runs over all $z \in \Pi_I \cap \mathbb{Z}^m$ for which $\frac{n - h(z)}{c}$ is an integer at least $0$.
2. (Ehrhart's theorem) There is exactly one choice of real numbers $h_0, \dots, h_d$ such that for all integers $n$ at least $0$
   $$
   L_P(n) = \sum_{i=0}^{d} h_i\,C(n + d - i,\ d).
   $$
   These numbers are all integers at least $0$, and $h_0 = 1$. We write $h^*_i(P)$ for $h_i$.
3. (Counting with a half-open decomposition) Let $\omega$ be a generic weight of $P$, and let $q$, $\mathcal{K}^{(d)}$, $I_A$ be those of the entry on half-open decompositions. For each $A \in \mathcal{K}^{(d)}$ let $\Pi_A$ be the set of all points written as $\sum_{v \in A} \lambda_v (v, 1)$ with real numbers $\lambda_v$ such that $0 \le \lambda_v < 1$ for $v \in A - I_A$ and $0 < \lambda_v \le 1$ for $v \in I_A$. $\Pi_A \cap \mathbb{Z}^{N+1}$ is a finite set, and the heights of its points are integers at least $0$ and at most $d$. If $0 \le i \le d$, then $h^*_i(P)$ is the sum over all $A \in \mathcal{K}^{(d)}$ of the number of points of height $i$ in $\Pi_A \cap \mathbb{Z}^{N+1}$. This sum does not depend on $\omega$ and $q$.
4. (Ehrhart polynomial) There is exactly one polynomial function $\operatorname{ehr}_P : \mathbb{R} \to \mathbb{R}$ with $\operatorname{ehr}_P(n) = L_P(n)$ for all integers $n$ at least $0$. It is called the **Ehrhart polynomial** of $P$. Its degree is $d$ and its constant term is $1$. If $d \ge 1$, its leading coefficient is
   $$
   \frac{h^*_0(P) + \cdots + h^*_d(P)}{d!},
   $$
   and if $d = 0$, then $\operatorname{ehr}_P$ is the constant function with value $1$.
5. (Values at negative integers) If $n$ is a natural number, then
   $$
   \begin{aligned}
   &\operatorname{ehr}_P(-n) \\
   &= (-1)^d \sum_{i=0}^{d} h^*_i(P)\,C(n + i - 1,\ d).
   \end{aligned}
   $$
:::

## 직관

늘린 다포체 $nP$를 $n$을 높이로 하여 쌓으면 뿔이 됩니다. 이 뿔을 겹치지 않는 단체 뿔로 나누면, 단체 뿔 하나의 격자점은 반열린 평행육면체의 격자점 $z$ 하나에서 출발해 생성원을 몇 번씩 더한 것입니다. 생성원은 모두 높이가 $1$이므로, 높이 $i$인 $z$에서 출발해 높이 $n$까지 가려면 생성원 $d + 1$개 가운데서 되풀이를 허락하여 모두 $n - i$번 더하면 됩니다. 그 방법의 수가 이항계수 $C(n - i + d, d)$이고, 이것은 $n$의 $d$차식입니다.

그러므로 $z$ 하나가 $d$차식 하나를 내놓고, $L_P$는 그것들의 합입니다. 높이가 $i$인 $z$가 몇 개인지가 $h^*_i(P)$이므로 이 수가 $0$ 이상인 정수인 것은 당연합니다. 조각들이 겹쳤다면 겹친 곳을 빼야 해서 부호가 섞였을 것입니다.

높이가 $n$보다 큰 $z$는 높이 $n$의 점을 내놓지 못합니다. 이때 $C(n + d - i, d)$는 위의 수가 $0$ 이상이고 $d$보다 작아서 저절로 $0$이 됩니다. 평행육면체의 점의 높이가 $d$를 넘지 않는다는 것이 여기서 쓰입니다. 높이가 $d + 1$인 점이 있었다면 $n = 0$에서 위의 수가 음수가 됩니다.

## 증명

:::idea
$P$ 위의 뿔에서 높이가 $n$인 격자점은 $L_P(n)$개이다. 반열린 분해가 이 뿔을 반열린 단체 뿔로 겹치지 않게 나누고, 단체 뿔마다 (1)로 센다. 다항식인 것은 $C(n + d - i, d)$를 $n$의 일차식 $d$개의 곱으로 쓰면 나온다.
:::

:::hint
(1)에서 $y = z + \sum_i k_i w_i$의 높이는 $h(z) + c\sum_i k_i$입니다.
:::

:::hint
유일성은 $n = 0, 1, \dots, d$를 차례로 넣으면 됩니다. $n < i$이면 $C(n + d - i, d) = 0$입니다.
:::

:::proof
**(1)의 증명.** [[lattice-points-of-a-half-open-cone|반열린 단체 뿔의 격자점]]의 (1)에 의해 $y \in K_I \cap \mathbb{Z}^m$은 $z \in \Pi_I \cap \mathbb{Z}^m$과 $0$ 이상인 정수 $k_0, \dots, k_e$로 $y = z + \sum_i k_i w_i$의 꼴로 정확히 한 가지로 쓰이고, 이런 꼴의 점은 모두 $K_I \cap \mathbb{Z}^m$에 든다. $h(y) = h(z) + c\sum_i k_i$이므로 $h(y) = n$인 것은 정확히 $\sum_i k_i = \frac{n - h(z)}{c}$일 때이다. 따라서 $h(y) = n$인 $y$는, $\frac{n - h(z)}{c}$가 $0$ 이상인 정수인 $z$와 합이 이 수인 $0$ 이상의 정수의 길이 $e + 1$인 열의 쌍과 일대일로 대응한다. $z$를 정하면 이런 열은 [[number-of-multisets|중복집합의 개수 (별과 막대)]]의 (1)에 의해 $C\bigl(\frac{n - h(z)}{c} + e, e\bigr)$개이다. $\Pi_I \cap \mathbb{Z}^m$은 유한집합이므로(반열린 단체 뿔의 격자점의 (2)) 더하면 된다.

**(2)와 (3)의 증명.** 구별하는 무게 $\omega$와 (3)의 $q$는 있다([[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (1)의 (ii), 반열린 분해의 (1)). $\omega$와 $q$를 아무것이나 하나씩 잡고 $A \in \mathcal{K}^{(d)}$라 하자. $A$의 원소에 번호를 붙여 $A = \{v_0, \dots, v_d\}$로 쓰고 $w_j = (v_j, 1)$로 두면, $P$가 격자 다포체이므로 $w_j \in \mathbb{Z}^{N+1}$이고 반열린 분해의 (6)에 의해 $w_0, \dots, w_d$는 일차독립이다. $I = \{j : v_j \in I_A\}$로 두면 $\Pi_A = \Pi_I$이고 반열린 분해의 $C_A$는 $K_I$이다. $h$를 마지막 좌표를 주는 선형사상이라 하면 $h(w_j) = 1$이고 $h$의 값이 높이이다.

$z \in \Pi_A \cap \mathbb{Z}^{N+1}$이라 하자. $h(z)$는 정수이고, 반열린 단체 뿔의 격자점의 (5)에 의해 $0 \le h(z) \le d + 1$이다. $h(z) = d + 1$이려면 $I = \{0, \dots, d\}$, 곧 $I_A = A$여야 하는데 반열린 분해의 (4)에 의해 그렇지 않다. 따라서 $0 \le h(z) \le d$이다. $\Pi_A \cap \mathbb{Z}^{N+1}$은 유한집합이다.

$0 \le i \le d$인 정수 $i$에 대하여, 높이가 $i$인 $z \in \Pi_A \cap \mathbb{Z}^{N+1}$의 개수를 모든 $A \in \mathcal{K}^{(d)}$에 걸쳐 더한 수를 $g_i$라 하자. $g_i$는 $0$ 이상인 정수이다. 반열린 단체 뿔의 격자점의 (5)에 의해 $\Pi_A$에 높이가 $0$인 점이 있는 것은 정확히 $I_A = \emptyset$일 때이고 그 점은 원점 하나이다. 반열린 분해의 (4)에 의해 이런 $A$는 정확히 하나이므로 $g_0 = 1$이다.

$n \ge 0$인 정수 $n$을 잡는다. 격자 다포체와 세는 함수의 (4)의 (i)에 의해 $L_P(n)$은 $t \ge 0$, $x \in P$인 $(tx, t)$ 전체의 집합에서 높이가 $n$인 격자점의 수이고, 반열린 분해의 (6)의 (iii)에 의해 이 집합은 $C_A$들의 서로소인 합집합이다. $C_A = K_I$에 (1)을 $c = 1$, $e = d$로 쓰고 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1을 되풀이해 쓰면, $L_P(n)$은 $h(z) \le n$인 모든 $A$와 $z \in \Pi_A \cap \mathbb{Z}^{N+1}$에 걸친 $C(n - h(z) + d, d)$의 합이다. $h(z) > n$인 $z$에서는 $0 \le n \le n + d - h(z) < d$이므로 $C(n + d - h(z), d) = 0$이다(이항계수의 2). 이 항들을 더해도 합이 바뀌지 않으므로, 높이가 같은 $z$끼리 모으면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (4)의 (iv))
$$
L_P(n) = \sum_{i=0}^{d} g_i\,C(n + d - i,\ d)
$$
이다. 곧 $h_i = g_i$는 (2)의 조건을 만족한다.

유일성을 보인다. $h_0, \dots, h_d$가 조건을 만족한다고 하자. $0 \le n \le d$일 때 $n < i \le d$이면 $0 \le n + d - i < d$이므로 $C(n + d - i, d) = 0$이고, $C(d, d) = 1$이다. 따라서
$$
\begin{aligned}
&h_n = L_P(n) \\
&\quad - \sum_{0 \le i < n} h_i\,C(n + d - i,\ d)
\end{aligned}
$$
이고, $h_0, h_1, \dots, h_d$가 차례로 하나로 정해진다. 그러므로 $h^*_i(P) = g_i$이고 (2)가 성립한다. $\omega$와 $q$를 어떻게 잡아도 $g_i$는 이 하나뿐인 수이므로 (3)도 성립한다.

**(4)와 (5)의 증명.** $0 \le i \le d$라 하자. $d \ge 1$이면 실수 $x$에서
$$
b_i(x) = \frac{1}{d!} \prod_{j=0}^{d-1} (x + d - i - j)
$$
로 두고, $d = 0$이면 $b_0$을 값이 $1$인 상수함수로 둔다. $d \ge 1$이면 $b_i$는 차수가 $1$이고 최고차계수가 $1$인 다항함수 $d$개의 곱에 $\frac{1}{d!}$을 곱한 것이므로, 다항함수의 계수와 차수의 (8)과 (6)에 의해 차수가 $d$이고 최고차계수가 $\frac{1}{d!}$인 다항함수이다([[product-of-polynomial-functions|다항함수의 곱]]).

(가) $d \ge 1$이고 $a \ge 0$이 정수이면 $d!\,C(a, d) = \prod_{j=0}^{d-1} (a - j)$이다. $d$에 대한 귀납법으로 보인다. $d = 1$이면 $C(a, 1) = a$이다(이항계수의 2). $d$에서 성립한다고 하고 $d + 1$에서 보인다. $a = 0$이면 양쪽이 $0$이다. $a \ge 1$이면 이항계수의 4에 의해 $(d + 1)\,C(a, d + 1) = a\,C(a - 1, d)$이고 $(d + 1)! = d!\,(d + 1)$이므로([[factorial|계승]]의 1)
$$
\begin{aligned}
(d + 1)!\,C(a, d + 1) &= a \cdot d!\,C(a - 1, d) \\
&= a \prod_{j=0}^{d-1} (a - 1 - j) \\
&= \prod_{j=0}^{d} (a - j)
\end{aligned}
$$
이다.

$n \ge 0$이 정수이면 (가)를 $a = n + d - i$에 써서 $b_i(n) = C(n + d - i, d)$를 얻는다. $d = 0$이면 $C(n, 0) = 1$이므로 역시 성립한다. 따라서 다항함수 $\operatorname{ehr}_P = \sum_{i=0}^{d} h^*_i(P)\,b_i$는 $0$ 이상인 모든 정수 $n$에서 $L_P(n)$과 값이 같다. 이런 다항함수가 둘이면 서로 다른 실수 $0, 1, 2, \dots$에서 값이 모두 같으므로, 두 다항함수의 차수 이상인 $n$을 하나 잡아 다항함수의 계수와 차수의 (7)의 (ii)를 쓰면 둘은 같다. 상수항은 $\operatorname{ehr}_P(0) = L_P(0) = 1$이다. $d \ge 1$이면 다항함수의 계수와 차수의 (3)의 (i)에 의해 $\operatorname{ehr}_P$의 $t^d$의 계수는 $\frac{1}{d!}\sum_{i=0}^{d} h^*_i(P)$이고, $h^*_0(P) = 1$이며 나머지가 $0$ 이상이므로 이 수는 양수이다. 더 높은 차수의 계수는 $0$이므로 차수는 $d$이다. $d = 0$이면 $\operatorname{ehr}_P = h^*_0(P)\,b_0$은 값이 $1$인 상수함수이다.

$n$이 자연수라 하자. $d \ge 1$이면
$$
\begin{aligned}
d!\,b_i(-n) &= \prod_{j=0}^{d-1} (-n + d - i - j) \\
&= (-1)^d \prod_{j=0}^{d-1} (n + i - d + j) \\
&= (-1)^d \prod_{j=0}^{d-1} (n + i - 1 - j)
\end{aligned}
$$
이다. 마지막 등식은 $j$를 $d - 1 - j$로 바꾸어 곱하는 순서를 뒤집은 것이다. $n + i - 1 \ge 0$이므로 (가)에 의해 $b_i(-n) = (-1)^d C(n + i - 1, d)$이다. $d = 0$이면 $i = 0$이고 양쪽이 $1$이다. $h^*_i(P)$를 곱해 더하면 (5)이다.
:::

## 예시와 반례

:::example[정사각형]
$P = [0, 1]^2$를 대각선으로 나눈 반열린 분해에서, 대각선을 가진 삼각형의 반열린 평행육면체에는 원점 하나가, 대각선을 내준 삼각형의 반열린 평행육면체에는 높이가 $1$인 격자점 하나가 있습니다([[half-open-decomposition-examples|반열린 분해의 예]]의 (4)). 따라서 $h^*_0(P) = h^*_1(P) = 1$이고 $h^*_2(P) = 0$입니다. (2)는
$$
\begin{aligned}
&C(n + 2, 2) + C(n + 1, 2) \\
&\quad = \frac{(n + 2)(n + 1)}{2} + \frac{(n + 1)n}{2} \\
&\quad = (n + 1)^2
\end{aligned}
$$
이고, (5)는 $C(n - 1, 2) + C(n, 2) = (n - 1)^2$입니다. $n$이 자연수일 때 뒤의 수는 $nP$의 내부의 격자점의 수와 같습니다.
:::

:::example[평면에 놓인 선분]
$P = \operatorname{conv}\{(0, 0), (2, 2)\} \subseteq \mathbb{R}^2$에서는 $N = 2$이고 $d = 1$입니다. 생성원은 $(0, 0, 1)$과 $(2, 2, 1)$이고, 반열린 평행육면체의 격자점은 $(0, 0, 0)$과 계수가 모두 $\tfrac{1}{2}$인 $(1, 1, 1)$입니다. 따라서 $h^*_0(P) = h^*_1(P) = 1$이고 $L_P(n) = C(n + 1, 1) + C(n, 1) = 2n + 1$입니다. 차수는 $N$이 아니라 $d$입니다.
:::

:::counterexample[꼭짓점이 격자점이 아닌 선분]
$P = \bigl[\tfrac{1}{3}, \tfrac{2}{3}\bigr] \subseteq \mathbb{R}^1$에서 $nP$의 격자점은 $n = 1, 2, 3, 4$일 때 차례로 $0$, $1$, $2$, $1$개입니다. $L_P$가 차수 $1$ 이하인 다항함수의 값이라면 $n = 1, 2, 3$에서 $0$, $1$, $2$이므로 $n = 4$에서 $3$이어야 합니다. 또 $n = 0, 1$에서 (2)의 식을 풀면 $h_0 = 1$, $h_1 = -2$가 되어 음수가 나옵니다. 꼭짓점이 격자점이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[값 몇 개로 정하기]
$P$가 $2$차원 격자 다포체이고 $L_P(1) = 7$, $L_P(2) = 19$입니다. $h^*_i(P)$와 $\operatorname{ehr}_P$를 구해 보세요.

---

$n = 1$에서 $7 = C(3, 2) + h^*_1$이므로 $h^*_1 = 4$입니다. $n = 2$에서 $19 = C(4, 2) + 4\,C(3, 2) + h^*_2 = 18 + h^*_2$이므로 $h^*_2 = 1$입니다. 최고차계수는 $\tfrac{1 + 4 + 1}{2} = 3$이고 상수항은 $1$이므로, $n = 1$의 값에서 $\operatorname{ehr}_P(x) = 3x^2 + 3x + 1$입니다. 꼭짓점이 $\pm(1, 0)$, $\pm(0, 1)$, $\pm(1, 1)$인 육각형이 이런 다포체입니다.
:::

:::check[n = 0 의 자리]
(2)의 식에 $n = 0$을 넣으면 오른쪽은 무엇입니까?

---

$i \ge 1$이면 $0 \le d - i < d$이므로 $C(d - i, d) = 0$이고, $i = 0$의 항은 $C(d, d) = 1$입니다. 따라서 오른쪽은 $h^*_0(P) = 1 = L_P(0)$입니다. $d = 0$이면 항이 $i = 0$ 하나뿐이고 같은 결과입니다.
:::
