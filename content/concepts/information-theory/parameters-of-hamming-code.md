---
title: 해밍 부호의 길이, 차원, 최소 거리
title_en: Length, Dimension and Minimum Distance of a Hamming Code
aliases: [해밍 부호의 매개변수, 해밍 부호의 최소 거리는 3, parameters of a Hamming code, Hamming code has minimum distance 3]
kind: theorem
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 원소가 q 개인 유한체 위의 행이 m 개인 해밍 행렬 H 의 열의 개수를 n 이라 하면 (q − 1)n = qᵐ − 1 이다. H 의 행은 일차독립이어서 H 는 해밍 부호의 검사 행렬이고, 해밍 부호의 차원은 n − m, 부호어는 q^(n−m) 개, 최소 거리는 3 이다. 따라서 해밍 부호는 1 개 이하의 오류를 정정하고 2 개 이하의 오류를 검출하지만, 2 개 이하의 오류를 정정하거나 3 개 이하의 오류를 검출하지는 못한다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, field, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, span-and-independence-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, rank-of-transpose-over-a-field, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code, minimum-distance-of-linear-code, parity-check-matrix, minimum-distance-from-columns-of-parity-check-matrix, single-error-correcting-criterion, hamming-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercises 의 Exercise 26 (a), (d), p.112–113; 8.3절 Parity-Check and Generator Matrices 의 Theorem 8.34 와 그 뒤 문단, p.105–106; 8.2절 Linear Codes 의 Example 8.16, p.98–99; 22.2절 Polynomial Codes 의 Example 22.17, p.284; 8.1절 Error-Detecting and Correcting Codes 의 Example 8.4 와 Table 8.5, p.94"
    checked: original
    note: "출처 Exercise 26 (a)는 해밍 부호의 'error-correcting properties' 를 묻고, (d)는 (m, n)-block Hamming code 의 check bit 와 information bit 의 개수, 그리고 check bit 가 k 개일 때 information bit 의 위아래 한계를 묻는다. 이진의 경우 이 항목의 (5)가 (a)의 물음에, (2)의 n = 2^m − 1 과 차원 2^m − 1 − m 이 (d)의 check bit 와 information bit 의 개수에 해당한다. 출처는 답을 주지 않는다(부록 Hints and Answers 에 8.6.26 이 없다). Theorem 8.34 는 이진 행렬 H 에 영열이 없고 같은 두 열이 없으면 null space 가 single error-correcting code 라고 진술하고, 그 뒤 두 문단은 행이 셋인 canonical parity-check matrix 에 'we can add as many as four columns and still maintain a minimum distance of 3' 이라 하고, 행이 m 개이면 정보에 쓸 수 있는 열이 2^m − (1 + m) 개라고 센다. 이 항목의 (4)에서 최소 거리가 3 이상인 쪽은 이 판정의 일반 유한체판으로, 3 이하인 쪽은 열 e₁, e₂, e₁ + e₂ 로 만든 무게 3 인 부호어로 보였다. 일반 유한체 위의 진술은 출처에 없다(이 출처의 8장의 행렬은 모두 ℤ₂ 위의 것이다). 8.2절 Linear Codes 의 Example 8.16(p.98–99)은 부호어가 16 개인 길이 7 의 이진 group code 를 적고 최소 거리가 3 이라고 적으며, 22.2절 Polynomial Codes 의 Example 22.17(p.284)은 1 + t + t³ 이 생성하는 (7, 4)-block code 를 적는다. 둘 다 예 '행이 셋인 이진 해밍 부호'와 길이, 차원이 같은 이진 선형 부호이다. 8.1절 Example 8.4 와 Table 8.5(p.94)는 0 을 (000) 으로, 1 을 (111) 로 보내는 'repetition code' 가 한 개의 오류를 검출하고 정정한다고 적는다. 예 '행이 둘인 해밍 행렬'의 이진의 경우 C = {000, 111} 이 이 부호와 같은 부호어의 집합이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.3절 Perfect codes and designs 의 Example 1.12, p.14; Example 1.8, 1.3.2절 Basic connections between codes and combinatorial designs, p.12; Remark 1.4 뒤 표, p.15"
    checked: original
    note: "출처 Example 1.12 는 n = (q^m − 1)/(q − 1) 이고 어느 두 열도 일차종속이 아닌 F_q 위의 m × n 행렬 H 가 'clearly' [n, n − m, 3] 부호의 parity check matrix 이고 부호어가 q^{n−m} 개라고 적고, 증명은 하지 않는다. 이 항목의 (1), (2), (4)가 그 진술이고, H 의 행이 일차독립이라는 것(검사 행렬이라는 것)과 최소 거리가 정확히 3 이라는 것을 증명했다. Example 1.8 은 이진 [7, 4, 3] Hamming code 의 생성 행렬을 적고 'the smallest non-trivial Hamming code' 라 부른다. Remark 1.4 뒤 표는 Hamming code 의 매개변수를 [(q^m − 1)/(q − 1), (q^m − 1)/(q − 1) − m, 3] 으로 적는다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "1. Introduction, p.2; 2.2 Properties of completely regular and Hamming codes, p.8"
    checked: original
    note: "출처는 2쪽에서 해밍 부호가 길이 n = (q^m − 1)/(q − 1) (m ≥ 2), 차원 k = n − m, 최소 거리 d = 3 이라고 적고, 8쪽에서 해밍 부호가 MDS 부호인 것은 정확히 m = 2 일 때이고 그때 매개변수가 [q + 1, q − 1, 3]_q 라고 적는다. 이 항목의 예 '행이 둘인 해밍 행렬'이 m = 2 인 경우의 길이와 차원을 계산한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
해밍 행렬, 해밍 부호, $\mathcal{L}_m(F)$는 [[hamming-code|해밍 부호]]의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 검사 행렬은 [[parity-check-matrix|검사 행렬]]의 것, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이며, "$t$개 이하의 오류를 검출한다", "정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다. $M_{m \times n}(F)$, 열, 행, $e_k$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, $T_H$와 $\operatorname{Ker}$, $\operatorname{Ran}$은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것, $\operatorname{rank}$는 [[rank-of-transpose-over-a-field|전치의 계수]]의 것이다.

$F$가 유한체, $q = |F|$, $m \ge 2$, $n$이 자연수이고, $H \in M_{m \times n}(F)$가 $F$ 위의 행이 $m$개인 해밍 행렬이며 $l$번째 열이 $\mathbf{h}_l$이라 하자. $C = \operatorname{Ker} T_H$를 $H$가 정하는 해밍 부호라 하자. 그러면 다음이 성립한다.

1. (검사 행렬) $T_H : F^n \to F^m$은 전사이고, $H$의 행은 일차독립이며 $\operatorname{rank} H = m$이다. $n \ge m + 1$이고, $H$는 $C$의 검사 행렬이다.
2. (길이와 차원)
   $$
   (q - 1)n = q^m - 1
   $$
   이고, $C$의 차원은 $n - m$이며 $n - m \ge 1$이다. 따라서 $C \ne \{0\}$이고, $C$의 부호어는 $q^{n-m}$개이며 $d_{\min}(C)$가 정해진다. $F = \mathbb{Z}_2$이면 $n = 2^m - 1$이고 차원은 $2^m - 1 - m$이다.
3. (한 개의 오류를 정정하는 행렬) $H$는 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (1)의 (다)를 만족한다. 곧 모든 $l$에서 $\mathbf{h}_l \ne 0$이고, $i \ne j$이며 $\mathbf{h}_i = a\, \mathbf{h}_j$인 $i, j \in \{1, \dots, n\}$와 $a \in F$가 없다. 또 $0$이 아닌 모든 $s \in F^m$은 $0$이 아닌 $a \in F$와 $l \in \{1, \dots, n\}$에 대한 $a\, \mathbf{h}_l$ 꼴이다.
4. (최소 거리) $d_{\min}(C) = 3$이다. 더 자세히, $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge 3$이고, $\operatorname{wt}(c) = 3$인 $c \in C$가 있다.
5. (오류 정정 능력) $C$는 $1$개 이하의 오류를 정정하고 $2$개 이하의 오류를 검출한다. $C$는 $2$개 이하의 오류를 정정하지 못하고 $3$개 이하의 오류를 검출하지 못한다.
:::

:::english
Let $F$ be a finite field with $q$ elements, $m \ge 2$, and let $H \in M_{m \times n}(F)$ be a Hamming matrix over $F$ with $m$ rows and columns $\mathbf{h}_1, \dots, \mathbf{h}_n$. Let $C = \operatorname{Ker} T_H$ be the Hamming code it determines.

1. $T_H : F^n \to F^m$ is surjective, the rows of $H$ are linearly independent and $\operatorname{rank} H = m$; moreover $n \ge m + 1$ and $H$ is a parity-check matrix of $C$.
2. $(q - 1)n = q^m - 1$, the dimension of $C$ is $n - m \ge 1$; hence $C \ne \{0\}$, $C$ has $q^{n-m}$ codewords and $d_{\min}(C)$ is defined. For $F = \mathbb{Z}_2$, $n = 2^m - 1$ and the dimension is $2^m - 1 - m$.
3. $H$ has no zero column and no column is a scalar multiple of a different column. Moreover every nonzero $s \in F^m$ equals $a\, \mathbf{h}_l$ for some nonzero $a \in F$ and some $l$.
4. $d_{\min}(C) = 3$: every nonzero codeword has weight at least $3$, and some codeword has weight exactly $3$.
5. $C$ corrects single errors and detects up to two errors; it does not correct up to two errors and does not detect up to three errors.
:::

## 직관

해밍 행렬에는 $F^m$의 표준기저 $e_1, \dots, e_m$이 모두 열로 들어 있습니다(선두 성분이 $1$이므로). 그래서 열들이 $F^m$ 전체를 생성하고, 행렬의 계수는 행의 수 $m$과 같습니다. 이것이 (1)이고, 핵의 차원은 열의 수에서 계수를 뺀 $n - m$입니다.

해밍 행렬의 열은 서로 다른 "줄"의 대표여서, 어느 열도 다른 열의 몇 배가 아닙니다. 이것이 최소 거리가 $3$ 이상이라는 것을 줍니다. 반대로 $e_1$, $e_2$, $e_1 + e_2$가 모두 열이므로 "열 $e_1$ 더하기 열 $e_2$ 빼기 열 $e_1 + e_2$"처럼 세 열을 써서 $0$을 만들 수 있고, 그 계수를 늘어놓은 단어가 무게 $3$인 부호어입니다. 그래서 최소 거리는 정확히 $3$입니다.

비유하자면 해밍 행렬은 "줄마다 대표 하나씩"을 남김없이 모은 명단입니다. 명단에 겹치는 사람이 없으니 두 사람을 헷갈릴 일(무게 $2$ 이하의 부호어)이 없고, 명단에 모든 줄이 있으니 세 사람으로 셈이 맞아떨어지는 조합(무게 $3$인 부호어)이 반드시 생깁니다. 비유가 맞아떨어지는 곳은 열의 일차종속이 부호어와 같다는 점입니다.

## 증명

:::idea
(1)은 표준기저가 열에 들어 있다는 것에서 $T_H$의 전사를 얻는다. (4)의 아래 한계는 열이 둘씩 일차독립이라는 판정, 위 한계는 열 $e_1$, $e_2$, $e_1 + e_2$로 만든 무게 $3$인 부호어이다.
:::

:::hint
$e_k$는 $H$의 어떤 열인가? $\operatorname{Ran} T_H$가 열의 생성이라는 것을 함께 쓴다.
:::

:::hint
$\mathbf{h}_{l_1} = e_1$, $\mathbf{h}_{l_2} = e_2$, $\mathbf{h}_{l_3} = e_1 + e_2$라 하면 $H(e_{l_1} + e_{l_2} - e_{l_3})$는 무엇인가?
:::

:::proof
$\theta_H : \{1, \dots, n\} \to \mathcal{L}_m(F)$는 [[hamming-code|해밍 부호]]의 정의의 전단사, 곧 $l$에서의 값이 $\mathbf{h}_l$인 함수이다.

**(1)의 증명.** [[hamming-code|해밍 부호]]의 (1)의 (iv)에 의해 모든 $k \in \{1, \dots, m\}$에서 $e_k \in \mathcal{L}_m(F)$이고, $\theta_H$가 전사이므로 $e_k = \mathbf{h}_{l}$인 $l$이 있다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 $\operatorname{Ran} T_H = \operatorname{span}_F(\mathbf{h}_1, \dots, \mathbf{h}_n)$이고, 이것은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (i)에 의해 모든 $\mathbf{h}_l$을 포함하는 부분공간이다. 따라서 모든 $e_k$가 $\operatorname{Ran} T_H$에 속하고, 생성과 일차독립의 (2)의 (ii)에 의해 $\operatorname{span}_F(e_1, \dots, e_m) \subseteq \operatorname{Ran} T_H$이다. $y \in F^m$이면 [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (iv)에 의해 $y = \sum_{k=1}^{m} y_k e_k \in \operatorname{span}_F(e_1, \dots, e_m)$이므로 $y \in \operatorname{Ran} T_H$이다. 곧 $T_H : F^n \to F^m$은 전사이다. [[rank-of-transpose-over-a-field|전치의 계수]]의 (4)의 (다)에서 (가)와 (나)로 가서 $H$의 행은 일차독립이고 $\operatorname{rank} H = m$이다.

$n \ge m + 1$은 해밍 부호의 (3)의 (i)이다. [[linear-code|선형 부호]]의 (2)의 (i)에 의해 $C$는 차원이 $k = n - \operatorname{rank} H = n - m$인 선형 부호이고, $m \ge 1$이므로 $k < n$이다. $H$의 행이 일차독립이고 $C = \operatorname{Ker} T_H$이므로 [[parity-check-matrix|검사 행렬]]의 정의에 의해 $H$는 $C$의 검사 행렬이다.

**(2)의 증명.** $(q - 1)n = q^m - 1$은 해밍 부호의 (3)의 (i)이다. (1)의 증명에서 차원은 $n - m$이고, $n \ge m + 1$이므로 $n - m \ge 1$이다. 선형 부호의 (1)의 (ii)에 의해 $C \ne \{0\}$이고, (1)의 (iii)에 의해 부호어는 $q^{n-m}$개이며, (1)의 (iv)에 의해 $d_{\min}(C)$가 정해진다. $F = \mathbb{Z}_2$이면 해밍 부호의 (2)에 의해 $n = |\mathcal{L}_m(\mathbb{Z}_2)| = 2^m - 1$이다.

**(3)의 증명.** $\mathbf{h}_l \in \mathcal{L}_m(F)$이므로 $\mathbf{h}_l \ne 0$이다. $i \ne j$이고 $\mathbf{h}_i = a\, \mathbf{h}_j$라 하자. $a = 0$이면 $\mathbf{h}_i = 0$이 되어 어긋나므로 $a \ne 0$이다. 해밍 부호의 (1)의 (ii)에 의해 $\operatorname{ld}(\mathbf{h}_i) = \operatorname{ld}(\mathbf{h}_j)$이고 선두 성분을 견주면 $1 = a \cdot 1$, 곧 $a = 1$이다. 그러면 $\theta_H(i) = \mathbf{h}_i = \mathbf{h}_j = \theta_H(j)$이고 $\theta_H$가 단사이므로 $i = j$가 되어 가정에 어긋난다. 따라서 그런 $i, j, a$는 없다. 둘째 문장은 해밍 부호의 (3)의 (ii)이다.

**(4)의 증명.** (2)에 의해 $C \ne \{0\}$이므로 (3)과 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (1)에 의해 $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge 3$이고 $d_{\min}(C) \ge 3$이다.

$m \ge 2$이므로 해밍 부호의 (1)의 (iv)에 의해 $e_1$, $e_2$, $e_1 + e_2$는 $\mathcal{L}_m(F)$의 서로 다른 원소이고, $\theta_H$가 전단사이므로 $\mathbf{h}_{l_1} = e_1$, $\mathbf{h}_{l_2} = e_2$, $\mathbf{h}_{l_3} = e_1 + e_2$인 서로 다른 번호 $l_1$, $l_2$, $l_3 \in \{1, \dots, n\}$가 있다. 여기서 $e_{l_1}$, $e_{l_2}$, $e_{l_3}$은 $F^n$의 원소이고 $x = e_{l_1} + e_{l_2} - e_{l_3} \in F^n$이라 하자. $x$의 $l_1$, $l_2$번째 성분은 $1$, $l_3$번째 성분은 $-1$, 나머지 성분은 $0$이고, $1 \ne 0$이며 $-1 \ne 0$이므로 $\operatorname{wt}(x) = 3$이다. [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열과 최소 거리]]의 (1)의 (i)에 의해 $He_l = \mathbf{h}_l$이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)에 의해 $T_H$는 선형사상이므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]])
$$
\begin{aligned}
Hx &= \mathbf{h}_{l_1} + \mathbf{h}_{l_2} - \mathbf{h}_{l_3} \\
&= e_1 + e_2 - (e_1 + e_2) = 0
\end{aligned}
$$
이다. 따라서 $x \in C$, $x \ne 0$, $\operatorname{wt}(x) = 3$이고, [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (2)의 (ii)에 의해 $d_{\min}(C) \le 3$이다. 앞의 것과 합쳐 $d_{\min}(C) = 3$이다.

**(5)의 증명.** (2)에 의해 $|C| = q^{n-m} \ge 2$이다($q \ge 2$, $n - m \ge 1$). [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (4)에 의해 $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 $3 \ge 2t + 1$일 때이고, 그 항목의 (3)에 의해 $t$개 이하의 오류를 검출하는 것은 정확히 $3 \ge t + 1$일 때이다. $t = 1$이면 $3 \ge 3$이므로 $1$개 이하의 오류를 정정하고, $t = 2$이면 $3 \ge 3$이므로 $2$개 이하의 오류를 검출한다. $t = 2$이면 $3 \ge 5$가 거짓이므로 $2$개 이하의 오류를 정정하지 못하고, $t = 3$이면 $3 \ge 4$가 거짓이므로 $3$개 이하의 오류를 검출하지 못한다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[행이 셋인 이진 해밍 부호]
[[hamming-code|해밍 부호]]의 예 '행이 셋인 이진 해밍 행렬'의 $B_3$이 정하는 해밍 부호 $C \subseteq \mathbb{Z}_2^7$은 길이 $7$, 차원 $7 - 3 = 4$이고 부호어가 $2^4 = 16$개이며 최소 거리가 $3$입니다. $B_3$에서 $e_1 = 100$은 $4$번째 열, $e_2 = 010$은 $2$번째 열, $e_1 + e_2 = 110$은 $6$번째 열이므로, (4)의 증명의 부호어는 $2$, $4$, $6$번째 자리가 $1$인 $0101010$입니다($\mathbb{Z}_2$에서 $-1 = 1$). 실제로 $B_3$의 $2$, $4$, $6$번째 열의 합은 $010 + 100 + 110 = 000$입니다.
:::

:::example[행이 둘인 해밍 행렬]
$m = 2$이면 (2)에서 $(q - 1)n = q^2 - 1 = (q - 1)(q + 1)$이고 $q - 1 \ge 1$이므로 $n = q + 1$이며, 차원은 $q - 1$입니다. 원소가 둘인 체에서는 $n = 3$, 차원 $1$이고, $B_2$는 열이 $01, 10, 11$인 행렬이어서 $Hx = 0$은 $x_2 + x_3 = 0$, $x_1 + x_3 = 0$, 곧 $x_1 = x_2 = x_3$입니다. 따라서 $C = \{000, 111\}$이고 최소 거리는 $3$입니다. 원소가 다섯인 체에서는 길이 $6$, 차원 $4$, 부호어 $5^4 = 625$개입니다.
:::

:::counterexample[행이 하나인 행렬]
(2)의 $n - m \ge 1$에는 $m \ge 2$가 쓰입니다. $m = 1$을 허락해 $1 \times 1$ 행렬 $(1)$을 쓰면 $n = 1 = m$이어서 핵은 $\{0\}$이고 차원은 $0$이며, 최소 거리도 정해지지 않습니다. 또 (4)의 무게 $3$인 부호어는 $e_1$, $e_2$, $e_1 + e_2$가 모두 열이라는 데서 나오는데, $m = 1$이면 $e_2$가 없습니다.
:::

:::counterexample[같은 열을 하나 덧붙인 이진 행렬]
$B_3$에 $7$번째 열 $111$을 한 번 더 덧붙인 $3 \times 8$ 이진 행렬 $H'$을 생각합시다. 열은 $\mathcal{L}_3(\mathbb{Z}_2)$의 원소를 모두 갖지만 $111$이 두 번 나오므로 해밍 행렬이 아닙니다. 행은 여전히 일차독립이고 핵의 차원은 $8 - 3 = 5$이지만, $7$번째와 $8$번째 자리만 $1$인 단어 $00000011$에 $H'$을 곱하면 $111 + 111 = 000$이므로 이것이 무게 $2$인 부호어이고, 최소 거리는 $2$입니다. 어떤 열을 덧붙여도 마찬가지입니다. 해밍 행렬에 덧붙인 열 $\mathbf{u}$가 $0$이면 그 자리만 $1$인 무게 $1$인 단어가 핵에 들고, $\mathbf{u} \ne 0$이면 (3)에 의해 $\mathbf{u} = a\, \mathbf{h}_l$인 $a \ne 0$과 $l$이 있어 $l$번째 자리가 $a$, 덧붙인 자리가 $-1$인 무게 $2$인 단어가 핵에 듭니다. 곧 해밍 행렬에 열을 덧붙여 차원을 늘리면 최소 거리가 $2$ 이하로 떨어집니다.
:::

## 확인 질문

:::check[원소가 셋인 체 위의 행이 셋인 해밍 행렬이 정하는 해밍 부호의 길이, 차원, 부호어의 개수는?]
$(3 - 1)n = 3^3 - 1 = 26$이므로 길이 $n = 13$, 차원 $13 - 3 = 10$, 부호어는 $3^{10} = 59049$개이고 최소 거리는 $3$입니다.
:::

:::check[이진 해밍 부호 가운데 차원이 $11$인 것의 길이는?]
$2^m - 1 - m = 11$이어야 합니다. $m = 4$이면 $15 - 4 = 11$이므로 길이는 $15$입니다. $m$이 하나 커질 때 $2^m - 1 - m$은 $2^m - 1$만큼 커지므로, $m = 2, 3, 4, 5$에서 차원은 $1, 4, 11, 26$으로 늘고 $11$이 되는 것은 $m = 4$뿐입니다.
:::

:::check[해밍 부호에서 $2$개의 오류가 생긴 받은 단어를 가장 가까운 부호어로 고치면 늘 보낸 부호어가 나오는가?]
아닙니다. (5)에 의해 해밍 부호는 $2$개 이하의 오류를 정정하지 못합니다. 예컨대 위의 길이 $7$인 이진 해밍 부호에서 $0000000$을 보내 $2$, $4$번째 자리가 틀리면 받은 단어 $0101000$은 부호어 $0101010$과 거리가 $1$이어서 그쪽으로 고쳐집니다.
:::
