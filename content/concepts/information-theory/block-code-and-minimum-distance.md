---
title: 블록 부호와 최소 거리
title_en: Block Code and Minimum Distance
aliases: [블록 부호, 부호어, 이진 블록 부호, 최소 거리, 부호화 함수, block code, codeword, binary block code, minimum distance, encoding function]
kind: definition
field: information-theory
msc: ["94B05", "94B25"]
level: undergrad
summary: 원소가 q 개인 유한체 F 와 자연수 n 에서 길이 n 인 블록 부호는 Fⁿ 의 부분집합 C 이고, 그 원소를 부호어라 한다. C 가 원소를 둘 이상 가지면 서로 다른 두 부호어 사이의 해밍 거리 가운데 가장 작은 것을 최소 거리 d_min(C) 라 한다. C 의 원소가 qⁿ 개 이하라는 것, 최소 거리가 있고 1 이상 n 이하이며 어떤 두 부호어에서 실현된다는 것, 최소 거리를 부등식으로 판정하는 법, 단사인 부호화 함수의 상이 원소 q^k 개인 블록 부호라는 것을 보인다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, prime-power-divisors, ring, field, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, number-of-elements-of-finite-vector-space, order-of-a-finite-field, hamming-distance]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Block Codes 소절, (n, m)-블록 부호와 부호어의 정의, 최소 거리 d_min 의 정의, Example 8.9, Example 8.10, p.96; Example 8.14 와 Table 8.15, p.98; 8.2절 Example 8.20, p.100; 8.6절 Exercises 1, 6, 8, p.109–110"
    checked: original
    note: "출처는 (n, m)-블록 부호를 부호화 함수 E : ℤ₂ᵐ → ℤ₂ⁿ 와 복호 함수 D : ℤ₂ⁿ → ℤ₂ᵐ 로 이루어진 것으로 정의하고, E 의 상의 원소를 부호어라 하며 E 가 단사이기를 요구한다. 최소 거리는 'the minimum of all distances d(x, y), where x and y are distinct codewords' 로 정의한다. 이 항목은 아무 유한체 F 위에서 블록 부호를 부호어의 집합 C ⊆ Fⁿ 으로 정의하고 부호화 함수와 복호 함수를 정의에 넣지 않는다. 출처의 단사인 E 의 상은 (5)에 의해 이 뜻의 블록 부호이다. 최소 거리는 C 가 원소를 둘 이상 가질 때만 정하고, 그때 최솟값이 있다는 것을 (2)에서 보인다. 예시 '단사인 부호화 함수의 상' 의 부호는 Exercise 8 이 만들라고 하는 (5, 2)-블록 부호의 하나이고, 그 네 부호어 00000, 01011, 10101, 11110 은 8.2절 Example 8.20(p.100)이 행렬 H 의 null space 로 구한 네 원소와 같다. 그 부호의 여섯 쌍의 거리 3, 3, 4, 4, 3, 3 과 최소 거리 3 은 Example 8.14 의 Table 8.15(p.98)가 부호어 (00000) (00111) (11100) (11011) 에 대해 적는 거리와 같은 값이다. 예시 '원소가 셋인 체 위의 부호어 넷' 은 Example 8.10 처럼 모든 쌍의 거리를 계산해 최소 거리를 얻는 것이다. 반례 '단사가 아닌 함수의 상' 은 Exercise 1 처럼 부호화 함수가 단사가 아닌 경우를 다룬다. 확인 질문 '이진 블록 부호 $C = \\{000, 110, 011\\}$의 최소 거리는 얼마인가?' 는 Exercise 6 처럼 부호어를 늘어놓고 최소 거리를 구하는 계산이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체는 [[order-of-a-finite-field|유한체의 원소 개수]]의 것(유한집합인 [[field|체]])이고, $F^n$과 그 원소의 좌표는 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이며, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합과 원소의 개수]]와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이고, 정수의 거듭제곱 $q^n$은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이며, 상 $E(A)$는 [[image-and-preimage|상과 원상]]의 것이다.

**블록 부호.** $F$가 유한체이고 $n$이 자연수라 하자. $F^n$의 부분집합 $C$를 $F$ 위의 **길이 $n$인 블록 부호**(block code of length $n$)라 하고, $C$의 원소를 $C$의 **부호어**(codeword)라 한다. $F = \mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]], [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3))일 때 $C$를 **이진 블록 부호**(binary block code)라 한다. 공집합과 $F^n$ 자신도 블록 부호이다.

**최소 거리.** 길이 $n$인 블록 부호 $C$가 원소를 둘 이상 가질 때, 곧 아래 (1)에 의해 유한집합인 $C$에서 $|C| \ge 2$일 때, 정수의 집합
$$
\begin{aligned}
\Delta(C) = \{d_{\mathrm{H}}(c, c') :{} & c, c' \in C, \\
& c \ne c'\}
\end{aligned}
$$
의 최소 원소를 $C$의 **최소 거리**(minimum distance)라 하고 $d_{\min}(C)$로 쓴다(최소 원소가 있다는 것은 아래 (2)). $\Delta(C)$라는 이름은 이 항목 안에서만 쓴다. 원소가 하나 이하인 블록 부호에는 최소 거리를 정하지 않는다.

다음이 성립한다. 아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수, $C$는 $F$ 위의 길이 $n$인 블록 부호이다.

1. (원소의 개수) $q \ge 2$이다. $C$는 유한집합이고 $|C| \le q^n$이다.
2. (최소 거리의 존재)
   - (i) $|C| \ge 2$인 것은 정확히 $c \ne c'$인 $c, c' \in C$가 있을 때이다.
   - (ii) $|C| \ge 2$이면 $\Delta(C)$는 최소 원소를 가지므로 $d_{\min}(C)$가 정해지고, $1 \le d_{\min}(C) \le n$이며, $c \ne c'$이고 $d_{\mathrm{H}}(c, c') = d_{\min}(C)$인 $c, c' \in C$가 있다.
3. (부등식으로 판정하기) $|C| \ge 2$이고 $d$가 정수라 하자.
   - (i) $d_{\min}(C) \ge d$인 것은 정확히 $c \ne c'$인 모든 $c, c' \in C$에서 $d_{\mathrm{H}}(c, c') \ge d$일 때이다.
   - (ii) $d_{\min}(C) \le d$인 것은 정확히 $c \ne c'$이고 $d_{\mathrm{H}}(c, c') \le d$인 $c, c' \in C$가 있을 때이다.
4. (부분 부호) $C' \subseteq C$이고 $|C'| \ge 2$이면 $|C| \ge 2$이고 $d_{\min}(C') \ge d_{\min}(C)$이다.
5. (부호화 함수의 상) $k$가 자연수이고 $E : F^k \to F^n$이 단사이면 $E(F^k)$는 원소가 $q^k$개인 길이 $n$인 블록 부호이고, 원소를 둘 이상 갖는다. 이때 $E$를 이 블록 부호의 **부호화 함수**(encoding function)라 한다.
:::

:::english
Finite fields are as in the entry on the number of elements of a finite field (fields that are finite sets); $F^n$ and the coordinates of its elements are as in (3) of the entry on vector spaces over a field, and the Hamming distance $d_{\mathrm{H}}$ is as in the entry on Hamming distance. Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements; the integer power $q^n$ is as in the entry on prime power divisors, and the image $E(A)$ is as in the entry on images and preimages.

**Block codes.** Let $F$ be a finite field and $n$ a natural number. A subset $C$ of $F^n$ is called a **block code of length $n$** over $F$, and the elements of $C$ are called the **codewords** of $C$. When $F = \mathbb{Z}_2$, $C$ is called a **binary block code**. The empty set and $F^n$ itself are also block codes.

**Minimum distance.** When a block code $C$ of length $n$ has at least two elements, that is, when $|C| \ge 2$ for $C$, which is finite by (1) below, the least element of the set of integers
$$
\begin{aligned}
\Delta(C) = \{d_{\mathrm{H}}(c, c') :{} & c, c' \in C, \\
& c \ne c'\}
\end{aligned}
$$
is called the **minimum distance** of $C$ and written $d_{\min}(C)$ (that the least element exists is (2) below). The name $\Delta(C)$ is used only in this entry. No minimum distance is assigned to a block code with at most one element.

The following hold, where $F$ is a finite field, $q = |F|$, $n$ a natural number and $C$ a block code of length $n$ over $F$.

1. (Number of elements) $q \ge 2$. $C$ is a finite set and $|C| \le q^n$.
2. (Existence of the minimum distance)
   - (i) $|C| \ge 2$ exactly when there are $c, c' \in C$ with $c \ne c'$.
   - (ii) If $|C| \ge 2$, then $\Delta(C)$ has a least element, so $d_{\min}(C)$ is defined; $1 \le d_{\min}(C) \le n$, and there are $c, c' \in C$ with $c \ne c'$ and $d_{\mathrm{H}}(c, c') = d_{\min}(C)$.
3. (Deciding by inequalities) Let $|C| \ge 2$ and let $d$ be an integer.
   - (i) $d_{\min}(C) \ge d$ exactly when $d_{\mathrm{H}}(c, c') \ge d$ for all $c, c' \in C$ with $c \ne c'$.
   - (ii) $d_{\min}(C) \le d$ exactly when there are $c, c' \in C$ with $c \ne c'$ and $d_{\mathrm{H}}(c, c') \le d$.
4. (Subcodes) If $C' \subseteq C$ and $|C'| \ge 2$, then $|C| \ge 2$ and $d_{\min}(C') \ge d_{\min}(C)$.
5. (Image of an encoding function) If $k$ is a natural number and $E : F^k \to F^n$ is injective, then $E(F^k)$ is a block code of length $n$ with $q^k$ elements, and it has at least two elements. In this case $E$ is called an **encoding function** of this block code.
:::

## 직관

정보를 보낼 때는 보낼 수 있는 단어를 미리 정해 둡니다. 그 단어들의 모임이 블록 부호이고, 받는 쪽은 도착한 단어가 그 모임에 드는지, 들지 않으면 어느 부호어에서 왔을지를 따집니다. 부호어끼리 서로 멀리 떨어져 있을수록 몇 자리가 바뀌어도 다른 부호어로 잘못 바뀌기 어렵습니다. 최소 거리는 그 "가장 가까운 두 부호어 사이의 거리"로, 블록 부호가 얼마나 안전한지를 재는 첫 수입니다.

실제로는 길이 $k$인 정보를 길이 $n$인 부호어로 바꾸는 함수 $E$를 먼저 정하는 일이 많습니다. 서로 다른 정보가 같은 부호어로 가면 받는 쪽이 둘을 구별할 수 없으므로 $E$는 단사여야 하고, 그러면 부호어는 정보와 꼭 같은 개수만큼 있습니다((5)). 오류를 따지는 데 필요한 것은 부호어의 집합뿐이어서, 이 사이트는 집합 $C$를 블록 부호라 부릅니다.

최소 거리는 서로 다른 두 부호어가 있어야 뜻이 있습니다. 부호어가 하나뿐이면 받은 단어가 무엇이든 보낸 것은 그 하나이니 따질 거리가 없습니다.

## 증명

:::idea
(1)은 $|F^n| = q^n$에서, (2)는 공집합이 아니고 아래로 유계인 정수의 집합이 최소 원소를 갖는다는 것에서, (3)(4)는 최소 원소의 성질에서, (5)는 단사의 상의 원소의 개수에서 나온다.
:::

:::proof
**(1)의 증명.** [[ring|환]]의 정의에 의해 $0 \ne 1$이다. [[finite-set]]의 (F2)와 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $\emptyset \cup \{0\} = \{0\}$은 원소를 $1$개, $1 \notin \{0\}$이므로 $\{0, 1\}$은 원소를 $2$개 갖는다. $\{0, 1\} \subseteq F$이고 $F$는 원소를 $q$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $2 \le q$이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)에 의해 $F^n$은 유한집합이고 $|F^n| = q^n$이며, $C \subseteq F^n$이므로 같은 1에 의해 $C$는 유한집합이고 $|C| \le q^n$이다.

**(2)의 (i)의 증명.** $c \ne c'$인 $c, c' \in C$가 있으면 위와 같이 $\{c, c'\}$은 원소를 $2$개 갖고 $\{c, c'\} \subseteq C$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $2 \le |C|$이다. 거꾸로 $|C| \ge 2$라 하자. $C = \emptyset$이면 $|C| = 0$이 되어 어긋나므로 $C$는 원소 $c$를 갖는다. $C$의 모든 원소가 $c$와 같다면 $C \subseteq \{c\}$이고 $\{c\}$는 원소를 $1$개 가지므로 같은 1에 의해 $|C| \le 1$이 되어 어긋난다. 따라서 $c' \ne c$인 $c' \in C$가 있다.

**(2)의 (ii)의 증명.** (i)에 의해 $\Delta(C)$는 공집합이 아니다. [[hamming-distance|해밍 거리]]의 (1)에 의해 $\Delta(C)$의 원소는 $0$ 이상이므로 $\Delta(C)$는 아래로 유계이고, [[well-ordering-principle]]의 3에 의해 최소 원소 $m$을 갖는다. $m \in \Delta(C)$이므로 $c \ne c'$이고 $d_{\mathrm{H}}(c, c') = m$인 $c, c' \in C$가 있다. 해밍 거리의 (1)에 의해 $m \le n$이고, $c \ne c'$이므로 해밍 거리의 (2)의 (i)에 의해 $m \ne 0$, 곧 $m \ge 1$이다.

**(3)의 증명.** (i): $d_{\min}(C) \ge d$이면 $c \ne c'$인 모든 $c, c'$에서 $d_{\mathrm{H}}(c, c') \in \Delta(C)$이므로 $d_{\mathrm{H}}(c, c') \ge d_{\min}(C) \ge d$이다. 거꾸로 모든 그런 쌍에서 $d_{\mathrm{H}}(c, c') \ge d$이면, (2)의 (ii)의 쌍에 이것을 쓰면 $d_{\min}(C) \ge d$이다. (ii): $d_{\min}(C) \le d$이면 (2)의 (ii)의 쌍이 조건을 만족한다. 거꾸로 $c \ne c'$이고 $d_{\mathrm{H}}(c, c') \le d$이면 $d_{\min}(C) \le d_{\mathrm{H}}(c, c') \le d$이다.

**(4)의 증명.** (2)의 (i)에 의해 $C'$은 서로 다른 두 원소를 갖고, 그 둘은 $C$의 원소이므로 같은 (i)에 의해 $|C| \ge 2$이다. $\Delta(C') \subseteq \Delta(C)$이므로 $\Delta(C')$의 모든 원소는 $d_{\min}(C)$ 이상이고, 특히 $d_{\min}(C') \ge d_{\min}(C)$이다.

**(5)의 증명.** $E(F^k) \subseteq F^n$이므로 블록 부호이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)에 의해 $F^k$는 유한집합이고 $|F^k| = q^k$이다. $E$가 단사이므로 $F^k$ 위에서 단사이고, [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|E(F^k)| = |F^k| = q^k$이다. $k \ge 1$이므로 $F^k$에는 영벡터 $0$과, 첫째 좌표가 $1$이고 나머지 좌표가 $0$인 원소 $e$가 있고, $0 \ne 1$이므로 $0 \ne e$이다. $E$가 단사이므로 $E(0) \ne E(e)$이고, (2)의 (i)에 의해 $E(F^k)$는 원소를 둘 이상 갖는다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 괄호와 쉼표 없이 $a_1 a_2 \cdots a_n$으로도 쓴다.

:::example[원소가 셋인 체 위의 부호어 넷]
$F = \mathbb{Z}_3$, $n = 4$에서 $C = \{0000, 1110, 2201, 0122\}$라 합시다. 서로 다른 두 부호어의 쌍은 여섯 개이고, 그 해밍 거리는
$$
\begin{aligned}
&d_{\mathrm{H}}(0000, 1110) = 3, \\
&d_{\mathrm{H}}(0000, 2201) = 3, \\
&d_{\mathrm{H}}(0000, 0122) = 3, \\
&d_{\mathrm{H}}(1110, 2201) = 4, \\
&d_{\mathrm{H}}(1110, 0122) = 3, \\
&d_{\mathrm{H}}(2201, 0122) = 4
\end{aligned}
$$
입니다. 따라서 $\Delta(C) = \{3, 4\}$이고 $d_{\min}(C) = 3$입니다. (1)의 상한 $3^4 = 81$에 비하면 부호어는 넷뿐입니다.
:::

:::example[단사인 부호화 함수의 상]
$F = \mathbb{Z}_2$에서 $E : F^2 \to F^5$를 $E(a, b) = (a, b, a, b, a + b)$로 정하면, 앞의 두 좌표에서 $(a, b)$를 읽을 수 있으므로 $E$는 단사입니다. 상은
$$
\begin{aligned}
C &= E(F^2) \\
&= \{00000, 01011, 10101, 11110\}
\end{aligned}
$$
이고 (5)대로 원소가 $2^2 = 4$개입니다. 여섯 쌍의 거리는 $3, 3, 4, 4, 3, 3$이어서 $d_{\min}(C) = 3$입니다.
:::

:::counterexample[단사가 아닌 함수의 상]
$F = \mathbb{Z}_2$에서 $E : F^2 \to F^3$을 $E(a, b) = (a, a, a)$로 정하면 $E(0, 0) = E(0, 1) = 000$이므로 $E$는 단사가 아닙니다. 상 $\{000, 111\}$은 블록 부호이지만 원소가 $2$개여서 $2^2 = 4$보다 적고, 받는 쪽은 부호어 $000$을 보고 정보가 $(0, 0)$인지 $(0, 1)$인지 알 수 없습니다. (5)의 단사 가정은 원소의 개수 $q^k$에 필요합니다.
:::

:::counterexample[부호어가 하나뿐인 블록 부호]
$C = \{0000\} \subseteq \mathbb{Z}_3^4$은 길이 $4$인 블록 부호이지만, 서로 다른 두 부호어가 없어 $\Delta(C) = \emptyset$이고 최소 원소가 없습니다. 그래서 최소 거리는 원소가 둘 이상인 블록 부호에만 정합니다.
:::

## 확인 질문

:::check[이진 블록 부호 $C = \{000, 110, 011\}$의 최소 거리는 얼마인가?]
$2$입니다. 세 쌍의 거리가 $d_{\mathrm{H}}(000, 110) = 2$, $d_{\mathrm{H}}(000, 011) = 2$, $d_{\mathrm{H}}(110, 011) = 2$입니다.
:::

:::check[원소가 둘 이상인 블록 부호 $C$에 부호어를 하나 더 넣으면 최소 거리는 커질 수 있는가?]
커질 수 없습니다. 더 넣은 블록 부호를 $C''$이라 하면 $C \subseteq C''$이므로 (4)를 부분 부호 $C$와 블록 부호 $C''$에 쓰면 $d_{\min}(C) \ge d_{\min}(C'')$입니다. 새 부호어가 기존 부호어와 가까우면 작아질 수 있습니다.
:::
