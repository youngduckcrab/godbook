---
title: 순환 다포체
title_en: Cyclic Polytope
aliases: [적률곡선 위의 점의 볼록 껍질, 순환 다포체의 이웃성, cyclic polytope, moment curve, neighborly polytope]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "곡선 (t, t², …, t^d) 위의 서로 다른 점을 d + 1개 이상 잡아 볼록 껍질을 만들면 d차원 다포체가 된다. 그 면은 차수가 d 이하인 다항함수의 부호로 읽을 수 있다. d가 2 이상이면 잡은 점이 모두 꼭짓점인 단체 다포체이고, 꼭짓점을 d/2개까지는 어떻게 골라도 면이 된다."
requires: [coefficients-of-polynomial-function, number-of-subsets-of-given-size, maximum-of-finite-set, standard-inner-product, convex-hull-of-a-set, geometric-simplex, direction-space-of-a-convex-set, polytope, face-of-a-polytope, simple-and-simplicial-polytopes]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.4 절 Definition 7.6, Proposition 7.9, p.130–131, Proposition 7.10, p.131–132"
    checked: original
    note: "출처의 C_d(n) 은 n > d 인 서로 다른 n개의 매개변수로 정한 이 항목의 다포체이다. (1)과 (3)은 Proposition 7.9, (4)는 Proposition 7.10 의 내용이다. (4)에서 근이 두 겹인 다항식을 쓰는 방법은 출처의 증명과 같다. 출처는 그 다항식의 계수로 초평면을 적고, 이 항목은 같은 계산을 모든 면에 대한 진술 (2)로 먼저 적는다. 출처의 정의에는 d 의 범위가 적혀 있지 않은데, d = 1 이면 점이 셋 이상일 때 가운데 점이 꼭짓점이 아니므로 이 항목은 (3)과 (4)에서 d ≥ 2 로 둔다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.2 절의 다섯째 예 (Cyclic polytope), p.85–86"
    checked: original
    note: "출처는 좌표가 1, t, …, t^{d−1} 인 점으로 정하므로 첫 좌표가 늘 1 이고 차원이 d − 1 이다. d/2 개 이하의 꼭짓점이 면을 이룬다는 것을 증명 없이 적는다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 2 의 Example 2.6, p.27"
    checked: original
    note: "출처는 차수가 d 인 곡선 위의 점 n > d 개의 볼록 껍질을 순환 다포체라 하고 d 가 짝수인 경우를 다룬다. k ≤ d/2 이면 점 k개를 어떻게 골라도 (k − 1)차원 면이 된다는 것을 적으며, 이것이 (4)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 자연수이고 $\mathbb{R}^d$에는 [[standard-inner-product|표준내적]]을 준다. 다항함수의 계수, 상수항, 차수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이고, "차수가 $d$ 이하인 다항함수"에는 영함수도 넣는다. [[polytope|다포체]], 면과 패싯과 꼭짓점([[face-of-a-polytope|다포체의 면]]), [[simple-and-simplicial-polytopes|단체 다포체]], [[geometric-simplex|기하적으로 독립]]인 집합은 각 항목의 것이다. $C(n, k)$는 이항계수, $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]이다.

실수 $t$에 대하여
$$
m_d(t) = (t, t^2, \dots, t^d) \in \mathbb{R}^d
$$
로 둔다. 첫 성분이 $t$이므로 $t$를 $m_d(t)$로 보내는 함수는 단사이다. $S \subseteq \mathbb{R}$이면 $m_d(S) = \{m_d(t) : t \in S\}$이다.

**순환 다포체.** $T \subseteq \mathbb{R}$가 $|T| \ge d + 1$인 유한집합일 때 다포체
$$
C_d(T) = \operatorname{conv} m_d(T)
$$
를 **순환 다포체**(cyclic polytope)라 한다.

다음이 성립한다. $T$는 위와 같다.

1. (독립) $S \subseteq \mathbb{R}$가 $1 \le |S| \le d + 1$인 유한집합이면 $m_d(S)$는 기하적으로 독립이고 원소가 $|S|$개이다.
2. (다항함수와 면) $C_d(T)$의 공집합이 아닌 면은 정확히 다음 꼴의 집합이다. $f$는 차수가 $d$ 이하이고 모든 $t \in T$에서 $f(t) \ge 0$인 다항함수이고, $Z = \{t \in T : f(t) = 0\}$은 공집합이 아니며, 면은 $\operatorname{conv} m_d(Z)$이다.
3. (단체 다포체) $\dim C_d(T) = d$이다. $d \ge 2$이면 $C_d(T)$는 꼭짓점 전체의 집합이 $m_d(T)$인 단체 다포체이다. 이때 진면은 $S \subseteq T$, $1 \le |S| \le d$인 $S$에 대한 $\operatorname{conv} m_d(S)$ 꼴로 꼭 한 가지로 쓰이고, 그 차원은 $|S| - 1$이다.
4. (이웃성) $d \ge 2$이고 $k$가 $1 \le k \le \tfrac{d}{2}$인 정수라 하자. $S \subseteq T$이고 $|S| = k$이면 $\operatorname{conv} m_d(S)$는 $C_d(T)$의 $(k - 1)$차원 면이다. 따라서 $C_d(T)$의 $(k - 1)$차원 면은 정확히 $C(|T|, k)$개이다.

$d = 1$이면 $C_1(T)$는 $T$의 최솟값과 최댓값을 잇는 선분이고 꼭짓점은 둘이다. 따라서 $|T| \ge 3$이면 (3)의 꼭짓점에 대한 문장은 $d = 1$에서 성립하지 않는다.
:::

:::english
$d$ is a natural number and $\mathbb{R}^d$ carries the standard inner product. Coefficients, constant terms and degrees of polynomial functions are those of the entry on coefficients of polynomial functions, and "polynomial functions of degree at most $d$" include the zero function. Polytopes, faces, facets and vertices, simplicial polytopes, and geometrically independent sets are those of the respective entries. $C(n, k)$ is a binomial coefficient and $\operatorname{conv}$ is the convex hull.

For a real number $t$ let
$$
m_d(t) = (t, t^2, \dots, t^d) \in \mathbb{R}^d.
$$
Since the first component is $t$, the function sending $t$ to $m_d(t)$ is injective. For $S \subseteq \mathbb{R}$, $m_d(S) = \{m_d(t) : t \in S\}$.

**Cyclic polytope.** For a finite set $T \subseteq \mathbb{R}$ with $|T| \ge d + 1$, the polytope
$$
C_d(T) = \operatorname{conv} m_d(T)
$$
is called a **cyclic polytope**.

The following hold, with $T$ as above.

1. (Independence) If $S \subseteq \mathbb{R}$ is a finite set with $1 \le |S| \le d + 1$, then $m_d(S)$ is geometrically independent and has $|S|$ elements.
2. (Polynomial functions and faces) The nonempty faces of $C_d(T)$ are exactly the sets of the following form. $f$ is a polynomial function of degree at most $d$ with $f(t) \ge 0$ for all $t \in T$, the set $Z = \{t \in T : f(t) = 0\}$ is nonempty, and the face is $\operatorname{conv} m_d(Z)$.
3. (Simplicial polytope) $\dim C_d(T) = d$. If $d \ge 2$, then $C_d(T)$ is a simplicial polytope whose set of vertices is $m_d(T)$. In this case every proper face is written in exactly one way as $\operatorname{conv} m_d(S)$ with $S \subseteq T$, $1 \le |S| \le d$, and its dimension is $|S| - 1$.
4. (Neighborliness) Let $d \ge 2$ and let $k$ be an integer with $1 \le k \le \tfrac{d}{2}$. If $S \subseteq T$ and $|S| = k$, then $\operatorname{conv} m_d(S)$ is a $(k - 1)$-dimensional face of $C_d(T)$. Hence $C_d(T)$ has exactly $C(|T|, k)$ faces of dimension $k - 1$.

If $d = 1$, then $C_1(T)$ is the segment joining the minimum and the maximum of $T$ and has two vertices. Hence, if $|T| \ge 3$, the statement on vertices in (3) fails for $d = 1$.
:::

## 직관

점을 아무렇게나 찍어 볼록 껍질을 만들면 몇 점은 안쪽에 묻히기도 합니다. 곡선 $m_d$는 그런 일이 없도록 충분히 휘어 있습니다. $d = 2$이면 포물선이고, 포물선 위의 점들은 모두 볼록다각형의 꼭짓점이 됩니다.

이 곡선이 다루기 쉬운 까닭은 $\mathbb{R}^d$의 일차함수를 곡선 위에서 읽으면 다항함수가 되기 때문입니다. 초평면이 곡선과 만나는 점을 찾는 일은 다항함수의 근을 찾는 일입니다. 차수가 $d$ 이하이고 영함수가 아닌 다항함수의 근은 $d$개를 넘지 못하므로 초평면 하나에 점이 $d$개보다 많이 놓이지 않습니다. 구불구불한 산길을 걷는 사람의 자리를 시각 하나로 적으면 높이에 대한 질문이 모두 시각의 함수에 대한 질문이 되는 것과 비슷합니다. 여기서도 면에 대한 질문이 모두 다항함수 하나의 부호에 대한 질문으로 바뀝니다.

(4)는 $4$차원부터 낯선 일을 보여 줍니다. $d = 4$이면 $k = 2$를 쓸 수 있으므로, 꼭짓점이 아무리 많아도 어느 두 꼭짓점이나 모서리로 이어집니다. $d = 2$나 $d = 3$에서는 $k = 1$만 쓸 수 있고, (4)는 $T$의 점이 모두 꼭짓점이라는 말입니다.

## 증명

:::idea
$f(t) = \alpha_0 + \alpha_1t + \cdots + \alpha_dt^d$이면 $f(t) = \alpha_0 + \langle (\alpha_1, \dots, \alpha_d), m_d(t) \rangle$이다. 따라서 $f \ge 0$이라는 조건은 벡터 $-(\alpha_1, \dots, \alpha_d)$와의 내적이 $\alpha_0$ 이하라는 조건이고, 근은 등호가 되는 점이다.
:::

:::hint
(4)에서는 $S$에서만 $0$이고 다른 곳에서는 양수인 다항함수를 찾습니다. 근에서 부호가 바뀌지 않으려면 근을 두 번씩 넣으면 됩니다. 차수는 얼마입니까?
:::

:::proof
다항함수 $f$의 차수가 $d$ 이하이면 $f(t) = \alpha_0 + \alpha_1t + \cdots + \alpha_dt^d$인 실수 $\alpha_0, \dots, \alpha_d$가 있다. $a_f = (\alpha_1, \dots, \alpha_d)$로 두면 모든 실수 $t$에서
$$
f(t) = \alpha_0 + \langle a_f, m_d(t) \rangle \qquad \text{(가)}
$$
이다. 거꾸로 $a \in \mathbb{R}^d$와 실수 $\alpha_0$이 주어지면 $t$에서의 값이 $\alpha_0 + \langle a, m_d(t) \rangle$인 함수는 차수가 $d$ 이하인 다항함수이다.

**(1)의 증명.** $m_d$가 단사이므로 $m_d(S)$의 원소는 $|S|$개이다. 실수 $c(s)$($s \in S$)가 $\sum_{s \in S} c(s) = 0$이고 $\sum_{s \in S} c(s)m_d(s) = 0$을 만족한다고 하자. (가)에 의해 차수가 $d$ 이하인 모든 다항함수 $f$에서
$$
\begin{aligned}
&\sum_{s \in S} c(s)f(s) \\
&\quad = \alpha_0\sum_{s \in S} c(s) \\
&\qquad + \Bigl\langle a_f, \sum_{s \in S} c(s)m_d(s) \Bigr\rangle
\end{aligned}
$$
이고 오른쪽은 $0$이다. $s_0 \in S$를 정하고 $f$를 $s \in S - \{s_0\}$인 $t - s$ 전체의 곱이라 하자. 다항함수의 계수와 차수의 (8)에 의해 $f$의 차수는 $|S| - 1 \le d$이다($|S| = 1$이면 $f$는 값이 $1$인 상수함수이다). $f$는 $S - \{s_0\}$에서 $0$이므로 $c(s_0)f(s_0) = 0$이고, $f(s_0) \ne 0$이므로 $c(s_0) = 0$이다. $s_0$은 임의의 원소였으므로 $c$의 값은 모두 $0$이다.

**(2)의 증명.** $P = C_d(T)$라 하자. $f$와 $Z$가 (2)와 같다 하고 $a = -a_f$로 두자. (가)에 의해 $t \in T$이면 $\langle a, m_d(t) \rangle = \alpha_0 - f(t)$이다. $x \in P$이면 $x = \sum_{t \in T} \lambda(t)m_d(t)$인 $T$ 위의 볼록 계수 $\lambda$가 있고
$$
\langle a, x \rangle = \alpha_0 - \sum_{t \in T} \lambda(t)f(t) \le \alpha_0
$$
이다. 합의 항은 모두 $0$ 이상이므로, 등호가 성립하는 것은 정확히 $f(t) > 0$인 모든 $t \in T$에서 $\lambda(t) = 0$일 때이다. $Z \ne \emptyset$이므로 $\langle a, x \rangle = \alpha_0$인 $x \in P$가 있고, 그런 점 전체는 $\operatorname{conv} m_d(Z)$이다. 따라서 $\operatorname{Fc}_P(a) = \operatorname{conv} m_d(Z)$이다.

거꾸로 $F$가 $P$의 공집합이 아닌 면이면 $F = \operatorname{Fc}_P(a)$인 $a$가 있다. $P$ 위에서 $\langle a, x \rangle$의 최댓값을 $\beta$라 하고 $f(t) = \beta - \langle a, m_d(t) \rangle$로 두면 $f$는 차수가 $d$ 이하인 다항함수이고 $T$에서 $0$ 이상이다. $x \in F$를 하나 잡아 $x = \sum_{t \in T} \lambda(t)m_d(t)$로 쓰면 $\sum_{t \in T} \lambda(t)f(t) = \beta - \langle a, x \rangle = 0$이므로, $\lambda(t) > 0$인 $t$에서 $f(t) = 0$이다. 그런 $t$가 있으므로 $Z \ne \emptyset$이다. $a_f = -a$이므로 앞 문단에 의해 $F = \operatorname{Fc}_P(a) = \operatorname{conv} m_d(Z)$이다.

**(3)의 증명.** $|T| \ge d + 1$이므로 원소가 $d + 1$개인 $S \subseteq T$가 있다. (1)에 의해 $\operatorname{conv} m_d(S)$는 $d$차원 기하적 단체이고 $P$에 포함된다. [[direction-space-of-a-convex-set|방향공간]]은 $\mathbb{R}^d$의 부분공간이므로 $\dim P = d$이다.

이제 $d \ge 2$라 하자. $s \in T$이면 $f(t) = (t - s)^2$은 차수가 $2 \le d$인 다항함수이고 $f(t) = 0$인 것은 $t = s$일 때뿐이다. (2)에 의해 $\{m_d(s)\}$는 $P$의 면이고, 따라서 $m_d(s)$는 꼭짓점이다. 다포체의 (1)의 (ii)에 의해 $\operatorname{ext} P \subseteq m_d(T)$이므로 $\operatorname{ext} P = m_d(T)$이다.

$F$가 $P$의 진면이라 하고 (2)의 $f$와 $Z$를 잡자. $f$가 영함수이면 $Z = T$이고 $F = P$가 되므로 $f$는 영함수가 아니다. 다항함수의 계수와 차수의 (7)의 (i)에 의해 $|Z| \le d$이고, (1)에 의해 $F = \operatorname{conv} m_d(Z)$는 $|Z| - 1$차원 기하적 단체이다. 따라서 $P$는 단체 다포체이다. $S \subseteq T$이고 $1 \le |S| \le d$, $F = \operatorname{conv} m_d(S)$이면 (1)에 의해 $m_d(S)$와 $m_d(Z)$는 모두 기하적으로 독립이므로, 기하적 단체의 (2)의 (iv)에 의해 $m_d(S) = m_d(Z)$, 곧 $S = Z$이다. 따라서 진면을 그런 꼴로 쓰는 방법은 하나뿐이다.

**(4)의 증명.** $f$를 $s \in S$인 $(t - s)^2$ 전체의 곱이라 하자. 다항함수의 계수와 차수의 (8)에 의해 $f$의 차수는 $2k \le d$이다. 모든 $t$에서 $f(t) \ge 0$이고, $f(t) = 0$인 것은 $t \in S$일 때뿐이다. (2)에 의해 $\operatorname{conv} m_d(S)$는 $P$의 면이고, $k \le d + 1$이므로 (1)에 의해 그 차원은 $k - 1$이다.

$k - 1 < d$이므로 $(k - 1)$차원 면은 진면이고, (3)에 의해 $|S| = k$인 $S \subseteq T$에 대한 $\operatorname{conv} m_d(S)$로 꼭 한 가지로 쓰인다. 방금 본 대로 그런 $S$는 모두 면을 준다. 따라서 $(k - 1)$차원 면의 수는 $T$의 원소가 $k$개인 부분집합의 수이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(|T|, k)$이다.

**$d = 1$인 경우.** $m_1(t) = t$이므로 $C_1(T) = \operatorname{conv} T$이고, [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 $T$의 최솟값 $\alpha$와 최댓값 $\beta$가 있다. $|T| \ge 2$이므로 $\alpha < \beta$이다. $T$의 모든 점이 $\alpha$와 $\beta$ 사이에 있으므로 $\operatorname{conv} T = \operatorname{conv}\{\alpha, \beta\}$이고, 다포체의 (2)에 의해 꼭짓점은 $\alpha$와 $\beta$ 둘이다.
:::

## 예시와 반례

:::example[포물선 위의 점]
$d = 2$, $T = \{-1, 0, 1, 2\}$이면 $C_2(T)$는 $(-1, 1)$, $(0, 0)$, $(1, 1)$, $(2, 4)$가 꼭짓점인 사각형입니다. $f(t) = t(t - 1)$은 $T$에서 차례로 $2$, $0$, $0$, $2$이므로 (2)에 의해 $(0, 0)$과 $(1, 1)$을 잇는 선분이 모서리입니다. $f(t) = (t + 1)(2 - t)$는 $0$, $2$, $2$, $0$이므로 $(-1, 1)$과 $(2, 4)$를 잇는 선분도 모서리입니다.
:::

:::example[4차원에서 두 점을 잇는 모서리]
$d = 4$이고 $S = \{0, 1\}$이면 $f(t) = t^2(t - 1)^2 = t^2 - 2t^3 + t^4$입니다. 상수항이 $0$이고 $a_f = (0, 1, -2, 1)$입니다. $T$가 $0$과 $1$을 원소로 갖는 어떤 유한집합($|T| \ge 5$)이든 $\langle -a_f, x \rangle$는 $m_4(0) = (0, 0, 0, 0)$과 $m_4(1) = (1, 1, 1, 1)$에서 $0$이고, 다른 $m_4(t)$($t \in T$)에서는 $-t^2(t - 1)^2 < 0$입니다. 두 점을 잇는 선분은 $C_4(T)$의 모서리입니다.
:::

:::counterexample[3차원에서 모서리가 아닌 두 꼭짓점]
(4)에서 $k \le \tfrac{d}{2}$를 뺄 수 없습니다. $d = 3$, $T = \{0, 1, 2, 3, 4\}$이고 $S = \{1, 3\}$이라 합시다. $\operatorname{conv} m_3(S)$가 면이라면 (2)와 (3)에 의해 차수가 $3$ 이하이고 $T$에서 $0$ 이상이며 $T$에서의 근이 $1$과 $3$뿐인 $f$가 있어야 합니다. 그러면 $f(0)$, $f(2)$, $f(4)$는 양수입니다. 그런데 차수가 $3$ 이하인 다항함수는 모두
$$
\begin{aligned}
&f(0) - 4f(1) + 6f(2) \\
&\quad - 4f(3) + f(4) = 0
\end{aligned}
$$
을 만족합니다. $1$, $t$, $t^2$, $t^3$을 넣으면 왼쪽이 모두 $0$이기 때문입니다. $f(1) = f(3) = 0$이면 $f(0) + 6f(2) + f(4) = 0$이 되어 어긋납니다. $m_3(1)$과 $m_3(3)$은 모두 꼭짓점이지만 모서리로 이어지지 않습니다.
:::

## 확인 질문

:::check[6차원 순환 다포체의 삼각형]
$|T| = 10$일 때 $C_6(T)$의 $2$차원 면은 몇 개입니까?

---

$120$개입니다. $k = 3 \le \tfrac{6}{2}$이므로 (4)를 쓸 수 있고, $T$에서 셋을 고르는 방법의 수는 $C(10, 3) = 120$입니다. (3)에 의해 이 면은 모두 삼각형입니다.
:::

:::check[점이 꼭 d + 1개인 경우]
$|T| = d + 1$이면 $C_d(T)$는 어떤 다포체입니까?

---

$d$차원 기하적 단체입니다. (1)에 의해 $m_d(T)$의 $d + 1$개의 점이 기하적으로 독립이기 때문입니다. 이때는 (4)의 범위를 넘는 $k$에서도 꼭짓점 $k$개의 볼록 껍질이 모두 면입니다.
:::
