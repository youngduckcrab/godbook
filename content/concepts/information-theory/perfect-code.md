---
title: 완전 부호
title_en: Perfect Code
aliases: [완전한 블록 부호, t 개 이하의 오류를 정정하는 완전 부호, perfect code, perfect t-error-correcting code]
kind: definition
field: information-theory
msc: ["94B25", "94B65"]
level: undergrad
summary: t 개 이하의 오류를 정정하는 블록 부호 C 가 해밍 한계를 등호로 만족할 때, 곧 부호어를 중심으로 하는 반지름 t 인 해밍 공들이 F^n 을 겹침 없이 덮을 때 C 를 t 개 이하의 오류를 정정하는 완전 부호라 한다. t = 0 이면 F^n 전체뿐이고, 부호어가 둘 이상인 완전 부호는 최소 거리가 2t + 1 이어서 t 가 하나로 정해진다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, prime-power-divisors, ring-examples, integral-domain, finite-sums-in-a-ring, sum-over-a-finite-set, binomial-coefficient, number-of-subsets-of-given-size, counting-by-fibres, field, vector-space-over-a-field, number-of-elements-of-finite-vector-space, dimension-over-a-field, order-of-a-finite-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code, linear-code-examples, hamming-ball-size, hamming-bound]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Example 8.4 와 Table 8.5, p.94; Block Codes 소절의 Example 8.14 와 Table 8.15, p.98; 8.6절 Exercise 26(d), p.112–113"
    checked: original
    note: "출처는 이 항목의 뜻의 완전 부호를 정의하지 않는다(책 전체에서 'perfect', 'packing', 'sphere' 를 찾았고 8장과 22장의 연습문제를 읽었다). 'perfect' 가 부호에 쓰인 곳은 Exercise 26(d) 하나이고, 거기서는 i 번째 열이 i 의 이진 표기인 검사 행렬로 정한 이진 해밍 부호 가운데 'Hamming codes having the maximum possible number of information bits with k check bits are called perfect' 라 하고, 그렇지 않은 것을 'shortened' 라 부른다. 이것은 해밍 부호 안에서 길이를 비교하는 이름이고, 해밍 한계의 등호로 정한 이 항목의 정의와 다르다. Table 8.5 는 길이 3 인 이진 단어 여덟 개가 000 과 111 가운데 꼭 하나와 거리가 1 이하라는 것을 표로 보인다. 이것은 반복 부호 {000, 111} 이 이 항목의 (1)의 뜻에서 1 개 이하의 오류를 정정하는 완전 부호라는 것과 같은 내용이다. t = 0 인 경우를 정의에 넣을지, 부호어가 하나인 블록 부호를 어떻게 다룰지는 이 항목이 정한 것이다. 반례 '최소 거리가 3인데 완전 부호가 아닌 이진 선형 부호' 의 C 는 Example 8.14 의 블록 부호 {00000, 00111, 11100, 11011} 이고, 출처는 Table 8.15 로 그 거리를 적어 'a single error-correcting code' 라고 한다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.2절 Background, Theorem 1.1 뒤 문단, p.3"
    checked: original
    note: "출처는 Theorem 1.1(최소 거리 d = 2e + 1 인 부호의 구 채우기 한계)에서 'If equality holds, then C is called a perfect code' 라고 정의하고, 'Equivalently, C is perfect if the spheres of radius e around all codewords cover the whole space F^n' 이라고 덧붙인다. 앞 문장이 이 항목의 정의, 뒤 문장이 (1)의 덮개 꼴에 해당한다. 출처의 정의는 d = 2e + 1 인 부호에 대한 것이어서 부호어가 둘 이상인 경우만 다루고, 이 항목은 정정 능력으로 정의해 t = 0 과 부호어가 하나 이하인 경우까지 넣었다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "1. Introduction, p.2; 2.2 Properties of completely regular and Hamming codes, p.8"
    checked: original
    note: "출처는 2쪽에서 packing radius e = ⌊(d − 1)/2⌋ 와 covering radius ρ 를 정의하고 'Clearly e ≤ ρ, with equality if and only if C is perfect' 라고 적는다. 이것은 (1)의 덮개 꼴을 반지름으로 말한 것이다. 8쪽은 'The only self-dual perfect code is the ternary Hamming [4, 2, 3]_3 code' 라고 적는데, 예시 '원소가 셋인 체 위의 길이 4, 차원 2인 선형 부호'가 같은 매개변수의 자기 쌍대 완전 부호이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 부호어, $|C|$, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이며, "$t$개 이하의 오류를 정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이고, 해밍 공과 그 원소의 개수 $\sum_{i=0}^{t} C(n, i)(q - 1)^i$는 [[hamming-ball-size|해밍 공의 원소의 개수]]의 것이며, 해밍 한계는 [[hamming-bound|해밍 한계]]의 것이다.

**완전 부호.** $F$가 유한체, $q = |F|$, $n$이 자연수이고 $C$가 $F$ 위의 길이 $n$인 블록 부호이며 $t$가 $0$ 이상인 정수라 하자. $C$가 **$t$개 이하의 오류를 정정하는 완전 부호**(perfect code correcting $t$ errors)인 것은 정확히 $C$가 $t$개 이하의 오류를 정정하고
$$
|C| \cdot \sum_{i=0}^{t} C(n, i)(q - 1)^i = q^n
$$
일 때이다. 곧 해밍 한계에서 등호가 성립할 때이다. 어떤 $0$ 이상인 정수 $t$에 대하여 $t$개 이하의 오류를 정정하는 완전 부호인 블록 부호를 **완전 부호**(perfect code)라 한다.

다음이 성립한다. 아래에서 $F$, $q$, $n$, $C$, $t$는 위와 같다.

1. (덮개로 쓴 꼴) $C$가 $t$개 이하의 오류를 정정하는 완전 부호인 것은 정확히 모든 $y \in F^n$에 대하여 $d_{\mathrm{H}}(c, y) \le t$인 부호어 $c$가 꼭 하나 있을 때이다.
2. ($t = 0$) $C$가 $0$개 이하의 오류를 정정하는 완전 부호인 것은 정확히 $C = F^n$일 때이다.
3. (부호어가 하나 이하)
   - (i) 공집합은 완전 부호가 아니다.
   - (ii) $|C| = 1$이면, $C$가 $t$개 이하의 오류를 정정하는 완전 부호인 것은 정확히 $t \ge n$일 때이다.
4. (부호어가 둘 이상) $|C| \ge 2$라 하자.
   - (i) $C$가 $t$개 이하의 오류를 정정하는 완전 부호이면 $d_{\min}(C) = 2t + 1$이다.
   - (ii) $d_{\min}(C) = 2t + 1$이고 정의의 등식이 성립하면, $C$는 $t$개 이하의 오류를 정정하는 완전 부호이다.
   - (iii) $C$가 완전 부호이면 $d_{\min}(C)$는 홀수이고, $C$가 $t$개 이하의 오류를 정정하는 완전 부호가 되는 $t$는 $d_{\min}(C) = 2t + 1$인 정수 하나뿐이다. 특히 $d_{\min}(C)$가 짝수이면 $C$는 완전 부호가 아니다.
5. (선형 부호) $C$가 차원이 $k$인 선형 부호이면, $C$가 $t$개 이하의 오류를 정정하는 완전 부호인 것은 정확히 $C$가 $t$개 이하의 오류를 정정하고
   $$
   \sum_{i=0}^{t} C(n, i)(q - 1)^i = q^{n-k}
   $$
   일 때이다. 특히 $C$가 $1$개 이하의 오류를 정정하는 완전 부호인 것은 정확히 $C$가 $1$개 이하의 오류를 정정하고 $1 + n(q - 1) = q^{n-k}$일 때이다.
:::

:::english
Finite fields, block codes, codewords, $|C|$ and $d_{\min}(C)$ are as in the entry on block codes and minimum distance; "corrects $t$ or fewer errors" is as in the entry on error-detecting and error-correcting capability; Hamming balls and their size are as in the entry on the size of a Hamming ball; the Hamming bound is as in its entry.

**Perfect code.** Let $F$ be a finite field, $q = |F|$, $n$ a natural number, $C$ a block code of length $n$ over $F$ and $t \ge 0$ an integer. $C$ is a **perfect code correcting $t$ errors** exactly when $C$ corrects $t$ or fewer errors and $|C| \cdot \sum_{i=0}^{t} C(n, i)(q - 1)^i = q^n$, that is, when equality holds in the Hamming bound. A block code that is a perfect code correcting $t$ errors for some integer $t \ge 0$ is called a **perfect code**.

The following hold, with $F$, $q$, $n$, $C$, $t$ as above.

1. (Covering form) $C$ is a perfect code correcting $t$ errors exactly when for every $y \in F^n$ there is exactly one codeword $c$ with $d_{\mathrm{H}}(c, y) \le t$.
2. ($t = 0$) $C$ is a perfect code correcting $0$ errors exactly when $C = F^n$.
3. (At most one codeword) (i) The empty set is not a perfect code. (ii) If $|C| = 1$, then $C$ is a perfect code correcting $t$ errors exactly when $t \ge n$.
4. (At least two codewords) Suppose $|C| \ge 2$. (i) If $C$ is a perfect code correcting $t$ errors, then $d_{\min}(C) = 2t + 1$. (ii) If $d_{\min}(C) = 2t + 1$ and the equality in the definition holds, then $C$ is a perfect code correcting $t$ errors. (iii) If $C$ is a perfect code, then $d_{\min}(C)$ is odd and the only $t$ for which $C$ is a perfect code correcting $t$ errors is the integer with $d_{\min}(C) = 2t + 1$. In particular, if $d_{\min}(C)$ is even, $C$ is not a perfect code.
5. (Linear codes) If $C$ is a linear code of dimension $k$, then $C$ is a perfect code correcting $t$ errors exactly when $C$ corrects $t$ or fewer errors and $\sum_{i=0}^{t} C(n, i)(q - 1)^i = q^{n-k}$. In particular, $C$ is a perfect code correcting $1$ error exactly when $C$ corrects $1$ or fewer errors and $1 + n(q - 1) = q^{n-k}$.
:::

## 직관

해밍 한계는 부호어를 중심으로 한 반지름 $t$인 해밍 공들이 서로 겹치지 않는다는 데서 나왔습니다. 완전 부호는 그 공들이 겹치지 않을 뿐 아니라 $F^n$을 남김없이 덮는 블록 부호입니다. 그러면 받은 단어마다 거리 $t$ 안에 부호어가 꼭 하나 있어서, 오류가 $t$개 이하이면 늘 바로잡고, $t$개보다 많으면 늘 엉뚱한 부호어로 잘못 바로잡습니다. 빈자리가 없으므로 "모르겠다"고 답할 단어가 없습니다.

부호어가 둘 이상인 완전 부호는 최소 거리가 정확히 $2t + 1$이어야 합니다. 최소 거리가 $2t + 2$ 이상이면, 거리가 최소 거리인 두 부호어 $c$, $c'$ 사이에서 $c$로부터 $t + 1$걸음 간 단어 $w$를 잡을 수 있습니다. $w$는 $c$와 $c'$ 모두에서 거리가 $t$보다 멀고, $w$에서 거리 $t$ 안에 다른 부호어가 있다면 그 부호어와 $c$ 사이의 거리가 $2t + 1$ 이하가 되어 최소 거리와 어긋납니다. 그래서 $w$는 어느 해밍 공에도 들지 않습니다. 따라서 최소 거리가 짝수인 블록 부호는 완전 부호가 될 수 없습니다.

$t = 0$이면 반지름이 $0$인 공은 부호어 자신뿐이므로 덮으려면 모든 단어가 부호어여야 합니다. 이 경우를 정의에서 빼지 않았으므로 $F^n$ 자신도 완전 부호입니다. 부호어가 하나뿐인 블록 부호는 최소 거리가 정해지지 않지만, 반지름이 $n$ 이상인 공 하나가 $F^n$ 전체이므로 그런 $t$에서 정의의 등식을 만족합니다. 이런 경우들은 정의를 따르면 나오는 것이고, 오류를 바로잡는 데는 쓸모가 없습니다.

## 증명

:::idea
(1)은 해밍 한계의 등호 조건이다. (4)의 (i)은 최소 거리를 실현하는 두 부호어 사이의 중간 단어 가운데 한 부호어에서 거리가 $t + 1$인 것을 잡아, 덮개의 조건이 그 단어에서 깨진다는 것을 보인다.
:::

:::proof
정수의 계산과 부등식은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1), (L2), [[prime-number]]의 (Z1), (Z3)으로 다룬다. 증명 안에서 $m_t = \sum_{i=0}^{t} C(n, i)(q - 1)^i$로 둔다.

**(1)의 증명.** $C$가 $t$개 이하의 오류를 정정하는 완전 부호이면, [[hamming-bound|해밍 한계]]의 (4)에 의해 모든 $y$에 대하여 거리 $t$ 안의 부호어가 있고 그것은 하나뿐이다. 거꾸로 모든 $y$에 대하여 거리 $t$ 안의 부호어가 꼭 하나 있으면, 많아야 하나라는 것이 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 정정의 정의이므로 $C$는 $t$개 이하의 오류를 정정하고, 해밍 한계의 (4)에 의해 등식이 성립한다.

**(2)의 증명.** [[hamming-ball-size|해밍 공의 원소의 개수]]의 (4)에 의해 $m_0 = 1$이다. 오류 검출 능력과 정정 능력의 (1)에 의해 모든 블록 부호는 $0$개 이하의 오류를 정정하므로, $C$가 $0$개 이하의 오류를 정정하는 완전 부호인 것은 정확히 $|C| = q^n$일 때이다. $C \subseteq F^n$이고 $F^n$은 원소가 $q^n$개이므로([[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소의 개수]]의 (2)), [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 이것은 정확히 $C = F^n$일 때이다.

**(3)의 증명.** (i): $C = \emptyset$이면 모든 $t$에서 $|C| \cdot m_t = 0$이고, [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (iv)에 의해 $q^n$은 자연수이므로 $0 \ne q^n$이다.

(ii): $C = \{c\}$라 하자. 오류 검출 능력과 정정 능력의 (2)에 의해 $C$는 $t$개 이하의 오류를 정정한다. $t \ge n$이면 해밍 공의 원소의 개수의 (3)에 의해 $1 \cdot m_t = q^n$이다. $t < n$이면, 모든 $j$에서 $y_j = c_j + 1$인 $y \in F^n$을 잡는다. 체에서 $1 \ne 0$이므로 $y_j \ne c_j$이고, [[hamming-distance|해밍 거리]]의 (1)에 의해 $d_{\mathrm{H}}(c, y) = n > t$이다. 따라서 $y$에서 거리 $t$ 안에 부호어가 없으므로 (1)에 의해 $C$는 $t$개 이하의 오류를 정정하는 완전 부호가 아니다.

**(4)의 증명.** (i): $C$가 $t$개 이하의 오류를 정정하는 완전 부호라 하고 $d = d_{\min}(C)$라 하자. 오류 검출 능력과 정정 능력의 (4)에 의해 $d \ge 2t + 1$이다. $d \ne 2t + 1$이라고 하고 어긋남을 이끌자. 그러면 $2t + 1 < d$이므로 (Z1)에 의해 $2t + 2 \le d$이다. [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (2)의 (ii)에 의해 $c \ne c'$이고 $d_{\mathrm{H}}(c, c') = d$인 부호어 $c$, $c'$이 있다. $0 \le t + 1 \le d$이므로 해밍 거리의 (4)에 의해
$$
\begin{aligned}
d_{\mathrm{H}}(c, w) &= t + 1, \\
d_{\mathrm{H}}(w, c') &= d - t - 1
\end{aligned}
$$
인 $w \in F^n$이 있다. (1)에 의해 $d_{\mathrm{H}}(c'', w) \le t$인 부호어 $c''$이 있다. $d_{\mathrm{H}}(c, w) = t + 1 > t$이므로 $c'' \ne c$이다. 한편 해밍 거리의 (2)의 (ii), (iii)에 의해
$$
\begin{aligned}
d_{\mathrm{H}}(c, c'') &\le d_{\mathrm{H}}(c, w) + d_{\mathrm{H}}(w, c'') \\
&\le (t + 1) + t = 2t + 1 < d
\end{aligned}
$$
이고, 이것은 블록 부호와 최소 거리의 (3)의 (i)에 의해 $c'' \ne c$에서 나오는 $d_{\mathrm{H}}(c, c'') \ge d$와 어긋난다((L1)). 따라서 $d = 2t + 1$이다.

(ii): 오류 검출 능력과 정정 능력의 (4)에 의해 $C$는 $t$개 이하의 오류를 정정하므로 정의에서 나온다.

(iii): $C$가 $t$개 이하의 오류를 정정하는 완전 부호이면 (i)에 의해 $d_{\min}(C) = 2t + 1$이므로 $d_{\min}(C)$는 홀수이다. $t'$에서도 그렇다면 $2t + 1 = 2t' + 1$이고, (Z7)에 의해 $2t = 2t'$이며 [[integral-domain|정역]]의 (1), (2)에 의해 $t = t'$이다. $d_{\min}(C)$가 짝수이면 [[even-and-odd]]에서 받아들인 사실에 의해 홀수가 아니므로 $C$는 완전 부호가 아니다.

**(5)의 증명.** [[linear-code|선형 부호]]의 (1)의 (iii)에 의해 $|C| = q^k$이고, 선형 부호의 (1)의 (ii)와 소수의 거듭제곱인 약수의 (1)의 (ii)에 의해 $q^n = q^k \cdot q^{n-k}$이다. 같은 항목의 (1)의 (iv)에 의해 $q^k \ne 0$이므로, 정역의 (1), (2)에 의해 $q^k m_t = q^k q^{n-k}$인 것은 정확히 $m_t = q^{n-k}$일 때이다. $t = 1$이면 해밍 공의 원소의 개수의 (4)에 의해 $m_1 = 1 + n(q - 1)$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 3인 이진 반복 부호]
$F = \mathbb{Z}_2$, $C = \{000, 111\}$이면 $d_{\min}(C) = 3 = 2 \cdot 1 + 1$이고, 반지름이 $1$인 해밍 공의 원소가 $1 + 3 = 4$개이므로 $|C| \cdot 4 = 8 = 2^3$입니다. (4)의 (ii)에 의해 $C$는 $1$개 이하의 오류를 정정하는 완전 부호입니다. 실제로 단어 여덟 개 가운데 $000, 001, 010, 100$은 $000$에서, $111, 110, 101, 011$은 $111$에서 거리가 $1$ 이하입니다.
:::

:::example[원소가 셋인 체 위의 길이 4, 차원 2인 선형 부호]
[[linear-code-examples|선형 부호의 예]]의 (3)의 선형 부호 $C \subseteq \mathbb{Z}_3^4$는 차원이 $2$이고 $d_{\min}(C) = 3$이어서 $1$개 이하의 오류를 정정합니다. $1 + 4 \cdot 2 = 9 = 3^{4-2}$이므로 (5)에 의해 $C$는 $1$개 이하의 오류를 정정하는 완전 부호입니다.
:::

:::counterexample[최소 거리가 3인데 완전 부호가 아닌 이진 선형 부호]
$F = \mathbb{Z}_2$에서 $C = \{00000, 00111, 11100, 11011\}$은 차원이 $2$인 선형 부호이고 최소 거리가 $3$이어서 $1$개 이하의 오류를 정정합니다. 그러나 $1 + 5 = 6 \ne 2^{5-2} = 8$이므로 (5)에 의해 $1$개 이하의 오류를 정정하는 완전 부호가 아니고, $d_{\min}(C) = 3$이므로 (4)의 (iii)에 의해 다른 $t$에서도 완전 부호가 아닙니다. 예컨대 $01010$은 네 부호어에서 거리가 차례로 $2, 3, 3, 2$여서 어느 부호어의 반지름 $1$인 해밍 공에도 들지 않습니다. (4)의 (i)의 $d_{\min}(C) = 2t + 1$은 완전 부호이기 위한 필요조건이지 충분조건은 아닙니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$이고 $C = F^3$이면 $C$는 몇 개 이하의 오류를 정정하는 완전 부호인가?]
$0$개입니다. (2)에 의해 $C$는 $0$개 이하의 오류를 정정하는 완전 부호입니다. $|C| = 125 \ge 2$이고 $d_{\min}(C) = 1 = 2 \cdot 0 + 1$이므로 (4)의 (iii)에 의해 그런 $t$는 $0$ 하나뿐입니다.
:::

:::check[$F = \mathbb{Z}_2$, $n = 6$인 블록 부호 가운데 $1$개 이하의 오류를 정정하는 완전 부호가 있는가?]
없습니다. 그런 $C$가 있으면 $|C| \cdot (1 + 6) = 64$이어야 하는데 $64$는 $7$의 배수가 아닙니다.
:::
