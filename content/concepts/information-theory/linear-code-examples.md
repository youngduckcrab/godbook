---
title: 선형 부호의 예
title_en: Examples of Linear Codes
aliases: [반복 부호의 쌍대 부호, 합이 0 인 부호어, linear code examples, dual of the repetition code, even-weight subcode]
kind: proposition
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 반복 부호 R_n 은 차원 1, 합이 0 인 부호 U_n 은 차원 n − 1 인 선형 부호이고 서로의 쌍대 부호이다. 선형 부호에서 좌표의 합이 0 인 부호어 전체는 선형 부호이고, 처음 부호 전체이거나 차원이 하나 작다. 원소가 셋인 체 위의 길이 4, 차원 2 인 한 선형 부호는 0 이 아닌 부호어의 해밍 무게가 모두 3 인 자기 쌍대 부호이다.
requires: [set, subset, set-operations, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, block-code-examples, linear-code, minimum-distance-of-linear-code, generator-matrix, standard-bilinear-form-on-fn, dual-code, parity-check-matrix]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Example 8.4, p.94; 8.2절 Example 8.19, Example 8.20, p.100; 8.6절 Exercises 19, 20(p.111), 22(p.112), 14(p.111); 부록 B 힌트 8.6.19, p.325"
    checked: original
    note: "출처 Example 8.19 는 이진 3-튜플에 네 번째 비트를 붙이는 짝수 패리티 부호를 들고, 이진 n-튜플 x 의 1 의 개수가 짝수인 것이 정확히 x₁ + ⋯ + xₙ = 0 일 때라는 것을 x · 1 = 0 으로 적는다. 이 항목의 (1)의 (ii)는 그 부호를 아무 유한체 위의 합이 0 인 부호 U_n 으로 보고, 모든 성분이 1 인 1 × n 행렬이 그 검사 행렬임을 진술한다. Exercise 22 는 정보 비트(information positions)가 세 개인 짝수 패리티 검사 부호의 canonical parity-check matrix 를 구하라고 한다. Exercise 20 은 이진 선형 부호에서 무게가 짝수인 부호어 전체가 선형 부호임을 보이라고 하고, Exercise 19 는 모든 부호어의 무게가 짝수이거나 정확히 반이 그렇다는 것을 보이라고 한다. 이 항목의 (2)는 이 둘을 '좌표의 합이 0 인 부호어' 로 아무 유한체 위에서 진술한 것이다(ℤ₂ 에서는 좌표의 합이 0 인 것이 해밍 무게가 짝수인 것과 같다는 것이 Example 8.19 의 문장이다). 예시 '길이 3인 이진 반복 부호와 짝수 패리티 부호' 의 R₃ = {000, 111} 은 8.1절 Example 8.4(p.94)의 부호이고 Exercise 14(p.111)도 같은 집합을 쓴다. 예시 '좌표의 합이 0인 부호어가 정확히 반인 이진 선형 부호' 의 C 는 8.2절 Example 8.20(p.100)의 행렬 H 의 null space 이고 Exercise 19 의 '정확히 반' 인 경우이며, 반례 '좌표의 합이 0인 부호어가 전체인 이진 선형 부호' 의 R₄ 는 Exercise 19 의 '모두 짝수' 인 경우이다. 부록 B 의 힌트 8.6.19(p.325)는 Exercise 19 에 무게가 홀수인 부호어 x 로 짝수 부호어와 홀수 부호어 사이의 전단사 y ↦ x + y 를 쓰라고 하고, 이 항목의 (2)는 선형사상 c ↦ c · 1 에 차원 정리를 써서 증명한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
반복 부호 $R_n$과 합이 $0$인 부호 $U_n$은 [[block-code-examples|블록 부호의 예]]의 (2), (3)의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 생성 행렬은 [[generator-matrix|생성 행렬]]의 것, 검사 행렬은 [[parity-check-matrix|검사 행렬]]의 것, $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 것, 쌍대 부호와 자기 쌍대 부호는 [[dual-code|쌍대 부호]]의 것이다. 최소 거리 $d_{\min}$은 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이다.

아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수이고, $\mathbf{1} \in F^n$은 모든 좌표가 $1$인 단어이다.

1. (반복 부호와 합이 $0$인 부호)
   - (i) $R_n = \operatorname{span}_F(\mathbf{1})$이고, $R_n$은 차원이 $1$인 선형 부호이다. 모든 성분이 $1$인 $n \times 1$ 행렬은 $R_n$의 생성 행렬이다.
   - (ii) $n \ge 2$이면 $U_n = \{x \in F^n : x \cdot \mathbf{1} = 0\}$이고, $U_n$은 차원이 $n - 1$인 선형 부호이며, 모든 성분이 $1$인 $1 \times n$ 행렬은 $U_n$의 검사 행렬이다.
   - (iii) $n \ge 2$이면 $R_n^{\perp} = U_n$이고 $U_n^{\perp} = R_n$이다.
2. (좌표의 합이 $0$인 부호어) $n \ge 2$이고 $C$가 $F$ 위의 길이 $n$인 선형 부호이며 차원이 $k$라 하자. 좌표의 합이 $0$인 부호어 전체 $C \cap U_n$은 선형 부호이고, $C \cap U_n = C$이거나 $C \cap U_n$의 차원이 $k - 1$이다. 뒤의 경우 $k \ge 1$이고 $|C \cap U_n| = q^{k-1}$이어서, $q = 2$이면 $C$의 부호어 가운데 정확히 반이 $C \cap U_n$에 속한다.
3. (원소가 셋인 체 위의 자기 쌍대 부호) $F = \mathbb{Z}_3$이고 $g_1 = ([1], [0], [1], [1])$, $g_2 = ([0], [1], [1], [2])$이며 $C = \operatorname{span}_F(g_1, g_2) \subseteq F^4$라 하자.
   - (i) $C$는 차원이 $2$인 선형 부호이고, 열이 $g_1$, $g_2$인 $4 \times 2$ 행렬 $G$는 그 생성 행렬이다.
   - (ii) $C$의 $0$이 아닌 부호어 $8$개의 해밍 무게는 모두 $3$이다. 따라서 $d_{\min}(C) = 3$이고, $C$는 $1$개 이하의 오류를 정정하며 $2$개 이하의 오류는 정정하지 못한다.
   - (iii) $C$는 자기 쌍대 부호이고, $G^T$는 $C$의 검사 행렬이다.
:::

:::english
$R_n$ and $U_n$ are the repetition code and the zero-sum code of the entry on examples of block codes. Below $F$ is a finite field, $q = |F|$, $n$ a natural number and $\mathbf{1} \in F^n$ the word with all coordinates $1$.

1. (Repetition and zero-sum codes) (i) $R_n = \operatorname{span}_F(\mathbf{1})$ is a linear code of dimension $1$ with generator matrix the all-ones $n \times 1$ matrix. (ii) If $n \ge 2$, $U_n = \{x : x \cdot \mathbf{1} = 0\}$ is a linear code of dimension $n - 1$ with parity-check matrix the all-ones $1 \times n$ matrix. (iii) If $n \ge 2$, $R_n^{\perp} = U_n$ and $U_n^{\perp} = R_n$.
2. (Codewords with coordinate sum zero) If $n \ge 2$ and $C$ is a linear code of dimension $k$, then $C \cap U_n$ is a linear code which is either $C$ or of dimension $k - 1$; in the latter case $|C \cap U_n| = q^{k-1}$, so for $q = 2$ exactly half of the codewords lie in it.
3. (A self-dual code over a field with three elements) Let $F = \mathbb{Z}_3$, $g_1 = (1, 0, 1, 1)$, $g_2 = (0, 1, 1, 2)$ and $C = \operatorname{span}(g_1, g_2)$. (i) $C$ has dimension $2$ and generator matrix $G$ with columns $g_1, g_2$. (ii) All $8$ nonzero codewords have Hamming weight $3$, so $d_{\min}(C) = 3$; $C$ corrects one error but not two. (iii) $C$ is self-dual and $G^T$ is a parity-check matrix of $C$.
:::

## 직관

반복 부호와 합이 $0$인 부호는 [[block-code-examples|블록 부호의 예]]에서 블록 부호로 본 것인데, 둘 다 선형 부호입니다. 반복 부호는 단어 하나 $\mathbf{1}$이 생성하고, 합이 $0$인 부호는 검사 하나 "좌표를 모두 더하면 $0$"으로 걸러 냅니다. 이 검사는 $\mathbf{1}$과의 표준 쌍선형 형식의 값이므로, 두 선형 부호는 서로의 쌍대 부호입니다. 차원도 $1 + (n - 1) = n$으로 맞습니다.

(2)는 선형 부호에 검사 하나를 더 걸면 차원이 많아야 하나 줄어든다는 말입니다. $\mathbb{Z}_2$에서 좌표의 합이 $0$인 것은 해밍 무게가 짝수인 것과 같으므로, 이진 선형 부호에서는 모든 부호어의 해밍 무게가 짝수이거나 정확히 반이 짝수입니다.

(3)의 선형 부호는 부호어 $9$개가 모두 서로 거리 $3$ 이상 떨어져 있고, 자기 자신이 쌍대 부호입니다. 생성 행렬의 전치가 그대로 검사 행렬이 되는 예입니다.

## 증명

:::idea
(1)은 생성과 검사를 직접 적고 쌍대 부호의 (2)와 (4)를 쓴다. (2)는 $C$에서 $F$로 가는 선형사상 "$\mathbf{1}$과의 값"의 핵과 차원 정리이다. (3)은 부호어를 모두 적은 계산이다.
:::

:::proof
**(1)의 (i).** $x \in R_n$이면 모든 좌표가 $x_1$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i), (ii)에 의해 $x = x_1\mathbf{1} \in \operatorname{span}_F(\mathbf{1})$이다. 거꾸로 $a\mathbf{1}$의 모든 좌표는 $a$이므로 $R_n$에 속한다. 따라서 $R_n = \operatorname{span}_F(\mathbf{1})$이고 [[linear-code|선형 부호]]의 (2)의 (iii)에 의해 선형 부호이다. $\mathbf{1} \ne 0$이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 길이 $1$인 열 $\mathbf{1}$은 일차독립이고 $R_n$의 기저이다. 따라서 차원은 $1$이고, $\mathbf{1}$을 열로 갖는 $n \times 1$ 행렬은 생성 행렬이다.

**(1)의 (ii).** 표준 쌍선형 형식의 정의에서 $x \cdot \mathbf{1}$은 항이 $x_i 1 = x_i$인 합 $\sum_{i=1}^{n} x_i$이므로 $U_n = \{x : x \cdot \mathbf{1} = 0\}$이다. 모든 성분이 $1$인 $1 \times n$ 행렬 $H$의 유일한 행은 $\mathbf{1}$이므로 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (3)의 (ii)에 의해 $U_n = \operatorname{Ker} T_H$이고, 선형 부호의 (2)의 (i)에 의해 선형 부호이다. 행 $\mathbf{1}$은 $0$이 아니어서 일차독립이고, [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (4)에 의해 $\operatorname{rank} H = 1$이므로 $U_n$의 차원은 $n - 1$이다. $n - 1 < n$이므로 $H$는 $U_n$의 검사 행렬이다.

**(1)의 (iii).** (i)과 [[dual-code|쌍대 부호]]의 (2)의 (i)에 의해 $R_n^{\perp} = \{x : x \cdot \mathbf{1} = 0\}$이고, (ii)에 의해 이것은 $U_n$이다. 쌍대 부호의 (4)에 의해 $U_n^{\perp} = (R_n^{\perp})^{\perp} = R_n$이다.

**(2).** $C$와 $U_n$이 선형 부호이므로 선형 부호의 (3)에 의해 $C \cap U_n$도 그렇다. $c \in C$에서의 값이 $c \cdot \mathbf{1}$인 함수 $f : C \to F$는 표준 쌍선형 형식의 (1)의 (ii)에 의해 선형사상이고, (1)의 (ii)에 의해 그 핵은 $C \cap U_n$이다. 선형 부호의 (1)의 (ii)에 의해 $C$는 유한차원이고, [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $F$는 $1$차원이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (iii)에 의해 $\operatorname{rank} f$는 $0$ 또는 $1$이다. $\operatorname{rank} f = 0$이면 체 위의 차원의 (6)에 의해 $f$의 상은 $\{0\}$이므로 $C \cap U_n = C$이다. $\operatorname{rank} f = 1$이면 차원 정리의 (2)의 (i)에 의해 $C \cap U_n$의 차원은 $k - 1$이고, 이것이 $0$ 이상이므로 $k \ge 1$이다. $|C \cap U_n| = q^{k-1}$은 선형 부호의 (1)의 (iii)이고, $q = 2$이면 $|C| = 2^k = 2 \cdot 2^{k-1}$이다.

**(3).** $\mathbb{Z}_3$의 원소를 $0, 1, 2$로 줄여 쓴다. $a, b \in \mathbb{Z}_3$이면 $ag_1 + bg_2 = (a, b, a + b, a + 2b)$이다.

(i): 이것이 $0$이면 처음 두 좌표에서 $a = b = 0$이므로 $g_1$, $g_2$는 일차독립이고 $C$의 기저이다. 따라서 차원은 $2$이고 $G$는 생성 행렬이다.

(ii): $(a, b) \ne (0, 0)$인 여덟 경우를 모두 적으면
$$
\begin{aligned}
&(a, b) = (0, 1), (0, 2) : 0112, 0221, \\
&(a, b) = (1, 0), (2, 0) : 1011, 2022, \\
&(a, b) = (1, 1), (2, 2) : 1120, 2210, \\
&(a, b) = (1, 2), (2, 1) : 1202, 2101
\end{aligned}
$$
이고, 모두 정확히 한 좌표가 $0$이므로 해밍 무게는 $3$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (1)에 의해 $d_{\min}(C) = 3$이다. 같은 항목의 (3)의 (ii)에 의해, $3 \ge 2 \cdot 1 + 1$이므로 $C$는 $1$개 이하의 오류를 정정하고, 해밍 무게가 $3 < 2 \cdot 2 + 1$인 $0$이 아닌 부호어가 있으므로 $2$개 이하의 오류는 정정하지 못한다.

(iii): $\mathbb{Z}_3$에서 $g_1 \cdot g_1 = 1 + 0 + 1 + 1 = 0$, $g_2 \cdot g_2 = 0 + 1 + 1 + 4 = 0$, $g_1 \cdot g_2 = 0 + 0 + 1 + 2 = 0$이다. 쌍대 부호의 (2)의 (i)에 의해 $g_1, g_2 \in C^{\perp}$이고, $C^{\perp}$는 부분공간이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (ii)에 의해 $C \subseteq C^{\perp}$이다. $4 = 2 \cdot 2$이므로 쌍대 부호의 (6)에 의해 $C = C^{\perp}$이다. [[parity-check-matrix|검사 행렬]]의 (4)에 의해 $G^T$는 $C^{\perp} = C$의 검사 행렬이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 3인 이진 반복 부호와 짝수 패리티 부호]
$F = \mathbb{Z}_2$, $n = 3$이면 $R_3 = \{000, 111\}$이고 $U_3 = \{000, 011, 101, 110\}$입니다. $111$은 $U_3$의 네 원소 모두와의 값이 $0$이고(예컨대 $111 \cdot 011 = 0 + 1 + 1 = 0$), (1)의 (iii)대로 $R_3^{\perp} = U_3$입니다. 차원은 $1$과 $2$이고 $1 + 2 = 3$입니다.
:::

:::example[좌표의 합이 0인 부호어가 정확히 반인 이진 선형 부호]
$F = \mathbb{Z}_2$, $n = 5$에서 $C = \{00000, 01011, 10101, 11110\}$의 좌표의 합은 차례로 $0, 1, 1, 0$입니다. 그래서 $C \cap U_5 = \{00000, 11110\}$이고, (2)대로 차원이 $2 - 1 = 1$, 부호어는 $4$개 가운데 정확히 $2$개입니다.
:::

:::counterexample[좌표의 합이 0인 부호어가 전체인 이진 선형 부호]
(2)에서 $C \cap U_n = C$인 경우도 있습니다. $F = \mathbb{Z}_2$, $n = 4$에서 $R_4 = \{0000, 1111\}$을 보면 $1111$의 좌표의 합은 $1 + 1 + 1 + 1 = 0$이므로 $R_4 \subseteq U_4$이고, $R_4 \cap U_4 = R_4$입니다. 그래서 "이진 선형 부호의 부호어 가운데 정확히 반이 좌표의 합이 $0$"이라고 늘 말할 수는 없습니다. 한편 (3)의 $\mathbb{Z}_3$ 위의 선형 부호에서는 $ag_1 + bg_2$의 좌표의 합이 $3a + 4b = b$이므로, 좌표의 합이 $0$인 부호어는 $b = 0$인 $3$개로 $9$개 가운데 $3^{2-1} = 3$개입니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$이고 $n = 4$이면 $R_4$와 $U_4$의 부호어는 각각 몇 개인가?]
(1)에 의해 차원은 $1$과 $3$이므로 $5$개와 $5^3 = 125$개입니다.
:::

:::check[$n = 1$이면 $R_1$은 무엇인가?]
$F^1$의 모든 단어는 좌표가 하나뿐이어서 $R_1 = F^1$입니다. (1)의 (i)대로 차원은 $1 = n$입니다. $U_n$은 $n \ge 2$일 때만 정했습니다.
:::
