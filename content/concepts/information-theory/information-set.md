---
title: 정보 자리
title_en: Information Set
aliases: [선형 부호의 정보 자리, 순증가 함수로 번호 매기기, information set, information positions]
kind: definition
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 차원 k 인 선형 부호 C 에서 원소가 k 개인 자리의 집합 J 가 정보 자리라는 것은 J 의 자리에 어떤 값을 주든 그 값을 갖는 부호어가 정확히 하나라는 것이다. 이것은 J 의 자리에서 모두 0 인 부호어가 0 뿐이라는 것과 같다. 자리의 부분집합에 순증가 함수로 번호를 매길 수 있다는 것도 이 항목에서 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, subset-of-finite-set, image-of-finite-set, mathematical-induction, number-of-functions, field, vector-space-over-a-field, basis-over-a-field, block-code-and-minimum-distance, linear-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices, Theorem 8.25 와 그 뒤 문단(information bits, check bits), p.103; 같은 절 Theorem 8.34 뒤 문단(n − m information positions), p.106; Example 8.23, p.101–102; 8.6절 Exercises 22, 23, 26(b)(c), p.112; 22.2절 Polynomial Codes 의 Theorem 22.21 의 증명, p.286"
    checked: original
    note: "출처는 ℤ₂ 위의 canonical parity-check matrix H = (A | I_m) 의 null space 에서 '처음 n − m 비트는 임의이고 마지막 m 비트는 Hx = 0 으로 정해진다'(Theorem 8.25, 증명은 연습으로 남긴다)고 하고, 그래서 처음 n − m 비트를 information bits, 마지막 m 비트를 check bits 라 부른다. Theorem 8.34 뒤 문단은 같은 자리를 'n − m information positions in each codeword' 라 하고, Exercises 22, 23, 26(c) 는 information positions 와 check positions 의 개수를 묻는다. Exercise 26(c) 는 i 번째 열이 i 를 이진수로 쓴 것인 해밍 부호의 검사 행렬(표준형이 아니다)에서 check positions 와 information positions 가 어디인지 묻는다. 이 항목은 자리의 집합 J 가 '그 자리의 값마다 부호어가 정확히 하나' 라는 조건을 만족하는 것을 정보 자리라 정의하고, 표준형이 아닌 선형 부호에도 쓴다. 검색어 'information set', 'information position', 'information bit' 로 찾은 출처의 쓰임은 Exercise 26(c) 말고는 표준형의 앞쪽 비트이고, 'information set' 은 출처에서 0건이다. 출처 Example 8.23 은 x₁, x₂, x₃ 이 임의이고 x₄, x₅, x₆ 이 그것들로 정해지는 이진 선형 부호를 다룬다. (1)의 순증가 함수로 번호 매기기는 집합에 관한 사실로, 출처는 22.2절 Polynomial Codes 의 Theorem 22.21 의 증명(p.286)에서 다항식의 0 이 아닌 계수가 놓인 자리를 i₀, i₁, …, i_{s−1} 로 늘어놓아 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 부호어는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이다. $F^n$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것으로 $\{1, \dots, n\}$에서 $F$로의 함수 전체의 집합이고, $x \in F^n$의 $i$번째 좌표를 $x_i$로 쓴다. 함수의 제한 $f|_X$는 [[adding-or-removing-an-element]]의 것이고, 집합 $X$에서 $F$로의 함수 전체의 집합 $F^X$는 [[number-of-functions|함수의 개수]]의 것이다. "원소를 $w$개 갖는다", $\{1, \dots, w\}$는 [[finite-set]]의 것, 원소의 개수 $|J|$는 [[number-of-elements-is-unique]]의 것이고, 순증가 함수는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이다($w = 0$이면 빈 함수이고 순증가이다).

**정보 자리.** $F$가 유한체, $n$이 자연수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 그 차원이 $k$라 하자. $x \in F^n$이고 $J \subseteq \{1, \dots, n\}$이면 $x|_J$는 $J$에서 $F$로의 함수, 곧 $F^J$의 원소이다. $J \subseteq \{1, \dots, n\}$이 원소를 $k$개 갖고, 모든 $f \in F^J$에 대하여 $c|_J = f$인 $c \in C$가 정확히 하나 있을 때, $J$를 $C$의 **정보 자리**(information set)라 한다.

다음이 성립한다. 아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수, $C$는 $F$ 위의 길이 $n$인 선형 부호이고 $k$는 그 차원이다.

1. (순증가 함수로 번호 매기기) $N$과 $w$가 $0$ 이상인 정수라 하자.
   - (i) $J \subseteq \{1, \dots, N\}$이 원소를 $w$개 가지면, 순증가인 함수 $s : \{1, \dots, w\} \to \{1, \dots, N\}$가 있어 $J = \{s(1), \dots, s(w)\}$이다. 곧 $s$의 값 전체의 집합이 $J$이다.
   - (ii) 거꾸로 $s : \{1, \dots, w\} \to \{1, \dots, N\}$가 순증가이면 $s$는 단사이고, 값 전체의 집합 $\{s(1), \dots, s(w)\}$는 원소를 $w$개 가지며, $w \le N$이다. 또 공역을 이 집합으로 둔 $s$는 전단사이다.
2. (판정) $J \subseteq \{1, \dots, n\}$이 원소를 $k$개 갖는다고 하자. 다음 셋은 서로 같다.
   - (가) $J$는 $C$의 정보 자리이다.
   - (나) $c, c' \in C$이고 $c|_J = c'|_J$이면, 곧 모든 $i \in J$에서 $c_i = c'_i$이면 $c = c'$이다.
   - (다) $c \in C$이고 모든 $i \in J$에서 $c_i = 0$이면 $c = 0$이다.
3. (좌표 $k$개로 보기) $k \ge 1$이고 $s : \{1, \dots, k\} \to \{1, \dots, n\}$가 순증가이며 $J = \{s(1), \dots, s(k)\}$라 하자. 다음 셋은 서로 같다.
   - (가) $J$는 $C$의 정보 자리이다.
   - (나) 모든 $u \in F^k$에 대하여, 모든 $i \in \{1, \dots, k\}$에서 $c_{s(i)} = u_i$인 $c \in C$가 정확히 하나 있다.
   - (다) $c \in C$이고 모든 $i \in \{1, \dots, k\}$에서 $c_{s(i)} = 0$이면 $c = 0$이다.
4. (차원이 $0$이거나 $n$인 경우)
   - (i) $k = 0$이면, 곧 $C = \{0\}$이면, $C$의 정보 자리는 $\emptyset$ 하나뿐이다.
   - (ii) $k = n$이면, 곧 $C = F^n$이면, $C$의 정보 자리는 $\{1, \dots, n\}$ 하나뿐이다.
:::

:::english
**Information set.** Let $F$ be a finite field, $n$ a natural number and $C$ a linear code of length $n$ and dimension $k$ over $F$. For $x \in F^n$ and $J \subseteq \{1, \dots, n\}$, the restriction $x|_J$ lies in $F^J$. A set $J \subseteq \{1, \dots, n\}$ with $k$ elements is an **information set** of $C$ if for every $f \in F^J$ there is exactly one $c \in C$ with $c|_J = f$.

1. (Numbering by an increasing map) (i) If $J \subseteq \{1, \dots, N\}$ has $w$ elements, there is a strictly increasing $s : \{1, \dots, w\} \to \{1, \dots, N\}$ whose set of values is $J$. (ii) Conversely, a strictly increasing $s : \{1, \dots, w\} \to \{1, \dots, N\}$ is injective, its set of values has $w$ elements, $w \le N$, and $s$ is a bijection onto that set.
2. (Criterion) For $J$ with $k$ elements, the following are equivalent: (a) $J$ is an information set; (b) codewords agreeing on $J$ are equal; (c) the only codeword vanishing on $J$ is $0$.
3. (Using $k$ coordinates) If $k \ge 1$, $s$ is strictly increasing and $J = \{s(1), \dots, s(k)\}$, the following are equivalent: (a) $J$ is an information set; (b) for every $u \in F^k$ there is exactly one $c \in C$ with $c_{s(i)} = u_i$ for all $i$; (c) if $c \in C$ and $c_{s(i)} = 0$ for all $i$, then $c = 0$.
4. (Dimension $0$ or $n$) The only information set of $\{0\}$ is $\emptyset$, and the only information set of $F^n$ is $\{1, \dots, n\}$.
:::

## 직관

차원이 $k$인 선형 부호에는 부호어가 $q^k$개 있고, 자리 $k$개에 값을 주는 방법도 $q^k$가지입니다. 정보 자리는 이 둘이 딱 맞물리는 자리의 집합입니다. 그 자리에 보내고 싶은 내용을 아무렇게나 적으면 나머지 자리의 값이 하나로 정해져 부호어가 완성됩니다. 그래서 정보 자리의 값이 "정보"이고, 나머지 자리의 값은 그 정보를 지키려고 덧붙인 검사 값입니다.

부호어의 개수와 값을 주는 방법의 개수가 같으므로, "어떤 값이든 맞는 부호어가 있다"는 쪽은 따로 보일 필요가 없습니다. "같은 값을 갖는 부호어가 둘은 아니다"만 보이면 개수의 셈이 나머지를 줍니다((2)). 선형 부호에서는 두 부호어의 차가 부호어이므로, 이것은 다시 "그 자리에서 모두 $0$인 부호어는 $0$뿐"과 같습니다.

$J$를 집합으로 두면 자리에 순서가 없습니다. 행렬과 함께 쓰려면 $J$의 원소에 작은 것부터 $1, 2, \dots$의 번호를 붙여 $F^k$의 원소로 다루는 것이 편하고, (1)은 그런 번호가 늘 있다는 것입니다. (3)은 번호를 붙인 뒤의 판정입니다.

## 증명

:::idea
(1)은 $N$에 대한 귀납법이다. (2)는 부호어의 차와, 크기가 $q^k$로 같은 두 유한집합 사이의 단사가 전단사라는 것이다. (3)은 $J$의 원소와 번호 $1, \dots, k$가 $s$로 짝지어진다는 것이다.
:::

:::hint
(1)의 (i)에서 $N + 1 \in J$이면, $J - \{N + 1\}$에 번호를 매긴 함수 뒤에 마지막 값 $N + 1$을 붙여 보세요.
:::

:::proof
**(1)의 (i)의 증명.** $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로, "$J \subseteq \{1, \dots, N\}$이 원소를 $w$개 가지면 순증가이고 값 전체의 집합이 $J$인 $s : \{1, \dots, w\} \to \{1, \dots, N\}$가 있다"를 모든 $w$에 대하여 보인다.

$N = 0$이면 [[finite-set]]의 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이므로 $J = \emptyset$이고, (F2)와 [[number-of-elements-is-unique]]에 의해 $w = 0$이다. 빈 함수 $s : \emptyset \to \emptyset$는 순증가이고 값 전체의 집합은 $\emptyset = J$이다.

$N$에서 성립한다고 하고 $J \subseteq \{1, \dots, N + 1\}$이 원소를 $w$개 갖는다고 하자. (F1)에 의해 $\{1, \dots, N + 1\} = \{1, \dots, N\} \cup \{N + 1\}$이다.

$N + 1 \notin J$이면 $J \subseteq \{1, \dots, N\}$이고, 귀납 가정이 주는 $s : \{1, \dots, w\} \to \{1, \dots, N\}$를 공역을 $\{1, \dots, N + 1\}$로 넓혀 보면 된다.

$N + 1 \in J$이면 $J \ne \emptyset$이므로 (F2)에 의해 $w \ge 1$이고, [[adding-or-removing-an-element]]의 (b)에 의해 $J' = J - \{N + 1\}$은 원소를 $w - 1$개 가지며 $J' \subseteq \{1, \dots, N\}$이다. 귀납 가정이 주는 순증가 함수 $s' : \{1, \dots, w - 1\} \to \{1, \dots, N\}$의 값 전체의 집합은 $J'$이다. $i \le w - 1$이면 $s(i) = s'(i)$, $s(w) = N + 1$로 $s : \{1, \dots, w\} \to \{1, \dots, N + 1\}$를 정한다((F1)에 의해 $\{1, \dots, w\} = \{1, \dots, w - 1\} \cup \{w\}$이고 $w \notin \{1, \dots, w - 1\}$이다). $i < j \le w$이면, $j \le w - 1$일 때 $s(i) = s'(i) < s'(j) = s(j)$이고, $j = w$일 때 $s(i) = s'(i) \le N < N + 1 = s(w)$이다. 따라서 $s$는 순증가이고, 값 전체의 집합은 $J' \cup \{N + 1\} = J$이다.

**(1)의 (ii)의 증명.** $i \ne j$이면 $i < j$이거나 $j < i$이므로 $s(i) < s(j)$이거나 $s(j) < s(i)$이고, 어느 쪽이든 $s(i) \ne s(j)$이다. 따라서 $s$는 단사이다. 값 전체의 집합을 $S$라 하면 공역을 $S$로 둔 $s$는 단사이고 전사이므로 [[injective-surjective-bijective|전단사]]이다. (F2)에 의해 $\{1, \dots, w\}$는 원소를 $w$개 가지므로 (F4)에 의해 $S$도 원소를 $w$개 갖는다. $S \subseteq \{1, \dots, N\}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $w \le N$이다.

**(2)의 증명.** (가)이면 (나)이다: $c|_J = c'|_J = f$이면 $c|_J = f$인 부호어가 하나뿐이므로 $c = c'$이다.

(나)이면 (다)이다: $c \in C$이고 모든 $i \in J$에서 $c_i = 0$이면, [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $0 \in C$이고 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 $0$의 모든 좌표는 $0$이므로 $c|_J = 0|_J$이다. (나)에 의해 $c = 0$이다.

(다)이면 (나)이다: $c, c' \in C$이고 $c|_J = c'|_J$이면 선형 부호의 (1)의 (i)에 의해 $c - c' \in C$이고, 체 위의 벡터공간의 (3)의 (i)에 의해 그 $i$번째 좌표는 $c_i - c'_i$이므로 모든 $i \in J$에서 $0$이다. (다)에 의해 $c - c' = 0$, 곧 $c = c'$이다.

(나)이면 (가)이다: $c \in C$를 $c|_J$로 보내는 함수를 $\rho : C \to F^J$라 하자. (나)는 $\rho$가 단사라는 것이다. 선형 부호의 (1)의 (iii)에 의해 $C$는 원소를 $q^k$개 갖는 유한집합이고, [[number-of-functions|함수의 개수]]의 (3)에 의해 $F^J$는 원소를 $q^k$개 갖는 유한집합이다. [[image-of-finite-set|유한집합의 상]]의 2에 의해 $\rho(C)$는 원소를 $q^k$개 갖고, $\rho(C) \subseteq F^J$이므로 유한집합의 부분집합의 2에 의해 $\rho(C) = F^J$이다. 따라서 모든 $f \in F^J$에 대하여 $c|_J = f$인 $c \in C$가 있고, $\rho$가 단사이므로 그런 $c$는 하나뿐이다. $J$는 원소를 $k$개 가지므로 $J$는 정보 자리이다.

**(3)의 증명.** (1)의 (ii)에 의해 $J$는 원소를 $k$개 갖고, 공역을 $J$로 둔 $s$는 전단사이다. 따라서 $J$의 모든 원소는 어떤 $i$에 대하여 $s(i)$이다.

(가)와 (다)가 같다는 것: "모든 $i \in \{1, \dots, k\}$에서 $c_{s(i)} = 0$"은 "모든 $j \in J$에서 $c_j = 0$"과 같으므로, (3)의 (다)는 (2)의 (다)와 같고 (2)에 의해 (가)와 같다.

(가)이면 (나)이다: $u \in F^k$라 하자. [[finite-set]]의 (F3)에 의해 $s$의 역함수 $s^{-1} : J \to \{1, \dots, k\}$가 있고, $f = u \circ s^{-1}$은 $F^J$의 원소로서 모든 $i$에서 $f(s(i)) = u_i$이다. $c \in C$에 대하여 "$c|_J = f$"는 "모든 $j \in J$에서 $c_j = f(j)$"이고, $j = s(i)$로 쓰면 "모든 $i$에서 $c_{s(i)} = u_i$"와 같다. (가)에 의해 $c|_J = f$인 $c$가 정확히 하나 있으므로 (나)가 성립한다.

(나)이면 (다)이다: $u = 0$에 (나)를 쓰면 모든 $i$에서 $c_{s(i)} = 0$인 부호어는 하나뿐이고, $0 \in C$가 그런 부호어이므로 그것은 $0$이다.

**(4)의 증명.** (i) 선형 부호의 (1)의 (ii)에 의해 $C = \{0\}$이다. (F2)에 의해 원소를 $0$개 갖는 집합은 $\emptyset$뿐이므로 정보 자리가 될 수 있는 것은 $\emptyset$뿐이다. 함수의 개수의 (1)에 의해 $F^{\emptyset} = \{\emptyset\}$이고 $0|_{\emptyset} = \emptyset$이므로, $f = \emptyset$에 대하여 $c|_{\emptyset} = f$인 $c \in C$는 $0$ 하나뿐이다. 따라서 $\emptyset$은 정보 자리이다.

(ii) 선형 부호의 (1)의 (ii)에 의해 $C = F^n$이다. $J \subseteq \{1, \dots, n\}$이 원소를 $n$개 가지면 유한집합의 부분집합의 2에 의해 $J = \{1, \dots, n\}$이다. $c \in F^n$의 모든 좌표가 $0$이면 체 위의 벡터공간의 (3)의 (i)에 의해 $c = 0$이므로, (2)의 (다)에 의해 $\{1, \dots, n\}$은 정보 자리이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 셋인 체 위의 길이 3인 반복 부호]
$F = \mathbb{Z}_3$에서 $C = \{000, 111, 222\}$는 차원이 $1$인 선형 부호입니다. 어느 한 자리 $i$를 보아도 그 자리의 값이 $0$, $1$, $2$인 부호어가 하나씩 있으므로 $\{1\}$, $\{2\}$, $\{3\}$이 모두 정보 자리입니다. 정보 자리는 하나로 정해지지 않습니다.
:::

:::example[앞의 두 자리가 정보 자리가 아닌 이진 선형 부호]
$F = \mathbb{Z}_2$에서 $C = \{0000, 1100, 0011, 1111\}$은 차원이 $2$인 선형 부호입니다. $0011$은 $0$이 아니지만 첫째와 둘째 자리가 모두 $0$이므로, (2)에 의해 $\{1, 2\}$는 정보 자리가 아닙니다. 실제로 앞의 두 자리가 $00$인 부호어는 $0000$과 $0011$ 둘이고, $10$인 부호어는 없습니다. 한편 $\{1, 3\}$에서 모두 $0$인 부호어는 $0000$뿐이므로 $\{1, 3\}$은 정보 자리입니다. 원소가 둘인 부분집합 여섯 개 가운데 $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$가 정보 자리입니다.
:::

:::counterexample[개수는 맞지만 정보 자리가 아닌 자리]
원소가 $k$개라는 조건만으로는 정보 자리가 되지 않습니다. 바로 앞 예시의 $\{1, 2\}$와 $\{3, 4\}$가 그렇습니다. 거꾸로 원소가 $k$개가 아니면 (2)의 (다)를 만족해도 정보 자리라 하지 않습니다. 같은 부호에서 $\{1, 2, 3\}$은 그 자리에서 모두 $0$인 부호어가 $0000$뿐이지만, 세 자리의 값 $8$가지 가운데 부호어로 나타나는 것은 $4$가지뿐입니다.
:::

## 확인 질문

:::check[차원이 $k$인 선형 부호에서 원소가 $k$개인 자리의 집합이 정보 자리인지 알아보려면 무엇을 확인하면 되는가?]
(2)에 의해, 그 자리에서 모두 $0$인 부호어가 $0$뿐인지만 확인하면 됩니다. 그런 부호어가 있는 경우를 찾는 것은 그 자리의 좌표가 모두 $0$이라는 연립방정식을 푸는 일입니다.
:::

:::check[$F^n$ 자신과 $\{0\}$의 정보 자리는 무엇인가?]
(4)에 의해 $F^n$의 정보 자리는 $\{1, \dots, n\}$ 하나이고, $\{0\}$의 정보 자리는 $\emptyset$ 하나입니다.
:::
