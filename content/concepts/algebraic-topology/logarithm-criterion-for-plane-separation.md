---
title: 연속 로그로 하는 분리의 판정
title_en: Separation of the Plane by Continuous Logarithms
aliases: [보르수크의 분리 정리, 보르수크 분리 판정, 연속 로그와 유계 성분, Borsuk separation theorem, Borsuk separation criterion, Eilenberg criterion]
kind: theorem
field: algebraic-topology
msc: ["55M25", "54D05"]
level: undergrad
summary: 평면의 콤팩트 집합 K 와 K 밖의 서로 다른 성분에 드는 점 a₁, …, a_k 와 정수 n₁, …, n_k 에 대하여, (z − a₁)^{n₁}⋯(z − a_k)^{n_k} 이 K 위에서 연속 로그를 갖는 것은 정확히 유계 성분에 든 점의 지수가 모두 0 일 때이다. 따라서 K 가 a 와 b 를 가르지 않는 것은 (z − a)/(z − b) 가 K 위에서 연속 로그를 갖는 것과 같고, 여집합이 연결인 것은 K 밖의 모든 점 a 에서 z − a 가 K 위에서 연속 로그를 갖는 것과 같다.
requires: [compact-space, separation-by-a-compact-plane-set, continuous-logarithm, finite-product-in-a-group, tietze-extension-in-metric-spaces, pasting-lemma, fundamental-group-of-circle, properties-of-winding-number]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Borsuk_separation_theorem_gen, Further_Topology.thy:1649–1686; Borsuk_separation_theorem, Further_Topology.thy:1689–1694; Borsukian_separation_compact, Further_Topology.thy:4550–4554"
    checked: original
    note: "출처 Borsuk_separation_theorem 은 차원이 2 이상인 유클리드 공간의 콤팩트 집합 S 에 대하여, 여집합이 연결인 것과 S 에서 단위구면으로 가는 모든 연속함수가 상수함수와 호모토픽인 것이 같다는 진술이다. 출처의 증명은 유계 성분의 점 a 에 대한 함수 (x − a)/|x − a| 가 상수함수와 호모토픽이 아니라는 것(Borsuk_map_essential_bounded_component)과, 여집합에 유계 성분이 없으면 구면값 함수가 전체로 넓혀진다는 것을 쓴다. 이 항목은 평면에서 호모토피 대신 연속 로그로 말한다. (4)의 (ii)와 (iii)은 출처의 진술 가운데 z − a 꼴의 함수에 관한 두 방향과, 모든 함수에 로그가 있으면 여집합이 연결이라는 방향이다. 여집합이 연결이면 0 을 값으로 갖지 않는 모든 연속함수가 연속 로그를 갖는다는 방향은 이 항목에서 다루지 않는다. (3)은 점이 여럿이고 지수가 있는 꼴이며, 지수가 1 이고 점이 하나인 경우가 출처의 Borsuk_map_essential_bounded_component 에 대응한다. Borsukian_separation_compact 는 ℂ 의 콤팩트 집합 S 에 대하여, S 위의 0 이 되지 않는 모든 연속함수가 상수함수와 호모토픽인 것(출처의 이름으로 Borsukian)과 여집합이 연결인 것이 같다는 진술이다. 이 항목의 (4)의 (iii)이 그 한 방향이다."
  - ref: lebl-guide-complex-analysis
    loc: "4.1절, Proposition 4.1.3 과 그 증명 (pp.95–96), Exercise 4.1.6, 4.1.8 (p.96)"
    checked: original
    note: "출처의 명제는 여집합의 성분마다 감는 수가 상수이고 유계가 아닌 성분에서 0 이라는 것이다. 이 항목의 (1)과 (2)는 경로 대신 콤팩트 집합 K 위의 로그로 말한 같은 발상의 진술이다. 예시 '원 위의 $(z - \\tfrac{1}{2})^{m}(z + 3)^{n}$'의 두 성분에서의 감는 수는 Exercise 4.1.6 이 묻는 원의 안과 밖의 감는 수이고, 중심이 같은 두 원을 쓰는 확인 질문의 집합은 Exercise 4.1.8 의 두 원과 같은 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$K$는 $\mathbb{C}$의 [[compact-space|콤팩트 부분집합]]이다. $\mathbb{C} - K$의 성분, 유계 성분과 유계가 아닌 성분, "가른다"와 "평면을 나눈다"는 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 것이고, 연속 로그는 [[continuous-logarithm|연속 로그]]의 것이다. $0$이 아닌 복소수의 유한 열의 곱은 군 $\mathbb{C}^{\times}$에서의 [[finite-product-in-a-group|유한 곱]]이고, 길이가 $0$인 열의 곱은 $1$이다. "$z - a$가 $K$ 위에서 연속 로그를 갖는다"는 것은 $z \in K$에서의 값이 $z - a$인 함수가 연속 로그를 갖는다는 뜻이고, 다른 식에도 같은 식으로 말한다.

1. (유계가 아닌 성분의 점) $a$가 $\mathbb{C} - K$의 유계가 아닌 성분에 들면 $z - a$는 $K$ 위에서 연속 로그를 갖는다.
2. (같은 성분의 두 점) $a$와 $b$가 $\mathbb{C} - K$의 같은 성분에 들면 $(z - a)/(z - b)$는 $K$ 위에서 연속 로그를 갖는다.
3. (서로 다른 성분의 점들) $k \ge 0$은 정수이고, $a_1, \dots, a_k$는 $\mathbb{C} - K$의 서로 다른 성분에 드는 점이며, $n_1, \dots, n_k$는 정수라 하자. 함수
   $$
   (z - a_1)^{n_1} \cdots (z - a_k)^{n_k}
   $$
   이 $K$ 위에서 연속 로그를 갖는 것은 정확히, $a_i$가 유계 성분에 드는 모든 $i$에서 $n_i = 0$일 때이다. 특히 $a$가 유계 성분에 들면 $z - a$는 $K$ 위에서 연속 로그를 갖지 않는다.
4. (판정)
   - (i) $a, b \in \mathbb{C} - K$에 대하여, $K$가 $a$와 $b$를 가르지 않는 것은 정확히 $(z - a)/(z - b)$가 $K$ 위에서 연속 로그를 가질 때이다.
   - (ii) $K$가 평면을 나누지 않는 것은 정확히 모든 $a \in \mathbb{C} - K$에서 $z - a$가 $K$ 위에서 연속 로그를 가질 때이다.
   - (iii) $K$에서 $\mathbb{C}$로 가고 $0$을 값으로 갖지 않는 연속함수가 모두 연속 로그를 가지면 $K$는 평면을 나누지 않는다.
:::

:::english
Let $K$ be a compact subset of $\mathbb{C}$. The components of $\mathbb{C} - K$, bounded and unbounded components, "separates" and "divides the plane" are as in the entry on the components of the complement of a compact plane set, and continuous logarithms are as in their entry. The product of a finite sequence of nonzero complex numbers is the finite product in the group $\mathbb{C}^{\times}$, and the product of the sequence of length $0$ is $1$. "$z - a$ has a continuous logarithm on $K$" means that the function whose value at $z \in K$ is $z - a$ has a continuous logarithm, and similarly for other formulas.

1. (A point of the unbounded component) If $a$ lies in the unbounded component of $\mathbb{C} - K$, then $z - a$ has a continuous logarithm on $K$.
2. (Two points of one component) If $a$ and $b$ lie in the same component of $\mathbb{C} - K$, then $(z - a)/(z - b)$ has a continuous logarithm on $K$.
3. (Points in different components) Let $k \ge 0$ be an integer, let $a_1, \dots, a_k$ be points lying in different components of $\mathbb{C} - K$, and let $n_1, \dots, n_k$ be integers. The function
   $$
   (z - a_1)^{n_1} \cdots (z - a_k)^{n_k}
   $$
   has a continuous logarithm on $K$ if and only if $n_i = 0$ for every $i$ such that $a_i$ lies in a bounded component. In particular, if $a$ lies in a bounded component, then $z - a$ has no continuous logarithm on $K$.
4. (Criteria)
   - (i) For $a, b \in \mathbb{C} - K$, the set $K$ does not separate $a$ and $b$ if and only if $(z - a)/(z - b)$ has a continuous logarithm on $K$.
   - (ii) $K$ does not divide the plane if and only if $z - a$ has a continuous logarithm on $K$ for every $a \in \mathbb{C} - K$.
   - (iii) If every continuous function from $K$ to $\mathbb{C}$ without the value $0$ has a continuous logarithm, then $K$ does not divide the plane.
:::

## 직관

등대 $a$에서 섬 $K$의 여러 곳을 바라본다고 합시다. $z - a$의 로그의 허수부는 $z$를 바라보는 각도입니다. 등대가 섬에서 아주 멀리 있으면 섬 전체가 좁은 각도 안에 들어와 각도를 연속으로 정하는 데 아무 어려움이 없습니다. 등대를 섬에 닿지 않게 옮겨도 각도는 연속으로 따라 바뀌므로 사정은 그대로입니다((1), (2)). 그러나 섬이 고리 모양이고 등대가 그 안의 호수에 있으면, 고리를 따라 한 바퀴 도는 동안 각도가 $2\pi$만큼 늘어나 연속으로 정할 수 없습니다.

(3)은 고리처럼 생기지 않은 $K$에도 이것이 통한다고 말합니다. $K$ 위에 로그가 있다고 하면 그것을 호수 위까지 넓혀, 호수 밖의 $(z - a_1)^{n_1}$과 호숫가에서 이어 붙일 수 있습니다. 그렇게 만든 함수는 평면 전체에서 $0$이 되지 않는데 큰 원을 따라서는 $0$ 둘레를 $n_1$바퀴 돕니다. 평면 전체에는 $0$이 아닌 함수가 돌 구멍이 없으므로 $n_1 = 0$입니다.

## 증명

:::idea
(1)과 (2)는 점을 성분 안에서 연속 경로로 옮기며 연속 로그의 (5)를 쓰는 것입니다. (3)에서 필요한 방향은 티체 확장 정리로 로그를 평면 전체로 넓힌 뒤, 유계 성분 $U$의 폐포에서는 넓힌 로그로 만든 함수를, $U$ 밖에서는 $(z - a_j)^{n_j}$를 써서 평면 전체에서 $0$이 아닌 연속함수를 만들고 큰 원 위의 감는 수를 재는 것입니다. (4)는 (3)에서 바로 나옵니다.
:::

:::hint
(1)에서 $K \subseteq C(0, R)$이고 $|b| > R$이면 $z - b$는 어떤 상수함수와 가깝습니까?
:::

:::hint
(3)에서 $U$의 경계의 점은 어디에 있습니까? 거기서 두 식은 왜 같습니까?
:::

:::proof
"여집합 (2)"는 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 번호, "로그 (5)"는 [[continuous-logarithm|연속 로그]]의 번호이다. $K$는 부분공간 거리로 콤팩트 거리공간이다.

**(2).** 여집합 (1)에 의해 $a$에서 $b$로 가고 상이 $\mathbb{C} - K$에 포함되는 연속 경로 $\delta$가 있다. $(z, t) \in K \times [0, 1]$에서 $F(z, t) = (z - \delta(t))/(z - b)$로 두면, $\delta(t) \notin K$이고 $b \notin K$이므로 $F$는 정해지고 연속이며 $0$을 값으로 갖지 않는다. $F_1$은 상수함수 $1$이므로 로그 (3)의 (iii)에 의해 연속 로그를 갖고, 로그 (5)에 의해 $F_0(z) = (z - a)/(z - b)$도 연속 로그를 갖는다.

**(1).** $K \subseteq C(0, R)$인 실수 $R > 0$을 잡고 $b = R + 1$로 둔다. 여집합 (2)에 의해 $b$는 유계가 아닌 성분에 든다. 모든 $z \in K$에서 $|(z - b) - (-b)| = |z| \le R < |-b|$이므로, 로그 (4)와 (3)의 (iii)에 의해 $z - b$는 $K$ 위에서 연속 로그를 갖는다. (2)에 의해 $(z - a)/(z - b)$도 연속 로그를 가지므로 로그 (3)의 (i)에 의해 그 곱 $z - a$도 갖는다.

**(3).** ($\Leftarrow$) 유계 성분에 드는 $a_i$에서 $n_i = 0$이라 하자. 그런 $i$의 인수는 상수함수 $1$이다. 나머지 $i$에서는 (1)과 로그 (3)의 (i)에 의해 $(z - a_i)^{n_i}$이 연속 로그를 갖는다. 로그 (3)의 (i)을 $k$에 대한 귀납으로 쓰면 곱도 연속 로그를 갖는다($k = 0$이면 상수함수 $1$이다).

($\Rightarrow$) 곱이 $K$ 위에서 연속 로그 $g : K \to \mathbb{C}$를 갖는다고 하자. $a_j$가 유계 성분 $U$에 든다고 하고 $n_j = 0$임을 보인다. [[tietze-extension-in-metric-spaces|거리공간의 티체 확장 정리]]의 (3)에 의해 $g$의 연속인 확장 $G : \mathbb{C} \to \mathbb{C}$가 있다. $P = \mathbb{C} - U$와 $Q = \overline{U}$는 닫힌집합이고 $P \cup Q = \mathbb{C}$이며, $U$가 열린집합이므로 $P \cap Q = \partial U$이고 여집합 (3)에 의해 $P \cap Q \subseteq K$이다. $z \in P$에서
$$
\Phi(z) = (z - a_j)^{n_j}
$$
로 두고, $z \in Q$에서는 $\exp(G(z))$에 $j$와 다른 모든 $i$의 $(z - a_i)^{-n_i}$을 곱한 것을 $\Phi(z)$로 둔다. $a_j \in U$이므로 $a_j \notin P$이고, $i \ne j$이면 $a_i$는 $U$와 다른 성분에 들어 여집합 (3)에 의해 $a_i \notin Q$이므로, 두 식은 각각 $P$와 $Q$에서 연속이고 $0$을 값으로 갖지 않는다. $z \in P \cap Q$이면 $z \in K$이고
$$
\begin{aligned}
&\exp(G(z)) = \exp(g(z)) \\
&\ = (z - a_1)^{n_1} \cdots \\
&\qquad \cdots (z - a_k)^{n_k}
\end{aligned}
$$
이므로 두 식의 값은 같다. [[pasting-lemma|붙이기 보조정리]]의 (1)과 (3)에 의해 $\Phi : \mathbb{C} \to \mathbb{C}$는 연속이고 $0$을 값으로 갖지 않는다. 로그 (6)에 의해 $\Phi$는 연속 로그를 갖는다.

$U$는 유계이므로 $U \subseteq B(a_j, R)$인 실수 $R > 0$이 있다. [[fundamental-group-of-circle|원의 기본군]]의 $\eta_1$에 대하여 $c = a_j + R\eta_1$은 닫힌 연속 경로이고, 모든 $t$에서 $|c(t) - a_j| = R$이므로 $c(t) \in P$이다. 따라서 $\Phi \circ c = (R\eta_1)^{n_j}$이고, [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)와 (4)에 의해
$$
\begin{aligned}
W(\Phi \circ c, 0) &= n_j\,W(R\eta_1, 0) \\
&= n_j
\end{aligned}
$$
이다. 한편 로그 (7)의 (i)에 의해 $W(\Phi \circ c, 0) = 0$이다. 따라서 $n_j = 0$이다. 마지막 문장은 $k = 1$, $n_1 = 1$인 경우이다.

**(4).** (i) $K$가 $a$와 $b$를 가르지 않으면 둘은 같은 성분에 들고 (2)를 쓴다. $K$가 $a$와 $b$를 가르면, 유계가 아닌 성분은 하나뿐이므로(여집합 (2)) $a$와 $b$ 가운데 적어도 하나는 유계 성분에 든다. $(z - a)^{1}(z - b)^{-1}$의 지수는 둘 다 $0$이 아니므로 (3)에 의해 연속 로그가 없다.

(ii) 여집합 (4)의 (ii)에 의해 $K$가 평면을 나누지 않는 것은 유계 성분이 없는 것과 같다. 유계 성분이 없으면 모든 $a \in \mathbb{C} - K$는 유계가 아닌 성분에 들고 (1)을 쓴다. 유계 성분이 있으면 거기서 점 $a$를 잡아 (3)의 마지막 문장을 쓴다.

(iii) (ii)에서 바로 나온다.
:::

## 예시와 반례

:::example[원 위의 $(z - \tfrac{1}{2})^{m}(z + 3)^{n}$]
$K = \mathbb{T}$라 합시다. $\mathbb{C} - \mathbb{T}$의 성분은 $B(0, 1)$과 $\{z : 1 < |z|\}$이고, $\tfrac{1}{2}$은 유계 성분에, $-3$은 유계가 아닌 성분에 듭니다. (3)에 의해 $(z - \tfrac{1}{2})^m(z + 3)^n$이 $\mathbb{T}$ 위에서 연속 로그를 갖는 것은 정확히 $m = 0$일 때이고, $n$은 아무 정수여도 됩니다.
:::

:::counterexample[같은 성분에 드는 두 점의 지수 $1$과 $-1$]
(3)에서 "서로 다른 성분"을 빼면 결론이 깨집니다. $K = \mathbb{T}$, $a_1 = 0$, $a_2 = \tfrac{1}{2}$, $n_1 = 1$, $n_2 = -1$이면 두 점은 같은 유계 성분에 들고 지수는 $0$이 아니지만, (2)에 의해 $z(z - \tfrac{1}{2})^{-1}$은 $\mathbb{T}$ 위에서 연속 로그를 갖습니다. 증명에서는 $a_2$가 $\overline{U}$에 들어 $Q$ 위의 식이 $\tfrac{1}{2}$에서 정해지지 않습니다.
:::

## 확인 질문

:::check[$K = \emptyset$이면 (3)은 무엇을 말하는가?]
$\mathbb{C} - K = \mathbb{C}$의 성분은 유계가 아닌 $\mathbb{C}$ 하나이므로 $k \le 1$이고, 유계 성분에 드는 점이 없어 조건은 늘 성립합니다. $K = \emptyset$ 위의 함수는 빈 함수뿐이고 그것은 빈 함수를 연속 로그로 갖습니다. 양쪽이 모두 성립합니다.
:::

:::check[$K = \{z : |z| = 1\} \cup \{z : |z| = 2\}$일 때 $z^m(z - \tfrac{3}{2})^n$이 $K$ 위에서 연속 로그를 가질 조건은 무엇인가?]
$m = n = 0$입니다. $0$과 $\tfrac{3}{2}$는 서로 다른 유계 성분 $B(0, 1)$과 $\{z : 1 < |z| < 2\}$에 들기 때문입니다. $m = 1$, $n = -1$이면 반지름 $2$인 원 위에서는 연속 로그가 있지만 반지름 $1$인 원 위에서는 $z$의 감는 수가 $1$이고 $z - \tfrac{3}{2}$의 감는 수가 $0$이어서 연속 로그가 없습니다.
:::
