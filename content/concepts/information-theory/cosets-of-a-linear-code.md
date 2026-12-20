---
title: 선형 부호의 잉여류
title_en: Cosets of a linear code
aliases: [부호의 잉여류, 해밍 무게가 가장 작은 원소, 잉여류의 해밍 무게가 가장 작은 원소, coset of a linear code, coset leader]
kind: definition
field: information-theory
msc: ["94B05", "20K27"]
level: undergrad
summary: 선형 부호 C 는 덧셈군 Fⁿ 의 부분군이므로 잉여류 x + C 로 Fⁿ 이 나뉜다. 잉여류마다 원소가 q^k 개이고 잉여류는 q^(n−k) 개이며, 검사 행렬이 있으면 같은 잉여류에 있는 것은 정확히 증후가 같은 것이고 잉여류와 증후의 값이 하나씩 짝지어진다. 잉여류마다 해밍 무게가 가장 작은 원소가 하나 이상 있으며 여럿일 수 있다.
requires: [set, subset, function, injective-surjective-bijective, partition, finite-set, number-of-elements-is-unique, well-ordering-principle, prime-power-divisors, group, subgroup, subgroup-criteria, number-groups, left-coset, lagrange-theorem, field, integers-modulo-n, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, number-of-elements-of-finite-vector-space, block-code-and-minimum-distance, hamming-weight, linear-code, parity-check-matrix, block-code-examples, syndrome]
sources:
  - ref: judson-abstract-algebra
    loc: "8.4절 Efficient Decoding 의 Coset Decoding 소절, Example 8.39, Table 8.40, Example 8.41 앞의 coset leader 정의, Proposition 8.43, p.107–108; 8.6절 Exercises 14, 15, p.111; 6장 Theorem 6.10, p.76"
    checked: original
    note: "출처는 'A linear code C is a subgroup of Z₂ⁿ' 라는 데서 잉여류 x + C 를 쓰고, 'Suppose that C is an (n, m)-linear code' 라 둔 뒤 'By Lagrange's Theorem (Theorem 6.10), there are 2^{n−m} distinct cosets of C in Z₂ⁿ' 라고 적는다(그 장에서 (n, m) 은 길이와 정보 비트의 수이다). 이 항목의 (3)은 이것을 원소가 q 개인 체로 넓혀 [Fⁿ : C] = q^{n−k} 로 진술한다. 출처는 잉여류 안에서 해밍 무게가 가장 작은 n-tuple 을 'coset leader' 라 부르고('An n-tuple of least weight in a coset is called a coset leader'), Table 8.40 에서는 무게가 2 인 원소가 둘인 잉여류 (10100) + C 와 (00110) + C 에서 그 가운데 하나를 골라 적는다. 이 항목은 하나를 고르는 대신 그런 원소 전체를 말하는 이름 'D 의 해밍 무게가 가장 작은 원소' 를 두고, 여럿일 수 있음을 (5)에 적는다. 출처의 Proposition 8.43 은 x 와 y 가 같은 잉여류에 있는 것이 정확히 Hx = Hy 일 때라고 진술하는데, 이 항목의 (4)의 (i)이다. (4)의 (iii)의 잉여류와 증후의 짝짓기는 출처가 Table 8.42 앞에서 'we can associate a syndrome with each coset' 라고 적고, Example 8.44 뒤 문단이 'A decoding table requires a list of cosets and syndromes, one for each of the 2^{n−k} cosets of C' 라고 하며 (32, 24)-block code 의 잉여류가 2⁸ = 256 개라고 셀 때 쓰는 사실이다. Example 8.39 는 부호어가 넷인 선형 부호를 '(5, 3)-linear code' 라 부르지만 부호어 00000, 01101, 10011, 11110 은 넷이고 잉여류는 2^{5−2} = 8 개라고 적는다. Exercise 14 는 {000, 111} 의 잉여류를 모두 적으라고 하며 'there is no need to specify right or left cosets' 라고 덧붙이는데, 이것이 (1)에서 왼쪽과 오른쪽 잉여류가 같다는 것이고, 예시 '반복 부호의 잉여류' 는 이 연습문제가 묻는 잉여류를 적은 것이다. Exercise 15 는 잉여류와 복호표를 만들라고 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, $q = |F|$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것, 검사 행렬은 [[parity-check-matrix|검사 행렬]]의 것, 증후는 [[syndrome|증후]]의 것이다. 부분군, 잉여류 $a + H$, 잉여류 전체의 집합 $G/H$, 지표 $[G : H]$는 [[subgroup|부분군]], [[left-coset|잉여류]], [[lagrange-theorem|라그랑주 정리]]의 것이다.

$F$가 유한체, $q = |F|$, $n$이 자연수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원이 $k$라 하자. $F^n$은 [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (i)에 의해 덧셈으로 아벨군이고 덧셈 표기로 쓴다.

1. (부분군과 잉여류) $C$는 군 $(F^n, +)$의 부분군이다. 따라서 $x \in F^n$마다 잉여류
   $$x + C = \{x + c : c \in C\}$$
   가 있다. 이것을 $x$를 대표로 하는 $C$의 **잉여류**(coset)라 하고, $C$의 잉여류 전체의 집합을 $F^n/C$로 쓴다. $F^n$이 아벨군이므로 왼쪽 잉여류와 오른쪽 잉여류는 같다.
2. (같을 조건과 분할) $x, y \in F^n$이면 다음 셋은 서로 같다: $x + C = y + C$이다; $y \in x + C$이다; $y - x \in C$이다. 또 $x \in x + C$이고, $F^n/C$는 $F^n$의 분할이다. 따라서 모든 $x \in F^n$은 $F^n/C$의 원소 가운데 정확히 하나, 곧 $x + C$에 속한다.
3. (개수) $D \in F^n/C$이면 $D$는 유한집합이고 $|D| = q^k$이다. $F^n/C$는 유한집합이고 $[F^n : C] = |F^n/C| = q^{n-k}$이다.
4. (증후로 가르기) $k < n$이고 $H \in M_{(n-k) \times n}(F)$가 $C$의 검사 행렬이라 하자.
   - (i) $x, y \in F^n$이면 $x$와 $y$가 같은 잉여류에 속하는 것, 곧 $x + C = y + C$인 것은 정확히 $Hx = Hy$일 때이다.
   - (ii) $s \in F^{n-k}$이고 $x_0 \in F^n$이 $Hx_0 = s$를 만족하면 $\{x \in F^n : Hx = s\} = x_0 + C$이다. 특히 모든 $s \in F^{n-k}$에서 $\{x \in F^n : Hx = s\}$는 $F^n/C$의 원소이다.
   - (iii) $D \in F^n/C$이면 $D = \{x \in F^n : Hx = s\}$인 $s \in F^{n-k}$가 정확히 하나 있고, 그 $s$는 $D$의 모든 원소의 증후이다. $D$에 이 $s$를 대응시키는 함수 $F^n/C \to F^{n-k}$는 전단사이다.
5. (해밍 무게가 가장 작은 원소) $D \in F^n/C$라 하자. $z \in D$가 **$D$의 해밍 무게가 가장 작은 원소**인 것은 정확히 모든 $x \in D$에서 $\operatorname{wt}(z) \le \operatorname{wt}(x)$일 때이다. $D$의 해밍 무게가 가장 작은 원소는 하나 이상 있고, 그런 원소가 둘 이상일 수 있다. $z$와 $z'$이 모두 $D$의 해밍 무게가 가장 작은 원소이면 $\operatorname{wt}(z) = \operatorname{wt}(z')$이다.
6. ($C$ 자신) $C = 0 + C$는 $F^n/C$의 원소이고, $C$의 해밍 무게가 가장 작은 원소는 $0$ 하나뿐이다.
7. (두 극단) $k = 0$이면 $F^n/C = \{\{x\} : x \in F^n\}$이고, 각 $\{x\}$의 해밍 무게가 가장 작은 원소는 $x$이다. $k = n$이면 $F^n/C = \{F^n\}$이다.
:::

:::english
Finite fields, block codes and $q = |F|$ are as in the entry on block codes and minimum distance; linear codes, Hamming weight, parity-check matrices and syndromes are as in their entries; subgroups, cosets $a + H$, the set $G/H$ and the index $[G : H]$ are as in the entries on subgroups, cosets and Lagrange's theorem.

Let $F$ be a finite field, $q = |F|$, $n$ a natural number, and $C$ a linear code of length $n$ over $F$ of dimension $k$. The set $F^n$ is an abelian group under addition, written additively.

1. (Subgroup and cosets) $C$ is a subgroup of $(F^n, +)$. Hence for each $x \in F^n$ there is the coset $x + C = \{x + c : c \in C\}$, called the **coset** of $C$ with representative $x$; the set of all cosets is written $F^n/C$. Since $F^n$ is abelian, left and right cosets coincide.
2. (Equality and partition) For $x, y \in F^n$ the following are equivalent: $x + C = y + C$; $y \in x + C$; $y - x \in C$. Also $x \in x + C$, and $F^n/C$ is a partition of $F^n$; so each $x$ lies in exactly one element of $F^n/C$, namely $x + C$.
3. (Counting) Each $D \in F^n/C$ is finite with $|D| = q^k$. The set $F^n/C$ is finite and $[F^n : C] = |F^n/C| = q^{n-k}$.
4. (Sorting by syndromes) Let $k < n$ and let $H \in M_{(n-k) \times n}(F)$ be a parity-check matrix of $C$.
   - (i) For $x, y \in F^n$, $x + C = y + C$ exactly when $Hx = Hy$.
   - (ii) If $s \in F^{n-k}$ and $Hx_0 = s$, then $\{x \in F^n : Hx = s\} = x_0 + C$. In particular $\{x : Hx = s\} \in F^n/C$ for every $s \in F^{n-k}$.
   - (iii) For $D \in F^n/C$ there is exactly one $s \in F^{n-k}$ with $D = \{x : Hx = s\}$, and $s$ is the syndrome of every element of $D$. The function $F^n/C \to F^{n-k}$ sending $D$ to this $s$ is a bijection.
5. (Elements of least Hamming weight) Let $D \in F^n/C$. An element $z \in D$ is an **element of least Hamming weight of $D$** exactly when $\operatorname{wt}(z) \le \operatorname{wt}(x)$ for all $x \in D$. Every $D$ has at least one such element, and it may have two or more. If $z$ and $z'$ are both such elements, then $\operatorname{wt}(z) = \operatorname{wt}(z')$.
6. ($C$ itself) $C = 0 + C$ belongs to $F^n/C$, and $0$ is its only element of least Hamming weight.
7. (The two extremes) If $k = 0$, then $F^n/C = \{\{x\} : x \in F^n\}$ and the element of least Hamming weight of $\{x\}$ is $x$. If $k = n$, then $F^n/C = \{F^n\}$.
:::

## 직관

선형 부호 $C$를 $F^n$ 안에서 평행이동하면 $x + C$들이 생기고, 이것들이 $F^n$을 겹치지 않게 덮습니다. 받은 단어 $r$이 들어 있는 잉여류 $r + C$는 "$r$에서 부호어를 빼서 얻을 수 있는 단어 전체", 곧 $r$을 받았을 때 오류로 가능한 것 전체입니다($r = c + z$이면 $z = r - c$). 그래서 잉여류는 뒤의 복호에서 "가능한 오류의 모임" 구실을 합니다.

(4)는 이 모임을 증후로 알아볼 수 있다는 말입니다. 증후가 같은 단어끼리 한 잉여류를 이루고, 증후의 값 $q^{n-k}$개가 잉여류 $q^{n-k}$개와 하나씩 짝지어집니다. 그래서 잉여류 전체를 적어 두지 않고 증후만 계산해도 받은 단어가 어느 잉여류에 있는지 압니다.

오류는 적게 나는 것이 그럴듯하므로 잉여류에서 해밍 무게가 가장 작은 원소를 오류로 짐작하는 것이 자연스럽습니다. 다만 그런 원소가 하나라는 보장은 없습니다((5)). 하나로 정해지는 범위는 [[coset-leader-decoding|잉여류 복호]]가 다룹니다.

## 증명

:::idea
(1)–(3)은 부분군의 잉여류와 라그랑주 정리를 덧셈 표기로 읽은 것이다. (4)는 [[syndrome|증후]]의 (1), (3)이다. (5)의 존재는 해밍 무게가 $0$ 이상인 정수라는 것과 정렬 원리이다.
:::

:::proof
**(1)의 증명.** [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $0 \in C$이고, $x, y \in C$이면 $x + y \in C$이며, $x \in C$이면 $-x = 0 - x \in C$이다. 따라서 [[subgroup-criteria|부분군 판정법]]의 (3)에 의해 $C$는 $(F^n, +)$의 부분군이다. $F^n$은 덧셈 표기로 쓰는 아벨군이므로 [[left-coset|잉여류]]의 (8)에 의해 $x$를 대표로 하는 왼쪽 잉여류는 $x + C$이고, 같은 항목의 (7)에 의해 오른쪽 잉여류와 같다.

**(2)의 증명.** 잉여류의 (3)의 (i), (iii), (iv)를 덧셈 표기로 읽으면 $x + C = y + C$인 것과 $y \in x + C$인 것과 $-x + y \in C$인 것이 서로 같다. $F^n$은 아벨군이므로 $-x + y = y - x$이다. $x \in x + C$는 잉여류의 (2)이고, $F^n/C$가 분할이라는 것은 같은 항목의 (4)이다. $x$가 $D \in F^n/C$에 속하면, 분할의 원소 가운데 $x$를 품는 것은 하나뿐이고 $x \in x + C$이므로 $D = x + C$이다.

**(3)의 증명.** 선형 부호의 (1)의 (iii)에 의해 $C$는 유한집합이고 $|C| = q^k$이다. $D = x + C$이면 잉여류의 (6)에 의해 $D$는 유한집합이고 $|D| = |C| = q^k$이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)에 의해 $F^n$은 유한집합이고 $|F^n| = q^n$이므로 $(F^n, +)$는 유한군이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $F^n/C$는 유한집합이고, $[F^n : C]$는 정수 $x$에 대한 등식 $q^n = x \cdot q^k$를 만족하는 유일한 정수이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (ii)에 의해 $q^{n-k} \cdot q^k = q^n$이므로 $[F^n : C] = q^{n-k}$이다.

**(4)의 증명.** (i) [[syndrome|증후]]의 (3)에 의해 $Hx = Hy$인 것은 정확히 $y - x \in C$일 때이고(같은 항목에서 $x$와 $y$의 자리를 바꾸어 읽는다), (2)에 의해 정확히 $x + C = y + C$일 때이다.

(ii) $x \in F^n$이라 하자. $Hx = s = Hx_0$인 것은 (i)에 의해 정확히 $x_0 + C = x + C$일 때이고, (2)에 의해 정확히 $x \in x_0 + C$일 때이다. 따라서 두 집합은 같다. 증후의 (1)에 의해 모든 $s$에서 $Hx_0 = s$인 $x_0$이 있으므로 $\{x : Hx = s\} = x_0 + C \in F^n/C$이다.

(iii) $D = x_0 + C$라 하고 $s = Hx_0$이라 하자. (ii)에 의해 $D = \{x : Hx = s\}$이고, 따라서 $D$의 모든 원소의 증후는 $s$이다. $D = \{x : Hx = s'\}$이기도 하면 $x_0 \in D$이므로 $s' = Hx_0 = s$이다. 이것으로 $D$마다 그런 $s$가 정확히 하나 있어, $D$에 그 $s$를 대응시키는 함수가 정해진다. 서로 다른 $D$, $D'$이 같은 $s$를 가지면 $D = \{x : Hx = s\} = D'$이 되어 모순이므로 이 함수는 단사이고, (ii)에 의해 모든 $s$에서 $\{x : Hx = s\} \in F^n/C$이므로 전사이다.

**(5)의 증명.** $D \in F^n/C$는 (2)에 의해 $x \in D$를 품으므로 공집합이 아니다. 따라서 $W = \{\operatorname{wt}(x) : x \in D\}$는 $0$ 이상인 정수의 공집합이 아닌 집합이고([[hamming-weight|해밍 무게]]의 (2)), [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 원소 $w$를 가진다. $w \in W$이므로 $\operatorname{wt}(z) = w$인 $z \in D$가 있고, 모든 $x \in D$에서 $\operatorname{wt}(z) = w \le \operatorname{wt}(x)$이다. 그런 원소가 둘 이상일 수 있다는 것은 아래 반례 '해밍 무게가 가장 작은 원소가 둘인 잉여류'가 보인다. $z$와 $z'$이 모두 그런 원소이면 $\operatorname{wt}(z) \le \operatorname{wt}(z')$이고 $\operatorname{wt}(z') \le \operatorname{wt}(z)$이므로 둘은 같다.

**(6)의 증명.** $0 + C = C$이므로 $C \in F^n/C$이다. $0 \in C$이고 해밍 무게의 (2)에 의해 $\operatorname{wt}(0) = 0$이며, $x \ne 0$이면 $\operatorname{wt}(x) \ge 1 > 0$이다. 따라서 $0$은 $C$의 해밍 무게가 가장 작은 원소이고 다른 원소는 그렇지 않다.

**(7)의 증명.** $k = 0$이면 선형 부호의 (1)의 (ii)에 의해 $C = \{0\}$이고 $x + C = \{x\}$이다. 원소가 하나인 집합에서 그 원소가 해밍 무게가 가장 작은 원소인 것은 정의에서 바로 나온다. $k = n$이면 $C = F^n$이고, 모든 $x$에서 $x + F^n \subseteq F^n$이며 $y \in F^n$이면 $y = x + (y - x)$이므로 $x + F^n = F^n$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_2$의 원소 $[0], [1]$을 $0, 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[반복 부호의 잉여류]
$F = \mathbb{Z}_2$, $n = 3$이고 $C = \{000, 111\}$이라 합시다. 이것은 [[block-code-examples|블록 부호의 예]]의 (2)의 반복 부호이고 차원은 $1$입니다. (3)에 의해 잉여류는 $2^{3-1} = 4$개이고 각각 원소가 $2$개입니다.
$$
\begin{aligned}
000 + C &= \{000, 111\}, & 100 + C &= \{100, 011\},\\
010 + C &= \{010, 101\}, & 001 + C &= \{001, 110\}.
\end{aligned}
$$
여덟 단어가 한 번씩 나타나므로 분할입니다. 각 잉여류의 해밍 무게가 가장 작은 원소는 $000$, $100$, $010$, $001$ 하나씩입니다. 해밍 무게가 $1$ 이하인 단어 네 개가 서로 다른 잉여류에 하나씩 들어 있습니다.
:::

:::counterexample[해밍 무게가 가장 작은 원소가 둘인 잉여류]
같은 $\mathbb{Z}_2$에서 길이 $4$, 차원 $2$인 선형 부호 $C = \{0000, 1100, 0011, 1111\}$을 봅시다($1100$과 $0011$의 생성). 잉여류 $1000 + C = \{1000, 0100, 1011, 0111\}$에는 해밍 무게가 $1$인 원소가 $1000$과 $0100$ 둘 있습니다. 해밍 무게가 가장 작은 원소는 하나로 정해지지 않을 수 있습니다. 이 선형 부호의 최소 거리는 $2$여서 한 개의 오류도 정정하지 못하며, 실제로 $1000$을 받으면 $0000$과 $1100$이 똑같이 가깝습니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_3$, $n = 5$, $k = 2$이면 잉여류는 몇 개이고 각각 원소가 몇 개인가?]
(3)에 의해 잉여류는 $3^{5-2} = 27$개이고 각각 원소가 $3^2 = 9$개입니다. $27 \cdot 9 = 243 = 3^5$이 $F^5$의 원소 개수와 맞습니다.
:::

:::check[$x + C = y + C$이면 $x$와 $y$의 해밍 무게가 같은가?]
아닐 수 있습니다. 반복 부호의 예시에서 $100 + C = 011 + C$인데 $\operatorname{wt}(100) = 1$, $\operatorname{wt}(011) = 2$입니다. 같은 잉여류에서 같은 것은 증후입니다((4)의 (i)).
:::
