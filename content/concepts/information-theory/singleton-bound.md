---
title: 싱글턴 한계
title_en: Singleton Bound
aliases: [Singleton bound]
kind: theorem
proof: full
field: information-theory
msc: ["94B65"]
level: undergrad
summary: 부호어가 둘 이상이고 최소 거리가 d 인 블록 부호 C 에서, 아무 n − d + 1 개의 자리에서 같은 두 부호어는 같다. 그래서 그 자리로 제한하는 함수가 단사이고 |C| ≤ q^{n−d+1} 이다. 차원이 k ≥ 1 인 선형 부호이면 k ≤ n − d + 1, 곧 d ≤ n − k + 1 이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, prime-number, well-ordering-principle, prime-power-divisors, number-of-functions, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, order-of-a-finite-field, hamming-distance, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Block Codes 소절, Example 8.14 와 Table 8.15, p.98"
    checked: original
    note: "출처는 싱글턴 한계를 진술하지 않는다(책 전체에서 'Singleton', 'projection', 'maximum distance', 'MDS', 'puncture' 를 찾았고 모두 0 건이다. 8장과 22장의 연습문제를 읽었다). Example 8.14 의 이진 블록 부호 {00000, 00111, 11100, 11011} 은 Table 8.15 에 따라 최소 거리가 3 이고, 이 항목의 (1)에서 n = 5, d = 3 이면 n − d + 1 = 3 이므로 부호어가 2³ = 8 개 이하여야 한다. 그 부호의 부호어 넷은 처음 세 자리 000, 001, 111, 110 이 서로 다르다. 반례 '선형 부호의 최소 거리는 n − k + 1 보다 작을 수 있다' 의 C 가 이 블록 부호이고, 확인 질문 '길이 5인 이진 블록 부호의 최소 거리가 3이면 부호어는 많아야 몇 개인가? 해밍 한계와 비교하라.' 도 이 블록 부호와 같은 길이와 최소 거리를 다룬다. 이 항목의 증명(아무 n − d + 1 개의 자리로 제한하는 함수가 단사)은 이 사이트가 쓴 것이다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "1. Introduction, 식 (2), p.3"
    checked: original
    note: "출처는 '[n, k, d]_q code' 에 대하여 'the Singleton bound [20] establishes that d ≤ n − k + 1' 이라고 적는다. 이 항목의 (2)와 같은 진술이고, 출처에는 증명이 없다(Singleton 1964 를 가리킨다)."
  - ref: sudan-algebra-algorithmic-coding-theory
    loc: "2 Upper Bounds on the Rate, Theorem 2.1 의 1 과 그 증명의 첫 부분, p.4"
    checked: original
    note: "출처의 Theorem 2.1 의 1 은 비율이 R 이상이고 상대 거리가 δ 이상인 부호의 무한한 족에 대하여 δ ≤ 1 − R 이라는 꼴로 싱글턴 한계를 진술한다. 증명은 처음 ℓ 개의 자리로 보내는 사영 π 를 두고 '|π(C)| ≤ q^ℓ < q^k = |C|' 에서 사영이 같은 두 부호어를 비둘기집 원리로 얻어 그 거리가 n − ℓ 이하라고 한다. 이 항목의 (1)의 (ii)가 처음 m 개의 자리로 제한하는 함수의 단사로 하는 것과 같은 발상이다. 출처는 ℓ 을 log_q |C| 보다 작은 가장 큰 정수로 잡고 극한을 취하며, 이 항목은 길이 n 하나에서 m = n − d + 1 로 잡는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 부호어, $|C|$, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, $F^n$과 좌표는 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이며, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이다. 함수의 제한 $x|_J$는 [[adding-or-removing-an-element]]의 것이고, 집합 $J$에서 $F$로의 함수 전체의 집합 $F^J$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. $J = \{1, \dots, m\}$이면 $F^J$는 $F^m$과 같은 집합이다. 정수의 거듭제곱 $q^m$은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수, $C$는 $F$ 위의 길이 $n$인 블록 부호이다. $x \in F^n$이고 $J \subseteq \{1, \dots, n\}$이면 $x|_J$는 $F^J$의 원소이다.

1. (싱글턴 한계) $|C| \ge 2$이고 $d = d_{\min}(C)$, $m = n - d + 1$이라 하자. 그러면 $1 \le m \le n$이다.
   - (i) $J$가 $\{1, \dots, n\}$의 부분집합으로서 원소를 $m$개 가지면, $c, c' \in C$이고 $c|_J = c'|_J$일 때 $c = c'$이다. 곧 $c$에 $c|_J$를 대응시키는 함수 $C \to F^J$는 단사이다.
   - (ii) $|C| \le q^{n - d + 1}$이다.
2. (선형 부호) $C$가 차원이 $k$인 선형 부호이고 $k \ge 1$이면
   $$
   k \le n - d_{\min}(C) + 1
   $$
   이고, 같은 말로 $d_{\min}(C) \le n - k + 1$이다. 또 $m = n - d_{\min}(C) + 1$이면 $c$에 $c|_{\{1, \dots, m\}}$을 대응시키는 함수 $C \to F^m$은 단사인 선형사상이다.
:::

:::english
Finite fields, block codes, codewords, $|C|$ and $d_{\min}(C)$ are as in the entry on block codes and minimum distance; $F^n$ and coordinates are as in item (3) of the entry on vector spaces over a field; linear codes and their dimension are as in the entry on linear codes. The restriction $x|_J$ is as in the entry on adding or removing an element, and $F^J$, the set of all functions from $J$ to $F$, is as in the entry on the number of functions; for $J = \{1, \dots, m\}$, $F^J$ is the same set as $F^m$.

Below $F$ is a finite field, $q = |F|$, $n$ a natural number and $C$ a block code of length $n$ over $F$. For $x \in F^n$ and $J \subseteq \{1, \dots, n\}$, $x|_J$ is an element of $F^J$.

1. (Singleton bound) Suppose $|C| \ge 2$, $d = d_{\min}(C)$ and $m = n - d + 1$. Then $1 \le m \le n$.
   - (i) If $J \subseteq \{1, \dots, n\}$ has $m$ elements, $c, c' \in C$ and $c|_J = c'|_J$, then $c = c'$; that is, the function $C \to F^J$ sending $c$ to $c|_J$ is injective.
   - (ii) $|C| \le q^{n - d + 1}$.
2. (Linear codes) If $C$ is a linear code of dimension $k \ge 1$, then $k \le n - d_{\min}(C) + 1$, equivalently $d_{\min}(C) \le n - k + 1$. The function $C \to F^m$ sending $c$ to $c|_{\{1, \dots, m\}}$, where $m = n - d_{\min}(C) + 1$, is an injective linear map.
:::

## 직관

최소 거리가 $d$이면 서로 다른 두 부호어는 적어도 $d$개의 자리에서 다릅니다. 그러니 $d - 1$개의 자리를 지워도 두 부호어는 남은 자리 어딘가에서 여전히 다릅니다. 지우고 남은 $n - d + 1$개의 자리만 보아도 부호어를 모두 구별할 수 있다는 뜻이고, 그 자리에 놓일 수 있는 값의 조합은 $q^{n - d + 1}$가지뿐이므로 부호어도 그보다 많을 수 없습니다.

해밍 한계와 달리 싱글턴 한계는 해밍 공을 세지 않고, 어떤 자리를 지울지도 마음대로 고를 수 있습니다. 선형 부호에서는 부호어의 개수가 $q^k$이므로 한계가 차원의 부등식 $k \le n - d + 1$이 됩니다. 정보 $k$개를 실어 보내려면 적어도 $k$개의 자리가 필요하고, 남는 자리가 $n - k$개이므로 최소 거리는 $n - k + 1$을 넘지 못한다고 읽을 수 있습니다.

부호어가 하나 이하인 블록 부호는 최소 거리가 정해지지 않으므로 이 한계의 대상이 아닙니다. 선형 부호에서는 그 경우가 정확히 차원이 $0$일 때입니다.

## 증명

:::idea
서로 다른 두 부호어가 다른 자리는 $d$개 이상이므로 $n - d + 1$개의 자리 $J$에서 모두 같을 수 없다. 그래서 $J$로 제한하는 함수가 단사이고, 상이 $F^J$의 부분집합이므로 원소의 개수를 비교한다. 선형 부호에서는 그 함수가 단사인 선형사상이어서 차원 정리로 차원을 비교한다.
:::

:::proof
정수의 계산과 부등식은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1), [[prime-number]]의 (Z1)로 다룬다. $N = \{1, \dots, n\}$으로 둔다.

**$m$의 범위.** [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (2)의 (ii)에 의해 $1 \le d \le n$이므로 (Z7)에 의해 $1 \le n - d + 1 \le n$이다.

**(1)의 (i)의 증명.** $c, c' \in C$이고 $c|_J = c'|_J$인데 $c \ne c'$이라 하자. 모든 $j \in J$에서 $c_j = c'_j$이므로 [[hamming-distance|해밍 거리]]의 $D(c, c') = \{j \in N : c_j \ne c'_j\}$는 $N - J$의 부분집합이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $N - J$는 원소를 $n - m = d - 1$개 가지므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $d_{\mathrm{H}}(c, c') = |D(c, c')| \le d - 1$이다. 한편 블록 부호와 최소 거리의 (3)의 (i)에 의해 $d_{\mathrm{H}}(c, c') \ge d$이므로 어긋난다((L1)). 따라서 $c = c'$이다.

**(1)의 (ii)의 증명.** $J = \{1, \dots, m\}$으로 두면 $m \le n$이므로 $J \subseteq N$이고 $J$는 원소를 $m$개 갖는다. $c \in C$에 $c|_J$를 대응시키는 함수를 $r : C \to F^J$라 하자. (i)에 의해 $r$은 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|r(C)| = |C|$이다. $r(C) \subseteq F^J$이고 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $F^J$는 원소를 $q^m$개 가지므로, 유한집합의 부분집합의 (1)에 의해 $|C| = |r(C)| \le q^m = q^{n - d + 1}$이다.

**(2)의 증명.** [[linear-code|선형 부호]]의 (1)의 (iv)에 의해 $|C| \ge 2$이므로 $d = d_{\min}(C)$와 $m = n - d + 1$이 정해지고 $1 \le m \le n$이다. $C$는 $F^n$의 부분공간이므로 $F$ 위의 벡터공간이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 $F^m$도 그렇다. $J = \{1, \dots, m\}$으로 두고 $\rho : C \to F^m$을 $\rho(c) = c|_J$로 둔다. $c, c' \in C$, $\alpha \in F$, $j \in J$이면 $F^n$과 $F^m$의 연산이 좌표마다의 연산이므로
$$
\begin{aligned}
\rho(c + c')_j &= c_j + c'_j = \rho(c)_j + \rho(c')_j, \\
\rho(\alpha c)_j &= \alpha c_j = \alpha\, \rho(c)_j
\end{aligned}
$$
이고, 체 위의 벡터공간의 (3)의 (i)에 의해 $\rho(c + c') = \rho(c) + \rho(c')$, $\rho(\alpha c) = \alpha \rho(c)$이다. 따라서 $\rho$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 뜻에서 선형사상이다. (1)의 (i)에 의해 $\rho$는 단사이다.

$C$는 차원이 $k$이므로 유한차원이고, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (ii)에 의해 $\operatorname{rank} \rho = k$이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $F^m$은 $m$차원이므로 차원 정리의 (4)의 (iii)에 의해 $k = \operatorname{rank} \rho \le m = n - d + 1$이다. (Z7)에 의해 이것은 $d \le n - k + 1$과 같은 말이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[선형이 아닌 블록 부호의 처음 두 자리]
[[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 예시의 블록 부호 $C = \{0000, 1110, 2201, 0122\} \subseteq \mathbb{Z}_3^4$는 서로 다른 두 부호어 사이의 거리가 $3, 3, 3, 4, 3, 4$여서 최소 거리가 $3$입니다. $1110 + 1110 = 2220$이 $C$에 없으므로 선형 부호는 아닙니다. $n - d + 1 = 2$이므로 (1)의 (i)에 의해 아무 두 자리로 제한해도 부호어가 구별됩니다. 처음 두 자리는 $00, 11, 22, 01$이고 셋째·넷째 자리는 $00, 10, 01, 22$로 모두 다릅니다. (1)의 (ii)의 한계는 $|C| \le 3^2 = 9$이고, $C$는 부호어가 $4$개입니다.
:::

:::example[자리 수를 줄이면 단사가 깨진다]
$F = \mathbb{Z}_2$에서 좌표의 합이 $0$인 단어 전체 $C = \{000, 011, 101, 110\}$은 최소 거리가 $2$이므로 $n - d + 1 = 2$이고, 아무 두 자리로 제한해도 부호어 넷이 구별됩니다. 그러나 첫째 자리 하나로 제한하면 $000$과 $011$이 모두 $0$이 되어 단사가 아닙니다. 이 블록 부호는 $|C| = 4 = 2^{3-2+1}$이어서 (1)의 (ii)에서 등호가 성립합니다.
:::

:::counterexample[선형 부호의 최소 거리는 n − k + 1 보다 작을 수 있다]
$F = \mathbb{Z}_2$에서 $C = \{00000, 00111, 11100, 11011\}$은 차원이 $2$인 선형 부호이고 최소 거리가 $3$입니다. (2)의 한계 $5 - 2 + 1 = 4$보다 작습니다. 실제로 처음 두 자리로 제한하면 $00111$과 $00000$이 모두 $00$이 되어, 이 선형 부호에서는 $k$개의 자리로 제한하는 함수가 단사가 아닐 수 있습니다.
:::

## 확인 질문

:::check[길이 5인 이진 블록 부호의 최소 거리가 3이면 부호어는 많아야 몇 개인가? 해밍 한계와 비교하라.]
싱글턴 한계는 $|C| \le 2^{5-3+1} = 8$입니다. 해밍 한계는 반지름이 $1$인 해밍 공의 원소가 $6$개이므로 $6|C| \le 32$, 곧 $|C| \le 5$를 줍니다. 이 경우에는 해밍 한계가 더 강합니다.
:::

:::check[차원이 $n$인 선형 부호에서 (2)는 무엇을 말하는가?]
$d_{\min}(C) \le 1$이므로 최소 거리가 $1$입니다. 차원이 $n$인 선형 부호는 $F^n$ 자신이고([[linear-code|선형 부호]]의 (1)의 (ii)), 실제로 최소 거리가 $1$입니다.
:::
