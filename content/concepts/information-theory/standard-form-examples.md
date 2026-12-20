---
title: 정보 자리와 표준형의 예
title_en: Examples of Information Sets and Standard Forms
aliases: [반복 부호의 정보 자리, 합이 0 인 부호의 표준형, 표준형이 없는 선형 부호, standard form examples, information sets of the repetition code]
kind: proposition
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 반복 부호에서는 원소가 하나인 자리의 집합이, 합이 0 인 부호에서는 원소가 n − 1 개인 자리의 집합이 모두 정보 자리이고, 두 부호의 표준형 생성 행렬과 표준형 검사 행렬을 적는다. 원소가 셋인 체 위의 길이 5, 차원 2 인 한 선형 부호는 검사 행렬의 열로 최소 거리가 3 임을 알 수 있다. 이진 선형 부호 {0000, 1100, 0011, 1111} 에는 표준형 생성 행렬도 표준형 검사 행렬도 없다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, block-code-examples, linear-code, minimum-distance-of-linear-code, generator-matrix, parity-check-matrix, linear-code-examples, information-set, systematic-generator-matrix, standard-parity-check-matrix, minimum-distance-from-columns-of-parity-check-matrix, single-error-correcting-criterion]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices 의 Example 8.23, p.101–102; Theorem 8.34 와 그 증명, p.105; 8.2절 Example 8.19, p.100; 8.4절 Example 8.35 와 Theorem 8.37, p.106; 부록 B 힌트 8.6.7, p.324; 8.6절 Exercises 7, 11, 22, p.110–112"
    checked: original
    note: "출처 Exercise 22 는 정보 자리가 셋, 일곱인 짝수 패리티 검사 부호의 canonical parity-check matrix 와 standard generator matrix 를 구하라고 한다. 짝수 패리티 검사 부호는 이진 합이 0 인 부호 U_n 이므로, 이 항목의 (2)의 (ii), (iii)을 ℤ₂ 와 n = 4, 8 에 쓴 것이 그 답이다. Exercise 7 은 네 행렬의 null space 마다 그것을 생성하는 행렬(꼭 standard generator matrix 가 아니어도 된다)을 찾게 하고 'Are your generator matrices unique?' 라고 묻는다. 부록 B 의 힌트 8.6.7(p.324)이 (a)의 null space 로 적는 (00000) (00101) (10011) (10110) 은 둘째 좌표가 늘 0 이어서, (4)처럼 앞 두 자리가 정보 자리가 아니다. 예시 '길이 4인 이진 짝수 패리티 부호의 표준형' 은 Exercise 22 의 정보 자리가 셋인 경우의 답이고, 그 부호는 8.2절 Example 8.19(p.100)의 짝수 패리티 부호이다. Example 8.23 은 ℤ₂ 위의 3 × 3 행렬 A 로 standard generator matrix (I₃ ; A) 와 canonical parity-check matrix (A | I₃) 를 함께 적는다. 이 항목의 (3)은 같은 짝을 원소가 셋인 체에서 적은 것이고, 최소 거리를 열로 정하는 것은 Theorem 8.34 의 판정을 일반 유한체에서 쓴 것이다. 확인 질문 '(3)의 부호에서 받은 단어 $(1, 2, 1, 0, 0)$은 어느 부호어에서 한 자리가 바뀐 것인가?' 에서 신드롬이 다섯째 열과 같아지는 것은 8.4절 Theorem 8.37 과 Example 8.35(p.106)의 발상이다. Exercise 11 은 canonical parity-check matrix 몇 개에 대하여 standard generator matrix 와 오류 검출·정정 능력을 묻는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
반복 부호 $R_n$과 합이 $0$인 부호 $U_n$은 [[block-code-examples|블록 부호의 예]]의 (2), (3)의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 생성 행렬은 [[generator-matrix|생성 행렬]]의 것, 검사 행렬과 옆으로 붙인 행렬 $(B \mid D)$, 위아래로 붙인 행렬은 [[parity-check-matrix|검사 행렬]]의 것, 정보 자리는 [[information-set|정보 자리]]의 것, 표준형 생성 행렬은 [[systematic-generator-matrix|표준형 생성 행렬]]의 것, 표준형 검사 행렬은 [[standard-parity-check-matrix|표준형 검사 행렬]]의 것이다. 최소 거리 $d_{\min}$은 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이다. $M_{m \times n}(F)$와 $I_k$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, $T_G$, $\operatorname{Ran}$, $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

아래에서 $F$는 유한체, $n$은 자연수이고, 자연수 $a$, $b$와 $c \in F$에 대하여 모든 성분이 $c$인 $a \times b$ 행렬을 $c_{a \times b}$로 쓴다. 정수 $j$에 대하여 $\mathbb{Z}_p$의 원소 $[j]$를 $j$로 줄여 쓴다.

1. (반복 부호)
   - (i) $\{1, \dots, n\}$의 부분집합 $J$가 $R_n$의 정보 자리인 것은 정확히 $J$가 원소를 하나 가질 때이다. 곧 $R_n$의 정보 자리는 $i \in \{1, \dots, n\}$에 대한 $\{i\}$이다.
   - (ii) $1_{n \times 1}$은 $R_n$의 표준형 생성 행렬이다.
   - (iii) $n \ge 2$이면 $\bigl((-1)_{(n-1) \times 1} \mid I_{n-1}\bigr)$은 $R_n$의 표준형 검사 행렬이다.
2. (합이 $0$인 부호) $n \ge 2$라 하자.
   - (i) $\{1, \dots, n\}$의 부분집합 $J$가 $U_n$의 정보 자리인 것은 정확히 $J$가 원소를 $n - 1$개 가질 때이다.
   - (ii) $I_{n-1}$과 $(-1)_{1 \times (n-1)}$을 위아래로 붙인 $n \times (n - 1)$ 행렬은 $U_n$의 표준형 생성 행렬이다.
   - (iii) $1_{1 \times n}$은 $U_n$의 표준형 검사 행렬이다.
3. (원소가 셋인 체 위의 길이 $5$인 예) $F = \mathbb{Z}_3$이고, $A \in M_{3 \times 2}(F)$의 행이 차례로 $(1, 0)$, $(1, 1)$, $(0, 1)$이며, $G$는 $I_2$와 $A$를 위아래로 붙인 행렬, $C = \operatorname{Ran} T_G$, $H = (-A \mid I_3)$이라 하자.
   - (i) $C$는 차원이 $2$인 선형 부호이고, $G$는 그 표준형 생성 행렬, $H$는 그 표준형 검사 행렬이다. $x \in F^5$에 대하여 $x \in C$인 것은 정확히 $x_3 = x_1$, $x_4 = x_1 + x_2$, $x_5 = x_2$일 때이다.
   - (ii) $1 \le i < j \le 5$인 정수 $i$, $j$에 대하여 $\{i, j\}$가 $C$의 정보 자리인 것은 정확히 $(i, j)$가 $(1, 3)$도 $(2, 5)$도 아닐 때이다.
   - (iii) $H$는 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (1)의 (다)를 만족하고, $d_{\min}(C) = 3$이며, $C$는 $1$개 이하의 오류를 정정한다. $H$의 첫째, 셋째, 넷째 열은 일차종속이고, $(1, 0, 1, 1, 0)$은 해밍 무게가 $3$인 부호어이다.
4. (표준형이 없는 이진 선형 부호) $F = \mathbb{Z}_2$, $n = 4$이고 $C = \{x \in F^4 : x_1 = x_2,\ x_3 = x_4\}$라 하자.
   - (i) $C$는 $(1, 1, 0, 0)$과 $(0, 0, 1, 1)$의 생성 $\operatorname{span}_F$와 같고, $C$는 차원이 $2$인 선형 부호이다.
   - (ii) $1 \le i < j \le 4$인 정수 $i$, $j$에 대하여 $\{i, j\}$가 $C$의 정보 자리인 것은 정확히 $i \le 2 < j$일 때이다.
   - (iii) $C$에는 표준형 생성 행렬도 표준형 검사 행렬도 없다.
:::

:::english
1. Every one-element set $\{i\}$, and nothing else, is an information set of the repetition code $R_n$; the all-ones $n \times 1$ matrix is its standard generator matrix and, for $n \ge 2$, $(-\mathbf{1} \mid I_{n-1})$ is its standard parity-check matrix.
2. For $n \ge 2$, the information sets of the zero-sum code $U_n$ are exactly the $(n-1)$-element subsets; $I_{n-1}$ stacked on the all-$(-1)$ row is its standard generator matrix and the all-ones $1 \times n$ matrix is its standard parity-check matrix.
3. Over $\mathbb{Z}_3$, the code with standard generator matrix $I_2$ stacked on $A$ (rows $(1,0), (1,1), (0,1)$) has eight two-element information sets (all except $\{1,3\}$ and $\{2,5\}$), and the columns of $(-A \mid I_3)$ show $d_{\min} = 3$.
4. The binary code $\{0000, 1100, 0011, 1111\}$ has information sets $\{i, j\}$ with $i \le 2 < j$ only, hence no standard generator or parity-check matrix.
:::

## 직관

반복 부호는 한 글자를 $n$번 되풀이하므로 어느 자리 하나만 보아도 부호어 전체를 압니다. 그래서 원소가 하나인 자리의 집합은 모두 정보 자리입니다. 합이 $0$인 부호는 거꾸로 한 자리만 모르면 나머지 $n - 1$자리의 합의 덧셈 역원으로 그 자리를 되찾을 수 있으므로, 원소가 $n - 1$개인 자리의 집합이 모두 정보 자리입니다. 두 부호 모두 처음 $k$자리가 정보 자리이므로 표준형이 있습니다.

(3)의 예에서는 열 다섯 개 가운데 $0$인 것도, 한 열이 다른 열의 스칼라배인 것도 없습니다. 그래서 행렬만 보고 최소 거리가 $3$ 이상임을 압니다. 정보 자리가 아닌 두 쌍 $\{1, 3\}$과 $\{2, 5\}$는 생성 행렬의 같은 두 행이 놓인 자리입니다. 셋째 자리는 첫째 자리를, 다섯째 자리는 둘째 자리를 그대로 옮겨 적기 때문입니다.

(4)의 부호는 첫째와 둘째 자리가 늘 같고 셋째와 넷째 자리가 늘 같습니다. 그래서 앞 두 자리는 정보를 하나만 싣고 정보 자리가 되지 못하며, 표준형도 없습니다. 이 강의는 좌표의 순서를 바꾸지 않으므로, 이런 부호는 표준형이 아닌 생성 행렬과 검사 행렬로 다룹니다.

## 증명

:::idea
정보 자리는 [[information-set|정보 자리]]의 (2)의 (다) "그 자리에서 $0$인 부호어는 $0$뿐"으로 판정하고, 표준형은 [[systematic-generator-matrix|표준형 생성 행렬]]과 [[standard-parity-check-matrix|표준형 검사 행렬]]의 (1), (2), (3)에 행렬을 넣는다. 최소 거리는 [[single-error-correcting-criterion|한 개의 오류를 정정하는 검사 행렬의 판정]]의 (1)로 본다.
:::

:::proof
**(1)의 증명.** [[linear-code-examples|선형 부호의 예]]의 (1)의 (i)에 의해 $R_n = \operatorname{span}_F(\mathbf{1})$($\mathbf{1}$은 모든 좌표가 $1$인 단어)은 차원이 $1$인 선형 부호이다. 생성의 정의에 의해 $R_n$의 원소는 $\alpha \in F$에 대한 $\alpha\mathbf{1}$이고, 그 모든 좌표는 $\alpha$이다.

(i) 정보 자리는 정의에 의해 원소를 하나 가진다. 거꾸로 $J$가 원소를 하나 가지면 [[information-set|정보 자리]]의 (1)의 (i)에 의해 $J = \{i\}$인 $i$가 있다. $c = \alpha\mathbf{1} \in R_n$이고 $c_i = 0$이면 $\alpha = c_i = 0$이므로 $c = 0$이다. 정보 자리의 (2)에 의해 $\{i\}$는 정보 자리이다.

(ii) 선형 부호의 예의 (1)의 (i)에 의해 $1_{n \times 1}$은 $R_n$의 생성 행렬이고, 그 첫째 행은 $(1)$로 $I_1$의 행이다. 따라서 표준형 생성 행렬이다.

(iii) (ii)의 행렬은 $I_1$과 $1_{(n-1) \times 1}$을 위아래로 붙인 행렬이므로, [[standard-parity-check-matrix|표준형 검사 행렬]]의 (1)을 $A = 1_{(n-1) \times 1}$에 쓰면 $(-A \mid I_{n-1})$이 표준형 검사 행렬이다. $-A$는 모든 성분이 $-1$인 행렬이다.

**(2)의 증명.** (iii) 선형 부호의 예의 (1)의 (ii)에 의해 $1_{1 \times n}$은 $U_n$의 검사 행렬이고, $U_n$의 차원은 $n - 1$이다. 그 마지막 열은 $(1)$로 $I_1$의 열이므로 $1_{1 \times n} = (1_{1 \times (n-1)} \mid I_1)$은 표준형 검사 행렬이다.

(ii) 표준형 검사 행렬의 (2)를 $B = 1_{1 \times (n-1)}$에 쓰면 $\operatorname{Ker} T_{(B \mid I_1)} = U_n$의 표준형 생성 행렬은 $I_{n-1}$과 $-B = (-1)_{1 \times (n-1)}$을 위아래로 붙인 행렬이다.

(i) 정보 자리는 정의에 의해 원소를 $n - 1$개 가진다. 거꾸로 $J$가 원소를 $n - 1$개 가진다고 하자. $J = \{1, \dots, n\}$이면 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]에 의해 $n - 1 = n$이 되어 어긋나므로, $i \notin J$인 $i \in \{1, \dots, n\}$가 있다. $c \in U_n$이고 모든 $l \in J$에서 $c_l = 0$이면 $i$가 아닌 모든 $l$에서 $c_l = 0$이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)에 의해 $0 = \sum_{l=1}^{n} c_l = c_i$이다. 따라서 $c = 0$이고, 정보 자리의 (2)에 의해 $J$는 정보 자리이다.

**(3)의 증명.** (i) [[systematic-generator-matrix|표준형 생성 행렬]]의 (2)에 의해 $C = \operatorname{Ran} T_G$는 차원이 $2$인 선형 부호이고 $G$는 그 표준형 생성 행렬이다. 표준형 검사 행렬의 (1)에 의해 $H$는 $C$의 표준형 검사 행렬이고, $x \in C$인 것은 정확히 $x_3 = 1 \cdot x_1 + 0 \cdot x_2$, $x_4 = x_1 + x_2$, $x_5 = 0 \cdot x_1 + 1 \cdot x_2$일 때이다.

(ii) 정보 자리의 (2)에 의해, $c \in C$이고 $c_i = c_j = 0$일 때 $c = 0$인지를 보면 된다. (i)에 의해 $c$는 $(c_1,\ c_2,\ c_1,\ c_1 + c_2,\ c_2)$이고 $c_1$, $c_2$가 정해지면 $c$가 정해진다. $(i, j) = (1, 3)$이면 $c_1 = 0$이어도 $c_2 = 1$인 부호어 $(0, 1, 0, 1, 1)$이 $0$이 아니고, $(i, j) = (2, 5)$이면 $c_2 = 0$이어도 $(1, 0, 1, 1, 0)$이 $0$이 아니다. 나머지 여덟 쌍에서는 $c_i = c_j = 0$이 $c_1 = c_2 = 0$을 준다:
- $(1, 2)$, $(1, 5)$, $(2, 3)$, $(3, 5)$에서는 $c_1$과 $c_2$가 바로 $0$이다.
- $(1, 4)$와 $(3, 4)$에서는 $c_1 = 0$과 $c_1 + c_2 = 0$에서 $c_2 = 0$이다.
- $(2, 4)$와 $(4, 5)$에서는 $c_2 = 0$과 $c_1 + c_2 = 0$에서 $c_1 = 0$이다.

(iii) $-1 = 2$이므로 $H$의 열은 차례로 $\mathbf{h}_1 = (2, 2, 0)$, $\mathbf{h}_2 = (0, 2, 2)$, $\mathbf{h}_3 = (1, 0, 0)$, $\mathbf{h}_4 = (0, 1, 0)$, $\mathbf{h}_5 = (0, 0, 1)$이고 모두 $0$이 아니다. $F = \{0, 1, 2\}$이므로 $a\, \mathbf{h}_j$는 $0$, $\mathbf{h}_j$, $2\mathbf{h}_j$ 가운데 하나이다. $0$은 열이 아니고, 다섯 열은 서로 다르며, $2\mathbf{h}_1, \dots, 2\mathbf{h}_5$는 차례로 $(1, 1, 0)$, $(0, 1, 1)$, $(2, 0, 0)$, $(0, 2, 0)$, $(0, 0, 2)$로 어느 열과도 같지 않다. 따라서 $i \ne j$이고 $\mathbf{h}_i = a\, \mathbf{h}_j$인 경우가 없어, 한 개의 오류를 정정하는 검사 행렬의 판정의 (1)의 (다)가 성립한다. 그 (1)에 의해 $C$는 $1$개 이하의 오류를 정정하고 $0$이 아닌 부호어의 무게는 모두 $3$ 이상이다. $\mathbf{h}_1 + \mathbf{h}_3 + \mathbf{h}_4 = (3, 3, 0) = 0$이므로 세 열은 일차종속이고, (i)에 의해 $(1, 0, 1, 1, 0) \in C$이며 그 무게는 $3$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (2)의 (i), (ii)에 의해 $d_{\min}(C) = 3$이다.

**(4)의 증명.** (i) $\alpha(1, 1, 0, 0) + \beta(0, 0, 1, 1) = (\alpha, \alpha, \beta, \beta)$이다. 이것은 $C$에 속하고, 거꾸로 $x \in C$이면 $x = x_1(1, 1, 0, 0) + x_3(0, 0, 1, 1)$이므로 $C$는 그 생성이다. $(\alpha, \alpha, \beta, \beta) = 0$이면 $\alpha = \beta = 0$이므로 두 단어는 일차독립이고 $C$의 기저이다. [[linear-code|선형 부호]]의 (2)의 (iii)과 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $C$는 차원이 $2$인 선형 부호이다.

(ii) (i)에 의해 $c \in C$는 $(c_1, c_1, c_3, c_3)$이다. $i \le 2 < j$이면 $c_i = c_j = 0$이 $c_1 = c_3 = 0$을 주므로 정보 자리의 (2)에 의해 $\{i, j\}$는 정보 자리이다. $(i, j) = (1, 2)$이면 $(0, 0, 1, 1)$이, $(i, j) = (3, 4)$이면 $(1, 1, 0, 0)$이 그 두 자리에서 $0$인 $0$이 아닌 부호어이므로 정보 자리가 아니다.

(iii) (ii)에 의해 $\{1, 2\}$는 정보 자리가 아니다. 표준형 생성 행렬의 (4)의 (i)에 의해 표준형 생성 행렬이 없고, 표준형 검사 행렬의 (3)에 의해 표준형 검사 행렬도 없다.
:::

## 예시와 반례

:::example[길이 4인 이진 짝수 패리티 부호의 표준형]
$F = \mathbb{Z}_2$, $n = 4$이면 $-1 = 1$이므로 (2)의 (ii)의 표준형 생성 행렬은
$$
\begin{pmatrix}
1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 1
\end{pmatrix}
$$
이고, 표준형 검사 행렬은 $(1\ 1\ 1\ 1)$입니다. 메시지 $(1, 0, 1)$은 부호어 $(1, 0, 1, 0)$이 되어 넷째 자리가 앞 세 자리의 합을 담습니다. (2)의 (i)에 의해 $\{1, 2, 3\}$뿐 아니라 $\{1, 2, 4\}$, $\{1, 3, 4\}$, $\{2, 3, 4\}$도 정보 자리입니다.
:::

:::counterexample[정보 자리가 아닌 원소가 둘인 자리]
(3)의 부호에서 $\{1, 3\}$은 원소가 둘이지만 정보 자리가 아닙니다. 첫째 자리와 셋째 자리에는 늘 같은 값이 오므로, 이 두 자리의 값을 $(0, 1)$로 정한 부호어는 없습니다. (3)의 (ii)에 의해 $\{2, 5\}$도 같은 까닭으로 정보 자리가 아닙니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_3$, $n = 3$이면 $R_3$의 표준형 검사 행렬은 무엇인가?]
$-1 = 2$이므로 (1)의 (iii)에 의해
$$
\begin{pmatrix} 2 & 1 & 0 \\ 2 & 0 & 1 \end{pmatrix}
$$
입니다. $\mathbf{1} = (1, 1, 1)$을 곱하면 $(2 + 1,\ 2 + 1) = (0, 0)$입니다.
:::

:::check[(3)의 부호에서 받은 단어 $(1, 2, 1, 0, 0)$은 어느 부호어에서 한 자리가 바뀐 것인가?]
$(1, 2, 1, 0, 2)$입니다. (3)의 (i)에 의해 이것은 부호어이고($x_3 = x_1 = 1$, $x_4 = 1 + 2 = 0$, $x_5 = x_2 = 2$), 받은 단어와 다섯째 자리만 다릅니다. (3)의 (iii)에 의해 이 선형 부호는 $1$개 이하의 오류를 정정하므로, 받은 단어에서 거리가 $1$ 이하인 부호어는 이것 하나뿐입니다. 받은 단어에 $H$를 곱하면 $(2 + 1,\ 2 + 4 + 0,\ 4 + 0) = (0, 0, 1) = \mathbf{h}_5$로, 다섯째 열이 나오는 것도 이와 맞습니다.
:::
