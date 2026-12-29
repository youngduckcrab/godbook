---
title: 덴–서머빌 관계
title_en: The Dehn–Sommerville Relations
aliases: [덴-서머빌 관계, 덴–서머빌 방정식, 단순 다포체의 h-벡터의 대칭, Dehn–Sommerville equations, Dehn-Sommerville relations, symmetry of the h-vector]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "단순 다포체의 h-벡터는 앞에서 읽으나 뒤에서 읽으나 같다. 선형함수의 부호를 바꾸면 내려가는 모서리와 올라가는 모서리가 바뀐다는 것이 증명의 전부이고, 양 끝의 두 수가 같다는 식이 단순 다포체의 오일러 관계이다."
requires: [power-of-a-real-number, binomial-coefficient, sum-over-a-finite-set, face-of-a-polytope, polytope-face-examples, simple-and-simplicial-polytopes, euler-relation-for-polytopes, linear-functions-separating-vertices, h-vector-of-a-simple-polytope]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.3 절의 첫머리, p.123; Theorem 7.8 과 그 앞의 문단, p.127; 그 뒤의 글, p.129"
    checked: original
    note: "출처의 정리는 단체 다포체의 것이다. 이 항목은 단순 다포체에서 진술하고, 단체 다포체로 옮기는 것은 단체 다포체의 h-벡터 항목이 한다. 출처의 증명은 껍질 벗기기(shelling)의 차례를 거꾸로 하면 h_k 에 드는 것이 h_{d−k} 에 든다는 것이고, 이 항목은 선형함수의 부호를 바꾼다. 거꾸로 세어도 h-벡터가 같다는 것을 쓰는 점이 서로 같다. h_0 = h_d 가 오일러 관계와 같다는 (3)도 출처의 정리에 있다. p.127 의 d = 3 인 식과 p.129 의 d = 4 에서 h₁ = h₃ 을 푼 식 f₂ = 2f₃ 은 예시 '3차원에서는 패싯의 수가 나머지를 정한다'와 '4차원에서 h₁과 h₃이 같다는 말'을 단체 다포체 쪽에서 적은 것이다. 역사 문단은 p.123 에 따른다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.3 절, 'h-vectors', p.87"
    checked: original
    note: "단체 다포체의 h-벡터에 대하여 같은 식을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 $\dim P = d$인 [[simple-and-simplicial-polytopes|단순 다포체]]이다. $d < n$이어도 되고 $d = 0$이어도 된다. $h_i(P)$는 [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]의 성분이고, $f_k(P)$는 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 것으로 $P$의 $k$차원 면의 개수이다. $C(i, k)$는 [[binomial-coefficient|이항계수]], 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

1. (**덴–서머빌 관계**) 모든 $i \in \{0, 1, \dots, d\}$에서 $h_i(P) = h_{d-i}(P)$이다.
2. (면의 수) 모든 $k \in \{0, 1, \dots, d\}$에서
   $$
   f_k(P) = \sum_{i=0}^{d} C(d - i, k)\,h_i(P)
   $$
   이다.
3. (양 끝의 식과 오일러 관계) $h_0(P) = \sum_{k=0}^{d} (-1)^k f_k(P)$이고 $h_d(P) = f_d(P) = 1$이다. 곧 $i = 0$일 때의 (1)은
   $$
   \sum_{k=0}^{d} (-1)^k f_k(P) = 1
   $$
   이라는 단순 다포체의 오일러 관계와 같은 식이다. 아래 (1)의 증명은 오일러 관계를 쓰지 않는다.
4. (패싯의 수) $d \ge 1$이면 $h_1(P) = h_{d-1}(P) = f_{d-1}(P) - d$이다.
:::

:::english
$n$ is a natural number and $P \subseteq \mathbb{R}^n$ is a simple polytope with $\dim P = d$; $d < n$ and $d = 0$ are allowed. $h_i(P)$ are the entries of the $h$-vector of a simple polytope, and $f_k(P)$, from the entry on Euler's relation for polytopes, is the number of $k$-dimensional faces of $P$. $C(i, k)$ is a binomial coefficient and sums are sums over finite sets.

1. (**Dehn–Sommerville relations**) $h_i(P) = h_{d-i}(P)$ for all $i \in \{0, 1, \dots, d\}$.
2. (Numbers of faces) For all $k \in \{0, 1, \dots, d\}$,
   $$
   f_k(P) = \sum_{i=0}^{d} C(d - i, k)\,h_i(P).
   $$
3. (The outermost relation and Euler's relation) We have $h_0(P) = \sum_{k=0}^{d} (-1)^k f_k(P)$ and $h_d(P) = f_d(P) = 1$. That is, (1) for $i = 0$ is the same equation as Euler's relation
   $$
   \sum_{k=0}^{d} (-1)^k f_k(P) = 1
   $$
   for the simple polytope $P$. The proof of (1) below does not use Euler's relation.
4. (Number of facets) If $d \ge 1$, then $h_1(P) = h_{d-1}(P) = f_{d-1}(P) - d$.
:::

## 직관

단순 다포체의 꼭짓점에서는 모서리가 꼭 $d$개 나갑니다. 그 가운데 $i$개가 내려가면 나머지 $d - i$개는 올라갑니다. 이제 다포체를 위아래로 뒤집어 놓습니다. 내려가던 모서리는 올라가고 올라가던 모서리는 내려가므로, 내려가는 모서리가 $i$개이던 꼭짓점은 $d - i$개인 꼭짓점이 됩니다. 그런데 $h$-벡터는 다포체를 어떻게 놓고 세어도 같습니다. 그래서 $h_i$와 $h_{d-i}$가 같을 수밖에 없습니다.

이 짧은 논증이 오일러 관계를 품고 있습니다. $h_0$은 맨 아래 꼭짓점의 수, $h_d$는 맨 위 꼭짓점의 수이고 둘 다 $1$입니다. $h_0$을 면의 수로 적으면 교대합이 되므로, 맨 아래 꼭짓점이 하나라는 말이 곧 오일러 관계입니다. 다만 여기서는 단순 다포체만 다루었습니다. 모든 다포체에서 성립하는 것은 [[euler-relation-for-polytopes|다포체의 오일러 관계]]이고 증명도 다릅니다.

차원이 커지면 관계의 수도 늘어납니다. $d = 3$이면 $h_0 = h_3$과 $h_1 = h_2$의 두 식이고, $d = 4$이면 $h_0 = h_4$와 $h_1 = h_3$의 두 식, $d = 5$이면 세 식입니다. 단순 다포체에서는 $h$-벡터의 앞쪽 절반만 알면 면의 수를 차원마다 모두 알 수 있습니다.

## 증명

:::idea
$c$가 꼭짓점을 가르면 $-c$도 가른다. $-c$로 세면 내려가는 모서리의 수 $i$가 $d - i$로 바뀐다. $h$-벡터는 $c$로 세든 $-c$로 세든 같다.
:::

:::hint
꼭짓점 $v$에서 $c$에 대하여 내려가는 모서리가 $i$개이면, $-c$에 대해서는 몇 개가 내려갑니까?
:::

:::proof
**(1)의 증명.** [[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 (1)에 의해 $\operatorname{ext} P$를 가르는 $c$가 있고, $-c$도 $\operatorname{ext} P$를 가른다. $v \in \operatorname{ext} P$라 하자. $v$를 품는 모서리 $\operatorname{conv}\{v, w\}$가 $-c$에 대하여 $v$에서 내려가는 것은 $\langle -c, w \rangle < \langle -c, v \rangle$, 곧 $\langle c, w \rangle > \langle c, v \rangle$인 것이고, 이것은 $c$에 대하여 $v$에서 올라가는 것이다. $v$를 품는 모서리는 $c$에 대하여 $v$에서 내려가거나 올라가고 둘 다는 아니다. $d \ge 1$이면 단순 다포체와 단체 다포체의 (1)에 의해 $v$를 품는 모서리는 정확히 $d$개이고, $d = 0$이면 $0$개이다. 따라서
$$
\operatorname{down}_{-c}(v, P) = d - \operatorname{down}_c(v, P)
$$
이다. $\operatorname{down}_{-c}(v, P) = i$인 것은 $\operatorname{down}_c(v, P) = d - i$인 것과 같으므로 $h_i^{-c}(P) = h_{d-i}^{c}(P)$이다. 단순 다포체의 h-벡터의 (3)에 의해 왼쪽은 $h_i(P)$, 오른쪽은 $h_{d-i}(P)$이다.

**(2)의 증명.** 단순 다포체의 h-벡터의 (2)에 의해 $f_k(P) = \sum_{j=0}^{d} C(j, k)\,h_j(P)$이다. $j = d - i$로 바꾸면([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)) $f_k(P) = \sum_{i=0}^{d} C(d - i, k)\,h_{d-i}(P)$이고, (1)에 의해 $h_{d-i}(P) = h_i(P)$이다.

**(3)의 증명.** 단순 다포체의 h-벡터의 (3)에 $i = 0$을 넣으면 $C(k, 0) = 1$이므로 첫 식이고, $i = d$를 넣으면 $k = d$인 항만 남아 $h_d(P) = f_d(P)$이다. $P$의 $d$차원 면은 [[face-of-a-polytope|다포체의 면]]의 (3)에 의해 $P$뿐이므로 $f_d(P) = 1$이다. (1)의 증명이 쓴 것은 $h$-벡터가 $c$와 상관없다는 것, 단순 꼭짓점의 모서리의 수, 가르는 $c$가 있다는 것이고, 이 세 사실의 증명은 오일러 관계를 쓰지 않는다.

**(4)의 증명.** $d \ge 1$이면 $1$과 $d - 1$은 $0$ 이상 $d$ 이하이고 합이 $d$이므로 (1)에 의해 $h_1(P) = h_{d-1}(P)$이다. 단순 다포체의 h-벡터의 (4)의 (ii)에 의해 $h_{d-1}(P) = f_{d-1}(P) - d$이다.
:::

## 예시와 반례

:::example[3차원에서는 패싯의 수가 나머지를 정한다]
$P$가 $3$차원 단순 다포체이고 패싯이 $m$개라 합시다. (4)에 의해 $h_1 = h_2 = m - 3$이고 $h_0 = h_3 = 1$입니다. [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]의 (2)에 의해
$$
\begin{aligned}
f_0 &= 1 + 2(m - 3) + 1 \\
&= 2m - 4, \\
f_1 &= (m - 3) + 2(m - 3) + 3 \\
&= 3m - 6
\end{aligned}
$$
입니다. 정육면체에서는 $m = 6$이고 꼭짓점 $8$개, 모서리 $12$개입니다. $m = 7$인 단순 다포체는 어떤 모양이든 꼭짓점이 $10$개, 모서리가 $15$개입니다.
:::

:::example[4차원에서 h₁과 h₃이 같다는 말]
$P$가 $4$차원 단순 다포체이면 $h_1 = h_3$입니다. $h$-벡터의 (3)으로 두 수를 면의 수로 적으면
$$
\begin{aligned}
h_1 &= f_1 - 2f_2 + 3f_3 - 4, \\
h_3 &= f_3 - 4
\end{aligned}
$$
이므로 $f_1 - 2f_2 + 2f_3 = 0$, 곧 $f_1 = 2(f_2 - f_3)$입니다. $4$차원 정육면체에서는 $f_1 = 32$, $f_2 = 24$, $f_3 = 8$이고 $32 = 2(24 - 8)$입니다.
:::

:::counterexample[정팔면체에 단순 다포체의 식을 넣으면]
단순 다포체라는 가정을 뺄 수 없습니다. 정팔면체는 꼭짓점마다 모서리가 넷 모이므로 단순 다포체가 아니고, [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (3)에 의해 $f_0 = 6$, $f_1 = 12$, $f_2 = 8$입니다. 이 수를 $h$-벡터의 (3)의 오른쪽에 넣으면 $i = 0, 1, 2, 3$에서 차례로
$$
\begin{aligned}
6 - 12 + 8 - 1 &= 1, \\
12 - 2 \cdot 8 + 3 &= -1, \\
8 - 3 &= 5, \\
1&
\end{aligned}
$$
입니다. $1$, $-1$, $5$, $1$은 대칭이 아니고 음수도 있습니다. 양 끝의 두 수가 같은 것은 정팔면체에서도 오일러 관계가 성립하기 때문입니다.
:::

## 역사와 맥락

갈리에의 강의록(출처의 7.3절)은 단체 다포체의 이 관계식을 $d = 4$, $5$에서는 덴이 1905년에, 일반적인 경우는 서머빌이 1927년에 발견했다고 적습니다.

## 확인 질문

:::check[홀수 차원의 꼭짓점의 수]
$5$차원 단순 다포체의 꼭짓점이 $17$개일 수 있습니까?

---

없습니다. (1)에 의해 $h_0 = h_5$, $h_1 = h_4$, $h_2 = h_3$이므로 꼭짓점의 수는 $2(h_0 + h_1 + h_2)$이고 짝수입니다. 차원이 홀수이면 성분을 둘씩 짝지을 수 있으므로 같은 말을 할 수 있습니다.
:::

:::check[꼭짓점과 패싯의 수로 모서리의 수 찾기]
$5$차원 단순 다포체 $P$의 패싯이 $8$개, 꼭짓점이 $18$개입니다. $h(P)$와 모서리의 수를 구하십시오.

---

$h(P) = (1, 3, 5, 5, 3, 1)$이고 모서리는 $45$개입니다. (4)에 의해 $h_1 = h_4 = 8 - 5 = 3$입니다. $2(1 + 3 + h_2) = 18$이므로 $h_2 = h_3 = 5$입니다. 모서리의 수는 $f_1 = 3 + 2 \cdot 5 + 3 \cdot 5 + 4 \cdot 3 + 5 = 45$입니다.
:::
