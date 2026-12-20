---
title: 선형 부호의 최소 거리는 최소 해밍 무게이다
title_en: The Minimum Distance of a Linear Code Is Its Minimum Hamming Weight
aliases: [선형 부호의 최소 거리, 최소 해밍 무게, minimum distance of a linear code, minimum weight of a linear code]
kind: theorem
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 차원이 1 이상인 선형 부호의 최소 거리는 0 이 아닌 부호어의 해밍 무게의 최솟값과 같다. 그래서 선형 부호가 오류를 몇 개까지 검출하고 정정하는지는 0 이 아닌 부호어의 해밍 무게만 보고 정할 수 있다.
requires: [set, subset, finite-set, number-of-elements-is-unique, field, vector-space-over-a-field, span-and-independence-over-a-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.2절 Linear Codes, Example 8.16, p.98–99; Lemma 8.17, Theorem 8.18, p.99; 8.1절 Example 8.14 와 Table 8.15, p.98; 8.2절 Example 8.20, p.100; 8.6절 Exercises 5(p.109), 6(p.109–110)"
    checked: original
    note: "출처 Theorem 8.18 은 이진 group code 에서 d_min = min{w(x) : x ≠ 0} 을 진술하고, 증명은 d_min = min{d(x, y) : x ≠ y} = min{d(x, y) : x + y ≠ 0} = min{w(x + y) : x + y ≠ 0} = min{w(z) : z ≠ 0} 의 등식 한 줄이다. 그 앞의 Lemma 8.17 은 이진 단어에서 w(x + y) = d(x, y) 를 보인다. 이 항목의 (1)은 이것을 아무 유한체 위의 선형 부호로 넓힌 것이고, 출처의 x + y 대신 x − y 를 쓰며(해밍 무게 항목의 (1)), 등식 사슬의 둘째 줄이 집합의 같음이라는 것을 두 방향의 포함으로 적었다. 출처의 진술에는 부호어가 둘 이상이라는 조건이 없고, 이 항목은 그것을 차원 k ≥ 1 로 적었다. Example 8.16 은 부호어 16 개인 이진 group code 에서 모든 쌍의 거리를 재는 대신 0 이 아닌 부호어의 최소 무게 3 을 보는 편이 쉽다고 적고, 무게와 거리의 이 관계가 부호가 군이라는 데 크게 기댄다고 덧붙인다. (3)은 출처가 Theorem 8.18 뒤의 Linear Codes 소절 첫 문단에서 Example 8.16 의 부호가 한 개의 오류를 검출하고 정정한다고 적는 것을 일반화한 것이다. Exercise 5 는 최소 무게가 7 인 선형 부호의 검출·정정 능력을 묻고, 확인 질문 '선형 부호 $C$에서 $0$이 아닌 부호어의 해밍 무게의 최솟값이 $7$이면 $C$는 오류를 몇 개까지 검출하고 정정하는가?' 는 같은 물음이다. 예시 '부호어가 넷인 이진 선형 부호의 최소 거리' 의 C 는 8.2절 Example 8.20(p.100)의 행렬 H 의 null space 이고, 여섯 쌍의 거리 3, 3, 4, 4, 3, 3 은 Example 8.14 의 Table 8.15(p.98)의 부호어 넷 사이의 거리와 같은 값이다. Exercise 6 은 네 블록 부호의 최소 거리를 묻고, 그 (a)의 네 부호어 (011010) (011100) (110111) (110000) 에는 영벡터가 없다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이고, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이며, 해밍 거리 $d_{\mathrm{H}}$와 해밍 무게 $\operatorname{wt}$는 [[hamming-distance|해밍 거리]]와 [[hamming-weight|해밍 무게]]의 것이다. "$t$개 이하의 오류를 검출한다", "정정한다"는 [[error-detecting-and-correcting-capability|오류 검출과 정정의 능력]]의 것이다.

$F$가 유한체, $n$이 자연수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $k \ge 1$이라 하자. 그러면 [[linear-code|선형 부호]]의 (1)의 (iv)에 의해 $d_{\min}(C)$가 정해지고, 다음이 성립한다.

1. (최소 거리와 최소 해밍 무게) 정수의 집합
   $$
   \{\operatorname{wt}(c) : c \in C,\ c \ne 0\}
   $$
   은 공집합이 아니고 최소 원소를 가지며, 그 최소 원소는 $d_{\min}(C)$이다. 곧 $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge d_{\min}(C)$이고, $c \ne 0$이며 $\operatorname{wt}(c) = d_{\min}(C)$인 $c \in C$가 있다.
2. (부등식으로 판정하기) $d$가 정수라 하자.
   - (i) $d_{\min}(C) \ge d$인 것은 정확히 $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge d$일 때이다.
   - (ii) $d_{\min}(C) \le d$인 것은 정확히 $c \ne 0$이고 $\operatorname{wt}(c) \le d$인 $c \in C$가 있을 때이다.
3. (검출과 정정) $t$가 $0$ 이상인 정수라 하자.
   - (i) $C$가 $t$개 이하의 오류를 검출하는 것은 정확히 $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge t + 1$일 때이다.
   - (ii) $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge 2t + 1$일 때이다.
:::

:::english
Linear codes and their dimension, the minimum distance $d_{\min}(C)$, the Hamming distance $d_{\mathrm{H}}$, the Hamming weight $\operatorname{wt}$, and "detects/corrects $t$ or fewer errors" are as in the corresponding entries.

Let $F$ be a finite field, $n$ a natural number, and $C$ a linear code of length $n$ over $F$ of dimension $k \ge 1$. Then $d_{\min}(C)$ is defined, and:

1. (Minimum distance and minimum Hamming weight) The set $\{\operatorname{wt}(c) : c \in C,\ c \ne 0\}$ is nonempty and has a least element, which is $d_{\min}(C)$. That is, $\operatorname{wt}(c) \ge d_{\min}(C)$ for every nonzero $c \in C$, and some nonzero $c \in C$ has $\operatorname{wt}(c) = d_{\min}(C)$.
2. (Criteria by inequalities) Let $d$ be an integer.
   - (i) $d_{\min}(C) \ge d$ exactly when $\operatorname{wt}(c) \ge d$ for every nonzero $c \in C$.
   - (ii) $d_{\min}(C) \le d$ exactly when some nonzero $c \in C$ has $\operatorname{wt}(c) \le d$.
3. (Detection and correction) Let $t \ge 0$ be an integer.
   - (i) $C$ detects $t$ or fewer errors exactly when $\operatorname{wt}(c) \ge t + 1$ for every nonzero $c \in C$.
   - (ii) $C$ corrects $t$ or fewer errors exactly when $\operatorname{wt}(c) \ge 2t + 1$ for every nonzero $c \in C$.
:::

## 직관

최소 거리를 정의대로 구하려면 부호어의 쌍을 모두 보아야 합니다. 부호어가 $q^k$개이면 쌍은 $q^k(q^k - 1)/2$개입니다. 선형 부호에서는 두 부호어 $c$, $c'$의 차 $c - c'$이 다시 부호어이고, 해밍 거리 $d_{\mathrm{H}}(c, c')$은 이 차의 해밍 무게와 같습니다. 그래서 "두 부호어가 몇 자리에서 다른가"는 "$0$이 아닌 부호어 하나가 몇 자리에서 $0$이 아닌가"로 바뀌고, $0$이 아닌 부호어 $q^k - 1$개만 보면 됩니다.

거꾸로, $0$이 아닌 부호어 $c$의 해밍 무게는 두 부호어 $c$와 $0$ 사이의 거리입니다. 선형 부호는 늘 $0$을 가지므로 이 쌍도 최소 거리를 재는 쌍 가운데 하나입니다. 이 두 방향이 (1)의 증명의 전부입니다.

선형이 아닌 블록 부호에서는 두 값이 다를 수 있습니다. 아래 반례가 그런 블록 부호입니다.

## 증명

:::idea
두 집합 $\{d_{\mathrm{H}}(c, c') : c, c' \in C,\ c \ne c'\}$와 $\{\operatorname{wt}(c) : c \in C,\ c \ne 0\}$이 같음을 두 방향의 포함으로 보인다. 앞의 것은 $c - c'$이 $0$이 아닌 부호어라는 것, 뒤의 것은 $0$이 부호어라는 것을 쓴다.
:::

:::proof
$C$에서 서로 다른 두 부호어 사이의 해밍 거리 전체의 집합을 $A = \{d_{\mathrm{H}}(c, c') : c, c' \in C,\ c \ne c'\}$, $0$이 아닌 부호어의 해밍 무게 전체의 집합을 $B = \{\operatorname{wt}(c) : c \in C,\ c \ne 0\}$이라 하자. [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 정의와 (2)의 (ii)에 의해 $d_{\min}(C)$는 $A$의 최소 원소이다.

**$A \subseteq B$.** $c, c' \in C$이고 $c \ne c'$이라 하자. [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $c - c' \in C$이다. $c - c' = 0$이면 양변에 $c'$을 더해 $c = c'$이 되므로 $c - c' \ne 0$이다. [[hamming-weight|해밍 무게]]의 (1)에 의해 $d_{\mathrm{H}}(c, c') = \operatorname{wt}(c - c') \in B$이다.

**$B \subseteq A$.** $c \in C$이고 $c \ne 0$이라 하자. 선형 부호의 (1)의 (i)에 의해 $0 \in C$이고, $c \ne 0$이며, 해밍 무게의 (1)에 의해 $\operatorname{wt}(c) = d_{\mathrm{H}}(c, 0) \in A$이다.

**(1).** 위의 두 포함에 의해 $A = B$이다. 따라서 $B$는 공집합이 아니고, 최소 원소 $d_{\min}(C)$를 갖는다. 최소 원소의 뜻에 의해 $B$의 모든 원소는 $d_{\min}(C)$ 이상이고 $d_{\min}(C) \in B$이므로 나머지 두 주장이 따른다.

**(2).** 블록 부호와 최소 거리의 (3)의 (i)에 의해 $d_{\min}(C) \ge d$인 것은 정확히 $A$의 모든 원소가 $d$ 이상일 때이고, (3)의 (ii)에 의해 $d_{\min}(C) \le d$인 것은 정확히 $d$ 이하인 $A$의 원소가 있을 때이다. $A = B$이므로 (i), (ii)가 따른다.

**(3).** 선형 부호의 (1)의 (iv)에 의해 $|C| \ge 2$이다. [[error-detecting-and-correcting-capability|오류 검출과 정정의 능력]]의 (3)에 의해 $C$가 $t$개 이하의 오류를 검출하는 것은 정확히 $d_{\min}(C) \ge t + 1$일 때이고, 같은 항목의 (4)에 의해 $t$개 이하의 오류를 정정하는 것은 정확히 $d_{\min}(C) \ge 2t + 1$일 때이다. 여기에 (2)의 (i)을 $d = t + 1$과 $d = 2t + 1$로 쓰면 된다.
:::

## 예시와 반례

단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 쓰고, $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 씁니다.

:::example[부호어가 넷인 이진 선형 부호의 최소 거리]
$F = \mathbb{Z}_2$, $n = 5$에서 $C = \{00000, 01011, 10101, 11110\}$은 [[linear-code|선형 부호]]의 (5)에 의해 선형 부호입니다. $01011 + 10101 = 11110$이고, 어느 부호어에 자기 자신을 더하면 $00000$이며, $00000$을 더하면 그대로이므로 덧셈에 닫혀 있기 때문입니다. $0$이 아닌 세 부호어의 해밍 무게는 $3, 3, 4$이므로 (1)에 의해 $d_{\min}(C) = 3$입니다. 쌍을 모두 보면 여섯 쌍의 거리가 $3, 3, 4, 4, 3, 3$이어서 같은 답이 나옵니다. (3)에 의해 $C$는 $2$개 이하의 오류를 검출하고 $1$개 이하의 오류를 정정하며, $3$개 이하의 오류는 검출하지 못하고 $2$개 이하의 오류는 정정하지 못합니다.
:::

:::example[원소가 셋인 체 위의 선형 부호의 최소 거리]
$F = \mathbb{Z}_3$, $n = 4$에서 $1011$과 $0112$의 생성 $C$는 선형 부호의 예시에서 본 부호어 아홉 개의 선형 부호입니다. $0$이 아닌 여덟 부호어
$$
\begin{aligned}
&0112, 0221, 1011, 1120, \\
&1202, 2022, 2101, 2210
\end{aligned}
$$
의 해밍 무게는 모두 $3$이므로 (1)에 의해 $d_{\min}(C) = 3$이고, (3)에 의해 $C$는 $1$개 이하의 오류를 정정합니다. 정의대로 하면 $36$쌍의 거리를 보아야 합니다.
:::

:::counterexample[최소 거리와 0이 아닌 부호어의 최소 해밍 무게가 다른 블록 부호]
$F = \mathbb{Z}_2$, $n = 3$에서 블록 부호 $C = \{000, 111, 110\}$을 봅시다. $0$이 아닌 부호어의 해밍 무게는 $3$과 $2$이므로 최솟값은 $2$이지만, $d_{\mathrm{H}}(111, 110) = 1$이므로 $d_{\min}(C) = 1$입니다. $111 - 110 = 001$이 $C$에 속하지 않아서 증명의 $A \subseteq B$가 성립하지 않습니다. 이 $C$는 선형 부호가 아닙니다([[linear-code|선형 부호]]의 반례 '영벡터를 갖지만 덧셈에 닫혀 있지 않은 이진 블록 부호').
:::

## 확인 질문

:::check[선형 부호 $C$에서 $0$이 아닌 부호어의 해밍 무게의 최솟값이 $7$이면 $C$는 오류를 몇 개까지 검출하고 정정하는가?]
(1)에 의해 $d_{\min}(C) = 7$이고, (3)에 의해 $C$는 $6$개 이하의 오류를 검출하고 $3$개 이하의 오류를 정정합니다. $7 \ge t + 1$인 가장 큰 $t$는 $6$이고, $7 \ge 2t + 1$인 가장 큰 $t$는 $3$입니다.
:::

:::check[$C = F^n$이면 $d_{\min}(C)$는 얼마인가?]
$e_1 = (1, 0, \dots, 0)$은 해밍 무게가 $1$인 $0$이 아닌 부호어이고, $0$이 아닌 단어의 해밍 무게는 $1$ 이상이므로 (1)에 의해 $d_{\min}(F^n) = 1$입니다. (3)에 의해 $F^n$은 $1$개 이하의 오류도 검출하지 못합니다.
:::
