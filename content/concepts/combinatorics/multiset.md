---
title: 중복집합
title_en: Multiset
aliases: [다중집합, 중복 횟수, 중복집합의 크기, multiset, multiplicity, size of a multiset]
kind: definition
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 유한집합 A 위의 중복집합은 A 의 원소마다 0 이상인 정수(중복 횟수)를 정한 함수이고, 그 크기는 중복 횟수를 A 위에서 더한 것이다. 중복 횟수가 0 이나 1 뿐인 중복집합은 부분집합과 짝지어지고, A = {1, …, k} 위의 중복집합은 0 이상인 정수의 열이며, 전단사로 옮겨도 크기가 같다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, real-number-arithmetic, number-groups, finite-sums-in-a-ring, sum-over-a-finite-set, number-of-functions, number-of-subsets-of-given-size]
sources:
  - ref: levin-discrete-mathematics
    loc: "3.5 Counting Multisets, 문단 source/sec_counting-multisets.ptx:60–117(표), 119–121, Definition 3.5.2, 124–135, 소절 'Have Some Cookies', 문단 333–352"
    checked: original
    note: "출처는 중복집합을 '각 원소가 몇 번이든 나타날 수 있는 순서 없는 모음'으로, 원소가 나타나는 횟수를 그 원소의 multiplicity 로 정의하고, 집합과 같은 중괄호 표기 {1, 2, 2, 5} 로 쓴다(Definition 3.5.2). '순서 없는 모음'은 이 사이트의 집합론에 정의된 대상이 아니므로, 이 항목은 중복집합을 원소마다 나타나는 횟수를 정한 함수로 정의한다. 출처도 쿠키를 아이들에게 나누는 결과를 중복집합 {A, A, A, B, C, D, D} 로 적는 것과 '합이 7 인 0 이상인 수 네 개의 열' 3112 로 적는 것을 나란히 두는데(333–352), 이것은 이 항목의 (2)와 같은 발상이다. 이 항목은 'multiplicity' 를 '중복 횟수'로 옮긴다(이 사이트의 다른 강의에서 '중복도'는 다항식의 근의 중복도에 쓰인다). 예시 '세 글자 위의 중복집합'의 중괄호 적기는 출처의 표기를 설명용으로만 쓴 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.5 Choice with repetition, 중복집합을 도입하는 문단, p.27–28"
    checked: original
    note: "출처는 중복집합을 원소가 여러 번 나타날 수 있는 집합으로 소개하고 {a, b} ∪ {b, c} 를 중복집합으로 읽으면 {a, b, b, c} 라고 적으며, 반복 횟수(repetition number)를 붙인 표기 {1·a, 2·b, 1·c} 를 쓴다. 반복 횟수로 ∞ 를 허락하고, 서로 다른 원소가 유한 개이고 반복 횟수가 모두 유한한 것을 유한 중복집합이라 부르며, 각 원소의 반복 횟수가 작거나 같은 것을 부분중복집합(submultiset)이라 한다. 이 항목은 유한집합 위의 함수로 정의하므로 서로 다른 원소가 유한 개이고 중복 횟수가 모두 유한한 경우만 다룬다. 반례 '되풀이해 적은 집합과 중복집합'은 출처의 {a, b, b, c} 와 {a, b, c} 의 비교와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(경계 경우 k = 0, n ≤ 0, 하한이 음수). 독립 검토 없음."
added: 2026-12-02
---

:::statement
집합, 부분집합, 함수, 전단사, 합성은 [[set]], [[subset]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[function-composition]]의 것이고, 유한집합, $\{1, \dots, k\}$, 원소의 개수 $|S|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이다. 함수 전체의 집합 $B^A$와 함수 $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 유한집합 위의 합 $\sum_{a \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 합의 기호 $\sum_{i=1}^{k}$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. $\mathbb{Z}_{\ge 0} = \{i \in \mathbb{Z} : i \ge 0\}$으로 쓴다.

**중복집합.** $A$가 유한집합일 때, 함수 $m : A \to \mathbb{Z}_{\ge 0}$을 $A$ 위의 **중복집합**(multiset)이라 한다. 곧 $A$ 위의 중복집합 전체의 집합은 $\mathbb{Z}_{\ge 0}^{A}$이다. $a \in A$이면 정수 $m(a)$를 $m$에서 $a$의 **중복 횟수**(multiplicity)라 한다. [[real-number-arithmetic]]의 (K7)에 의해 정수는 실수이므로 $m$은 $A$ 위의 실숫값 함수이기도 하고, 정수
$$
\sum_{a \in A} m(a)
$$
를 $m$의 **크기**(size)라 한다. 크기가 정수라는 것은 아래 (2)와 (3)에서 나온다. 크기에는 기호를 두지 않는다(막대 $|\,\cdot\,|$는 원소의 개수와 절댓값에 쓰인다).

다음이 성립한다. 아래에서 $A$는 유한집합이다.

1. (부분집합과의 관계) $S \subseteq A$이면 $c_S$는 $A$ 위의 중복집합이고 그 크기는 $|S|$이다. 거꾸로 $A$ 위의 중복집합 $m$의 값이 모두 $0$이나 $1$이면 $S = m^{-1}(\{1\})$에 대하여 $m = c_S$이다. 따라서 $S$에 $c_S$를 대응시키는 함수는 $\mathscr{P}(A)$에서 "값이 모두 $0$이나 $1$인 $A$ 위의 중복집합 전체"로의 전단사이고, 원소가 $j$개인 부분집합을 크기가 $j$인 중복집합으로 보낸다.
2. (번호 붙인 꼴) $k$가 $0$ 이상인 정수이면 $\{1, \dots, k\}$ 위의 중복집합은 $0$ 이상인 정수의 길이 $k$인 열 $x_1, \dots, x_k$이고, 그 크기는 $(\mathbb{Z}, +)$에서의 합 $\sum_{i=1}^{k} x_i$와 같은 수이다.
3. (전단사로 옮기기) $B$가 집합이고 $\varphi : B \to A$가 전단사이면, $A$ 위의 중복집합 $m$에 $m \circ \varphi$를 대응시키는 함수는 $A$ 위의 중복집합 전체에서 $B$ 위의 중복집합 전체로의 전단사이고, $m \circ \varphi$의 크기는 $m$의 크기와 같다. 특히 $A$ 위의 모든 중복집합의 크기는 $0$ 이상인 정수이다.
:::

:::english
Sets, subsets, functions, bijections and composition are as in the items on sets, subsets, functions, injections, surjections and bijections, and composition, and finite sets, $\{1, \dots, k\}$ and the number of elements $|S|$ are as in the items on finite sets and the uniqueness of the number of elements. The set of functions $B^A$ and the function $c_S$ are those of the item on the number of functions, and the sum $\sum_{a \in A}$ over a finite set is that of the item on sums over a finite set. The summation symbol $\sum_{i=1}^{k}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (item (1) of the item on number groups). We write $\mathbb{Z}_{\ge 0} = \{i \in \mathbb{Z} : i \ge 0\}$.

**Multisets.** If $A$ is a finite set, a function $m : A \to \mathbb{Z}_{\ge 0}$ is called a **multiset** on $A$. Thus the set of all multisets on $A$ is $\mathbb{Z}_{\ge 0}^{A}$. For $a \in A$, the integer $m(a)$ is called the **multiplicity** of $a$ in $m$. By (K7), integers are real numbers, so $m$ is also a real-valued function on $A$, and the integer
$$
\sum_{a \in A} m(a)
$$
is called the **size** of $m$. That the size is an integer follows from (2) and (3) below. No symbol is introduced for the size (the bars $|\,\cdot\,|$ are used for numbers of elements and absolute values).

The following hold. Below, $A$ is a finite set.

1. (Relation to subsets) If $S \subseteq A$, then $c_S$ is a multiset on $A$ and its size is $|S|$. Conversely, if all values of a multiset $m$ on $A$ are $0$ or $1$, then $m = c_S$ for $S = m^{-1}(\{1\})$. Hence the function sending $S$ to $c_S$ is a bijection from $\mathscr{P}(A)$ to "the set of all multisets on $A$ whose values are all $0$ or $1$", and it sends subsets with $j$ elements to multisets of size $j$.
2. (Indexed form) If $k$ is an integer with $k \ge 0$, then a multiset on $\{1, \dots, k\}$ is a sequence $x_1, \dots, x_k$ of length $k$ of integers $\ge 0$, and its size is the same number as the sum $\sum_{i=1}^{k} x_i$ in $(\mathbb{Z}, +)$.
3. (Transport by a bijection) If $B$ is a set and $\varphi : B \to A$ is a bijection, then the function sending a multiset $m$ on $A$ to $m \circ \varphi$ is a bijection from the set of all multisets on $A$ to the set of all multisets on $B$, and the size of $m \circ \varphi$ equals the size of $m$. In particular, the size of every multiset on $A$ is an integer $\ge 0$.
:::

## 직관

장바구니에 사과 둘과 배 하나를 담았다면, 무엇을 담았는지는 "과일마다 몇 개인가"로 다 적힙니다. 담은 순서는 상관없고, 같은 과일을 여러 번 담을 수 있습니다. 과일의 종류 전체가 $A$, 과일마다 담은 개수가 중복 횟수 $m(a)$, 장바구니에 든 과일의 총수가 크기입니다. 집합은 원소를 한 번 넣거나 넣지 않는 것뿐이므로, 중복 횟수가 $0$이나 $1$뿐인 중복집합이 바로 부분집합입니다((1)).

교재는 중복집합을 $\{a, a, c\}$처럼 중괄호 안에 원소를 되풀이해 적지만, 이 사이트의 집합론에서 $\{a, a, c\}$는 집합 $\{a, c\}$와 같습니다. 그래서 되풀이하는 횟수 자체를 함수로 기록합니다. 원소에 번호를 붙여 두면 중복집합은 그냥 $0$ 이상인 정수의 열이 되고((2)), 번호를 붙이는 방법을 바꿔도 크기는 그대로입니다((3)).

## 성질의 증명

:::proof
**(1)** $c_S$의 값은 $0$이나 $1$이므로 $c_S \in \mathbb{Z}_{\ge 0}^{A}$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)로 $A$를 $S$와 $A - S$로 나누면 크기는 $\sum_{a \in S} 1 + \sum_{a \in A - S} 0$이고, 같은 항목의 (4)의 (iv)에 의해 이것은 $|S| \cdot 1 + |A - S| \cdot 0 = |S|$이다. 값이 모두 $0$이나 $1$인 $m$은 $\{0, 1\}^A$의 원소이므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)에 의해 $m = c_{m^{-1}(\{1\})}$이고, 같은 (i)에 의해 $S$에 $c_S$를 대응시키는 함수는 $\mathscr{P}(A)$에서 $\{0, 1\}^A$로의 전단사이다.

**(2)** $\{1, \dots, k\}$에서 $\mathbb{Z}_{\ge 0}$으로의 함수는 정의에 의해 $\mathbb{Z}_{\ge 0}$의 원소의 길이 $k$인 열이다. 크기가 $(\mathbb{Z}, +)$에서의 합과 같다는 것은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)를 $r = 1$, $s = k$에 쓴 것이다.

**(3)** $m \circ \varphi$는 $B$에서 $\mathbb{Z}_{\ge 0}$으로의 함수이다. $\psi = \varphi^{-1}$로 두면 $(m \circ \varphi) \circ \psi = m$이고 $(u \circ \psi) \circ \varphi = u$($u$는 $B$ 위의 중복집합)이므로 $m$에 $m \circ \varphi$를 대응시키는 함수는 전단사이다. 크기가 같다는 것은 유한집합 위의 합의 (3)이다. $A$가 원소를 $k$개 가지면 전단사 $\{1, \dots, k\} \to A$가 있으므로, 크기는 (2)의 $(\mathbb{Z}, +)$에서의 합과 같은 정수이고, 유한집합 위의 합의 (4)의 (ii)에 의해 $0$ 이상이다. $\blacksquare$
:::

## 예시와 반례

:::example[세 글자 위의 중복집합]
$A = \{a, b, c\}$ 위에서 $m(a) = 2$, $m(b) = 0$, $m(c) = 1$인 중복집합은 교재의 표기로 $\{a, a, c\}$에 해당하고, 크기는 $2 + 0 + 1 = 3$입니다. 번호 $1, 2, 3$을 차례로 $a, b, c$에 붙이면 (2)와 (3)에 의해 이 중복집합은 열 $2, 0, 1$로 적힙니다.
:::

:::example[부분집합을 중복집합으로 보기]
$A = \{a, b, c\}$의 부분집합 $\{a, c\}$에 대응하는 중복집합은 $c_{\{a, c\}}$, 곧 $a$와 $c$의 중복 횟수가 $1$이고 $b$의 중복 횟수가 $0$인 것이며, 크기는 $2 = |\{a, c\}|$입니다.
:::

:::counterexample[되풀이해 적은 집합과 중복집합]
집합으로서 $\{a, a, c\} = \{a, c\}$입니다. 두 집합은 같은 원소를 가지기 때문입니다. 그러나 $A = \{a, b, c\}$ 위의 중복집합으로는 $a$의 중복 횟수가 $2$인 것과 $1$인 것이 서로 다른 함수이고, 크기도 $3$과 $2$로 다릅니다. 중괄호로 되풀이해 적는 표기를 집합으로 읽으면 중복 횟수의 정보가 사라집니다.
:::

## 확인 질문

:::check[$\{1, 2, 3, 4\}$ 위에서 $i$의 중복 횟수가 $i$인 중복집합의 크기는?]
(2)에 의해 $1 + 2 + 3 + 4 = 10$입니다.
:::

:::check[$A$가 원소를 $4$개 가질 때, 값이 모두 $0$이나 $1$이고 크기가 $2$인 $A$ 위의 중복집합은 몇 개인가?]
$6$개입니다. (1)의 전단사는 원소가 $2$개인 부분집합을 크기가 $2$인 중복집합으로 보내고, 크기가 $2$인 그런 중복집합 $c_S$는 $|S| = 2$인 $S$에서만 옵니다. 따라서 그 개수는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(4, 2) = 6$입니다.
:::
