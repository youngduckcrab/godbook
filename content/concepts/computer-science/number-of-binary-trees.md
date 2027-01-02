---
title: 이진 나무의 개수
title_en: The Number of Binary Trees
aliases: [카탈란 수와 이진 나무, 이진 트리의 개수, 바깥 마디를 붙인 나무, Catalan numbers and binary trees, counting binary trees, full binary trees]
kind: theorem
field: computer-science
msc: ["05A15", "05C05"]
level: undergrad
summary: 마디가 n 개인 이진 나무의 개수는 뿌리에서 두 부분나무로 나누는 점화식을 따르고, 처음 몇 값은 1, 1, 2, 5, 14, 42, 132 이다. 빈자리를 모두 마디로 채우면 안쪽 마디마다 자식이 둘인 나무와 하나씩 짝지어진다. 자식이 둘인 마디가 없는 나무는 2 의 n − 1 제곱개이다.
requires: [binary-tree, size-and-height-of-a-binary-tree, number-of-functions, sum-over-a-finite-set, finite-sum-of-reals, mathematical-induction, subset-of-finite-set, power-of-a-real-number]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, Counting Binary Trees, src/S104.xml:186–251; Exercises, src/S104.xml:327–342 (연습문제 4, 5)"
    checked: original
    note: "(1)의 점화식과 그 증명은 출처의 것이다. 출처는 이어서 생성함수로 닫힌 꼴 C(2n, n)/(n + 1) 을 얻는 과정을 일부 단계를 생략했다고 밝히며 적는다. 연습문제 5 는 마디가 일곱이고 잎이 하나뿐인 이진 나무의 수를 묻고 2^6 = 64 라고 답한다. (3)은 그것을 모든 n 으로 적은 것이다. 예시 '마디가 셋인 나무 다섯 개와 그 빈자리 채우기'의 다섯 나무는 연습문제 4 가 그리게 하는 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.5절 Catalan Numbers, p.66–69 (Figure 3.5.3, p.67; Exercises 3.5, 3번, p.69)"
    checked: original
    note: "출처도 빈 나무를 허락하고 같은 점화식과 생성함수로 이진 나무의 수를 구한다. 올바른 괄호열의 수가 같은 점화식을 따른다는 것을 p.68 에 적고 연습문제 3(p.69)으로 둔다. 마디가 셋인 나무 다섯 개는 Figure 3.5.3 에 그려져 있다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Solving a nonlinear recurrence, source/s_recurrence_rubots.ptx:3–74; Exercises, source/s_strings_exercises.ptx:632–660"
    checked: original
    note: "출처는 모든 꼭짓점의 자식이 없거나 둘인 나무를 잎의 수로 센다. 그 수는 (2)에 의해 이 항목의 B_n 과 번호가 하나 어긋난 수열이다. 예시 '두 연산의 순서를 정하는 방법'은 n + 1 개의 인수의 곱에 괄호를 치는 방법의 수가 카탈란 수임을 보이라는 연습문제의 (a)와 같은 발상이고, 그 문제도 인수가 넷일 때의 다섯 가지를 적는다."
  - ref: erickson-algorithms
    loc: "2.8절 Optimal Binary Search Trees, p.93"
    checked: original
    note: "출처는 마디가 n 개인 이진 탐색 나무의 수 N(n)이 왼쪽과 오른쪽 부분나무의 수를 곱해 더하는 점화식을 만족하고 4^n 을 √n 으로 나눈 것의 크기라고 증명 없이 적는다. 인쇄된 점화식은 합의 위쪽 끝이 n − 1 이지만, 뿌리의 차례 r 은 1 부터 n 까지이므로 n 이어야 (1)의 점화식과 맞는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 나무, 마디, 자식, 잎, 안쪽 마디, $T_0$, $T_1$은 [[binary-tree|이진 나무]]의 것이고 빈자리는 [[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 것이다. 정수 $n \ge 0$에 대하여 마디가 $n$개인 이진 나무의 개수를 $B_n$으로 쓴다.

1. (점화식) $B_n$은 유한한 수이다. $B_0 = 1$이고 $n \ge 1$이면
   $$
   B_n = \sum_{k=1}^{n} B_{k-1} B_{n-k}
   $$
   이다. $n = 0, 1, 2, 3, 4, 5, 6$에서 차례로 $1, 1, 2, 5, 14, 42, 132$이다.
2. (빈자리 채우기) 이진 나무 $T$에 $T$의 빈자리를 모두 더한 집합을 $\widehat{T}$라 하자. $\widehat{T}$는 공집합이 아니고 안쪽 마디마다 자식이 둘인 이진 나무이며, 그 안쪽 마디 전체가 $T$, 잎 전체가 $T$의 빈자리이다. $T$에 $\widehat{T}$를 대응시키는 것은 마디가 $n$개인 이진 나무 전체에서, 안쪽 마디가 $n$개이고 그 모두의 자식이 둘인 공집합이 아닌 이진 나무 전체로의 전단사이다. 따라서 뒤의 것도 $B_n$개이고, 잎이 $n + 1$개, 마디가 $2n + 1$개이다.
3. (외줄 나무) $n \ge 1$이면 마디가 $n$개이고 자식이 둘인 마디가 없는 이진 나무는 $2^{n-1}$개이다. 따라서 $B_n \ge 2^{n-1}$이다.
:::

:::english
Binary trees, nodes, children, leaves, internal nodes and $T_0$, $T_1$ are as in the entry on binary trees, and external nodes are as in the entry on height and number of nodes. For an integer $n \ge 0$ let $B_n$ be the number of binary trees with $n$ nodes.

1. $B_n$ is finite. $B_0 = 1$, and $B_n = \sum_{k=1}^{n} B_{k-1} B_{n-k}$ for $n \ge 1$. For $n = 0, 1, 2, 3, 4, 5, 6$ the values are $1, 1, 2, 5, 14, 42, 132$.
2. For a binary tree $T$ let $\widehat{T}$ be $T$ together with all external nodes of $T$. Then $\widehat{T}$ is a nonempty binary tree in which every internal node has two children; its set of internal nodes is $T$, and its set of leaves is the set of external nodes of $T$. The map $T \to \widehat{T}$ is a bijection from the binary trees with $n$ nodes to the nonempty binary trees with $n$ internal nodes, all of which have two children. Hence there are also $B_n$ of the latter, and they have $n + 1$ leaves and $2n + 1$ nodes.
3. If $n \ge 1$, there are $2^{n-1}$ binary trees with $n$ nodes in which no node has two children. Hence $B_n \ge 2^{n-1}$.
:::

## 직관

마디 네 개로 만들 수 있는 이진 나무를 세어 봅시다. 뿌리에 하나를 쓰면 셋이 남습니다. 왼쪽에 $0, 1, 2, 3$개를 주면 오른쪽에는 $3, 2, 1, 0$개가 갑니다. 왼쪽을 고르는 방법과 오른쪽을 고르는 방법은 서로 상관없으므로 곱합니다.
$$
1 \cdot 5 + 1 \cdot 2 + 2 \cdot 1 + 5 \cdot 1 = 14
$$
작은 수를 알면 다음 수가 나옵니다. (1)이 이것을 그대로 적은 식입니다.

이 수열은 **카탈란 수**입니다. 올바른 괄호열의 개수도 같은 점화식을 따릅니다. [[counting-balanced-words|올바른 괄호열의 개수]]에서 길이가 $2m$인 올바른 괄호열의 개수 $d_{2m}$은 $d_0 = 1$이고, 길이가 홀수인 것이 없으므로 점화식이 $d_{2m+2} = d_0 d_{2m} + d_2 d_{2m-2} + \cdots + d_{2m} d_0$이 됩니다. 시작하는 값과 점화식이 같으니 $B_n = d_{2n}$이고, 그 항목이 보이는 공식에 따르면
$$
B_n = \frac{1}{n + 1} \cdot \frac{(2n)!}{n! \, n!}
$$
입니다. 그 증명에는 생성함수나 길을 세는 다른 정리가 필요하므로 여기서는 결과만 알려 둡니다.

(2)는 두 종류의 나무를 잇습니다. [[comparison-procedure|비교 절차]]처럼 안쪽 마디마다 자식이 둘인 나무에서 잎을 모두 떼면 아무 제한이 없는 이진 나무가 남고, 거꾸로 빈자리마다 잎을 달면 되돌아옵니다. 책에 따라 둘 가운데 어느 쪽을 이진 나무라 부르는지가 다르므로, 카탈란 수의 번호가 하나 어긋나 보이면 무엇을 센 것인지부터 확인하는 것이 좋습니다.

## 증명

:::idea
뿌리를 떼면 이진 나무는 더 작은 이진 나무의 순서쌍이다. 왼쪽의 크기로 나누어 센다.
:::

:::hint
(2)의 역함수는 나무에서 잎을 모두 지우는 것이다. 지운 나무의 빈자리가 지운 잎과 같은지 확인하라.
:::

:::proof
**(1).** 마디가 $n$개인 이진 나무의 높이는 $n - 1$ 이하이므로([[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 (2), $n = 0$이면 빈 나무) 그 나무는 유한집합 $F_{n-1}$의 부분집합이다. 유한집합의 부분집합은 유한 개이므로([[number-of-functions|함수의 개수]]의 (5)의 (ii)) $B_n$은 유한하다. 마디가 $0$개인 것은 빈 나무 하나이다.

$n \ge 1$이라 하자. [[binary-tree|이진 나무]]의 (2)에 의해 $T$에 $(T_0, T_1)$을 대응시키는 것은 마디가 $n$개인 이진 나무 전체에서 $|P| + |Q| = n - 1$인 이진 나무의 순서쌍 $(P, Q)$ 전체로의 전단사이다. $|P| = k - 1$인 쌍은 $1 \le k \le n$에서 $B_{k-1} B_{n-k}$개이고, $k$가 다르면 겹치지 않으므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)와 (7)에 의해 식이 나온다. 값은 차례로

$B_1 = 1$, $B_2 = 1 + 1 = 2$, $B_3 = 2 + 1 + 2 = 5$, $B_4 = 5 + 2 + 2 + 5 = 14$, $B_5 = 14 + 5 + 4 + 5 + 14 = 42$, $B_6 = 42 + 14 + 10 + 10 + 14 + 42 = 132$

이다.

**(2).** $T = \emptyset$이면 $\widehat{T} = \{\varepsilon\}$이고 안쪽 마디가 없다. $T \ne \emptyset$이라 하자. 이진 나무의 높이와 마디의 수의 (3)의 (i)에 의해 빈자리는 $u \in T$, $ub \notin T$인 $ub$들이므로, $\widehat{T} = T \cup \{ub : u \in T,\ b \in \{0, 1\}\}$이다. $w0$이나 $w1$이 $\widehat{T}$에 속하면 $w \in T$이므로 $\widehat{T}$는 이진 나무이고, $T$의 마디가 아닌 것에는 자식이 없다. $T$의 마디에는 자식이 둘 다 있다. 그러므로 안쪽 마디 전체는 $T$, 잎 전체는 빈자리이다. 특히 $\widehat{T}$에서 $T$를 되찾으므로 대응은 단사이다.

전사인 것을 보이자. $S$가 공집합이 아니고 안쪽 마디마다 자식이 둘인 이진 나무라 하고, $I$를 그 안쪽 마디 전체의 집합이라 하자. $u0$이나 $u1$이 $I$에 속하면 $u$에는 자식이 있으므로 $u \in I$이다. 곧 $I$는 이진 나무이다. $I = \emptyset$이면 뿌리가 잎이므로 $S = \{\varepsilon\} = \widehat{I}$이다. $I \ne \emptyset$이면 $\varepsilon \in I$이고, $S$의 $\varepsilon$이 아닌 마디는 $u \in I$인 $ub$ 꼴이며, 거꾸로 $u \in I$이면 $u0, u1 \in S$이다. 그러므로 $S = I \cup \{ub : u \in I,\ b \in \{0, 1\}\} = \widehat{I}$이다.

$|T| = n$이면 빈자리는 $n + 1$개이므로(같은 항목의 (3)의 (iii)) 잎이 $n + 1$개, 마디가 $2n + 1$개이다.

**(3).** $n$에 대한 [[mathematical-induction|귀납법]]이다. $n = 1$이면 $\{\varepsilon\}$ 하나이고 $2^0 = 1$이다. 마디가 $n + 1$개($n \ge 1$)이고 자식이 둘인 마디가 없는 나무는, 두 부분나무 가운데 하나가 비었고 다른 하나가 마디 $n$개로 된 같은 종류의 나무인 것이다. 빈 쪽이 왼쪽인지 오른쪽인지로 두 가지이므로 $2 \cdot 2^{n-1} = 2^n$개이다.
:::

## 예시와 반례

:::example[마디가 셋인 나무 다섯 개와 그 빈자리 채우기]
| $T$ | $\widehat{T}$의 잎 |
|---|---|
| $\varepsilon, 0, 00$ | $000, 001, 01, 1$ |
| $\varepsilon, 0, 01$ | $00, 010, 011, 1$ |
| $\varepsilon, 0, 1$ | $00, 01, 10, 11$ |
| $\varepsilon, 1, 10$ | $0, 100, 101, 11$ |
| $\varepsilon, 1, 11$ | $0, 10, 110, 111$ |

잎은 늘 네 개입니다. 셋째만 자식이 둘인 마디를 가지고, 나머지 네 개가 (3)의 $2^2$개입니다.
:::

:::example[두 연산의 순서를 정하는 방법]
$a - b - c - d$에 괄호를 쳐서 계산하는 순서를 정하는 방법은 안쪽 마디가 셋이고 자식이 모두 둘인 나무와 하나씩 짝이 됩니다. 수 네 개가 잎, 뺄셈 세 번이 안쪽 마디입니다. 그러므로 $B_3 = 5$가지입니다. 실제로 $((a - b) - c) - d$, $(a - (b - c)) - d$, $(a - b) - (c - d)$, $a - ((b - c) - d)$, $a - (b - (c - d))$의 다섯입니다.
:::

:::example[전위와 중위로 나올 수 있는 쌍의 수]
서로 다른 꼬리표 네 개를 마디 네 개에 붙이는 방법은 모양마다 $4! = 24$가지이므로, 꼬리표 붙은 나무는 $14 \cdot 24 = 336$개입니다. 전위와 중위의 꼬리표의 열의 쌍은 $24 \cdot 24 = 576$개이니, 아무 두 열이나 적으면 나무가 없는 경우가 $240$개입니다.
:::

:::counterexample[모양을 왼쪽과 오른쪽 구별 없이 세기]
마디마다 왼쪽과 오른쪽을 마음대로 바꾸어도 같다고 보면 마디가 셋인 나무는 다섯 개가 아니라 두 개입니다. 뿌리에 자식이 둘인 것과 외줄인 것입니다. $B_n$은 왼쪽과 오른쪽을 구별해 센 수입니다.
:::

## 확인 질문

:::check[$B_7$을 구하시오.]
$B_7 = B_0 B_6 + B_1 B_5 + B_2 B_4 + B_3 B_3 + B_4 B_2 + B_5 B_1 + B_6 B_0 = 2(132 + 42 + 28) + 25 = 429$입니다.
:::

:::check[모든 안쪽 마디의 자식이 둘인 이진 나무 가운데 마디가 9개인 것은 몇 개이고, 마디가 10개인 것은 몇 개인가?]
마디가 $2n + 1$개이므로 $9$개이면 $n = 4$이고 $B_4 = 14$개입니다. $10$은 홀수가 아니므로 하나도 없습니다.
:::
