---
title: 해밍 부호는 완전 부호이다
title_en: Hamming Codes Are Perfect
aliases: [해밍 부호의 완전성, 이진 완전 부호는 해밍 부호이다, Hamming codes are perfect, binary linear perfect single-error-correcting codes are Hamming codes]
kind: theorem
proof: full
field: information-theory
msc: ["94B05", "94B65"]
level: undergrad
summary: 해밍 부호는 1 개 이하의 오류를 정정하는 완전 부호이다. 곧 모든 단어에 거리가 1 이하인 부호어가 꼭 하나 있다. 거꾸로 부호어가 둘 이상인 이진 선형 부호가 1 개 이하의 오류를 정정하는 완전 부호이면 그 검사 행렬은 해밍 행렬이고, 그 부호는 이진 해밍 부호이다. 원소가 다섯인 체에서는 이 역이 성립하지 않는다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-power-divisors, field, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code, linear-code-examples, parity-check-matrix, single-error-correcting-criterion, binomial-coefficient, hamming-ball-size, hamming-bound, perfect-code, hamming-code, parameters-of-hamming-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercises 의 Exercise 26 (d), p.112–113"
    checked: original
    note: "출처 Exercise 26 (d)는 i 번째 열이 i 의 이진 표기인 이진 행렬로 정한 해밍 부호 가운데 'Hamming codes having the maximum possible number of information bits with k check bits are called perfect' 라 하고, 이어서 'Every possible syndrome except 0 occurs as a column' 이라고 적는다. 출처의 'perfect' 는 check bit 의 수가 같은 해밍 부호끼리 information bit 의 수를 견주는 이름이고, 이 항목이 쓰는 완전 부호(해밍 한계의 등호로 정한 것)와 다른 뜻이다. 출처의 'perfect' 해밍 부호는 이 사이트의 해밍 행렬(열의 순서를 이진 표기 순서로 둔 것)이 정하는 해밍 부호이고, 이 항목의 (1)에 의해 이 사이트의 뜻에서도 완전 부호이다. 'Every possible syndrome except 0 occurs as a column' 은 이 항목의 증명이 쓰는 해밍 부호의 (3)의 (ii)의 이진의 경우이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.3절 Perfect codes and designs 의 Example 1.12, p.14; Remark 1.4 와 그 뒤 표, p.14–15; 1.2절 Background 의 Theorem 1.1 과 그 뒤 문단, p.3; Example 1.8, p.12; Remark 1.4 표 뒤 문단, p.15"
    checked: original
    note: "출처 Example 1.12 는 어느 두 열도 일차종속이 아닌 F_q 위의 m × n 행렬(n = (q^m − 1)/(q − 1))이 검사 행렬인 부호에 대하여 반지름 1 인 구의 원소가 1 + n(q − 1) = q^m 개라는 것과 Sphere Packing Bound(Theorem 1.1)로 'this code is perfect' 라고 적는다. 이 항목의 (1)과 같은 셈이다. Theorem 1.1 뒤 문단은 등호가 성립하는 부호를 perfect 라 하고 'Equivalently, C is perfect if the spheres of radius e around all codewords cover the whole space' 라고 적는데, 이 항목의 (2)가 그 꼴이다. Example 1.8 은 이진 [7, 4, 3] Hamming code 를 'a perfect single-error-correcting code' 라고 적는다. Remark 1.4 는 해밍 부호가 'unique (up to equivalence)' 라고 적고, 그 뒤 표는 'up to equivalence' 로 자명하지 않은 선형 완전 부호를 해밍 부호와 두 골레이 부호로 늘어놓는다. 출처는 3쪽에서 두 부호가 equivalent 인 것을 좌표에 같은 치환을 적용해 한쪽에서 다른 쪽을 얻는 것으로 정한다. 출처의 해밍 부호는 열이 둘씩 일차독립인 행렬이 정하는 부호이므로, 반례 '열 하나에 2를 곱한 원소가 다섯인 체 위의 행렬'의 부호도 출처의 뜻에서는 해밍 부호이다. 이 항목의 (4)는 이진의 경우에 한해, 좌표를 바꾸지 않고 이 사이트의 뜻의 해밍 부호가 된다는 것을 진술한다. 확인 질문 '길이 $7$, 차원 $4$이고 최소 거리가 $3$인 이진 선형 부호는 해밍 부호인가?' 는 Example 1.8 이 'a binary [7, 4, 3] Hamming code' 라 부르는 것과 같은 매개변수의 부호를 묻는다. 15쪽 표 뒤 문단은 'There are various constructions of non-linear single-error-correcting perfect codes' 라고 적는데, 반례 '부호어가 아닌 단어를 모든 부호어에 더한 이진 블록 부호' 가 선형이 아닌 그런 블록 부호의 한 예이다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "1. Introduction, p.2; 4.3 MDS codes with length n ≤ q ≤ 5, Theorem 23 (i) 의 증명, p.16"
    checked: original
    note: "출처는 2쪽에서 'Linear perfect codes with e = 1 are the Hamming codes' 라고 적고 그 길이, 차원, 최소 거리를 적는다. 이 항목의 (1)과 (4)가 이 문장의 두 방향을 진술한다. (4)는 이진의 경우만 진술하며, 원소가 다섯인 체에서 이 항목의 뜻의 해밍 부호가 아닌 선형 완전 부호가 있다는 것이 반례 '열 하나에 2를 곱한 원소가 다섯인 체 위의 행렬'이다. 16쪽 Theorem 23 (i)의 증명은 'A [6, 4, 3]_5 code is a Hamming code, which is a perfect code' 라고 적는데, 예 '원소가 다섯인 체 위의 길이 6인 해밍 부호' 가 그 매개변수의 해밍 부호가 완전 부호라는 것을 셈으로 보인다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
완전 부호와 "$t$개 이하의 오류를 정정하는 완전 부호"는 [[perfect-code|완전 부호]]의 것이고, 해밍 행렬, 해밍 부호, 이진 해밍 부호, $\mathcal{L}_m(F)$는 [[hamming-code|해밍 부호]]의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 검사 행렬은 [[parity-check-matrix|검사 행렬]]의 것, $|C|$와 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이며, "$t$개 이하의 오류를 정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다. $M_{m \times n}(F)$와 열은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, $T_H$와 $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

$F$가 유한체, $q = |F|$이다.

1. (완전 부호) $m \ge 2$이고 $H \in M_{m \times n}(F)$가 $F$ 위의 행이 $m$개인 해밍 행렬이며 $C = \operatorname{Ker} T_H$라 하자. 그러면 $C$는 $1$개 이하의 오류를 정정하는 완전 부호이다. 곧 $C$는 $1$개 이하의 오류를 정정하고
   $$
   |C| \cdot \bigl(1 + n(q - 1)\bigr) = q^n
   $$
   이며, $1 + n(q - 1) = q^m$이다.
2. (덮개) (1)의 $C$에서, 모든 $y \in F^n$에 대하여 $d_{\mathrm{H}}(y, c) \le 1$인 부호어 $c \in C$가 꼭 하나 있다.
3. (정정하는 개수) (1)의 $C$가 $t$개 이하의 오류를 정정하는 완전 부호가 되는 $0$ 이상인 정수 $t$는 $t = 1$ 하나뿐이다.
4. (이진의 경우의 역) $F = \mathbb{Z}_2$이고 $C$가 $\mathbb{Z}_2$ 위의 길이 $n$인 선형 부호이며 차원이 $k$라 하자.
   - (i) $|C| \ge 2$이고 $C$가 $1$개 이하의 오류를 정정하는 완전 부호이면, $r = n - k$라 할 때 $r \ge 2$이고 $n = 2^r - 1$이며, $C$의 모든 검사 행렬은 $\mathbb{Z}_2$ 위의 행이 $r$개인 해밍 행렬이다. 따라서 $C$는 이진 해밍 부호이다.
   - (ii) $m \ge 2$이고 $n = 2^m - 1$, $k = 2^m - 1 - m$이며 $d_{\min}(C) \ge 3$이면 $C$는 이진 해밍 부호이다.
   - (iii) $C$가 이진 해밍 부호인 것은 정확히 $|C| \ge 2$이고 $C$가 $1$개 이하의 오류를 정정하는 완전 부호일 때이다.
:::

:::english
Let $F$ be a finite field with $q$ elements.

1. If $m \ge 2$, $H \in M_{m \times n}(F)$ is a Hamming matrix over $F$ with $m$ rows and $C = \operatorname{Ker} T_H$, then $C$ is a perfect code correcting one error: $C$ corrects single errors, $|C| \cdot (1 + n(q - 1)) = q^n$, and $1 + n(q - 1) = q^m$.
2. For this $C$, every $y \in F^n$ has exactly one codeword $c$ with $d_{\mathrm{H}}(y, c) \le 1$.
3. The only integer $t \ge 0$ for which this $C$ is a perfect code correcting $t$ errors is $t = 1$.
4. Let $F = \mathbb{Z}_2$ and let $C$ be a binary linear code of length $n$ and dimension $k$. (i) If $|C| \ge 2$ and $C$ is a perfect code correcting one error, then with $r = n - k$ we have $r \ge 2$, $n = 2^r - 1$, and every parity-check matrix of $C$ is a Hamming matrix with $r$ rows; so $C$ is a binary Hamming code. (ii) If $m \ge 2$, $n = 2^m - 1$, $k = 2^m - 1 - m$ and $d_{\min}(C) \ge 3$, then $C$ is a binary Hamming code. (iii) $C$ is a binary Hamming code exactly when $|C| \ge 2$ and $C$ is a perfect code correcting one error.
:::

## 직관

해밍 부호의 부호어마다 거리가 $1$ 이하인 단어를 모은 "반지름이 $1$인 공"을 생각합니다. 공 하나에는 부호어 자신과, 한 자리를 $0$이 아닌 다른 값으로 바꾼 단어 $n(q - 1)$개가 있어 단어가 $1 + n(q - 1)$개 들고, 해밍 부호에서는 이 수가 마침 $q^m$입니다. 부호어는 $q^{n - m}$개이므로 공들의 원소를 모두 더하면 $q^{n-m} \cdot q^m = q^n$, 곧 단어 전체의 개수와 같습니다. 최소 거리가 $3$이어서 두 공은 겹치지 않으니, 공들이 단어 전체를 빈틈없이 나눠 갖습니다. 이것이 (1)과 (2)입니다.

비유하자면 해밍 부호는 바닥 전체를 크기가 같은 타일로 남는 곳 없이 덮은 모양입니다. 타일은 부호어를 가운데 둔 공이고, 겹치지 않는다는 것은 $1$개 이하의 오류를 정정한다는 것, 남는 곳이 없다는 것은 셈 $q^{n-m} \cdot q^m = q^n$입니다. 비유가 맞아떨어지는 곳은 "어느 단어든 꼭 한 타일 위에 있다"는 (2)입니다.

(4)는 거꾸로 이진에서 이런 타일 깔기가 되는 선형 부호는 해밍 부호뿐이라는 것입니다. 검사 행렬의 열은 $1$개 이하의 오류를 정정하므로 $0$이 아니고 서로 다르며, 완전 부호라는 셈에서 열의 수가 $0$이 아닌 $\mathbb{Z}_2^r$의 원소의 수 $2^r - 1$과 같아져 열이 그 원소를 남김없이 갖게 됩니다. 원소가 둘인 체에서는 $0$이 아닌 원소가 모두 선두 성분이 $1$이므로 이것이 곧 해밍 행렬입니다. 원소가 둘보다 많은 체에서는 열이 "줄마다 하나씩" 있어도 선두 성분이 $1$이 아닐 수 있어서, 같은 논법이 해밍 행렬을 주지 않습니다(반례 '열 하나에 2를 곱한 원소가 다섯인 체 위의 행렬').

## 증명

:::idea
(1)–(3)은 완전 부호의 선형 부호판 판정에 해밍 부호의 차원과 정정 능력, 열의 개수의 식을 넣는다. (4)는 검사 행렬의 열이 $0$이 아니고 서로 다르다는 것과 완전 부호의 셈에서 열의 개수가 $2^r - 1$이라는 것을 합쳐, 열 함수가 단사이면서 원소의 개수가 같은 집합 사이의 함수이므로 전단사임을 보인다.
:::

:::hint
(4)의 (i)에서 $1 + n = 2^{n-k}$를 먼저 얻는다. $n - k$가 $0$이나 $1$이면 어떻게 되는가?
:::

:::proof
**(1)의 증명.** [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (2)에 의해 $C$는 차원이 $k = n - m$인 선형 부호이고, 그 항목의 (5)에 의해 $1$개 이하의 오류를 정정한다. [[hamming-code|해밍 부호]]의 (3)의 (i)에 의해 $(q - 1)n = q^m - 1$이므로 $1 + n(q - 1) = q^m = q^{n - k}$이다. [[perfect-code|완전 부호]]의 (5)의 둘째 문장에 의해 $C$는 $1$개 이하의 오류를 정정하는 완전 부호이고, 완전 부호의 정의에 의해 $|C| \cdot \sum_{i=0}^{1} C(n, i)(q - 1)^i = q^n$이다. [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, 0) = 1$, $C(n, 1) = n$이므로 이 합은 $1 + n(q - 1)$이다.

**(2)의 증명.** (1)과 완전 부호의 (1)에서 $t = 1$로 두면 된다.

**(3)의 증명.** 해밍 부호의 길이, 차원, 최소 거리의 (2)에 의해 $|C| = q^{n-m} \ge 2$이고 ($q \ge 2$, $n - m \ge 1$), 그 항목의 (4)에 의해 $d_{\min}(C) = 3$이다. 완전 부호의 (4)의 (iii)에 의해 $C$가 $t$개 이하의 오류를 정정하는 완전 부호가 되는 $t$는 $3 = 2t + 1$인 정수 $t = 1$ 하나뿐이다.

**(4)의 증명.** (i) [[linear-code|선형 부호]]의 (1)의 (iv)에 의해 $|C| \ge 2$에서 $k \ge 1$이다. $q = 2$이므로 완전 부호의 (5)의 둘째 문장에 의해 $C$는 $1$개 이하의 오류를 정정하고 $1 + n = 2^{n - k}$이다. 선형 부호의 (1)의 (ii)에 의해 $0 \le k \le n$이다. $k = n$이면 $1 + n = 2^0 = 1$이 되어 $n \ge 1$에 어긋나고, $k = n - 1$이면 $1 + n = 2$, 곧 $n = 1$이고 $k = 0$이 되어 $k \ge 1$에 어긋난다. 따라서 $r = n - k \ge 2$이고 $n = 2^r - 1$이다.

$k < n$이므로 [[parity-check-matrix|검사 행렬]]의 (2)의 (ii)에 의해 $C$에는 검사 행렬이 있다. $H$가 $C$의 아무 검사 행렬이라 하자. 검사 행렬의 (1)에 의해 $H \in M_{r \times n}(\mathbb{Z}_2)$이고 $C = \operatorname{Ker} T_H$이다. $H$의 $l$번째 열을 $\mathbf{h}_l$로 쓴다. $C$가 $1$개 이하의 오류를 정정하므로 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (1)의 (가)에서 (다)로, 그리고 그 항목의 (2)에 의해 모든 $l$에서 $\mathbf{h}_l \ne 0$이고 $i \ne j$이면 $\mathbf{h}_i \ne \mathbf{h}_j$이다. 해밍 부호의 (2)에 의해 $\mathcal{L}_r(\mathbb{Z}_2) = \mathbb{Z}_2^r - \{0\}$이고 이 집합은 원소를 $2^r - 1 = n$개 갖는다. 따라서 $l$에서의 값이 $\mathbf{h}_l$인 함수 $\theta_H : \{1, \dots, n\} \to \mathcal{L}_r(\mathbb{Z}_2)$는 단사이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 상 $\theta_H(\{1, \dots, n\})$은 원소를 $n$개 갖고, 이것은 원소를 $n$개 갖는 $\mathcal{L}_r(\mathbb{Z}_2)$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\mathcal{L}_r(\mathbb{Z}_2)$ 전체이다. 곧 $\theta_H$는 전사이고, 따라서 전단사이다. $r \ge 2$이므로 $H$는 $\mathbb{Z}_2$ 위의 행이 $r$개인 해밍 행렬이고, $C = \operatorname{Ker} T_H$는 이진 해밍 부호이다.

(ii) 해밍 부호의 (2)에 의해 $2^m - 1 \ge m + 1$이므로 $k = 2^m - 1 - m \ge 1$이고, [[linear-code|선형 부호]]의 (1)의 (iii)에 의해 $|C| = 2^k \ge 2$이다. [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (4)에 의해 $d_{\min}(C) \ge 3 = 2 \cdot 1 + 1$에서 $C$는 $1$개 이하의 오류를 정정한다. $1 + n = 2^m = 2^{n - k}$이므로 완전 부호의 (5)의 둘째 문장에 의해 $C$는 $1$개 이하의 오류를 정정하는 완전 부호이고, (i)에 의해 이진 해밍 부호이다.

(iii) $C$가 이진 해밍 부호이면 어떤 $m \ge 2$와 해밍 행렬 $H$로 $C = \operatorname{Ker} T_H$이고, 해밍 부호의 길이, 차원, 최소 거리의 (2)에 의해 $|C| = 2^{n-m} \ge 2$이며, (1)에 의해 $1$개 이하의 오류를 정정하는 완전 부호이다. 거꾸로는 (i)이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 7인 이진 해밍 부호의 공]
[[hamming-code|해밍 부호]]의 (4)의 $B_3$이 정하는 해밍 부호 $C \subseteq \mathbb{Z}_2^7$은 부호어가 $16$개이고, 반지름이 $1$인 공에는 단어가 $1 + 7 = 8$개 들어 있으며, $16 \cdot 8 = 128 = 2^7$입니다. (2)에 의해 예컨대 $y = 1111000$에 거리가 $1$ 이하인 부호어가 꼭 하나 있는데, $B_3 y = 001 + 010 + 011 + 100 = 100$이고 이것은 $B_3$의 $4$번째 열이므로 그 부호어는 넷째 자리를 바꾼 $1110000$입니다. 실제로 $B_3 \cdot 1110000 = 001 + 010 + 011 = 000$입니다.
:::

:::example[원소가 다섯인 체 위의 길이 6인 해밍 부호]
해밍 부호의 예 '원소가 다섯인 체 위의 행이 둘인 해밍 행렬'의 $H$가 정하는 해밍 부호는 길이 $6$, 부호어 $5^4 = 625$개이고, 반지름이 $1$인 공에는 단어가 $1 + 6 \cdot 4 = 25 = 5^2$개 들어 있습니다. $625 \cdot 25 = 15625 = 5^6$이므로 공들이 $\mathbb{Z}_5^6$을 남김없이 나눠 갖습니다.
:::

:::counterexample[열 하나에 2를 곱한 원소가 다섯인 체 위의 행렬]
$F = \mathbb{Z}_5$에서 위 예의 해밍 행렬의 마지막 열 $14$에 $2$를 곱해 $23$으로 바꾼
$$
H_0 = \begin{pmatrix}
1 & 0 & 1 & 1 & 1 & 2 \\ 0 & 1 & 1 & 2 & 3 & 3
\end{pmatrix}
$$
을 생각합시다. 열은 모두 $0$이 아니고, 선두 성분으로 나눈 것이 $10, 01, 11, 12, 13, 14$로 서로 다르므로 어느 열도 다른 열의 스칼라배가 아닙니다. [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (1)에 의해 $C_0 = \operatorname{Ker} T_{H_0}$는 $1$개 이하의 오류를 정정하고, 열 $10$과 $01$이 있으므로 [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (1)의 증명과 같은 까닭으로 $T_{H_0}$가 전사이고, $H_0$의 행은 일차독립이며 차원은 $6 - 2 = 4$입니다. $1 + 6 \cdot 4 = 25 = 5^{6 - 4}$이므로 [[perfect-code|완전 부호]]의 (5)에 의해 $C_0$는 $1$개 이하의 오류를 정정하는 완전 부호입니다.

그러나 $C_0$는 해밍 부호가 아닙니다. $C_0 = \operatorname{Ker} T_H$인 해밍 행렬 $H$가 있다면 위 예의 행이 둘인 해밍 행렬도 열이 $6$개이므로 해밍 부호의 (3)의 (iv)에 의해 $H$는 행이 둘입니다. 해밍 부호의 길이, 차원, 최소 거리의 (1)에 의해 $H$도 $C_0$의 검사 행렬이므로 [[parity-check-matrix|검사 행렬]]의 (2)의 (iii)에 의해 $H = PH_0$인 가역행렬 $P$가 있습니다. $P$의 두 열을 $\mathbf{p}_1$, $\mathbf{p}_2$라 하면 $H$의 열은 $\mathbf{p}_1$, $\mathbf{p}_2$, $\mathbf{p}_1 + \mathbf{p}_2$, $\mathbf{p}_1 + 2\mathbf{p}_2$, $\mathbf{p}_1 + 3\mathbf{p}_2$, $2\mathbf{p}_1 + 3\mathbf{p}_2$이고 모두 $\mathcal{L}_2(\mathbb{Z}_5) = \{01\} \cup \{1x : x \in \mathbb{Z}_5\}$에 있어야 합니다. 그런데 $\mathbf{p}_1$, $\mathbf{p}_2$의 첫째 성분이 둘 다 $1$이면 $\mathbf{p}_1 + \mathbf{p}_2$의 첫째 성분이 $2$이고, 둘 다 $0$이면 $\mathbf{p}_1 = \mathbf{p}_2 = 01$이어서 $P$가 가역이 아니며, $\mathbf{p}_1$만 $1$이면 $2\mathbf{p}_1 + 3\mathbf{p}_2$의 첫째 성분이 $2$이고, $\mathbf{p}_2$만 $1$이면 그 첫째 성분이 $3$입니다. 어느 경우에도 선두 성분이 $1$이 아닌 열이 생기므로 그런 $H$는 없습니다. 원소가 둘인 체에서는 (4)가 성립하지만, 원소가 다섯인 체에서는 $1$개 이하의 오류를 정정하는 선형 완전 부호가 해밍 부호가 아닐 수 있습니다.
:::

:::counterexample[부호어가 아닌 단어를 모든 부호어에 더한 이진 블록 부호]
위 첫째 예의 $C$의 모든 부호어에 $e_1 = 1000000$을 더한 블록 부호 $C + e_1 = \{c + e_1 : c \in C\}$를 생각합시다. [[hamming-weight|해밍 무게]]의 (4)의 (i)에 의해 거리는 평행이동으로 바뀌지 않으므로 $C + e_1$도 부호어가 $16$개이고 $1$개 이하의 오류를 정정하며, $16 \cdot 8 = 2^7$이므로 $1$개 이하의 오류를 정정하는 완전 부호입니다. 그러나 $e_1 \notin C$이므로 $0 = e_1 + e_1 \notin C + e_1$이고, $C + e_1$은 선형 부호가 아니어서 어떤 행렬의 핵도 아닙니다. 따라서 해밍 부호가 아닙니다. (4)의 "선형 부호"라는 가정은 빼면 안 됩니다.
:::

## 확인 질문

:::check[원소가 셋인 체 위의 행이 셋인 해밍 행렬이 정하는 해밍 부호에서 반지름이 $1$인 공에는 단어가 몇 개 있고, 공들은 $\mathbb{Z}_3^{13}$을 덮는가?]
길이가 $13$이므로 공에는 $1 + 13 \cdot 2 = 27 = 3^3$개가 있습니다. 부호어는 $3^{10}$개이고 $3^{10} \cdot 3^3 = 3^{13}$이므로 (2)대로 공들이 겹치지 않고 남김없이 덮습니다.
:::

:::check[길이 $7$, 차원 $4$이고 최소 거리가 $3$인 이진 선형 부호는 해밍 부호인가?]
그렇습니다. $7 = 2^3 - 1$, $4 = 2^3 - 1 - 3$이므로 (4)의 (ii)에 $m = 3$을 넣으면 이진 해밍 부호입니다. 다만 열의 순서가 $B_3$과 같다는 것은 아니어서, $\operatorname{Ker} T_{B_3}$과 같은 집합이라는 뜻은 아닙니다.
:::

:::check[길이 $5$인 이진 선형 부호가 $1$개 이하의 오류를 정정하는 완전 부호일 수 있는가?]
될 수 없습니다. 부호어가 둘 이상이면 (4)의 (i)에 의해 길이가 어떤 $r \ge 2$에 대한 $2^r - 1$이어야 하는데, $5$는 $3$도 $7$도 아닙니다. 부호어가 하나뿐인 $\{0\}$은 [[perfect-code|완전 부호]]의 (3)의 (ii)에 의해 $t \ge 5$일 때만 $t$개 이하의 오류를 정정하는 완전 부호이므로, $t = 1$에서는 완전 부호가 아닙니다.
:::
