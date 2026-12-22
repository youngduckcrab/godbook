---
title: 핑퐁 보조정리
title_en: Ping-Pong Lemma
aliases: [탁구 보조정리, 자유로움의 작용 판정, ping-pong lemma, ping-pong argument, table-tennis lemma]
kind: lemma
field: group-theory
msc: ["20E05", "20F65"]
level: undergrad
summary: 군이 집합에 작용하고, 원소 a 의 0 이 아닌 거듭제곱은 어떤 부분집합을 다른 부분집합 안으로, 원소 b 의 0 이 아닌 거듭제곱은 그 반대로 옮긴다고 하자. 두 부분집합이 서로 다르면 a 와 b 는 서로 다르고 랭크가 2 인 자유군의 자유 기저가 된다.
requires: [set, subset, set-operations, function, group, group-basic-properties, number-groups, power-in-a-group, laws-of-exponents, finite-product-in-a-group, subgroup-generated-by-a-subset, symmetric-group, group-action, group-action-examples, mathematical-induction, word-and-reduced-word, free-group, free-basis-of-a-group, rank-of-a-free-group]
proof: full
sources:
  - ref: mathlib4-free-groups
    loc: "CoprodI.lean:792–909 (lift_word_ping_pong, lift_injective_of_ping_pong), 940–1056 (FreeGroup.injective_lift_of_ping_pong)"
    checked: original
    note: "출처는 원소나 군의 족에 대해 진술한다. lift_injective_of_ping_pong 의 가정은 첨자마다 공집합이 아닌 집합이 있고 이들이 둘씩 서로소이며 첨자 i 의 군의 항등원이 아닌 원소가 다른 첨자의 집합을 i 의 집합 안으로 옮긴다는 것과, 첨자가 셋 이상이거나 원소가 셋 이상인 군이 있다는 것이다. 이 항목은 원소가 둘이고 두 군이 a 와 b 의 거듭제곱인 경우만 진술하며, 서로소라는 가정 대신 두 집합이 같지 않다는 것만 가정한다. 증명의 길은 같다. 출처는 처음과 끝의 첨자가 다른 경우를 켤레를 취해 처음과 끝이 같은 경우로 바꿀 때 1 도 아니고 첫 항의 역원도 아닌 원소를 잡는데, 이 항목은 첫 항 aᵏ 자신을 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
작용과 그 값 $g \cdot x$는 [[group-action|군의 작용]]의 것이고, 거듭제곱은 [[power-in-a-group|군의 거듭제곱]]의 것이다. "자유롭다"와 자유 기저는 [[free-basis-of-a-group|자유 기저]], 랭크는 [[rank-of-a-free-group|자유군의 랭크]], $\langle \{a, b\} \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다.

군 $G$가 집합 $X$에 작용하고 $a, b \in G$이며 $X_a$, $X_b$가 $X$의 부분집합이라 하자. 다음 세 조건을 가정한다.

- (가) $X_a \ne X_b$이다.
- (나) $0$이 아닌 모든 정수 $k$와 모든 $x \in X_b$에서 $a^k \cdot x \in X_a$이다.
- (다) $0$이 아닌 모든 정수 $k$와 모든 $x \in X_a$에서 $b^k \cdot x \in X_b$이다.

그러면 다음이 성립한다.

1. (결론) $a \ne b$이고 $\{a, b\}$는 $G$에서 자유롭다. 따라서 $\langle \{a, b\} \rangle$는 $\{a, b\}$를 자유 기저로 하는 랭크가 $2$인 자유군이다.
2. (교대 곱) $m \ge 1$이고 $k_1, \dots, k_m$과 $l_1, \dots, l_{m-1}$이 $0$이 아닌 정수이면, 모든 $x \in X_b$에서
   $$
   \begin{aligned}
   &(a^{k_1} b^{l_1} a^{k_2} \cdots b^{l_{m-1}} a^{k_m}) \cdot x \\
   &\quad \in X_a
   \end{aligned}
   $$
   이다. $m = 1$이면 괄호 안의 곱은 $a^{k_1}$이다.

$X_a \cap X_b = \emptyset$이고 $X_a$와 $X_b$ 가운데 공집합이 아닌 것이 있으면 (가)가 성립한다.
:::

:::english
Actions and the values $g \cdot x$ are as in the entry on group actions. Free subsets, free bases and rank are as in the entries on free bases and on the rank of a free group.

Let a group $G$ act on a set $X$, let $a, b \in G$, and let $X_a$, $X_b$ be subsets of $X$. Assume the following three conditions.

(a) $X_a \ne X_b$.

(b) $a^k \cdot x \in X_a$ for every integer $k \ne 0$ and every $x \in X_b$.

(c) $b^k \cdot x \in X_b$ for every integer $k \ne 0$ and every $x \in X_a$.

Then the following hold.

(1) $a \ne b$ and $\{a, b\}$ is free in $G$. Hence $\langle \{a, b\} \rangle$ is a free group of rank $2$ with free basis $\{a, b\}$.

(2) If $m \ge 1$ and $k_1, \dots, k_m$ and $l_1, \dots, l_{m-1}$ are nonzero integers, then for every $x \in X_b$ we have $(a^{k_1} b^{l_1} a^{k_2} \cdots b^{l_{m-1}} a^{k_m}) \cdot x \in X_a$. For $m = 1$ the product in parentheses is $a^{k_1}$.

If $X_a \cap X_b = \emptyset$ and at least one of $X_a$, $X_b$ is nonempty, then (a) holds.
:::

## 직관

점 $x$를 공, $X_a$와 $X_b$를 탁구대의 두 쪽이라고 생각해 봅시다. $a$의 거듭제곱은 $X_b$ 쪽의 공을 $X_a$ 쪽으로 넘기고, $b$의 거듭제곱은 $X_a$ 쪽의 공을 $X_b$ 쪽으로 넘깁니다. $a^2b^{-1}a^3$을 $X_b$의 공에 작용시키면 오른쪽부터 차례로 $X_a$, $X_b$, $X_a$로 옮겨 가 $X_a$에서 끝납니다. 처음의 공이 $X_a$에 없는 것이었다면 공이 움직였으므로 $a^2b^{-1}a^3$은 항등원이 아닙니다.

이 논법은 곱이 $a$의 거듭제곱으로 시작해 $a$의 거듭제곱으로 끝날 때 바로 통합니다. 다른 꼴은 켤레를 취해 이 꼴로 바꿉니다. 항등원의 켤레는 항등원뿐이므로, 켤레가 항등원이 아니면 원래의 곱도 항등원이 아닙니다.

(가)는 공을 하나 잡는 데 쓰입니다. 두 집합이 같으면 공이 같은 곳에 머물러도 (나)와 (다)에 어긋나지 않습니다. (나)와 (다)에서 $k$가 $0$이 아닌 모든 정수라는 것도 필요합니다. 줄인 곱에서 같은 원소가 이어지면 $a^3$이나 $b^{-2}$ 같은 거듭제곱이 한 덩어리로 나오기 때문입니다.

## 증명

:::idea
줄인 곱을 $a$의 거듭제곱과 $b$의 거듭제곱이 번갈아 나오는 곱으로 묶는다. $a$의 거듭제곱으로 시작하고 끝나는 곱은 $X_b$를 $X_a$ 안으로 옮기므로 항등원이 아니다.
:::

:::hint
$X_b$의 원소 가운데 $X_a$에 속하지 않는 $x_0$이 있는 경우를 먼저 본다. $X_a$의 원소 가운데 $X_b$에 속하지 않는 것이 있는 경우는 $a$와 $b$의 역할을 바꾼 것이다.
:::

:::hint
$a^k$로 시작하고 $b^l$로 끝나는 곱 $p$에는 $a^k p\, a^{-k}$를 생각한다. 첫 지수가 $2k$가 되어 $0$이 되지 않는다.
:::

:::proof
$e$를 $G$의 항등원이라 하자. 작용의 조건에 의해 $e \cdot x = x$이고 $(gh) \cdot x = g \cdot (h \cdot x)$이다.

**(2)** $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $m = 1$이면 (나)이다. $m$에서 성립한다고 하고, $0$이 아닌 정수 $k_1, \dots, k_{m+1}$, $l_1, \dots, l_m$과 $x \in X_b$를 잡자. (나)에 의해 $y = a^{k_{m+1}} \cdot x \in X_a$이고, (다)에 의해 $z = b^{l_m} \cdot y \in X_b$이다. 곱 전체를 $x$에 작용시킨 값은 $(a^{k_1} b^{l_1} \cdots a^{k_m}) \cdot z$이므로 귀납 가정에 의해 $X_a$의 원소이다.

**(1)** (나)와 (다)는 $a$, $X_a$와 $b$, $X_b$를 맞바꾸면 서로 바뀌고, (가)와 결론은 맞바꾸어도 그대로이다. (가)에 의해 $X_b$의 원소 가운데 $X_a$에 속하지 않는 것이 있거나 $X_a$의 원소 가운데 $X_b$에 속하지 않는 것이 있다. 따라서 앞의 경우만 보이면 된다. $x_0 \in X_b$이고 $x_0 \notin X_a$라 하자.

*1단계. $a$의 거듭제곱으로 시작하고 끝나는 교대 곱은 $e$가 아니다.* $g$가 (2)의 꼴의 곱이면 (2)에 의해 $g \cdot x_0 \in X_a$이다. $x_0 \notin X_a$이므로 $g \cdot x_0 \ne x_0$이고 $g \ne e$이다.

*2단계. $a \ne b$이다.* $a^{-2}\, b\, a$는 $m = 2$, $k_1 = -2$, $l_1 = 1$, $k_2 = 1$인 (2)의 꼴의 곱이므로 1단계에 의해 $e$가 아니다. $a = b$이면 이 곱은 $a^{-2}aa = e$이므로 $a \ne b$이다.

*3단계. 줄인 곱을 교대 곱으로 묶는다.* $n \ge 1$이고 $p = c_1^{\delta_1} \cdots c_n^{\delta_n}$이 $\{a, b\}$의 원소로 된 길이 $n$인 줄인 곱이라 하자. 곧 $c_i \in \{a, b\}$, $\delta_i \in \{1, -1\}$이고 $c_i = c_{i+1}$이면 $\delta_i = \delta_{i+1}$이다. $n$에 대한 귀납법으로, $p = d_1^{r_1} \cdots d_q^{r_q}$이고 $q \ge 1$, $d_j \in \{a, b\}$, $r_j$는 $0$이 아닌 정수이며 $1 \le j \le q - 1$에서 $d_j \ne d_{j+1}$이고, $d_q = c_n$이며 $r_q$의 부호가 $\delta_n$의 부호와 같은 $d_j$, $r_j$가 있음을 보인다.

$n = 1$이면 $q = 1$, $d_1 = c_1$, $r_1 = \delta_1$이다. $n$에서 성립한다고 하고 길이 $n + 1$인 줄인 곱을 생각하자. 앞의 $n$항의 곱을 위와 같이 쓴다. $c_{n+1} \ne c_n = d_q$이면 끝에 $d_{q+1} = c_{n+1}$, $r_{q+1} = \delta_{n+1}$을 덧붙인다. $c_{n+1} = c_n$이면 줄인 곱의 조건에 의해 $\delta_{n+1} = \delta_n$이고, $d_q^{r_q} c_{n+1}^{\delta_{n+1}} = d_q^{r_q + \delta_{n+1}}$이다. $r_q$와 $\delta_{n+1}$의 부호가 같으므로 $r_q + \delta_{n+1}$은 $0$이 아니고 부호가 $\delta_{n+1}$의 것과 같다.

*4단계. $p \ne e$이다.* $a \ne b$이고 이웃한 $d_j$가 서로 다르므로 $d_1, \dots, d_q$에는 $a$와 $b$가 번갈아 나온다. $d_1$과 $d_q$에 따라 네 경우로 나눈다.

- $d_1 = a$, $d_q = a$인 경우: $p$는 (2)의 꼴의 곱이므로 1단계에 의해 $p \ne e$이다.
- $d_1 = b$, $d_q = b$인 경우: $a\, p\, a^{-1}$은 $b$의 거듭제곱으로 시작하고 끝나는 $p$의 앞뒤에 $a^1$과 $a^{-1}$을 붙인 것이므로 (2)의 꼴이다. 1단계에 의해 $a\, p\, a^{-1} \ne e$이다. $p = e$이면 $a\, p\, a^{-1} = e$이므로 $p \ne e$이다.
- $d_1 = a$, $d_q = b$인 경우: $k = r_1$로 두자. $a^k p\, a^{-k}$는 $p$의 첫 항 $a^k$를 $a^{2k}$로 바꾸고 끝에 $a^{-k}$를 붙인 곱이다. $k \ne 0$이므로 $2k \ne 0$이고 $-k \ne 0$이며, $p$의 끝 항이 $b$의 거듭제곱이므로 이 곱은 (2)의 꼴이다. $k$의 부호가 무엇이든 같다. 1단계에 의해 $a^k p\, a^{-k} \ne e$이고 따라서 $p \ne e$이다.
- $d_1 = b$, $d_q = a$인 경우: $p^{-1} = d_q^{-r_q} \cdots d_1^{-r_1}$은 $a$의 거듭제곱으로 시작하고 $b$의 거듭제곱으로 끝나며 지수가 모두 $0$이 아닌 교대 곱이다. 바로 앞의 경우에 의해 $p^{-1} \ne e$이고 따라서 $p \ne e$이다.

그러므로 $\{a, b\}$의 원소로 된 길이가 $1$ 이상인 줄인 곱은 모두 $e$가 아니고, 자유 기저의 (1)의 (i)에 의해 $\{a, b\}$는 자유롭다. $a \ne b$이므로 $\{a, b\}$의 원소는 $2$개이고, 자유 기저의 (2)의 (i)과 자유군의 랭크의 (2)의 (ii)에 의해 나머지 결론이 나온다.

끝으로 $X_a \cap X_b = \emptyset$이고 $X_a = X_b$이면 두 집합은 모두 $\emptyset$이다. 그래서 둘 가운데 하나라도 공집합이 아니면 (가)가 성립한다.
:::

## 예시와 반례

:::example[자유군이 자기 자신에 왼쪽 곱으로 작용할 때]
$x \ne y$이고 $G = F(\{x, y\})$가 집합 $G$에 [[group-action-examples|왼쪽 곱]]으로 작용한다고 합시다. 줄인 낱말 가운데 첫 글자가 $x$나 $x^{-1}$인 것 전체를 $X_x$, 첫 글자가 $y$나 $y^{-1}$인 것 전체를 $X_y$라 합니다. $w \in X_y$이고 $k \ne 0$이면 $x^k$의 끝 글자와 $w$의 첫 글자는 상쇄되지 않으므로 $x^k w$는 $x^k \frown w$이고 $X_x$에 속합니다. $x$와 $y$를 바꾸어도 같습니다. 두 집합은 서로소이고 공집합이 아니므로 세 조건이 모두 성립합니다. 이미 아는 결론을 다시 얻을 뿐이지만, 보조정리의 두 집합이 "어느 쪽으로 시작하는가"를 본뜬 것임을 보여 줍니다.
:::

:::counterexample[(가)만 깨지는 경우: 자명군과 한 점]
$G = \{e\}$가 한 점으로 된 집합 $X = \{p\}$에 작용하고 $a = b = e$, $X_a = X_b = X$라 하면 (나)와 (다)는 성립합니다. 그러나 $a = b$이고 $\{e\}$는 자유롭지 않습니다. $X_a = X_b = \emptyset$으로 두면 어떤 군의 어떤 두 원소도 (나)와 (다)를 만족하므로, 이때도 결론을 얻을 수 없습니다.
:::

:::counterexample[(나)만 깨지는 경우: 정수의 덧셈군에서 $a = 0$, $b = 1$]
$(\mathbb{Z}, +)$가 집합 $\mathbb{Z}$에 $g \cdot x = g + x$로 작용하고 $a = 0$, $b = 1$, $X_a = \{0\}$, $X_b = \mathbb{Z} - \{0\}$이라 합시다. $k \ne 0$이면 $b$의 $k$배를 $0$에 작용시킨 값은 $k \in X_b$이므로 (다)가 성립하고 (가)도 성립합니다. 그러나 $a$는 항등원이라 $X_b$의 점을 움직이지 못하므로 (나)가 깨지고, 항등원을 품는 $\{a, b\}$는 자유롭지 않습니다. $a$와 $b$의 역할을 바꾸면 (다)만 깨지는 경우가 됩니다.
:::

:::counterexample[$k = 1$과 $k = -1$에서만 조건을 확인한 경우]
$X = \{1, 2\}$이고 $G = S_X$가 $X$에 자연스럽게 작용한다고 합시다. $\sigma$를 $1$과 $2$를 맞바꾸는 치환이라 하고 $a = b = \sigma$, $X_a = \{1\}$, $X_b = \{2\}$로 둡니다. $\sigma^{-1} = \sigma$이므로 (나)와 (다)는 $k = 1$과 $k = -1$에서 성립하고 (가)도 성립합니다. 그러나 $\sigma^2$은 항등원이어서 $k = 2$에서 (나)와 (다)가 깨지고, $a = b$이며 $\{\sigma\}$는 자유롭지 않습니다.
:::

## 확인 질문

:::check[(나)와 (다)를 만족하면서 $X_b$가 $X_a$의 진부분집합일 수 있는가?]
없습니다. $X_b \subseteq X_a$라 하고 $x \in X_a$를 잡습니다. (다)에 의해 $y = b^{-1} \cdot x$는 $X_b$에 속하고, 따라서 $X_a$에도 속합니다. 다시 (다)에 의해 $x = b \cdot y$는 $X_b$에 속합니다. 곧 $X_a \subseteq X_b$이므로 두 집합은 같습니다. 대칭으로 $X_a$가 $X_b$의 진부분집합일 수도 없습니다. 그래서 세 조건이 모두 성립하면 $X_a$와 $X_b$에는 각각 다른 쪽에 속하지 않는 원소가 있습니다.
:::

:::check[증명의 4단계에서 $p = a^{-1}b$일 때 $a\,p\,a^{-1}$을 쓰면 무엇이 문제인가?]
$a\,p\,a^{-1} = b\,a^{-1}$이 되어 첫 항의 $a^{-1}$이 사라지고, $b$로 시작하는 곱이 나옵니다. $a$로 시작하고 끝나는 꼴이 아니므로 1단계를 쓸 수 없습니다. 첫 항이 $a^{k}$일 때 $a^{k}$로 켤레를 취하면 첫 지수가 $2k$가 되어 이런 일이 없습니다. 여기서는 $k = -1$이므로 $a^{-1}p\,a = a^{-2}b\,a$를 씁니다.
:::
