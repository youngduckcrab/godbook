---
title: 볼록 껍질의 카라테오도리 정리
title_en: Caratheodory's Theorem for Convex Hulls
aliases: [카라테오도리 정리, 카라테오도리의 정리, Carathéodory theorem, Caratheodory convexity theorem]
kind: theorem
field: convex-geometry
msc: ["52A20", "52A35"]
level: undergrad
summary: ℝⁿ 의 부분집합 S 의 볼록 껍질의 점은 모두 S 의 점 n + 1 개 이하의 볼록 결합이고, 그 점들을 기하적으로 독립이 되게 고를 수 있다. 개수 n + 1 은 줄일 수 없다. 점의 개수가 가장 적은 표현에서 독립이 아니라면 계수 하나를 0 으로 만들어 점을 하나 줄일 수 있다는 논법으로 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, subset-of-finite-set, well-ordering-principle, order-properties-of-reals, maximum-of-finite-set, vector-space-over-a-field, vector-space-basic-properties, real-function-space, standard-basis, free-module-on-a-finite-set, finite-sum-of-vectors, linear-independence, dimension, independent-and-spanning-bounds, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, geometric-simplex, convex-hull-of-a-set]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "2.2 Carathéodory's Theorem, Theorem 2.2 와 증명, pp.13–14, 증명 뒤의 문단, p.14; 2.1 Convex Sets, Lemma 2.1 뒤의 마지막 문단, p.12"
    checked: original
    note: "출처는 차원이 m 인 아핀공간의 비어 있지 않은 점의 가족 S 의 볼록 껍질이 S 의 점 m + 1 개의 가족의 볼록 결합 전체와 같다고 진술한다. 증명은 점의 개수 q 가 가장 적은 표현에서 q ≥ m + 2 라 하고 아핀 종속의 계수 μ 로 계수를 λ + tμ 로 움직여, 어느 계수가 처음 0 이 되는 t = α 에서 점을 하나 줄이는 귀류이다. 이 항목의 (2)의 증명은 같은 논법을 유한집합 A 와 τ = min t(a)/c(a) 로 적은 것이다. 출처는 가족을 쓰므로 점의 개수를 꼭 m + 1 개로 적고, 이 항목은 집합을 쓰므로 n + 1 개 이하로 적는다. 출처의 2.1절은 평면에서 볼록 껍질이 S 의 점을 꼭짓점으로 하는 삼각형들의 합집합이라는 예를 들고, 직관의 첫 문단이 같은 그림을 쓴다. 고른 점들이 기하적으로 독립이라는 것은 출처의 진술에 없고 mathlib 의 진술에 있다. 증명 뒤의 문단은 평면에서는 삼각형들, 3차원 아핀공간에서는 사면체들의 합집합이라고 적는다. 확인 질문 'ℝ³ 에서 필요한 점의 개수'의 4 개가 사면체의 꼭짓점의 개수이다."
  - ref: mathlib4-convexity
    loc: "Convex/Caratheodory.lean:10–37 (머리말), 50–98 (mem_convexHull_erase), 104–106 (convexHull_eq_union), 121–125 (eq_pos_convex_span_of_mem_convexHull)"
    checked: original
    note: "출처의 convexHull_eq_union 은 순서체 위의 벡터공간에서 집합 s 의 볼록 껍질이 s 의 아핀 독립인 유한 부분집합들의 볼록 껍질의 합집합이라고 진술하고, 머리말은 유한차원에서는 (d + 1) 개의 점으로 된다고 적는다. mem_convexHull_erase 는 아핀 독립이 아닌 유한집합의 볼록 껍질의 점은 어떤 원소 하나를 뺀 집합의 볼록 껍질에도 든다는 것으로, 이 항목의 (2)의 증명에서 점 하나를 빼는 단계와 같은 내용이다. 출처의 eq_pos_convex_span_of_mem_convexHull 은 계수를 모두 양수로 잡을 수 있다는 꼴이다. 그 증명도 아핀 종속의 계수 g 가 양수인 점들 가운데 비 f/g 가 가장 작은 점을 골라 계수를 옮기고, 이 항목의 τ 가 그 가장 작은 비이다. 머리말은 고른 아핀 독립인 가족이 점 x 에 따라 달라진다고 적고, 반례 '점마다 다른 세 점이 필요한 정사각형'이 같은 점을 다룬다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $0_{\mathbb{R}^n}$은 [[real-function-space|ℝⁿ]]의 영벡터, $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. 볼록 계수와 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이고, "기하적으로 독립"은 [[geometric-simplex|기하적 단체]]의 것이다. 유한집합 $A$의 원소의 개수를 $|A|$로 쓴다. 다음이 성립한다.

1. (독립인 점의 개수) 공집합이 아닌 유한집합 $A \subseteq \mathbb{R}^n$이 기하적으로 독립이면 $|A| \le n + 1$이다.
2. (카라테오도리의 정리) $S \subseteq \mathbb{R}^n$이고 $x \in \operatorname{conv} S$이면, 기하적으로 독립인 공집합이 아닌 유한집합 $A \subseteq S$가 있어 $x \in \operatorname{conv} A$이다. 이때 (1)에 의해 $|A| \le n + 1$이다.
3. ($n + 1$은 줄일 수 없다) $S = \{0_{\mathbb{R}^n}, e_1, \dots, e_n\}$은 원소를 $n + 1$개 갖는 기하적으로 독립인 집합이고, 점
   $$
   x = \Bigl(\frac{1}{n + 1}, \dots, \frac{1}{n + 1}\Bigr)
   $$
   은 $\operatorname{conv} S$에 들지만, 원소가 $n$개 이하인 공집합이 아닌 모든 $A \subseteq S$에서 $x \notin \operatorname{conv} A$이다.
:::

:::english
$n$ is a natural number, $0_{\mathbb{R}^n}$ is the zero vector of $\mathbb{R}^n$ and $e_1, \dots, e_n$ is the standard basis. Convex coefficients and the convex hull $\operatorname{conv} S$ are as in the entry on convex hulls of subsets, and "geometrically independent" is as in the entry on geometric simplices. The number of elements of a finite set $A$ is written $|A|$. The following hold.

1. (Number of independent points) If a nonempty finite set $A \subseteq \mathbb{R}^n$ is geometrically independent, then $|A| \le n + 1$.
2. (Caratheodory's theorem) If $S \subseteq \mathbb{R}^n$ and $x \in \operatorname{conv} S$, then there is a nonempty finite geometrically independent set $A \subseteq S$ with $x \in \operatorname{conv} A$. By (1), $|A| \le n + 1$.
3. (The number $n + 1$ cannot be lowered) The set $S = \{0_{\mathbb{R}^n}, e_1, \dots, e_n\}$ is geometrically independent with $n + 1$ elements, and the point
   $$
   x = \Bigl(\frac{1}{n + 1}, \dots, \frac{1}{n + 1}\Bigr)
   $$
   lies in $\operatorname{conv} S$, but $x \notin \operatorname{conv} A$ for every nonempty $A \subseteq S$ with at most $n$ elements.
:::

## 직관

평면에 점을 백 개 찍고 그 볼록 껍질 안의 한 점을 짚어 봅시다. 정의는 백 개의 점에 모두 무게를 얹어도 된다고 하지만, 실제로는 세 점이면 충분합니다. 볼록 껍질을 찍은 점들을 꼭짓점으로 하는 삼각형들로(점들이 한 직선에 늘어선 경우에는 선분들로) 덮을 수 있기 때문입니다. 카라테오도리의 정리는 이것을 $\mathbb{R}^n$에서 말합니다. 필요한 점의 개수는 $S$의 크기가 아니라 차원 $n$이 누릅니다.

증명은 무게를 옮기는 놀이입니다. 점들이 기하적으로 독립이 아니면, 무게의 총합도 무게중심도 바꾸지 않으면서 무게를 옮기는 방법 $c$가 있습니다. 그 방향으로 무게를 조금씩 옮기면 어떤 점의 무게가 처음으로 $0$이 되고, 그 순간 그 점은 필요 없어집니다. 이미 점의 개수가 가장 적은 표현이었다면 이런 일이 있을 수 없으므로, 가장 적은 표현의 점들은 독립입니다.

어느 $n + 1$개를 쓰는지는 점 $x$마다 다를 수 있습니다. 정리는 $S$에서 $n + 1$개를 한 번 골라 볼록 껍질 전체를 얻는다는 말이 아닙니다.

## 증명

:::idea
(1)은 한 점을 기준으로 뺀 차들이 일차독립이라는 것이다. (2)는 $x$를 나타내는 점의 개수가 가장 적은 유한집합을 잡고, 독립이 아니면 계수를 $t - \tau c$로 바꾸어 계수 하나를 $0$으로 만든다. (3)은 무게중심 좌표의 유일성이다.
:::

:::hint
$\sum_{a \in A} c(a) = 0$이고 $\sum_{a \in A} c(a)\,a = 0_{\mathbb{R}^n}$이면, 모든 실수 $\tau$에서 $t - \tau c$는 합이 $1$이고 같은 점 $x$를 줍니다. 모든 계수가 $0$ 이상이면서 적어도 하나가 $0$이 되는 $\tau$를 찾으면 됩니다.
:::

:::proof
실숫값 함수의 합에 관한 번호는 [[sum-over-a-finite-set|유한집합 위의 합]](아래에서 "실수의 합")의 것이고, $\mathbb{R}^n$에서의 합에 관한 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]](아래에서 "군의 합")의 것이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $\mathbb{R}^n$에 군의 합 (6)의 (ii)를 쓸 수 있다.

**(1)의 증명.** $|A| = 1$이면 $1 \le n + 1$이다. $|A| \ge 2$라 하자. $a_0 \in A$를 하나 잡고 $B = A - \{a_0\}$, $m = |B|$로 두면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $|A| = m + 1$이다. 전단사 $h : \{1, \dots, m\} \to B$를 하나 잡고 $v_k = h(k) - a_0$로 두자. 열 $v_1, \dots, v_m$이 [[linear-independence|일차독립]]임을 보인다. 실수의 열 $\alpha_1, \dots, \alpha_m$이 $\alpha_1 v_1 + \cdots + \alpha_m v_m = 0_{\mathbb{R}^n}$을 만족한다고 하자. $k \in \{1, \dots, m\}$에서 $c(h(k)) = \alpha_k$, $c(a_0) = -\sum_{k=1}^{m} \alpha_k$로 함수 $c : A \to \mathbb{R}$를 정한다. 실수의 합 (5)의 (ii), (1)의 (iii), (3), (2)의 (i)에 의해 $\sum_{a \in A} c(a) = c(a_0) + \sum_{k=1}^{m} \alpha_k = 0$이다. 이 등식과 군의 합 (6)의 (ii), (4)의 (i)에 의해
$$
\begin{aligned}
&\sum_{a \in A} c(a)\,a \\
&\quad = \sum_{a \in A} c(a)\,a - \Bigl(\sum_{a \in A} c(a)\Bigr) a_0 \\
&\quad = \sum_{a \in A} c(a)(a - a_0)
\end{aligned}
$$
이다. 마지막 합에서 $a = a_0$인 항은 $0_{\mathbb{R}^n}$이므로, 군의 합 (7)의 (iii), (3), (2)의 (i)과 체 위의 벡터공간의 (5)에 의해 이 합은 $\alpha_1 v_1 + \cdots + \alpha_m v_m = 0_{\mathbb{R}^n}$과 같다. $A$가 기하적으로 독립이므로 $c$의 값은 모두 $0$이고, 따라서 모든 $k$에서 $\alpha_k = 0$이다. 곧 $v_1, \dots, v_m$은 일차독립이다. [[dimension|유한차원과 차원]]의 4에 의해 $\dim \mathbb{R}^n = n$이므로 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 1에 의해 $m \le n$이고, $|A| = m + 1 \le n + 1$이다.

**(2)의 증명.** $x \in \operatorname{conv} A$이고 $|A| = m$인 공집합이 아닌 유한집합 $A \subseteq S$가 있는 자연수 $m$ 전체의 집합은, 볼록 껍질의 정의에 의해 공집합이 아니다. [[well-ordering-principle|정렬 원리]]의 2에 의해 그 최소 원소 $m$이 있다. $|A| = m$인 그런 $A$를 하나 잡고 $x = \sum_{a \in A} t(a)\,a$인 $A$ 위의 볼록 계수 $t$를 하나 잡는다. $A$가 기하적으로 독립임을 보이면 된다.

아니라고 하자. 그러면 $\sum_{a \in A} c(a) = 0$, $\sum_{a \in A} c(a)\,a = 0_{\mathbb{R}^n}$이고 값이 모두 $0$은 아닌 함수 $c : A \to \mathbb{R}$가 있다. $P = \{a \in A : c(a) > 0\}$은 공집합이 아니다. 만일 $P = \emptyset$이면 모든 $a \in A$에서 $-c(a) \ge 0$이고, 실수의 합 (4)의 (i)과 (5)의 (iii)에 의해 $b \in A$마다 $0 \le -c(b) \le \sum_{a \in A} (-c(a)) = 0$이 되어 $c$의 값이 모두 $0$이기 때문이다. $P$는 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이므로, [[image-of-finite-set|유한집합의 상]]의 1과 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1에 의해 최솟값
$$
\tau = \min\{c(a)^{-1} t(a) : a \in P\}
$$
이 있고, $\tau = c(b)^{-1} t(b)$인 $b \in P$가 있다. $\tau \ge 0$이다.

$s(a) = t(a) - \tau c(a)$로 함수 $s : A \to \mathbb{R}$를 정한다. $a \in P$이면 $\tau \le c(a)^{-1} t(a)$이고 $c(a) > 0$이므로 $s(a) \ge 0$이고, $a \in A - P$이면 $c(a) \le 0 \le \tau$이므로 $s(a) \ge t(a) \ge 0$이다. 실수의 합 (4)의 (i)에 의해 $\sum_{a \in A} s(a) = 1 - \tau \cdot 0 = 1$이고, 군의 합 (4)의 (i)과 (6)의 (ii)에 의해
$$
\begin{aligned}
\sum_{a \in A} s(a)\,a &= x - \tau \sum_{a \in A} c(a)\,a \\
&= x
\end{aligned}
$$
이다. 또 $s(b) = t(b) - \tau c(b) = 0$이다. $A' = A - \{b\}$로 두면 실수의 합 (5)의 (iii)에 의해 $\sum_{a \in A'} s(a) = 1$이므로 (1)의 (ii)에 의해 $A' \ne \emptyset$이고, $s$의 $A'$으로의 제한은 볼록 계수이며, 군의 합 (7)의 (iii)에 의해 $\sum_{a \in A'} s(a)\,a = x$이다. 따라서 $A' \subseteq S$이고 $x \in \operatorname{conv} A'$이며 $|A'| = m - 1 < m$이고 $A' \ne \emptyset$이므로 $m - 1$은 자연수이다. 이것은 $m$이 최소라는 것에 어긋난다. 그러므로 $A$는 기하적으로 독립이고, (1)에 의해 $|A| \le n + 1$이다.

**(3)의 증명.** 기하적 단체의 (4)의 (i)에 의해 $E = \{e_1, \dots, e_n\}$은 원소를 $n$개 갖고, $e_k \ne 0_{\mathbb{R}^n}$이므로 원소 하나를 더하거나 빼기의 (a)에 의해 $S = E \cup \{0_{\mathbb{R}^n}\}$은 원소를 $n + 1$개 갖는다. 함수 $c : S \to \mathbb{R}$의 두 합이 $\sum_{a \in S} c(a) = 0$, $\sum_{a \in S} c(a)\,a = 0_{\mathbb{R}^n}$이라 하자. [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (8)의 (ii)에 의해 그 항목의 (2)를 $\mathbb{R}^n = \mathbb{R}^{\{1, \dots, n\}}$에 쓸 수 있다. 곧 유한 합의 $k$에서의 값은 항들의 $k$에서의 값의 합이다. $S$의 원소 가운데 $k$에서의 값이 $0$이 아닌 것은 $e_k$뿐이고 그 값은 $1$이므로, 군의 합 (4)의 (iv)에 의해 둘째 합의 $k$에서의 값은 $c(e_k)$이다. 따라서 모든 $k$에서 $c(e_k) = 0$이고, 첫째 합과 실수의 합 (5)의 (iii)에 의해 $c(0_{\mathbb{R}^n}) = 0$이다. 곧 $S$는 기하적으로 독립이다.

$S$ 위에서 값이 모두 $(n + 1)^{-1}$인 함수 $t$는 실수의 합 (4)의 (iv)에 의해 볼록 계수이고, 방금과 같은 계산으로 $\sum_{a \in S} t(a)\,a$의 $k$에서의 값은 $(n + 1)^{-1}$이다. 곧 이 점은 $x$이고, $S$에서의 $x$의 무게중심 좌표는 모두 $(n + 1)^{-1}$이다. $A \subseteq S$가 공집합이 아니고 $|A| \le n$이면 $A \ne S$이므로 $S - A$의 원소가 있고, 그 원소에서 $x$의 무게중심 좌표는 $0$이 아니다. 따라서 기하적 단체의 (2)의 (ii)에 의해 $x \notin \operatorname{conv} A$이다.
:::

## 예시와 반례

:::example[정사각형의 네 꼭짓점에서 하나 줄이기]
$\mathbb{R}^2$의 $A = \{(0, 0), (1, 0), (0, 1), (1, 1)\}$에 차례로 무게 $\tfrac{3}{8}, \tfrac{3}{8}, \tfrac{1}{8}, \tfrac{1}{8}$을 얹으면 무게중심은 $x = (\tfrac{1}{2}, \tfrac{1}{4})$입니다. 네 점은 (1)에 의해 기하적으로 독립이 아니고, 실제로 차례로 $c = 1, -1, -1, 1$이 합 $0$, 무게중심의 식 $(0, 0) - (1, 0) - (0, 1) + (1, 1) = (0, 0)$을 만족합니다. $c > 0$인 점은 $(0, 0)$과 $(1, 1)$이고 비 $t/c$는 $\tfrac{3}{8}$과 $\tfrac{1}{8}$이므로 $\tau = \tfrac{1}{8}$입니다. 새 무게 $t - \tau c$는 차례로 $\tfrac{1}{4}, \tfrac{1}{2}, \tfrac{1}{4}, 0$이고, $(1, 1)$이 빠져 $x = \tfrac{1}{4}(0, 0) + \tfrac{1}{2}(1, 0) + \tfrac{1}{4}(0, 1)$이 됩니다.
:::

:::example[ℝ 에서의 볼록 껍질]
$n = 1$이면 정리는 $S \subseteq \mathbb{R}^1$의 볼록 껍질의 점이 모두 $S$의 점 두 개 이하의 볼록 결합이라고 말합니다. 곧 볼록 껍질은 $S$의 두 점을 잇는 선분들의 합집합입니다(한 점은 $x$와 $x$를 잇는 선분입니다).
:::

:::counterexample[점마다 다른 세 점이 필요한 정사각형]
$A$가 위의 정사각형의 네 꼭짓점일 때 $\operatorname{conv} A$ 전체를 $A$의 세 점의 볼록 껍질 하나로 얻을 수는 없습니다. 예컨대 $(1, 1)$을 뺀 세 점 $(0, 0), (1, 0), (0, 1)$의 볼록 결합은 두 성분의 합이 $1$ 이하인데 $(1, 1)$은 그 합이 $2$입니다. 다른 꼭짓점을 빼도, $(x_1, x_2)$에서 필요한 성분을 $1 - x_1$이나 $1 - x_2$로 바꾸어 같은 계산을 하면 뺀 꼭짓점이 나머지 셋의 볼록 껍질에 들지 않습니다. 정리는 점 $x$마다 $A$의 독립인 부분집합이 있다고 할 뿐입니다.
:::

## 확인 질문

:::check[이미 독립인 점들]
$A \subseteq \mathbb{R}^n$이 기하적으로 독립이고 $x \in \operatorname{conv} A$의 무게중심 좌표가 모두 양수이면, $A$의 점을 하나라도 빼고 $x$를 볼록 결합으로 나타낼 수 있습니까?

---

없습니다. $B \subseteq A$가 공집합이 아니고 $B \ne A$일 때 $x \in \operatorname{conv} B$이면 [[geometric-simplex|기하적 단체]]의 (2)의 (ii)에 의해 $A - B$의 점에서 $x$의 좌표가 $0$이어야 하는데, 좌표가 모두 양수입니다. (3)의 $x$가 이 경우입니다.
:::

:::check[ℝ³ 에서 필요한 점의 개수]
$\mathbb{R}^3$의 점 $100$개로 이루어진 집합 $S$와 $x \in \operatorname{conv} S$가 있을 때, $x$를 나타내는 데 $S$의 점은 많아야 몇 개 필요합니까? $S$의 점이 모두 한 평면 $\{x \in \mathbb{R}^3 : x_3 = 0\}$ 위에 있으면 어떻습니까?

---

(2)에 의해 $4$개 이하입니다. 모두 그 평면 위에 있으면 $3$개 이하입니다. 셋째 성분을 버리는 선형사상 $T : \mathbb{R}^3 \to \mathbb{R}^2$에 대하여 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (4)에 의해 $Tx \in \operatorname{conv} T(S)$이고, $\mathbb{R}^2$에서 (2)를 쓰면 $Tx$는 $T(S)$의 점 $3$개 이하의 볼록 결합입니다. 그 점들에 셋째 성분 $0$을 붙인 점들은 $S$의 점이고, 같은 계수로 $x$를 줍니다.
:::
