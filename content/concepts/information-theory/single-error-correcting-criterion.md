---
title: 한 개의 오류를 정정하는 검사 행렬의 판정
title_en: Single-Error-Correcting Criterion for Parity-Check Matrices
aliases: [한 오류 정정 판정, 한 개의 오류 정정 판정, 최소 거리가 3 이상일 조건, single error-correcting criterion]
kind: theorem
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 행렬 H 의 핵인 선형 부호가 1 개 이하의 오류를 정정하는 것은 정확히 H 에 영열이 없고 서로 다른 두 열 가운데 하나가 다른 하나의 스칼라배가 아닐 때이다. 원소가 둘인 체에서는 이것이 영열이 없고 같은 두 열이 없다는 조건이 되지만, 원소가 셋 이상인 체에서는 같은 두 열이 없는 것만으로 모자란다.
requires: [set, function, finite-set, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code, minimum-distance-of-linear-code, standard-parity-check-matrix, minimum-distance-from-columns-of-parity-check-matrix]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices 의 Example 8.33, p.105; Theorem 8.34 와 그 증명, p.105; Theorem 8.34 뒤의 열의 셈 문단, p.105–106; 8.6절 Exercise 11, p.110; 8.4절 Example 8.35 와 Theorem 8.37, p.106; 22.2절 Polynomial Codes 의 Example 22.15, p.283"
    checked: original
    note: "출처 Theorem 8.34 는 이진 행렬 H 의 null space 가 single error-correcting code 인 것이 정확히 H 에 영열이 없고 'no two columns of H are identical' 일 때라고 진술한다. 이 항목의 (2)가 그 진술이고, (1)은 일반 유한체에서 '같은 두 열' 을 '한 열이 다른 열의 스칼라배' 로 바꾼 것이다. 출처의 증명은 i ≠ j 이면 H(e_i + e_j) = He_i + He_j 가 0 이 되는 것은 i 번째 열과 j 번째 열이 같을 때뿐이라는 것만 적어, 무게가 2 인 e_i + e_j 가 부호어가 아니라는 방향을 보이고, 무게가 1 인 부호어가 없다는 것(영열이 없다는 조건이 쓰이는 곳)과 거꾸로의 방향은 적지 않는다. 이 항목은 두 방향을 검사 행렬의 열과 최소 거리의 (3)으로 증명한다. Example 8.33 은 영열이 없고 같은 두 열이 없는 이진 3 × 4 행렬에서 무게가 2 인 4-튜플 여섯 개가 null space 에 없어야 한다는 것을 들어 이 정리를 이끈다. Theorem 8.34 뒤 문단은 행이 m 개인 canonical parity-check matrix 에 넣을 수 있는 서로 다른 열이 2ᵐ − (1 + m) 개라고 센다. 일반 유한체의 (1)은 출처에 없다(검색어 'identical', 'scalar multiple', 'single error-correcting', 'columns of' 로 책 전체를 찾았고 8.6절 연습문제 1–26 을 읽었다. 8장의 행렬은 모두 ℤ₂ 위의 행렬이다). (3)의 이진판에 해당하는 것은 8.4절 Theorem 8.37(p.106)로, 신드롬이 H 의 i 번째 열과 같으면 i 번째 비트에 오류가 났다고 진술한다. 확인 질문 '(1)의 (다)를 만족하는 행렬에서, 열 하나의 $0$이 아닌 스칼라배 $a\\, \\mathbf{h}_i$를 보고 $a$와 $i$를 하나로 알 수 있는가?' 는 Theorem 8.37 과 같은 발상을 스칼라 a 까지 넓힌 것이다. 예시 '열이 다섯인 이진 검사 행렬' 의 H 는 Example 8.35(p.106)의 H 에서 첫째 열과 둘째 열을 바꾼 것이다. Exercise 11 은 canonical parity-check matrix 몇 개에 대하여 오류 정정 능력을 묻는다. 22.2절 Polynomial Codes 의 Example 22.15(p.283)는 g(x) = 1 + x³ 으로 만든 (6, 3) 부호의 parity-check matrix 로 첫째와 넷째 열이 같은 이진 3 × 6 행렬을 적고, 0 이 아닌 부호어의 가장 작은 무게가 2 라고 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호는 [[linear-code|선형 부호]]의 것이고, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이며, "$t$개 이하의 오류를 정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다. $M_{m \times n}(F)$와 열은 [[matrix-over-a-ring|환 위의 행렬]]의 것, $T_H$와 $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $s$가 고른 열은 [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열과 최소 거리]]의 것이다.

$F$가 유한체, $m$과 $n$이 자연수, $H \in M_{m \times n}(F)$이고, $l \in \{1, \dots, n\}$마다 $H$의 $l$번째 열을 $\mathbf{h}_l \in F^m$으로 쓰며, $C = \operatorname{Ker} T_H$라 하자.

1. (판정) 다음 셋은 서로 같다.
   - (가) $C$는 $1$개 이하의 오류를 정정한다.
   - (나) $c \ne 0$인 모든 $c \in C$에서 $\operatorname{wt}(c) \ge 3$이다.
   - (다) 모든 $l$에서 $\mathbf{h}_l \ne 0$이고, $i \ne j$이며 $\mathbf{h}_i = a\, \mathbf{h}_j$인 $i, j \in \{1, \dots, n\}$와 $a \in F$가 없다.

   $C \ne \{0\}$이면 이 셋은 $d_{\min}(C) \ge 3$과도 같다.
2. (이진의 경우) $F = \mathbb{Z}_2$이면 (1)의 (다)는 "모든 $l$에서 $\mathbf{h}_l \ne 0$이고, $i \ne j$이며 $\mathbf{h}_i = \mathbf{h}_j$인 $i, j$가 없다"와 같다.
3. (열의 스칼라배는 하나로 정해진다) (1)의 (다)가 성립하고, $i, j \in \{1, \dots, n\}$, $a, b \in F$, $a \ne 0$, $b \ne 0$이며 $a\, \mathbf{h}_i = b\, \mathbf{h}_j$이면 $i = j$이고 $a = b$이다.
:::

:::english
Let $H \in M_{m \times n}(F)$ over a finite field $F$, with columns $\mathbf{h}_1, \dots, \mathbf{h}_n$, and $C = \operatorname{Ker} T_H$.

1. The following are equivalent: $C$ corrects single errors; every nonzero codeword has weight at least $3$; $H$ has no zero column and no column is a scalar multiple of a different column. If $C \ne \{0\}$ they are equivalent to $d_{\min}(C) \ge 3$.
2. Over $\mathbb{Z}_2$, the last condition says that $H$ has no zero column and no two equal columns.
3. Under that condition, $a\mathbf{h}_i = b\mathbf{h}_j$ with $a, b \ne 0$ forces $i = j$ and $a = b$.
:::

## 직관

[[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열과 최소 거리]]의 (3)을 $d = 3$에 쓰면, $0$이 아닌 부호어의 무게가 모두 $3$ 이상인 것은 열을 하나 골라도 둘 골라도 늘 일차독립인 것과 같습니다. 열 하나가 일차독립인 것은 그 열이 $0$이 아니라는 것이고, $0$이 아닌 두 열이 일차종속인 것은 한 열이 다른 열의 스칼라배라는 것입니다. 이것이 (다)입니다.

원소가 둘인 체에서 스칼라는 $0$과 $1$뿐이므로, $0$이 아닌 열의 $0$이 아닌 스칼라배는 그 열 자신뿐입니다. 그래서 (다)는 "영열이 없고 같은 두 열이 없다"가 됩니다((2)). 원소가 셋 이상인 체에서는 $\mathbf{h}$와 $2\mathbf{h}$처럼 서로 다른 두 열이 일차종속일 수 있어서, 같은 두 열이 없다는 것만으로는 모자랍니다(아래 반례).

(3)은 (다)를 만족하는 행렬에서 "열 하나의 $0$이 아닌 스칼라배"를 보면 어느 열의 몇 배인지 하나로 정해진다는 말입니다. 받은 단어의 한 자리에 오류가 하나 생겼을 때, $H$를 곱한 결과가 그 자리의 열의 몇 배인지를 보면 자리와 크기를 함께 알 수 있다는 것이 이것으로 뒷받침됩니다.

## 증명

:::idea
(1)은 검사 행렬의 열과 최소 거리의 (3)을 $d = 3$에 쓰고, 열 둘이 일차종속인 것을 "한 열이 다른 열의 스칼라배"로 옮긴다. (3)은 (다)에 $a^{-1}b$를 넣는다.
:::

:::proof
**(1)의 증명.** (가)와 (나)가 같다: $C \ne \{0\}$이면 [[linear-code|선형 부호]]의 (1)의 (iv)에 의해 차원이 $1$ 이상이므로 [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (3)의 (ii)를 $t = 1$에 쓴다. $C = \{0\}$이면 $|C| = 1$이므로 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (2)에 의해 (가)가 성립하고, $0$이 아닌 부호어가 없으므로 (나)도 성립한다. $C \ne \{0\}$일 때 (나)가 $d_{\min}(C) \ge 3$과 같다는 것은 선형 부호의 최소 거리의 (2)의 (i)이다.

(나)이면 (다)이다: [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열과 최소 거리]]의 (3)을 $d = 3$에 쓰면, $w = 1, 2$와 순증가인 모든 $s$에 대하여 $s$가 고른 열은 일차독립이다. $s(1) = l$인 $s : \{1\} \to \{1, \dots, n\}$에 쓰면 길이 $1$인 열 $\mathbf{h}_l$이 일차독립이므로, [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 $\mathbf{h}_l \ne 0$이다. $i \ne j$이고 $\mathbf{h}_i = a\, \mathbf{h}_j$라 하자. $i < j$이면 $s(1) = i$, $s(2) = j$로, $j < i$이면 $s(1) = j$, $s(2) = i$로 정한 $s : \{1, 2\} \to \{1, \dots, n\}$는 순증가이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건 (iv)와 (1)의 (iii)에 의해 $1 \cdot \mathbf{h}_i + (-a)\, \mathbf{h}_j = 0$이며 계수 $1$은 $0$이 아니므로 $s$가 고른 열은 일차종속이다. 이것은 앞의 결론에 어긋나므로 그런 $i, j, a$는 없다.

(다)이면 (나)이다: 검사 행렬의 열과 최소 거리의 (3)에 의해, $w = 1, 2$와 순증가인 모든 $s$에 대하여 $s$가 고른 열이 일차독립임을 보이면 된다. $w = 1$이면 $\mathbf{h}_{s(1)} \ne 0$이므로 생성과 일차독립의 (3)의 (iii)에 의해 일차독립이다. $w = 2$이고 $i = s(1)$, $j = s(2)$라 하면 $i < j$이다. $\alpha\, \mathbf{h}_i + \beta\, \mathbf{h}_j = 0$이라 하자. $\alpha \ne 0$이면
$$
\mathbf{h}_i = (-\alpha^{-1}\beta)\, \mathbf{h}_j
$$
이고([[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건과 (1)의 (iii)) $i \ne j$이므로 (다)에 어긋난다. 따라서 $\alpha = 0$이고, 체 위의 벡터공간의 (1)의 (i)에 의해 $\beta\, \mathbf{h}_j = 0$이다. $\mathbf{h}_j \ne 0$이므로 (1)의 (ii)에 의해 $\beta = 0$이다. 그러므로 $s$가 고른 열은 일차독립이다.

**(2)의 증명.** $\mathbb{Z}_2 = \{[0], [1]\}$이다([[integers-modulo-n|ℤₙ]], [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)). (1)의 (다)를 가정하면 $i \ne j$이고 $\mathbf{h}_i = \mathbf{h}_j = [1]\mathbf{h}_j$인 $i, j$는 없다. 거꾸로 (2)의 조건을 가정하고 $i \ne j$이며 $\mathbf{h}_i = a\, \mathbf{h}_j$라 하자. $a = [0]$이면 $\mathbf{h}_i = 0$이고, $a = [1]$이면 $\mathbf{h}_i = \mathbf{h}_j$이어서 어느 쪽이든 가정에 어긋난다. 따라서 (1)의 (다)가 성립한다.

**(3)의 증명.** $i \ne j$이면 양변에 $a^{-1}$을 곱해(스칼라배의 조건 (i), (iv)) $\mathbf{h}_i = (a^{-1}b)\, \mathbf{h}_j$이므로 (1)의 (다)에 어긋난다. 따라서 $i = j$이고, 체 위의 벡터공간의 (1)의 (iv)에 의해 $(a - b)\, \mathbf{h}_i = a\, \mathbf{h}_i - b\, \mathbf{h}_i = 0$이다. $\mathbf{h}_i \ne 0$이므로 (1)의 (ii)에 의해 $a - b = 0$, 곧 $a = b$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[열이 다섯인 이진 검사 행렬]
$F = \mathbb{Z}_2$에서
$$
H = \begin{pmatrix}
1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 & 1
\end{pmatrix}
$$
의 열은 $(1, 1, 0)$, $(1, 0, 1)$, $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$이고, 모두 $0$이 아니며 서로 다릅니다. (2)와 (1)에 의해 $\operatorname{Ker} T_H$의 $0$이 아닌 부호어는 무게가 모두 $3$ 이상이고, $1$개 이하의 오류를 정정합니다. 실제로 이 행렬은 [[standard-parity-check-matrix|표준형 검사 행렬]]의 예 '표준형 검사 행렬에서 부호어 읽기'의 $H$이고, 부호어는 $00000$, $10110$, $01101$, $11011$이어서 $0$이 아닌 셋의 무게는 $3$, $3$, $4$입니다.
:::

:::counterexample[서로 다른 두 열이 스칼라배인 행렬]
$F = \mathbb{Z}_3$에서
$$
H = \begin{pmatrix} 2 & 1 & 1 & 0 \\ 2 & 1 & 0 & 1 \end{pmatrix}
$$
이라 합시다. 네 열 $(2, 2)$, $(1, 1)$, $(1, 0)$, $(0, 1)$은 모두 $0$이 아니고 서로 다르므로 (2)의 조건을 $\mathbb{Z}_3$에서 그대로 읽으면 만족합니다. 그러나 $(2, 2) = 2 \cdot (1, 1)$이어서 (1)의 (다)는 성립하지 않습니다. 실제로 $1100$은 $H$에 곱하면 $(2 + 1,\ 2 + 1) = (0, 0)$인 무게 $2$인 부호어이고, 받은 단어 $1000$은 부호어 $0000$과 $1100$에서 모두 거리가 $1$이므로 $\operatorname{Ker} T_H$는 $1$개 이하의 오류를 정정하지 못합니다. "같은 두 열이 없다"는 꼴의 판정은 원소가 둘인 체에서만 (1)의 (다)와 같습니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$에서 행렬의 두 열이 $(1, 2)$와 $(3, 1)$이면 (1)의 (다)에 어긋나는가?]
어긋납니다. $3 \cdot (1, 2) = (3, 6) = (3, 1)$이므로 둘째 열은 첫째 열의 스칼라배입니다. 두 열의 자리에 $3$과 $-1 = 4$를 놓은 단어가 무게 $2$인 부호어입니다.
:::

:::check[(1)의 (다)를 만족하는 행렬에서, 열 하나의 $0$이 아닌 스칼라배 $a\, \mathbf{h}_i$를 보고 $a$와 $i$를 하나로 알 수 있는가?]
알 수 있습니다. $a\, \mathbf{h}_i = b\, \mathbf{h}_j$이고 $b \ne 0$이면 (3)에 의해 $i = j$이고 $a = b$입니다.
:::
