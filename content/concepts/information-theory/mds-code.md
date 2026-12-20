---
title: MDS 부호
title_en: Maximum Distance Separable Code
aliases: [MDS 선형 부호, 최대 거리 분리 부호, MDS code, maximum distance separable code]
kind: definition
field: information-theory
msc: ["94B05", "94B65"]
level: undergrad
summary: 차원이 k ≥ 1 인 선형 부호의 최소 거리가 싱글턴 한계의 끝값 n − k + 1 과 같을 때 MDS 부호라 한다. MDS 부호에서는 아무 k 개의 자리에 아무 값을 정해도 그 값을 갖는 부호어가 꼭 하나 있고, 거꾸로 이 성질이 있으면 MDS 부호이다. F^n, 반복 부호, 합이 0 인 부호는 MDS 부호이고, 차원이 n 보다 작은 MDS 부호의 쌍대 부호도 MDS 부호이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, prime-number, well-ordering-principle, prime-power-divisors, number-of-functions, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, order-of-a-finite-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, block-code-examples, linear-code, minimum-distance-of-linear-code, standard-bilinear-form-on-fn, dual-code, linear-code-examples, singleton-bound]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Example 8.2, p.92–93, Example 8.4, p.94, Example 8.14 와 Table 8.15, p.98; 8.2절 Example 8.19, p.100; 8.6절 Exercise 25, p.112"
    checked: original
    note: "출처는 MDS 부호를 정의하지 않는다(책 전체에서 'MDS', 'maximum distance', 'separable', 'Singleton' 을 찾았다. 'separable' 은 22장과 23장의 분리 다항식·분리 확대(그 연습문제 힌트와 찾아보기 포함)에만 있고 나머지는 0 건이다. 8장과 22장의 연습문제를 읽었다). (3)의 예 가운데 반복 부호는 출처 Example 8.4(p.94)의 0 을 (000) 으로, 1 을 (111) 로 보내는 부호를 아무 유한체와 길이로 넓힌 것이고(Example 8.2 는 n 비트 메시지 전체를 세 번 되풀이한다), 합이 0 인 부호는 Example 8.19(짝수 패리티 부호)의 블록 부호를 아무 유한체로 넓힌 것이며, 출처는 그 최소 거리와 차원을 이 항목처럼 n − k + 1 과 견주지 않는다. Exercise 25 는 이진 선형 부호의 쌍대 부호 C^⊥ 를 정의하고 그것이 (n, n − k)-선형 부호임을 보이라고 한다. (4)는 쌍대 부호의 차원 n − k 를 쓴다. 반례 '어떤 k 개의 자리로는 부호어가 정해지지만 MDS 부호가 아닌 선형 부호' 의 C 는 Example 8.14 와 Table 8.15(p.98)의 블록 부호이다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "1. Introduction, p.3; 2.2 Properties of completely regular and Hamming codes, p.8; 2.3 MDS and Griesmer codes, Proposition 12, p.9; 3. Trivial MDS codes, p.10; 4.3 MDS codes with length n ≤ q ≤ 5, p.14, Theorem 23 과 그 증명, p.15–16"
    checked: original
    note: "출처는 3쪽에서 싱글턴 한계 d ≤ n − k + 1 의 등호가 성립하는 [n, k, d]_q 부호를 'maximum distance separable (MDS) code' 라 부른다. 이 항목의 정의와 같다. 10쪽은 'Trivial MDS [n, k, d]_q codes are those with k = 1 or k ≥ n − 1' 이라 하고 반복 부호 [n, 1, n]_q 와 그 쌍대 부호 [n, n − 1, 2]_q 를 든다. 이것이 (3)의 (ii), (iii)과 같은 대상이고, 반복 부호와 그 쌍대 부호가 함께 MDS 라는 것은 (4)의 한 경우이다. 8쪽은 해밍 부호 [n, n − m, 3]_q 가 'an MDS code if and only if m = 2' 라 하고 [4, 2, 3]_3 을 자기 쌍대 해밍 부호로 들며, 예시 '원소가 셋인 체 위의 자기 쌍대 MDS 부호'가 같은 매개변수의 부호이다. 14쪽은 'all binary MDS codes are trivial' 이라고 적는다. 9쪽 Proposition 12 는 'All the following results on MDS codes can be found in [15, Sect. 7.4]' 라 하고 증명 없이 (i) 'C^⊥ is MDS' 와 (ii) 해밍 무게가 d 인 부호어가 C(n, d)(q − 1) 개라는 것을 적는다. (i)이 이 항목의 (4)와 같은 진술이고(출처는 0 < k < n 을 가정한다), (ii)는 확인 질문 'MDS 부호의 $0$이 아닌 부호어의 해밍 무게가 모두 $n - k + 2$ 이상일 수 있는가?' 와 같은 결론(해밍 무게가 n − k + 1 인 부호어가 있다)을 준다. Theorem 23 (iv)(15–16쪽)는 원소가 다섯인 체 위의 [4, 2, 3]_5 부호를 행이 (1, 0, 1, 1), (0, 1, 2, 3) 인 생성 행렬로 적는데, 예시 '원소가 다섯인 체 위의 길이 4, 차원 2인 MDS 부호' 와 매개변수가 같다. 그 부호는 (1, 1, 1, 1) 을 부호어로 갖지 않으므로 예시의 부호와 같은 집합은 아니다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 부호어, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이고, 쌍대 부호 $C^{\perp}$는 [[dual-code|쌍대 부호]]의 것, $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 것이다. 반복 부호 $R_n$과 합이 $0$인 부호 $U_n$은 [[block-code-examples|블록 부호의 예]]의 (2), (3)의 것이다. 싱글턴 한계는 [[singleton-bound|싱글턴 한계]]의 것이고, 함수의 제한 $x|_J$와 $F^J$는 그 항목에서처럼 [[adding-or-removing-an-element]]와 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다.

**MDS 부호.** $F$가 유한체, $n$이 자연수이고 $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $k \ge 1$이라 하자. 싱글턴 한계의 (2)에 의해 $d_{\min}(C) \le n - k + 1$이다. 등호
$$
d_{\min}(C) = n - k + 1
$$
이 성립할 때 $C$를 **MDS 부호**(maximum distance separable code)라 한다. 차원이 $0$인 선형 부호는 최소 거리가 정해지지 않으므로 MDS 부호라 하지 않는다.

다음이 성립한다. 아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수, $N = \{1, \dots, n\}$이고, $C$는 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $k \ge 1$이다.

1. (판정) 다음 셋은 서로 같다.
   - (가) $C$는 MDS 부호이다.
   - (나) $d_{\min}(C) \ge n - k + 1$이다.
   - (다) $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge n - k + 1$이다.
2. (아무 $k$개의 자리)
   - (i) $C$가 MDS 부호이면, $N$의 부분집합 $J$로서 원소를 $k$개 갖는 모든 $J$에 대하여 $c$에 $c|_J$를 대응시키는 함수 $C \to F^J$는 전단사이다. 곧 $J$ 위의 아무 함수 $g : J \to F$에 대하여 $c|_J = g$인 부호어 $c$가 꼭 하나 있다.
   - (ii) 거꾸로, 원소를 $k$개 갖는 $N$의 모든 부분집합 $J$에 대하여 $c$에 $c|_J$를 대응시키는 함수 $C \to F^J$가 단사이면 $C$는 MDS 부호이다.
3. (예) 다음은 모두 MDS 부호이다.
   - (i) $F^n$ 자신. 차원은 $n$이고 최소 거리는 $1$이다.
   - (ii) 반복 부호 $R_n$. 차원은 $1$이고 최소 거리는 $n$이다.
   - (iii) $n \ge 2$일 때 합이 $0$인 부호 $U_n$. 차원은 $n - 1$이고 최소 거리는 $2$이다.
4. (쌍대 부호) $C$가 MDS 부호이고 $k \le n - 1$이면 $C^{\perp}$는 차원이 $n - k$인 MDS 부호이다. $k = n$이면 $C^{\perp} = \{0\}$이어서 MDS 부호가 아니다.
:::

:::english
Finite fields, codewords and $d_{\min}(C)$ are as in the entry on block codes and minimum distance; $\operatorname{wt}$ is the Hamming weight; linear codes and their dimension, dual codes $C^{\perp}$ and $x \cdot y$ are as in their entries; $R_n$ and $U_n$ are the repetition code and the zero-sum code; the Singleton bound, $x|_J$ and $F^J$ are as in the entry on the Singleton bound.

**MDS code.** Let $F$ be a finite field, $n$ a natural number and $C$ a linear code of length $n$ over $F$ of dimension $k \ge 1$. By the Singleton bound, $d_{\min}(C) \le n - k + 1$. When equality $d_{\min}(C) = n - k + 1$ holds, $C$ is called an **MDS code** (maximum distance separable code). A linear code of dimension $0$ has no minimum distance and is not called an MDS code.

The following hold, where $F$ is a finite field, $q = |F|$, $n$ a natural number, $N = \{1, \dots, n\}$ and $C$ a linear code of length $n$ over $F$ of dimension $k \ge 1$.

1. (Criterion) The following are equivalent: (a) $C$ is an MDS code; (b) $d_{\min}(C) \ge n - k + 1$; (c) $\operatorname{wt}(c) \ge n - k + 1$ for every nonzero $c \in C$.
2. (Any $k$ positions) (i) If $C$ is an MDS code, then for every $J \subseteq N$ with $k$ elements the function $C \to F^J$ sending $c$ to $c|_J$ is bijective; that is, for every function $g : J \to F$ there is exactly one codeword $c$ with $c|_J = g$. (ii) Conversely, if for every $J \subseteq N$ with $k$ elements the function $C \to F^J$ sending $c$ to $c|_J$ is injective, then $C$ is an MDS code.
3. (Examples) The following are MDS codes: (i) $F^n$ itself, of dimension $n$ and minimum distance $1$; (ii) the repetition code $R_n$, of dimension $1$ and minimum distance $n$; (iii) for $n \ge 2$, the zero-sum code $U_n$, of dimension $n - 1$ and minimum distance $2$.
4. (Dual codes) If $C$ is an MDS code and $k \le n - 1$, then $C^{\perp}$ is an MDS code of dimension $n - k$. If $k = n$, then $C^{\perp} = \{0\}$, which is not an MDS code.
:::

## 직관

싱글턴 한계는 선형 부호의 최소 거리가 $n - k + 1$을 넘지 못한다고 말합니다. MDS 부호는 그 끝값에 닿는 선형 부호, 곧 길이와 차원을 정했을 때 최소 거리가 가장 큰 선형 부호입니다.

(2)는 MDS 부호를 자리로 보는 다른 그림입니다. 부호어는 $q^k$개이고 $k$개의 자리에 놓일 값의 조합도 $q^k$가지인데, MDS 부호에서는 어느 $k$개의 자리를 골라도 그 자리의 값이 부호어를 정확히 하나 정합니다. 그래서 받은 단어에서 많아야 $n - k$개의 자리가 지워져 값을 모르게 되어도, 남은 자리 가운데 $k$개만 있으면 보낸 부호어를 되찾을 수 있습니다.

(4)는 MDS라는 성질이 쌍대 부호로 넘어간다는 것입니다. 길이가 $2$ 이상이면 반복 부호와 합이 $0$인 부호가 서로의 쌍대 부호이고 둘 다 MDS 부호인 것이 그 예입니다.

## 증명

:::idea
(1)은 싱글턴 한계의 부등식과 최소 해밍 무게이다. (2)의 (i)은 싱글턴 한계의 (1)의 (i)이 주는 단사를 원소의 개수로 전단사로 올린 것이다. (4)에서는 $C^{\perp}$의 $0$이 아닌 원소 $y$의 해밍 무게가 $k$ 이하라고 하고, $y$의 $0$이 아닌 자리를 모두 품는 $k$개의 자리에서 한 자리만 $1$인 부호어를 (2)로 잡아 $y$와의 표준 쌍선형 형식의 값이 $0$이 아님을 보인다.
:::

:::proof
정수의 계산과 부등식은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1), (L2), [[prime-number]]의 (Z1)로 다룬다. [[linear-code|선형 부호]]의 (1)의 (ii)–(iv)에 의해 $1 \le k \le n$, $|C| = q^k \ge 2$이므로 $d_{\min}(C)$가 정해진다.

**정해진 개수의 부분집합.** $A$가 원소를 $a$개 갖는 집합이고 $0 \le r \le a$인 정수 $r$이 있으면 $A$의 부분집합으로서 원소를 $r$개 갖는 것이 있다. 실제로 전단사 $h : \{1, \dots, a\} \to A$를 잡으면 $h$는 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $h(\{1, \dots, r\})$는 원소를 $r$개 갖는다.

**(1)의 증명.** (가) ⇒ (나)는 정의에서 나온다. (나)이면 [[singleton-bound|싱글턴 한계]]의 (2)의 $d_{\min}(C) \le n - k + 1$과 (L2)에 의해 (가)이다. (나)와 (다)가 같다는 것은 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (2)의 (i)이다.

**(2)의 (i)의 증명.** $d_{\min}(C) = n - k + 1$이므로 $n - d_{\min}(C) + 1 = k$이다. $J$가 원소를 $k$개 가지면 싱글턴 한계의 (1)의 (i)에 의해 $r(c) = c|_J$로 둔 $r : C \to F^J$는 단사이고, 유한집합의 상의 (2)에 의해 $|r(C)| = |C| = q^k$이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $F^J$도 원소가 $q^k$개이므로, $r(C) \subseteq F^J$와 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $r(C) = F^J$이다. 따라서 $r$은 전단사이다.

**(2)의 (ii)의 증명.** (1)의 (다)를 보이자. $c \in C$이고 $c \ne 0$인데 $\operatorname{wt}(c) \le n - k$라고 하자. $Z = \{j \in N : c_j = 0\}$은 $N - \{j \in N : c_j \ne 0\}$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 원소를 $n - \operatorname{wt}(c) \ge k$개 갖는다. 위의 사실에 의해 $Z$의 부분집합 $J$로서 원소를 $k$개 갖는 것이 있다. 그러면 $c|_J$와 $0|_J$는 모두 $J$ 위에서 값이 $0$인 함수이고, $0 \in C$이며 $c \ne 0$이므로 $c|_J$를 대응시키는 함수가 단사라는 가정과 어긋난다. 따라서 (다)가 성립하고, (1)에 의해 $C$는 MDS 부호이다.

**(3)의 증명.** (i): [[linear-code|선형 부호]]의 (4)에 의해 $F^n$은 차원이 $n$인 선형 부호이고, [[block-code-examples|블록 부호의 예]]의 (1)에 의해 $d_{\min}(F^n) = 1 = n - n + 1$이다. (ii): [[linear-code-examples|선형 부호의 예]]의 (1)의 (i)에 의해 $R_n$은 차원이 $1$이고, 블록 부호의 예의 (2)의 (ii)에 의해 $d_{\min}(R_n) = n = n - 1 + 1$이다. (iii): 선형 부호의 예의 (1)의 (ii)에 의해 $U_n$은 차원이 $n - 1$이고, 블록 부호의 예의 (3)에 의해 $d_{\min}(U_n) = 2 = n - (n - 1) + 1$이다.

**(4)의 증명.** $k = n$이면 선형 부호의 (1)의 (ii)에 의해 $C = F^n$이고, [[dual-code|쌍대 부호]]의 (2)의 (iii)에 의해 $C^{\perp} = \{0\}$은 차원이 $0$이다.

$k \le n - 1$이라 하자. 쌍대 부호의 (1), (3)에 의해 $C^{\perp}$는 차원이 $n - k \ge 1$인 선형 부호이다. (1)을 $C^{\perp}$에 쓰면, $y \ne 0$인 모든 $y \in C^{\perp}$에서 $\operatorname{wt}(y) \ge n - (n - k) + 1 = k + 1$임을 보이면 된다. $y \in C^{\perp}$, $y \ne 0$인데 $\operatorname{wt}(y) \le k$라고 하고 어긋남을 이끌자.

$S = \{i \in N : y_i \ne 0\}$이라 하면 $|S| = \operatorname{wt}(y)$이고, [[hamming-weight|해밍 무게]]의 (2)에 의해 $|S| \ge 1$이므로 $j \in S$가 있다. 서로소인 합집합의 원소의 개수의 (2)에 의해 $N - S$는 원소를 $n - |S|$개 갖고, $k \le n$이므로 $0 \le k - |S| \le n - |S|$이다. 위의 사실에 의해 $N - S$의 부분집합 $P$로서 원소를 $k - |S|$개 갖는 것이 있고, $J = S \cup P$는 서로소인 합집합의 원소의 개수의 (1)에 의해 원소를 $k$개 갖는다.

$g : J \to F$를 $g(j) = 1$, $i \in J - \{j\}$에서 $g(i) = 0$으로 두면, (2)의 (i)에 의해 $c|_J = g$인 $c \in C$가 있다. $i \in N$마다 $y_i c_i$를 보면, $i \notin S$이면 $y_i = 0$이고, $i \in S$이고 $i \ne j$이면 $i \in J$이므로 $c_i = g(i) = 0$이다. 따라서 $i \ne j$인 모든 $i$에서 $y_i c_i = 0$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)와 (4)의 (v)를 $F$ 자신에 써서
$$
y \cdot c = \sum_{i=1}^{n} y_i c_i = y_j c_j = y_j \ne 0
$$
이다. 그러나 $y \in C^{\perp}$이고 $c \in C$이므로 쌍대 부호의 정의와 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (1)의 (i)에 의해 $y \cdot c = 0$이어서 어긋난다. 따라서 $\operatorname{wt}(y) \ge k + 1$이고, $C^{\perp}$는 MDS 부호이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 다섯인 체 위의 길이 4, 차원 2인 MDS 부호]
$F = \mathbb{Z}_5$에서 $u = (1, 1, 1, 1)$, $v = (0, 1, 2, 3)$이라 하고 $C = \operatorname{span}_F(u, v)$라 합시다. 부호어는 $au + bv = (a, a + b, a + 2b, a + 3b)$ 꼴이고, $v$의 처음 두 좌표가 $0, 1$이므로 $au + bv = 0$이면 $a = 0$, $b = 0$이어서 $C$는 차원이 $2$입니다. $b = 0$, $a \ne 0$이면 해밍 무게가 $4$입니다. $b \ne 0$이면 $a + jb = 0$은 $F$에서 $j = -ab^{-1}$과 같은 말이고, $0, 1, 2, 3$은 $\mathbb{Z}_5$의 서로 다른 원소이므로 그런 $j \in \{0, 1, 2, 3\}$은 많아야 하나입니다. 따라서 해밍 무게가 $3$ 이상입니다. (1)에 의해 $d_{\min}(C) = 3 = 4 - 2 + 1$이고 $C$는 MDS 부호입니다. (2)의 (i)에 의해 아무 두 자리의 값으로 부호어가 정해집니다. 예컨대 둘째 자리가 $2$, 넷째 자리가 $1$인 부호어는 $a + b = 2$, $a + 3b = 1$에서 $2b = -1 = 4$, $b = 2$, $a = 0$이므로 $(0, 2, 4, 1)$ 하나뿐입니다.
:::

:::example[원소가 셋인 체 위의 자기 쌍대 MDS 부호]
[[linear-code-examples|선형 부호의 예]]의 (3)의 선형 부호 $C \subseteq \mathbb{Z}_3^4$는 차원이 $2$이고 $0$이 아닌 부호어 $8$개의 해밍 무게가 모두 $3 = 4 - 2 + 1$이므로 (1)에 의해 MDS 부호입니다. 같은 항목에 의해 $C^{\perp} = C$이므로 (4)가 말하는 쌍대 부호도 $C$ 자신입니다.
:::

:::counterexample[어떤 k 개의 자리로는 부호어가 정해지지만 MDS 부호가 아닌 선형 부호]
$F = \mathbb{Z}_2$에서 $C = \{00000, 00111, 11100, 11011\}$은 차원이 $2$인 선형 부호입니다. 첫째와 셋째 자리로 제한하면 부호어 넷이 $00, 01, 11, 10$으로 가서 전단사입니다. 그러나 첫째와 둘째 자리로 제한하면 $00000$과 $00111$이 모두 $00$으로 가므로, (2)의 (ii)의 가정은 "원소가 $k$개인 모든 $J$"여야 합니다. 실제로 $d_{\min}(C) = 3 < 5 - 2 + 1$이어서 $C$는 MDS 부호가 아닙니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_7$ 위의 길이 6, 차원 3인 MDS 부호는 몇 개 이하의 오류를 정정하는가?]
최소 거리가 $6 - 3 + 1 = 4$이므로, [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (4)에 의해 $1$개 이하의 오류를 정정하고 $2$개 이하의 오류는 정정하지 못합니다($4 \ge 2 \cdot 1 + 1$이고 $4 < 2 \cdot 2 + 1$).
:::

:::check[MDS 부호의 $0$이 아닌 부호어의 해밍 무게가 모두 $n - k + 2$ 이상일 수 있는가?]
그럴 수 없습니다. $k \ge 1$이면 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 해밍 무게가 $d_{\min}(C) = n - k + 1$인 $0$이 아닌 부호어가 있습니다.
:::
