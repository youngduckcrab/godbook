---
title: 증후
title_en: Syndrome
aliases: [검사 행렬에 관한 증후, 신드롬, syndrome, syndrome with respect to a parity-check matrix]
kind: definition
field: information-theory
msc: ["94B05", "94B35"]
level: undergrad
summary: 차원이 k < n 인 선형 부호 C 의 검사 행렬 H 에 관한 단어 x 의 증후는 Hx 이다. 증후를 주는 사상이 전사인 선형사상이고 그 핵이 C 라는 것, 증후가 H 의 열의 일차결합이라는 것, 두 단어의 증후가 같은 것은 차가 부호어일 때라는 것, 그리고 증후가 검사 행렬에 따라 달라지며 검사 행렬이 하나뿐인 것은 원소가 둘인 체에서 n − k = 1 일 때뿐이라는 것을 보인다.
requires: [set, subset, subset-of-finite-set, function, finite-set, number-of-elements-is-unique, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, vector-space-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, rank-of-transpose-over-a-field, block-code-and-minimum-distance, linear-code, parity-check-matrix, block-code-examples, linear-code-examples, standard-parity-check-matrix, minimum-distance-from-columns-of-parity-check-matrix, standard-form-examples]
sources:
  - ref: judson-abstract-algebra
    loc: "8.4절 Efficient Decoding 의 Example 8.35, 증후의 정의, Proposition 8.36, p.106; Example 8.38, p.107; Coset Decoding 소절의 Proposition 8.43, p.108; 8.2절 Example 8.19, p.100; 8.5절 Reading Questions 4, p.109; 8.6절 Exercises 12, 13, p.110–111, Exercise 22, p.112"
    checked: original
    note: "출처는 이진 m × n 행렬 H 와 x ∈ ℤ₂ⁿ 에 대하여 'the syndrome of x is Hx' 라고 정의한다. 곧 행이 일차독립인지를 묻지 않고 아무 이진 행렬에 대해 정의한다. 바로 앞의 Example 8.35 는 Hx = 0 인 x 는 null space 에 있어 부호어이고 Hy ≠ 0 인 y 는 부호어가 아니라고 적는데, 이것이 (1)의 '증후가 0 인 것은 정확히 x ∈ C 일 때' 를 한 예에서 본 것이다. 이 항목은 아무 유한체 위에서, 차원이 n 보다 작은 선형 부호의 검사 행렬(행이 일차독립)에 대해서만 정의하고, 그래서 (1)의 전사가 성립한다. Proposition 8.36 은 받은 단어 x = c + e 의 증후가 오류 e 의 증후와 같다는 것을 Hx = H(c + e) = Hc + He = 0 + He 로 보이며, 이것이 이 항목의 (3)의 둘째 문장이다. Proposition 8.43 은 x 와 y 가 같은 잉여류에 있는 것이 정확히 Hx = Hy 일 때라고 진술하고 증명에서 'x − y ∈ C' 와 'H(x − y) = 0' 을 잇는데, 이 항목의 (3)의 첫 문장이 그 가운데 잉여류를 쓰지 않는 부분이다. (2)의 He_l = h_l 은 출처의 Proposition 8.30(p.104)이고 이 사이트에서는 검사 행렬의 열과 최소 거리의 (1)의 (i)이다. (4)의 검사 행렬과 증후의 관계는 이 항목이 쓴 진술과 증명이다(출처 8장에서 'unique', 'depend', 'parity-check matri' 로 찾은 곳은 8.1절의 'the unique message', 생성 행렬의 유일성을 묻는 Exercise 7, 증후가 오류에만 기댄다는 Proposition 8.36 뒤 문장, canonical parity-check matrix 의 정의와 정리들, 그리고 확률과 역사에 관한 문장들이었고, 22장 2절의 'parity-check' 는 다항식 부호와 BCH 부호의 검사 행렬을 적는 곳들이었다). Exercise 12 는 Exercise 11 의 행렬들이 만드는 블록 부호의 가능한 증후를 모두 적으라고 하고 그 힌트(부록 B, p.324)는 (a)에 대해 'All possible syndromes occur' 라고 적는데, 이것이 (1)의 전사를 한 예에서 본 것이다. Exercise 13 은 이진 3 × 5 행렬에서 한 자리나 두 자리 오류의 증후를 계산하라고 한다. 예시 '원소가 셋인 체 위의 두 검사 행렬' 의 선형 부호는 standard-form-examples 의 (3)의 것이다. 예시 '이진 합이 0인 부호의 증후' 의 H 는 Example 8.19(p.100)가 짝수 패리티 부호를 x · 1 = x₁ + x₂ + x₃ + x₄ = 0 으로 적는 1 × 4 행렬과 n = 4 에서 같은 대상이고, Exercise 22 는 짝수 패리티 부호의 canonical parity-check matrix 를 구하라고 한다. 8.5절 Reading Questions 4 는 주어진 3 × 5 검사 행렬에서 x = 11100 이 부호어가 아님을 보이는 계산을 묻는데, 이것이 (1)의 '증후가 0 인 것은 정확히 x ∈ C 일 때' 를 쓰는 물음이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체와 블록 부호는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 검사 행렬은 [[parity-check-matrix|검사 행렬]]의 것이다. $M_{m \times n}(F)$, 열, 성분, $e_l$, $I_m$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱 $Hx$, $PH$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, $T_H$, $\operatorname{Ker}$, 선형사상은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]과 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다.

**증후.** $F$가 유한체, $n$이 자연수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $k < n$이며, $H \in M_{(n-k) \times n}(F)$가 $C$의 검사 행렬이라 하자. $x \in F^n$에 대하여 $Hx \in F^{n-k}$를 **$H$에 관한 $x$의 증후**(syndrome of $x$ with respect to $H$)라 한다. 같은 선형 부호의 검사 행렬이 여럿일 수 있으므로(아래 (4)) 증후는 늘 검사 행렬을 밝혀 말한다.

다음이 성립한다. 아래에서 $F$, $n$, $C$, $k$, $H$는 위와 같고, $q = |F|$이며, $l \in \{1, \dots, n\}$마다 $H$의 $l$번째 열을 $\mathbf{h}_l \in F^{n-k}$로 쓴다.

1. (선형이고 전사) $x, y \in F^n$이고 $a \in F$이면 $H(x + y) = Hx + Hy$이고 $H(ax) = a(Hx)$이다. $T_H : F^n \to F^{n-k}$는 전사인 선형사상이고 $\operatorname{Ker} T_H = C$이다. 곧 $x$의 증후가 $0$인 것은 정확히 $x \in C$일 때이고, 모든 $s \in F^{n-k}$에 대하여 $Hx = s$인 $x \in F^n$이 있다.
2. (열로 본 증후) $x \in F^n$이면 $Hx = \sum_{l=1}^{n} x_l \mathbf{h}_l$이다. 특히 $l \in \{1, \dots, n\}$이고 $a \in F$이면 $H(a e_l) = a\, \mathbf{h}_l$이다.
3. (부호어를 더해도 같다) $x, y \in F^n$이면 $Hx = Hy$인 것은 정확히 $x - y \in C$일 때이다. 특히 $c \in C$, $z \in F^n$이고 $x = c + z$이면 $Hx = Hz$이다.
4. (검사 행렬에 따라 달라진다) $H' \in M_{(n-k) \times n}(F)$도 $C$의 검사 행렬이라 하자.
   - (i) $H' = PH$인 가역행렬 $P \in M_{(n-k) \times (n-k)}(F)$가 정확히 하나 있고, 모든 $x \in F^n$에서 $H'x = P(Hx)$이다.
   - (ii) $x, y \in F^n$이면 $Hx = Hy$인 것은 정확히 $H'x = H'y$일 때이다.
   - (iii) $H' \ne H$이면 $H'x \ne Hx$인 $x \in F^n$이 있다.
   - (iv) $C$의 검사 행렬이 $H$ 하나뿐인 것은 정확히 $q = 2$이고 $n - k = 1$일 때이다.
:::

:::english
Finite fields and block codes are as in the entry on block codes and minimum distance; linear codes, their dimension and parity-check matrices are as in the entries on linear codes and parity-check matrices; matrices, products, $T_H$, kernels and invertibility are as in the entries on matrices over rings and fields.

**Syndrome.** Let $F$ be a finite field, $n$ a natural number, $C$ a linear code of length $n$ over $F$ whose dimension $k$ satisfies $k < n$, and $H \in M_{(n-k) \times n}(F)$ a parity-check matrix of $C$. For $x \in F^n$, the vector $Hx \in F^{n-k}$ is called the **syndrome of $x$ with respect to $H$**. Since a linear code may have several parity-check matrices (see (4)), the parity-check matrix is always named.

The following hold, where $F$, $n$, $C$, $k$, $H$ are as above, $q = |F|$, and $\mathbf{h}_l \in F^{n-k}$ is the $l$th column of $H$ for $l \in \{1, \dots, n\}$.

1. (Linear and onto) For $x, y \in F^n$ and $a \in F$, $H(x + y) = Hx + Hy$ and $H(ax) = a(Hx)$. The map $T_H : F^n \to F^{n-k}$ is a surjective linear map with $\operatorname{Ker} T_H = C$. That is, the syndrome of $x$ is $0$ exactly when $x \in C$, and every $s \in F^{n-k}$ equals $Hx$ for some $x \in F^n$.
2. (Syndromes from columns) For $x \in F^n$, $Hx = \sum_{l=1}^{n} x_l \mathbf{h}_l$. In particular $H(a e_l) = a\, \mathbf{h}_l$ for $l \in \{1, \dots, n\}$ and $a \in F$.
3. (Adding codewords does not change it) For $x, y \in F^n$, $Hx = Hy$ exactly when $x - y \in C$. In particular, if $c \in C$, $z \in F^n$ and $x = c + z$, then $Hx = Hz$.
4. (Dependence on the parity-check matrix) Let $H' \in M_{(n-k) \times n}(F)$ also be a parity-check matrix of $C$.
   - (i) There is exactly one invertible $P \in M_{(n-k) \times (n-k)}(F)$ with $H' = PH$, and $H'x = P(Hx)$ for all $x \in F^n$.
   - (ii) For $x, y \in F^n$, $Hx = Hy$ exactly when $H'x = H'y$.
   - (iii) If $H' \ne H$, then $H'x \ne Hx$ for some $x \in F^n$.
   - (iv) $H$ is the only parity-check matrix of $C$ exactly when $q = 2$ and $n - k = 1$.
:::

## 직관

검사 행렬 $H$는 단어가 부호어인지를 $Hx = 0$으로 알아보게 해 줍니다. 증후는 $Hx$가 $0$이 아닐 때 그 값을 버리지 않고 쓰자는 생각입니다. 병원에서 증상을 보고 병을 짐작하듯, 받은 단어의 증후를 보고 어떤 오류가 났는지를 짐작합니다. 비유가 맞아떨어지는 곳은 (3)입니다. 받은 단어가 부호어 $c$에 오류 $z$가 더해진 $c + z$이면 증후는 $Hz$여서 보낸 부호어와 상관없이 오류만으로 정해집니다. 증상이 병 하나를 꼭 집어 주지는 않듯이 증후가 같은 오류가 여럿일 수 있고, 그 가운데 무엇을 고를지가 뒤의 복호의 문제입니다.

(1)에서 증후가 $F^{n-k}$의 모든 값을 가진다는 것은 검사 행렬의 행이 일차독립이라는 데서 옵니다. 행이 일차종속인 행렬로 계산하면 나오지 않는 값이 생깁니다(아래 반례). 그래서 이 항목은 증후를 검사 행렬에 대해서만 정합니다.

증후는 부호어의 집합 $C$만으로 정해지지 않고 검사 행렬 $H$에 따라 달라집니다((4)). 다른 검사 행렬 $H'$은 $H$의 왼쪽에 가역행렬 $P$를 곱한 것이므로 증후도 $P$를 곱한 만큼 바뀝니다. 그래도 두 단어의 증후가 같은지 다른지, 증후가 $0$인지는 바뀌지 않습니다((4)의 (ii)).

## 증명

:::idea
(1)은 검사 행렬의 행이 일차독립이라는 것을 행렬의 전사로 옮긴 것이고, (3)은 $Hx - Hy = H(x - y)$이다. (4)는 검사 행렬끼리의 관계 $H' = PH$와, $H$에 오른쪽 역이 있다는 것으로 보인다.
:::

:::proof
[[parity-check-matrix|검사 행렬]]의 (1)에 의해 $C$의 검사 행렬의 행은 $n - k$개이므로, $H \in M_{(n-k) \times n}(F)$로 둔 것은 정의와 맞다.

**(1)의 증명.** 두 등식은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)에 의해 $T_H$는 선형사상이고, 검사 행렬의 정의에 의해 $\operatorname{Ker} T_H = C$이다. 검사 행렬의 정의에 의해 $H$의 행은 일차독립이므로, [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (4)의 (가)와 (다)가 같다는 것에 의해 $T_H : F^n \to F^{n-k}$는 전사이다.

**(2)의 증명.** 첫 등식은 환 위의 행렬의 곱과 전치의 (1)이다(이것이 [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열과 최소 거리]]의 (1)의 (i)이다). 같은 항목의 (1)에 의해 $He_l = \mathbf{h}_l$이고, 환 위의 행렬의 곱과 전치의 (2)에 의해 $H(a e_l) = a(He_l) = a\, \mathbf{h}_l$이다.

**(3)의 증명.** (1)에 의해 $H(x - y) = H(x + (-y)) = Hx + H(-y)$이고, $-y = (-1)y$([[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii))이므로 $H(-y) = (-1)(Hy) = -Hy$이다. 따라서 $H(x - y) = Hx - Hy$이다. $Hx = Hy$인 것은 정확히 $Hx - Hy = 0$일 때이고(군 $(F^{n-k}, +)$에서), 정확히 $H(x - y) = 0$일 때이며, (1)에 의해 정확히 $x - y \in C$일 때이다. $x = c + z$이면 $x - z = c \in C$이므로 $Hx = Hz$이다.

**(4)의 증명.** (i) 검사 행렬의 (2)의 (iii)에 의해 $H' = PH$인 가역행렬 $P$가 있다. 이런 행렬이 하나뿐임을 보이자. $H$의 행은 일차독립이므로 체 위의 행렬과 전치의 계수의 (4)의 (가)와 (라)가 같다는 것에 의해 $HD = I_{n-k}$인 $D \in M_{n \times (n-k)}(F)$가 있다. $P_1H = P_2H$이면 환 위의 행렬의 곱과 전치의 (3), (4)에 의해 $P_1 = P_1(HD) = (P_1H)D = (P_2H)D = P_2(HD) = P_2$이다. 또 같은 항목의 (3)에 의해 $H'x = (PH)x = P(Hx)$이다.

(ii) $Hx = Hy$이면 (i)에 의해 $H'x = P(Hx) = P(Hy) = H'y$이다. 거꾸로 (i)을 $H'$과 $H$의 자리를 바꾸어 쓰면 $H = P'H'$인 가역행렬 $P'$이 있으므로, $H'x = H'y$이면 같은 계산으로 $Hx = Hy$이다.

(iii) 환 위의 행렬의 곱과 전치의 (2)에 의해, 모든 $x$에서 $H'x = Hx$이면 $H' = H$이다. 대우를 취하면 된다.

(iv) 먼저 $q = 2$이고 $n - k = 1$이라 하자. $F$의 $0$과 $1$은 서로 다르므로([[field|체]]) $\{0, 1\} \subseteq F$는 원소가 둘이고, $|F| = 2$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $F = \{0, 1\}$이다. $H'$이 $C$의 검사 행렬이면 (i)에 의해 $H' = PH$인 가역행렬 $P \in M_{1 \times 1}(F)$가 있다. $P$의 성분을 $p$라 하고 $PQ = I_1$이라 하면 $Q$의 성분 $r$에 대하여 $pr = 1$이므로 $p \ne 0$이고, 따라서 $p = 1$, 곧 $P = I_1$이다. 그러므로 $H' = I_1 H = H$이다.

거꾸로 $q \ge 3$이거나 $n - k \ge 2$라 하자. $P \ne I_{n-k}$인 가역행렬 $P \in M_{(n-k) \times (n-k)}(F)$가 있음을 보인다. 그러면 검사 행렬의 (2)의 (iii)에 의해 $PH$도 $C$의 검사 행렬이고, (i)의 유일성에 의해 $PH \ne I_{n-k} H = H$이므로 $H$가 하나뿐이 아니다.

- $q \ge 3$이면 $F - \{0, 1\}$은 공집합이 아니다(공집합이면 $F \subseteq \{0, 1\}$이어서 유한집합의 부분집합의 (1)에 의해 $|F| \le 2$이다). $a \in F - \{0, 1\}$을 잡고 $P = aI_{n-k}$로 두자. $a \ne 0$이므로 역원 $a^{-1}$이 있고, 환 위의 행렬의 곱과 전치의 (4)와 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)에 의해 $(aI_{n-k})(a^{-1}I_{n-k}) = (aa^{-1})I_{n-k} = I_{n-k}$이고 같은 계산으로 $(a^{-1}I_{n-k})(aI_{n-k}) = I_{n-k}$이므로 $P$는 가역이다. $P$의 $(1, 1)$ 성분은 $a \ne 1$이므로 $P \ne I_{n-k}$이다.
- $n - k \ge 2$이면 $(1, 2)$ 성분이 $1$이고 나머지 성분이 모두 $0$인 $E \in M_{(n-k) \times (n-k)}(F)$를 잡자. $EE$의 $(j, i)$ 성분 $\sum_{l} E_{j,l} E_{l,i}$의 각 항은, $E_{j,l} \ne 0$이려면 $l = 2$이고 $E_{l,i} \ne 0$이려면 $l = 1$이어야 하므로 모두 $0$이다. 따라서 $EE = O$이다. $P = I_{n-k} + E$, $Q = I_{n-k} - E$로 두면 분배법칙(환 위의 행렬의 곱과 전치의 (4))에 의해 $PQ = I_{n-k} - E + E - EE = I_{n-k}$이고 같은 계산으로 $QP = I_{n-k}$이므로 $P$는 가역이다. $P$의 $(1, 2)$ 성분은 $1 \ne 0$이므로 $P \ne I_{n-k}$이다.

$q = |F| \ge 2$이므로([[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (1)) "$q = 2$이고 $n - k = 1$"이 아니면 $q \ge 3$이거나 $n - k \ge 2$이다($n - k \ge 1$이므로). 이것으로 (iv)가 증명되었다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 셋인 체 위의 두 검사 행렬]
$F = \mathbb{Z}_3$이고 $C$가 [[standard-form-examples|정보 자리와 표준형의 예]]의 (3)의 길이 $5$, 차원 $2$인 선형 부호라 합시다. 그 표준형 검사 행렬과, 그것에 $2$를 곱한 행렬은
$$
H = \begin{pmatrix} 2 & 0 & 1 & 0 & 0 \\ 2 & 2 & 0 & 1 & 0 \\ 0 & 2 & 0 & 0 & 1 \end{pmatrix},
\qquad
H' = 2H = \begin{pmatrix} 1 & 0 & 2 & 0 & 0 \\ 1 & 1 & 0 & 2 & 0 \\ 0 & 1 & 0 & 0 & 2 \end{pmatrix}
$$
입니다. $2 \cdot 2 = 1$이므로 $P = 2I_3$은 가역이고(역행렬은 자신), 검사 행렬의 (2)의 (iii)에 의해 $H'$도 $C$의 검사 행렬입니다. 단어 $x = 00001$의 증후는 $Hx = (0, 0, 1)$이지만 $H'x = (0, 0, 2)$입니다. 단어 $y = 11002$에서는 $Hy = (2 + 0,\ 2 + 2,\ 0 + 2 + 2) = (2, 1, 1)$이고 $H'y = (1, 2, 2) = 2 \cdot (2, 1, 1)$입니다. 증후의 값은 검사 행렬에 따라 다르지만, (4)의 (ii)대로 어느 행렬로 재어도 $x$와 $y$의 증후는 서로 다르고 $0$도 아닙니다.
:::

:::example[이진 합이 0인 부호의 증후]
$F = \mathbb{Z}_2$이고 $n \ge 2$이면 [[linear-code-examples|선형 부호의 예]]의 (1)의 (ii)에 의해 모든 성분이 $1$인 $1 \times n$ 행렬 $H$는 [[block-code-examples|블록 부호의 예]]의 (3)의 합이 $0$인 부호 $U_n$의 검사 행렬이고, $U_n$의 차원은 $n - 1$입니다. $q = 2$이고 $n - k = 1$이므로 (4)의 (iv)에 의해 $U_n$의 검사 행렬은 이 $H$뿐이고, 증후가 검사 행렬을 밝히지 않아도 정해집니다. $x$의 증후는 $x_1 + \cdots + x_n$이어서, $1$인 좌표가 짝수 개이면 $0$, 홀수 개이면 $1$입니다. 예컨대 $n = 4$에서 $1011$의 증후는 $1 + 0 + 1 + 1 = 1$입니다.
:::

:::counterexample[행이 일차종속인 행렬로 계산한 값]
$F = \mathbb{Z}_2$에서
$$
K = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \end{pmatrix}
$$
이라 합시다. $\operatorname{Ker} T_K = \{x \in F^3 : x_1 + x_2 = 0\} = \{000, 001, 110, 111\}$은 차원이 $2$인 선형 부호이지만, $K$는 행이 $2$개여서 그 검사 행렬이 아닙니다(검사 행렬의 행은 $3 - 2 = 1$개입니다). $Kx$는 $(x_1 + x_2,\ x_1 + x_2)$이므로 값이 $(0, 0)$과 $(1, 1)$뿐이고, $(1, 0)$과 $(0, 1)$은 나오지 않습니다. 행이 일차독립이 아니면 (1)의 전사가 성립하지 않을 수 있습니다. 같은 선형 부호의 검사 행렬 $\begin{pmatrix} 1 & 1 & 0 \end{pmatrix}$로 계산한 증후는 $0$과 $1$을 모두 가집니다.
:::

## 확인 질문

:::check[(1)에서 $C$가 $\{0\}$이면, 곧 $k = 0$이면, 증후가 같은 서로 다른 두 단어가 있는가?]
없습니다. (3)에 의해 $Hx = Hy$이면 $x - y \in C = \{0\}$이므로 $x = y$입니다. 실제로 $k = 0$이면 $T_H : F^n \to F^n$은 전사이고 핵이 $\{0\}$이어서 전단사입니다.
:::

:::check[$H' = 2H$인 위의 예시에서 $H$에 관한 증후가 $(1, 2, 0)$인 단어의 $H'$에 관한 증후는?]
$(2, 1, 0)$입니다. (4)의 (i)에서 $P = 2I_3$이므로 $H'x = 2(Hx) = (2, 4, 0) = (2, 1, 0)$입니다.
:::
