---
title: 위수 3m + u의 직교하는 라틴 방진
title_en: Orthogonal Latin Squares of Order 3m + u
aliases: [작은 직교 배열을 끼워 넣는 구성, 윌슨 꼴의 구성, Wilson-type construction, orthogonal Latin squares of order 3m+u]
kind: theorem
field: combinatorics
msc: ["05B15"]
level: undergrad
summary: 위수 m인 서로 직교하는 라틴 방진 세 개와, m 이하인 위수 u의 직교하는 라틴 방진 두 개가 있으면 위수 3m + u인 직교하는 라틴 방진 두 개가 있다. 위수 m의 직교 배열의 원소마다 위수 3이나 위수 4의 작은 배열을 끼워 넣어 만든다.
requires: [set, subset, set-operations, cartesian-product, function, finite-set, number-of-elements-is-unique, disjoint-union-count, image-of-finite-set, sum-over-a-finite-set, prime-number, orthogonal-latin-squares, latin-squares-from-finite-fields]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절, Lemma 17.1 과 증명 pp.179–180; Theorem 17.2 의 증명 p.181"
    checked: original
    note: "출처의 보조정리는 위수 k₁, k₁ + 1, k₃ 의 직교하는 두 방진과 위수 k₂ 의 서로 직교하는 세 방진에서 위수 k₁k₂ + k₃ 의 두 방진을 얻는다. 이 항목은 k₁ = 3 인 경우이다. 출처는 방진의 함수를 경우마다 식으로 적고, 이 항목은 직교 배열의 원소마다 작은 배열을 놓은 뒤 개수와 두 좌표의 짝으로 확인한다. Theorem 17.2 의 증명은 k₁ = 3 으로 두고 이 보조정리를 쓴다. 확인 질문의 18 = 3·5 + 3 은 거기의 k = 3(4t + 1) + 3 에서 t = 1 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
직교 배열과 그 좌표, 기호의 집합, "위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있다"는 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다.

$m$과 $u$가 $1 \le u \le m$인 자연수이고, 위수 $m$인 서로 직교하는 라틴 방진 세 개가 있고 위수 $u$인 직교하는 라틴 방진 두 개가 있다고 하자. 그러면 위수 $3m + u$인 직교하는 라틴 방진 두 개가 있다.

더 자세히, $X$가 원소를 $m$개 갖는 집합이고 $U \subseteq X$가 원소를 $u$개 가지며
$$
\begin{aligned}
Z = {}&\bigl(X \times \{0, 1, 2\}\bigr) \\
&\cup \bigl(U \times \{3\}\bigr)
\end{aligned}
$$
라 하자. 다음 네 직교 배열이 있다.

- $\mathcal{D}$: $X$ 위의 좌표가 $5$개인 직교 배열
- $\mathcal{T}$: $\{0, 1, 2\}$ 위의 좌표가 $4$개인 직교 배열
- $\mathcal{E}$: $\{0, 1, 2, 3\}$ 위의 좌표가 $4$개이고 $(3, 3, 3, 3)$을 원소로 갖는 직교 배열
- $\mathcal{U}$: $U$ 위의 좌표가 $4$개인 직교 배열

이런 네 배열에 대하여, 다음 세 종류의 길이 $4$인 열 전체의 집합 $\mathcal{A}$는 $Z$ 위의 좌표가 $4$개이고 위수가 $3m + u$인 직교 배열이다.

1. $t \in \mathcal{D}$이고 $t_5 \notin U$이며 $e \in \mathcal{T}$일 때, $i$번째 항이 $(t_i, e_i)$인 열
2. $t \in \mathcal{D}$이고 $t_5 \in U$이며 $e \in \mathcal{E}$, $e \ne (3, 3, 3, 3)$일 때, $i$번째 항이, $e_i \ne 3$이면 $(t_i, e_i)$이고 $e_i = 3$이면 $(t_5, 3)$인 열
3. $a \in \mathcal{U}$일 때, $i$번째 항이 $(a_i, 3)$인 열
:::

:::english
Orthogonal arrays, their coordinates and symbol sets, and the phrase "there are $s$ mutually orthogonal Latin squares of order $n$" are as in the entry on orthogonal Latin squares and orthogonal arrays.

Let $m$ and $u$ be positive integers with $1 \le u \le m$, and suppose that there are three mutually orthogonal Latin squares of order $m$ and two orthogonal Latin squares of order $u$. Then there are two orthogonal Latin squares of order $3m + u$.

In more detail, let $X$ be a set with $m$ elements, let $U \subseteq X$ have $u$ elements, and put
$$
\begin{aligned}
Z = {}&\bigl(X \times \{0, 1, 2\}\bigr) \\
&\cup \bigl(U \times \{3\}\bigr).
\end{aligned}
$$
The following four orthogonal arrays exist.

- $\mathcal{D}$: an orthogonal array on $X$ with $5$ coordinates
- $\mathcal{T}$: an orthogonal array on $\{0, 1, 2\}$ with $4$ coordinates
- $\mathcal{E}$: an orthogonal array on $\{0, 1, 2, 3\}$ with $4$ coordinates that has $(3, 3, 3, 3)$ as an element
- $\mathcal{U}$: an orthogonal array on $U$ with $4$ coordinates

For such arrays, the set $\mathcal{A}$ of all sequences of length $4$ of the following three kinds is an orthogonal array on $Z$ with $4$ coordinates and order $3m + u$.

1. For $t \in \mathcal{D}$ with $t_5 \notin U$ and $e \in \mathcal{T}$, the sequence whose $i$-th term is $(t_i, e_i)$.
2. For $t \in \mathcal{D}$ with $t_5 \in U$ and $e \in \mathcal{E}$ with $e \ne (3, 3, 3, 3)$, the sequence whose $i$-th term is $(t_i, e_i)$ if $e_i \ne 3$ and $(t_5, 3)$ if $e_i = 3$.
3. For $a \in \mathcal{U}$, the sequence whose $i$-th term is $(a_i, 3)$.
:::

## 직관

위수를 곱하는 방법은 $3m$처럼 딱 떨어지는 위수만 줍니다. 여기에 $u$개의 기호를 더 끼워 넣고 싶습니다. 위수 $m$의 배열을 바탕 그림으로 삼고, 그 원소마다 작은 배열을 하나씩 얹는다고 생각합시다. 보통은 위수 $3$의 배열을 얹습니다. 이렇게 하면 위수 $3m$의 곱이 됩니다.

바탕 그림의 다섯째 좌표는 표시로 씁니다. 다섯째 좌표가 $U$의 원소 $w$이면 새 기호 $(w, 3)$을 끼워 위수 $4$의 배열을 얹습니다. 그러면 새 기호와 옛 기호의 짝이 채워집니다. 새 기호가 모든 좌표에 나오는 원소 하나는 여러 번 겹치게 되므로 빼 두고, 새 기호끼리의 짝은 따로 위수 $u$의 배열로 한꺼번에 채웁니다. 이 때문에 위수 $m$의 방진이 두 개가 아니라 세 개 필요합니다. 셋째 방진이 다섯째 좌표입니다.

## 증명

:::idea
원소의 개수가 $(3m + u)^2$ 이하이고, $Z$의 두 원소를 두 좌표에 정하면 그런 원소가 있음을 보인다. 정한 두 원소가 새 기호인지에 따라 세 경우로 나뉜다.
:::

:::hint
$\mathcal{D}$에서 다섯째 항이 $w$인 원소는 몇 개인가? 그 개수로 (1)과 (2)의 열의 개수를 세어 보라.
:::

:::proof
**네 배열이 있다.** [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 (4)에 의해, 위수 $m$인 서로 직교하는 라틴 방진 세 개에서 $\mathcal{D}$를, 위수 $u$인 두 개에서 $\mathcal{U}$를 얻는다. $3$과 $4 = 2^2$은 [[prime-number|소수]]의 거듭제곱이므로 [[latin-squares-from-finite-fields|유한체에서 얻는 직교하는 라틴 방진]]의 (3)에 의해 위수 $3$과 위수 $4$인 직교하는 라틴 방진이 두 개씩 있다. 앞의 것에서 $\mathcal{T}$를 얻고, 뒤의 것에서 직교 배열의 (3)의 (v)에 의해 $(3, 3, 3, 3)$을 갖는 $\mathcal{E}$를 얻는다.

**개수.** $X \times \{0, 1, 2\}$와 $U \times \{3\}$은 서로소이므로 $|Z| = 3m + u$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1, [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)). $\mathcal{D}$의 원소는 $m^2$개이다. $w \in X$마다 다섯째 항이 $w$인 $\mathcal{D}$의 원소는 첫째 항으로 하나씩 정해지므로 $m$개이고, 따라서 $t_5 \in U$인 $t$는 $mu$개, $t_5 \notin U$인 $t$는 $m^2 - mu$개이다. $\mathcal{T}$의 원소는 $9$개, $\mathcal{E}$에서 $(3, 3, 3, 3)$을 뺀 것은 $15$개, $\mathcal{U}$의 원소는 $u^2$개이다. $\mathcal{A}$의 원소는 이 짝들의 상이므로([[image-of-finite-set|유한집합의 상]]의 1)
$$
\begin{aligned}
|\mathcal{A}| &\le 9(m^2 - mu) + 15mu + u^2 \\
&= 9m^2 + 6mu + u^2 \\
&= (3m + u)^2
\end{aligned}
$$
이다. 또 (1)–(3)의 열의 항은 모두 $Z$의 원소이다. (2)에서 $t_5 \in U$이므로 $(t_5, 3) \in U \times \{3\}$이다.

**두 좌표의 짝.** 직교하는 라틴 방진과 직교 배열의 (3)의 (ii)에 의해, $1 \le i < j \le 4$이고 $z, z' \in Z$일 때 $i$번째 항이 $z$이고 $j$번째 항이 $z'$인 $\mathcal{A}$의 원소가 있음을 보이면 된다.

- $z = (x, p)$, $z' = (y, q)$이고 $p, q \in \{0, 1, 2\}$일 때: $t_i = x$, $t_j = y$인 $t \in \mathcal{D}$가 있다. $t_5 \notin U$이면 $e_i = p$, $e_j = q$인 $e \in \mathcal{T}$를 잡아 (1)의 열을 만든다. $t_5 \in U$이면 $e_i = p$, $e_j = q$인 $e \in \mathcal{E}$를 잡는다. $p \ne 3$이므로 $e \ne (3, 3, 3, 3)$이고, (2)의 열을 만든다. 두 경우 모두 $i$번째 항이 $(x, p)$이고 $j$번째 항이 $(y, q)$이다.
- $z = (w, 3)$, $z' = (y, q)$이고 $w \in U$, $q \in \{0, 1, 2\}$일 때: $t_5 = w$, $t_j = y$인 $t \in \mathcal{D}$가 있고($j \le 4$이므로 두 좌표는 다르다), $e_i = 3$, $e_j = q$인 $e \in \mathcal{E}$가 있다. $q \ne 3$이므로 $e \ne (3, 3, 3, 3)$이다. (2)의 열의 $i$번째 항은 $(t_5, 3) = (w, 3)$이고 $j$번째 항은 $(y, q)$이다. $z$와 $z'$의 역할이 바뀐 경우도 $i$와 $j$를 바꾸어 같은 방법으로 얻는다.
- $z = (w, 3)$, $z' = (w', 3)$이고 $w, w' \in U$일 때: $a_i = w$, $a_j = w'$인 $a \in \mathcal{U}$가 있고 (3)의 열이 구하는 것이다.

따라서 $\mathcal{A}$는 직교 배열이고, 직교하는 라틴 방진과 직교 배열의 (2)의 (ii)에 의해 위수 $3m + u$인 직교하는 라틴 방진 두 개를 얻는다.
:::

## 예시와 반례

:::example[위수 16을 다시 얻기]
$m = 5$, $u = 1$로 두면 $3 \cdot 5 + 1 = 16$입니다. $\mathbb{Z}_5$에서 $\mathcal{D}$의 원소 $25$개 가운데 다섯째 항이 $w$인 것은 $5$개입니다. 열의 개수는
$$9 \cdot 20 + 15 \cdot 5 + 1 = 256 = 16^2$$
입니다. 새 기호는 $(w, 3)$ 하나이고, $\mathcal{U}$는 원소가 $((w, 3), (w, 3), (w, 3), (w, 3))$이 되는 열 하나만 줍니다.
:::

:::counterexample[m이 4이고 u가 2인 경우]
$m = 4$이면 위수 $4$인 서로 직교하는 라틴 방진 세 개가 있습니다. $u \le 4$이어야 하므로 $u = 1, 3, 4$에서 위수 $13, 15, 16$을 얻습니다. $u = 2$이면 $3 \cdot 4 + 2 = 14$이지만, 위수 $2$인 직교하는 라틴 방진 두 개가 없으므로 정리의 가정이 깨집니다. $m = 4$로는 위수 $14$를 이렇게 얻지 못합니다.
:::

## 확인 질문

:::check[(2)에서 $(3, 3, 3, 3)$을 빼지 않으면 어떻게 될까요?]
다섯째 항이 $w$인 $t$는 $m$개인데, 그 모두에서 같은 열 $((w, 3), (w, 3), (w, 3), (w, 3))$이 나옵니다. 그러면 첫째와 둘째 항이 $(w, 3)$인 원소로 이 열이 생기고, $\mathcal{U}$에서 첫째와 둘째 항이 $w$인 원소가 $(w, w, w, w)$가 아니면 그런 원소가 둘이 되어 직교 배열이 아닙니다. 빼 두면 새 기호끼리의 짝은 $\mathcal{U}$만 맡습니다.
:::

:::check[위수 $18$을 얻는 $m$과 $u$는 무엇일까요?]
$18 = 3 \cdot 5 + 3$이므로 $m = 5$, $u = 3$입니다. 위수 $5$에는 서로 직교하는 라틴 방진이 네 개 있고, 위수 $3$에는 두 개가 있으며, $3 \le 5$입니다. $m = 4$이면 $u = 6$이어서 $u \le m$이 깨집니다.
:::
