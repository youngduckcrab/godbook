---
title: 이진 나무의 높이와 마디의 수
title_en: Height and Number of Nodes of a Binary Tree
aliases: [이진 나무의 높이, 나무의 높이, 빈자리, 꽉 찬 나무, 잎의 수, 포화 이진 트리, height of a binary tree, perfect binary tree, external node, number of leaves]
kind: theorem
field: computer-science
msc: ["68P05", "05C05"]
level: undergrad
summary: 높이가 h 인 이진 나무의 마디는 h + 1 개 이상이고 2 의 h + 1 제곱보다 적다. 그러므로 마디가 n 개인 나무의 높이는 n 의 정수 로그 이상이다. 새 마디를 붙일 수 있는 빈자리는 늘 마디보다 하나 많고, 잎은 자식이 둘인 마디보다 하나 많다.
requires: [binary-tree, integer-logarithm, number-of-functions, maximum-of-finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, mathematical-induction, power-of-a-real-number]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, Terminology and General Facts about Binary Trees, src/S104.xml:40–47; Exercises, src/S104.xml:329–371 (연습문제 5–7)"
    checked: original
    note: "출처의 연습문제 6 은 깊이 k 인 마디가 많아야 2^k 개임을, 연습문제 7 은 모든 안쪽 마디의 자식이 둘이면 잎이 안쪽 마디보다 하나 많음을 묻는다. 뒤의 것에는 두 가지 풀이를 적는다. 이 항목은 잎의 수를 자식이 둘인 마디의 수로 적어 모든 이진 나무에서 성립하는 꼴로 쓰고, 변을 두 가지로 세어 증명한다. 예시 '마디가 일곱일 때의 두 끝'은 연습문제 5(329–342)와 같은 물음이다."
  - ref: morin-open-data-structures
    loc: "Binary Trees, latex/binarytrees.tex:75–89; Recursive Algorithms, latex/binarytrees.tex:112–125; Discussion and Exercises, latex/binarytrees.tex:429–438; BinaryHeap, latex/heaps.tex:113–127; Discussion and Exercises, latex/sorting.tex:770–772"
    checked: original
    note: "출처는 자식이 없는 쪽마다 바깥 마디가 달려 있다고 보고, 마디가 n ≥ 1 개이면 바깥 마디가 n + 1 개라는 것을 귀납법으로 쉽게 확인할 수 있다고 적는다(연습문제이기도 하다). 이것이 (3)이다. 출처는 마디의 높이를 먼저 정하고 나무의 높이를 뿌리의 높이로 정하며, 두 부분나무의 높이의 큰 쪽에 1 을 더해 높이를 구한다(122–125행). 이것이 (1)의 첫 식이다. 마지막 깊이만 빼고 가득 찬 나무에서 n ≥ 2^h 라는 것은 heaps.tex:113–127 에 있다. 잎이 k 개이면 높이가 log k 이상이라는 것은 정렬 장의 연습문제이고, (4)와 확인 질문 '잎이 5개인 이진 나무의 높이는 적어도 얼마인가? 그런 나무를 하나 적으시오.'가 이에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 나무, 마디, 자식, 잎, 깊이, $T_0$, $T_1$, $T_u$는 [[binary-tree|이진 나무]]의 것이고, $L$은 [[integer-logarithm|정수 로그]]이다. $T$는 이진 나무이다.

**높이.** $T \ne \emptyset$이면 마디의 깊이의 최댓값 $\max\{\operatorname{len}(u) : u \in T\}$를 $T$의 **높이**(height)라 하고 $\operatorname{ht}(T)$로 쓴다. 빈 나무의 높이는 $\operatorname{ht}(\emptyset) = -1$로 정한다.

**꽉 찬 나무.** 정수 $h \ge -1$에 대하여 길이가 $h$ 이하인 $0$과 $1$의 열 전체의 집합 $F_h$를 높이 $h$인 **꽉 찬 나무**(perfect binary tree)라 한다. $F_{-1} = \emptyset$이다.

**빈자리.** $T$에 속하지 않는 $0$과 $1$의 열 $v$로서 $T \cup \{v\}$가 이진 나무인 것을 $T$의 **빈자리**(external node)라 한다.

다음이 성립한다.

1. (재귀) $T \ne \emptyset$이면 $\operatorname{ht}(T) = 1 + \max\{\operatorname{ht}(T_0), \operatorname{ht}(T_1)\}$이다. $u \in T$이면 $\operatorname{len}(u) + \operatorname{ht}(T_u) \le \operatorname{ht}(T)$이다.
2. (마디의 수) 정수 $k \ge 0$에 대하여 깊이가 $k$인 마디는 $2^k$개 이하이다. 또
   $$
   \begin{aligned}
   \operatorname{ht}(T) + 1 &\le |T| \\
   &\le 2^{\operatorname{ht}(T) + 1} - 1
   \end{aligned}
   $$
   이다. 왼쪽이 등호인 것은 정확히 자식이 둘인 마디가 없을 때이고, 오른쪽이 등호인 것은 정확히 $T$가 꽉 찬 나무일 때이다. 따라서 $|T| = n \ge 1$이면
   $$
   L(n) \le \operatorname{ht}(T) \le n - 1
   $$
   이다.
3. (빈자리)
   - (i) 빈 나무의 빈자리는 $\varepsilon$ 하나이다. $T \ne \emptyset$이면 $T$의 빈자리는 정확히 $u \in T$, $b \in \{0, 1\}$, $ub \notin T$인 열 $ub$들이다.
   - (ii) $T \ne \emptyset$이고 $b \in \{0, 1\}$일 때, $bv$가 $T$의 빈자리인 것은 정확히 $v$가 $T_b$의 빈자리일 때이다.
   - (iii) $T$의 빈자리는 $|T| + 1$개이다.
4. (잎) $T \ne \emptyset$이면 잎의 수는 자식이 둘인 마디의 수보다 정확히 $1$ 크고, $2^{\operatorname{ht}(T)}$ 이하이다. 특히 모든 안쪽 마디의 자식이 둘이면 잎은 안쪽 마디보다 하나 많다.
:::

:::english
Binary trees, nodes, children, leaves, depth and $T_0$, $T_1$, $T_u$ are as in the entry on binary trees, and $L$ is the integer logarithm. Let $T$ be a binary tree.

If $T \ne \emptyset$, the **height** $\operatorname{ht}(T)$ of $T$ is the maximum $\max\{\operatorname{len}(u) : u \in T\}$ of the depths of its nodes. We put $\operatorname{ht}(\emptyset) = -1$. For an integer $h \ge -1$, the set $F_h$ of all sequences of $0$s and $1$s of length at most $h$ is the **perfect binary tree** of height $h$; $F_{-1} = \emptyset$. An **external node** of $T$ is a sequence $v$ of $0$s and $1$s not in $T$ such that $T \cup \{v\}$ is a binary tree.

1. If $T \ne \emptyset$, then $\operatorname{ht}(T) = 1 + \max\{\operatorname{ht}(T_0), \operatorname{ht}(T_1)\}$. If $u \in T$, then $\operatorname{len}(u) + \operatorname{ht}(T_u) \le \operatorname{ht}(T)$.
2. For an integer $k \ge 0$ there are at most $2^k$ nodes of depth $k$. Moreover $\operatorname{ht}(T) + 1 \le |T| \le 2^{\operatorname{ht}(T) + 1} - 1$. Equality holds on the left if and only if no node has two children, and on the right if and only if $T$ is a perfect binary tree. Hence $L(n) \le \operatorname{ht}(T) \le n - 1$ if $|T| = n \ge 1$.
3. (i) The only external node of the empty tree is $\varepsilon$. If $T \ne \emptyset$, the external nodes of $T$ are exactly the sequences $ub$ with $u \in T$, $b \in \{0, 1\}$ and $ub \notin T$. (ii) If $T \ne \emptyset$ and $b \in \{0, 1\}$, then $bv$ is an external node of $T$ if and only if $v$ is an external node of $T_b$. (iii) $T$ has $|T| + 1$ external nodes.
4. If $T \ne \emptyset$, the number of leaves exceeds the number of nodes with two children by exactly $1$ and is at most $2^{\operatorname{ht}(T)}$. In particular, if every internal node has two children, there is one more leaf than there are internal nodes.
:::

## 직관

한 층을 내려갈 때마다 자리는 많아야 두 배가 됩니다. 뿌리 하나, 그 아래 둘, 그 아래 넷입니다. 그러니 높이가 $9$인 나무에는 많아야 $1 + 2 + 4 + \cdots + 512 = 1023$개의 마디가 들어갑니다. 거꾸로 마디가 천 개인 나무는 아무리 납작하게 만들어도 높이가 $L(1000) = 9$입니다. 반대쪽 끝에는 외줄로 늘어진 나무가 있어서 마디가 천 개이면 높이가 $999$입니다. 나무에서 무엇을 찾는 일은 뿌리에서 내려가는 일이므로, 이 두 끝의 차이가 곧 빠르고 느린 차이가 됩니다.

빈자리는 새 마디를 달 수 있는 곳입니다. 마디가 없으면 뿌리가 들어갈 자리 하나가 있습니다. 빈자리 하나에 마디를 달면 그 자리가 없어지는 대신 그 마디의 왼쪽과 오른쪽에 자리가 둘 생기므로, 빈자리는 하나 늘어납니다. 마디와 빈자리가 함께 하나씩 늘어나니 차이는 늘 $1$입니다.

잎의 수도 비슷하게 볼 수 있습니다. 토너먼트에서 경기마다 둘 가운데 하나가 떨어지므로, 선수가 $16$명이면 경기는 $15$번입니다. 선수가 잎이고 경기가 자식이 둘인 마디입니다. 자식이 하나뿐인 마디는 부전승처럼 잎의 수를 바꾸지 않습니다.

빈 나무의 높이를 $0$으로 두거나 정하지 않는 책도 있습니다. $-1$로 두면 (1)의 식이 잎에서도 맞습니다. 잎에서는 두 부분나무가 비어서 $1 + (-1) = 0$입니다. 영어의 full binary tree 는 안쪽 마디마다 자식이 둘이라는 뜻으로 쓰는 책이 많아서, 이 강의의 꽉 찬 나무와는 다릅니다.

## 증명

:::idea
깊이마다 마디를 세어 더하면 (2)이고, 변을 부모 쪽과 자식 쪽에서 두 번 세면 (4)이다.
:::

:::hint
높이가 $h$이면 길이가 $h$인 마디 $u$가 있다. $u$의 조상은 몇 개인가?
:::

:::hint
자식이 둘, 하나, 없는 마디의 수를 $n_2$, $n_1$, $n_0$이라 하자. 뿌리가 아닌 마디의 수를 이 셋으로 적어 보라.
:::

:::proof
**(1).** [[binary-tree|이진 나무]]의 (2)에 의해 $T = \{\varepsilon\} \cup 0T_0 \cup 1T_1$이다. $T_b \ne \emptyset$이면 $bT_b$의 원소의 길이의 최댓값은 $1 + \operatorname{ht}(T_b)$이고, $T_b = \emptyset$이면 $1 + \operatorname{ht}(T_b) = 0 = \operatorname{len}(\varepsilon)$이다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (4)에 의해 $\operatorname{ht}(T)$는 $0$과 $1 + \operatorname{ht}(T_0)$, $1 + \operatorname{ht}(T_1)$의 최댓값이고, 뒤의 두 수가 $0$ 이상이므로 첫 식이 나온다. $u \in T$이면 $\varepsilon \in T_u$이고, $v \in T_u$가 가장 긴 것이면 $uv \in T$의 길이 $\operatorname{len}(u) + \operatorname{ht}(T_u)$는 $\operatorname{ht}(T)$ 이하이다.

**(2).** 길이가 $k$인 $0$과 $1$의 열은 $2^k$개이므로([[number-of-functions|함수의 개수]]의 (3)) 깊이가 $k$인 마디는 $2^k$개 이하이다. $T = \emptyset$이면 세 수는 모두 $0$이고 자식이 둘인 마디가 없으며 $T = F_{-1}$이다. $T \ne \emptyset$이고 $h = \operatorname{ht}(T)$라 하자.

왼쪽: 길이가 $h$인 마디 $u$의 앞부분 $h + 1$개가 모두 마디이므로(이진 나무의 (1)) $|T| \ge h + 1$이다. 등호이면 $T$는 $u$의 앞부분 전체이고, 마디 $w$의 두 자식 $w0$, $w1$은 길이가 같아 둘 다 $u$의 앞부분일 수 없으므로 자식이 둘인 마디가 없다. 거꾸로 자식이 둘인 마디가 없으면 깊이가 $k$인 마디가 많아야 하나이다. $k = 0$이면 뿌리뿐이고, 깊이가 $k + 1$인 마디는 깊이가 $k$인 마디의 자식이므로 $k$에 대한 [[mathematical-induction|귀납법]]으로 나온다. 그러므로 $|T| \le h + 1$이다.

오른쪽: 깊이가 $0, 1, \dots, h$인 마디의 수를 더하면 $|T| \le 1 + 2 + \cdots + 2^h = 2^{h+1} - 1$이다(등식은 $h$에 대한 귀납법). 등호인 것은 정확히 모든 $k \le h$에서 깊이 $k$인 마디가 $2^k$개일 때, 곧 길이가 $h$ 이하인 열이 모두 마디일 때이다.

$n = |T| \ge 1$이면 $n < 2^{h+1}$이므로 [[integer-logarithm|정수 로그]]의 (1)에 의해 $h + 1 \le L(n)$이 아니다. 따라서 $L(n) \le h$이다.

**(3).** (i) $\{v\}$가 이진 나무인 것은 정확히 $v = \varepsilon$일 때이다(이진 나무의 (1)). $T \ne \emptyset$이라 하자. $v$가 빈자리이면 $\varepsilon \in T$이므로 $v \ne \varepsilon$이고, $v = ub$로 쓰면 $u \in T \cup \{v\}$이고 $u \ne v$이므로 $u \in T$이다. 거꾸로 $u \in T$, $v = ub \notin T$라 하자. $w0$이나 $w1$이 $T \cup \{v\}$에 속하면, 그것이 $T$의 원소일 때는 $w \in T$이고 $v$일 때는 $w = u \in T$이다. 그러므로 $T \cup \{v\}$는 이진 나무이다.

(ii) $T \ne \emptyset$이면 $bv \notin T$인 것은 $v \notin T_b$인 것이다. 이때 $S = T \cup \{bv\}$는 $\varepsilon$을 갖고 $S_b = T_b \cup \{v\}$이며 다른 쪽 부분나무는 $T$의 것과 같다. $S$가 이진 나무이면 $S_b$도 이진 나무이고(이진 나무의 (1)), 거꾸로 $S_b$가 이진 나무이면 $S$는 두 부분나무에서 만든 이진 나무이다(같은 항목의 (2)의 (ii)).

(iii) 나무에 대한 귀납(같은 항목의 (3))이다. 빈 나무에서는 $1$개이다. $T \ne \emptyset$이면 $\varepsilon$은 빈자리가 아니므로 (ii)와 귀납 가정에 의해 빈자리는 $(|T_0| + 1) + (|T_1| + 1) = |T| + 1$개이다.

**(4).** 자식이 둘, 하나, 없는 마디의 수를 $n_2$, $n_1$, $n_0$이라 하자. $n_0 + n_1 + n_2 = |T|$이다. 뿌리가 아닌 마디는 저마다 정확히 한 마디의 자식이므로 $2n_2 + n_1 = |T| - 1$이다. 두 식을 빼면 $n_0 - n_2 = 1$이다. 안쪽 마디의 자식이 모두 둘이면 $n_1 = 0$이고 $n_2$가 안쪽 마디의 수이다.

잎이 $2^{\operatorname{ht}(T)}$개 이하라는 것은 나무에 대한 귀납으로 보인다. $T_0$과 $T_1$이 모두 비었으면 잎은 $1 = 2^0$개이다. 아니면 $T$의 잎은 비지 않은 $T_b$의 잎 $v$에서 온 $bv$들이다. 잎의 수는 귀납 가정과 (1)에 의해, 비지 않은 부분나무가 하나이면 $2^{\operatorname{ht}(T) - 1}$ 이하이고 둘이면 그 두 배 이하이다.
:::

## 예시와 반례

:::example[마디가 일곱인 나무에서 세어 보기]
$T = \{\varepsilon, 0, 1, 00, 01, 10, 010\}$의 높이는 $3$입니다. $4 \le 7 \le 15$이고 $L(7) = 2 \le 3 \le 6$입니다. 자식이 둘인 마디는 $\varepsilon$, $0$의 둘이고 잎은 $00$, $010$, $10$의 셋으로 하나 많습니다. 빈자리는 다음 여덟 개로 마디보다 하나 많습니다.

| 마디 | 빈 쪽 |
|---|---|
| $00$ | $000$, $001$ |
| $01$ | $011$ |
| $010$ | $0100$, $0101$ |
| $1$ | $11$ |
| $10$ | $100$, $101$ |
:::

:::example[마디가 일곱일 때의 두 끝]
높이가 가장 낮은 것은 꽉 찬 나무 $F_2$로 높이가 $2$입니다. 일곱이 $2^3 - 1$이므로 (2)의 등호에 의해 높이가 $2$인 것은 이것뿐입니다. 높이가 가장 높은 것은 자식이 둘인 마디가 없는 나무이고 높이가 $6$입니다. 내려갈 때마다 왼쪽과 오른쪽을 정할 수 있어서 이런 나무는 $2^6 = 64$개입니다.
:::

:::counterexample[자식이 하나인 마디가 있으면 잎은 안쪽 마디보다 하나 많지 않다]
$\{\varepsilon, 0, 00\}$에서 안쪽 마디는 둘, 잎은 하나입니다. (4)의 첫 문장은 여기서도 맞습니다. 자식이 둘인 마디가 $0$개이고 잎이 $1$개입니다. 자식이 하나인 마디가 $m$개이면 잎의 수에서 안쪽 마디의 수를 뺀 값은 $1 - m$입니다.
:::

## 확인 질문

:::check[마디가 백만 개인 이진 나무의 높이는 적어도 얼마인가?]
$2^{19} = 524288 \le 1000000 < 1048576 = 2^{20}$이므로 $L(1000000) = 19$이고 높이는 $19$ 이상입니다.
:::

:::check[잎이 5개인 이진 나무의 높이는 적어도 얼마인가? 그런 나무를 하나 적으시오.]
(4)에 의해 $5 \le 2^{\operatorname{ht}(T)}$이므로 높이는 $3$ 이상입니다. $F_2$에 $000$과 $001$을 더한 나무는 잎이 $000$, $001$, $01$, $10$, $11$의 다섯이고 높이가 $3$입니다.
:::
