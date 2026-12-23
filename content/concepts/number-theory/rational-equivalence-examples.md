---
title: 유리수 위의 동치의 예
title_en: Examples of Equivalence over the Rational Numbers
aliases: [유리수 위의 이차형식의 동치 판정 예, examples of rational equivalence of quadratic forms]
kind: proposition
field: number-theory
msc: ["11E12", "15A63"]
level: undergrad
summary: 유리수 계수의 이차형식 몇 개가 유리수 위에서 동치인지를 불변량으로 끝까지 판정한다. 행렬식이 제곱이고 계수가 양수인 네 변수의 대각형 다섯 개는 세 무리로 나뉜다. x² + 14y² 과 2x² + 7y² 은 유리수 위에서 동치이다. 행렬식이 9 인 두 대칭행렬 가운데 하나만 유리수 행렬 M 의 전치와 M 의 곱이다.
proof: full
requires: [prime-number, rational-numbers-field, legendre-symbol, p-adic-numbers, matrix-product-over-a-ring, quadratic-form-over-a-field, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, represented-values-and-isotropy, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate, hasse-invariant, classification-over-p-adic-numbers, invariants-of-rational-quadratic-forms, scaled-sums-of-squares]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Example 26, p.15"
    checked: original
    note: "계수가 1, 2, 7, 14 인 대각형과 계수가 모두 1 인 대각형이 유리수 위에서 동치가 아니라는 것을 7 에서의 불변량으로 보인다. (1)의 두 대각형과 같은 예이고, 7 에서의 계산도 같다. 국소 불변량이 두 형식을 잇는 유리수 행렬을 알려 주지는 않는다는 말도 거기에 있다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Theorem 27, p.15"
    checked: original
    note: "(3)에서 B 를 가려내는 판정이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.2절 Lattices over ℤ, Remark 6.7 b), p.76"
    checked: original
    note: "유리수 위에서 동치이지만 정수 위에서는 동치가 아닌 두 변수의 대각형 한 쌍을 든다. 반례 '정수로 변수를 바꾸면 달라지는 [1, 14]와 [2, 7]' 은 계수가 다른 같은 종류의 예이다. 출처의 쌍은 모든 p진 정수환 위에서도 동치인 예이고, 이 항목은 그것을 따지지 않는다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.1절 The Bruck-Ryser Theorem, Proposition 28 과 증명, p.16"
    checked: original
    note: "예시 '$\\mathsf{q}[1, 2, 3, 6]$으로 바꾸는 벡터 네 개' 의 벡터에서 (0, 0, 0, 1) 을 뺀 셋은 출처의 직교기저에서 차원이 3 인 경우와 앞의 세 좌표가 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이고 계수는 [[rational-numbers-field|유리수]]이다. 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], $\mathsf{s}_p$는 [[prime-number|소수]] $p$의 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$에서의 [[hasse-invariant|하세 불변량]]이다. 다음이 성립한다.

1. (계수가 양수이고 행렬식이 제곱인 네 변수) 다섯 대각형
   $$
   \begin{gathered}
   \mathsf{q}[1, 1, 1, 1], \quad \mathsf{q}[1, 2, 3, 6], \\
   \mathsf{q}[1, 1, 3, 3], \\
   \mathsf{q}[1, 1, 7, 7], \quad \mathsf{q}[1, 2, 7, 14]
   \end{gathered}
   $$
   을 보자.
   - (i) $\mathsf{s}_p = -1$인 소수 $p$는 첫째 줄의 두 대각형에는 없고, $\mathsf{q}[1, 1, 3, 3]$에서는 $2$와 $3$이며, 셋째 줄의 두 대각형에서는 $2$와 $7$이다.
   - (ii) 같은 줄에 있는 두 대각형은 $\mathbb{Q}$ 위에서 동치이고, 다른 줄에 있는 두 대각형은 $\mathbb{Q}$ 위에서 동치가 아니다.
2. (행렬식이 $14$인 두 대각형) $\mathsf{q}[1, 14]$와 $\mathsf{q}[2, 7]$은 $\mathbb{Q}$ 위에서 동치이다.
3. (행렬식이 $9$인 두 대칭행렬) 유리수를 성분으로 갖는 두 행렬
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 2 & 1 \\ 1 & 5 \end{pmatrix}, \\
   B &= \begin{pmatrix} 3 & 3 \\ 3 & 6 \end{pmatrix}
   \end{aligned}
   $$
   의 행렬식은 모두 $9$이다. $A = M^T M$인 $M \in M_{2 \times 2}(\mathbb{Q})$는 있고, $B = M^T M$인 $M \in M_{2 \times 2}(\mathbb{Q})$는 없다.
:::

:::english
The coefficients of the diagonal forms $\mathsf{q}[a_1, \dots, a_n]$ are rational numbers, and $\mathsf{s}_p$ is the Hasse invariant over $\mathbb{Q}_p$ for a prime number $p$. The following hold.

1. (Four variables, positive coefficients, square determinant) Consider the five diagonal forms arranged in three rows: $\mathsf{q}[1, 1, 1, 1]$ and $\mathsf{q}[1, 2, 3, 6]$ in the first row, $\mathsf{q}[1, 1, 3, 3]$ in the second row, and $\mathsf{q}[1, 1, 7, 7]$ and $\mathsf{q}[1, 2, 7, 14]$ in the third row.
   - (i) There is no prime number $p$ with $\mathsf{s}_p = -1$ for the two forms in the first row. For $\mathsf{q}[1, 1, 3, 3]$ these prime numbers are $2$ and $3$, and for the two forms in the third row they are $2$ and $7$.
   - (ii) Two forms in the same row are equivalent over $\mathbb{Q}$, and two forms in different rows are not equivalent over $\mathbb{Q}$.
2. (Two diagonal forms of determinant $14$) $\mathsf{q}[1, 14]$ and $\mathsf{q}[2, 7]$ are equivalent over $\mathbb{Q}$.
3. (Two symmetric matrices of determinant $9$) Let $A$ be the matrix with rows $(2, 1)$, $(1, 5)$ and $B$ the matrix with rows $(3, 3)$, $(3, 6)$, both with rational entries. Both determinants are $9$. There is an $M \in M_{2 \times 2}(\mathbb{Q})$ with $A = M^T M$, and there is no $M \in M_{2 \times 2}(\mathbb{Q})$ with $B = M^T M$.
:::

## 직관

동치인지를 판정하는 순서는 늘 같습니다. 변수의 개수와 부호를 세고, 행렬식의 비가 제곱인지 보고, 마지막으로 하세 불변량을 계산합니다. 앞의 두 가지에서 갈리면 더 계산할 것이 없습니다. (1)의 다섯 대각형은 앞의 두 가지가 모두 같아서 하세 불변량까지 가야 갈립니다.

동치라는 답이 나왔을 때는 변수를 바꾸는 식을 찾아 볼 수도 있습니다. 불변량은 식이 있다는 것만 말해 주고 식 자체는 주지 않습니다. 계수가 작으면 손으로 찾을 수 있고, 그것이 계산의 확인이 됩니다. 동치가 아니라는 답은 다릅니다. 유리수 행렬을 아무리 많이 시험해도 없다는 것은 알 수 없지만, 하세 불변량 하나가 다르면 끝납니다.

(1)의 (i)에서 $-1$이 나오는 소수의 개수가 모두 짝수인 것에 눈길을 주세요. 계수가 모두 양수여서 실수의 하세 불변량이 $1$이고, 그래서 곱 공식이 이렇게 됩니다.

## 증명

:::idea
(1)은 하세 불변량을 계산해 [[invariants-of-rational-quadratic-forms|유리수 위의 이차형식의 분류]]의 (1)을 쓴다. (2)는 두 이차형식이 함께 나타내는 값을 찾는다. (3)은 두 행렬을 대각형으로 고친 뒤 배율을 곱한 제곱의 합으로 판정한다.
:::

:::hint
$\mathsf{q}[2, 7]$이 $1$을 나타내는지 보세요.
:::

:::hint
$2x^2 + 2xy + 5y^2$과 $3x^2 + 6xy + 6y^2$을 완전제곱으로 고치면 어떤 대각형이 되나요?
:::

:::proof
"분류의 ($n$)"은 [[invariants-of-rational-quadratic-forms|유리수 위의 이차형식의 분류]]의 번호이다.

**(1)의 증명.** (i) 첫 계수가 $1$이고 $(1, b)_p = 1$이므로([[hilbert-symbol|힐베르트 기호]]의 (2)의 (i)) 나머지 세 계수의 짝만 보면 된다. [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 (1)에 의해, $0$이 아닌 유리수 $a$, $b$와 소수 $p$에 대하여
$$
\begin{aligned}
&\mathsf{s}_p(1, a, b, ab) \\
&= (a, b)_p\,(a, ab)_p\,(b, ab)_p \\
&= (a, b)_p^3\,(a, a)_p\,(b, b)_p \\
&= (a, b)_p\,(a, a)_p\,(b, b)_p
\end{aligned}
$$
이다. 여기서 $(b, ab)_p = (b, a)_p\,(b, b)_p = (a, b)_p\,(b, b)_p$이고, 기호의 세제곱은 기호 자신이다. 또 $\mathsf{s}_p(1, 1, a, a) = (a, a)_p$이고 $\mathsf{s}_p(1, 1, 1, 1) = 1$이다.

다섯 대각형의 계수에 나타나는 소수는 $2$, $3$, $7$뿐이므로 다른 소수에서는 모두 $\mathsf{s}_p = 1$이다(분류의 (2)의 (i)). $\ell$이 $3$이나 $7$일 때 $\ell \equiv 3 \pmod 4$이므로, [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)에 의해 $(\ell, \ell)_2 = -1$, [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (iii)에 의해 $(\ell, \ell)_{\ell} = -1$이고, $\ell$도 $2$도 아닌 소수 $p$에서는 같은 항목의 (4)에 의해 $(\ell, \ell)_p = 1$이다. 이것으로 $\mathsf{q}[1, 1, 3, 3]$과 $\mathsf{q}[1, 1, 7, 7]$의 값이 나온다.

$(2, 2)_2 = 1$이고(소수 2 의 힐베르트 기호의 (3)) 홀수인 $p$에서도 홀수인 소수의 힐베르트 기호의 (4)에 의해 $(2, 2)_p = 1$이므로 $\mathsf{s}_p(1, 2, \ell, 2\ell) = (2, \ell)_p\,(\ell, \ell)_p$이다. $3 \equiv 3$, $7 \equiv 7 \pmod 8$이므로 소수 2 의 힐베르트 기호의 (3)에 의해 $(2, 3)_2 = -1$이고 $(2, 7)_2 = 1$이다. 홀수인 소수의 힐베르트 기호의 (3)의 (ii)와 (1)의 (iii)에 의해 $(2, \ell)_{\ell} = \left(\frac{2}{\ell}\right)$이고, $2$는 법 $3$으로 제곱과 합동이 아니며 $2 \equiv 3^2 \pmod 7$이므로 $(2, 3)_3 = -1$, $(2, 7)_7 = 1$이다($\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]). 같은 항목의 (4)에 의해 $(2, 3)_7 = 1$이고 $(2, 7)_3 = 1$이다. 따라서 $\mathsf{q}[1, 2, 3, 6]$에서는
$$
\begin{aligned}
\mathsf{s}_2 &= (-1)(-1) = 1, \\
\mathsf{s}_3 &= (-1)(-1) = 1
\end{aligned}
$$
이고 $\mathsf{s}_7 = 1$이다. $\mathsf{q}[1, 2, 7, 14]$에서는
$$
\begin{aligned}
\mathsf{s}_2 &= 1 \cdot (-1) = -1, \\
\mathsf{s}_7 &= 1 \cdot (-1) = -1
\end{aligned}
$$
이고 $\mathsf{s}_3 = 1$이다.

(ii) 다섯 대각형은 모두 네 변수이고 계수가 양수이므로 [[real-quadratic-forms-up-to-equivalence|양의 관성지수]]가 $4$이다. 행렬식은 차례로 $1$, $36$, $9$, $49$, $196$이고 모두 $0$이 아닌 정수의 제곱이므로 둘씩의 비는 유리수의 제곱이다. 따라서 분류의 (1)에 의해 두 대각형이 동치인 것은 정확히 모든 소수에서 $\mathsf{s}_p$가 같을 때이고, (i)에 의해 그것은 같은 줄에 있을 때이다.

**(2)의 증명.** $2\left(\frac{1}{3}\right)^2 + 7\left(\frac{1}{3}\right)^2 = 1$이므로 $\mathsf{q}[2, 7]$은 $1$을 나타낸다. $\mathsf{q}[2, 7]$은 비퇴화이고 행렬식이 $14$이므로 [[represented-values-and-isotropy|나타내는 값의 판정]]의 (1)의 (ii)에 의해 $\mathsf{q}[1, 14]$와 동치이다.

**(3)의 증명.** $\det A = 10 - 1 = 9$이고 $\det B = 18 - 9 = 9$이다. $M = \begin{pmatrix} 1 & -1 \\ 1 & 2 \end{pmatrix}$이면
$$
M^T M = \begin{pmatrix} 1 + 1 & -1 + 2 \\ -1 + 2 & 1 + 4 \end{pmatrix} = A
$$
이다. $B$를 보자. 대칭행렬이 $B$인 이차형식 $q_B$([[quadratic-form-over-a-field|체 위의 이차형식]]의 (5))의 값은
$$
3x^2 + 6xy + 6y^2 = 3(x + y)^2 + 3y^2
$$
이다. $(x, y)$에 $(x + y, y)$를 대응시키는 함수는 $\mathbb{Q}^2$에서 $\mathbb{Q}^2$로의 동형사상이므로 $q_B$는 $\mathsf{q}[3, 3]$과 동치이다. $3$은 두 제곱수의 합이 아니므로 [[scaled-sums-of-squares|배율을 곱한 제곱의 합]]의 (4)의 (i)에 의해 $q_B$는 $\mathsf{q}[1, 1]$과 동치가 아니다. 분류의 (4)의 (i)과 (ii)에 의해 $B = M^T M$인 $M \in M_{2 \times 2}(\mathbb{Q})$는 없다.
:::

## 예시와 반례

:::example[$\mathsf{q}[1, 2, 3, 6]$으로 바꾸는 벡터 네 개]
(1)의 (ii)는 $\mathsf{q}[1, 1, 1, 1]$과 $\mathsf{q}[1, 2, 3, 6]$ 사이에 변수 바꾸기가 있다고 말합니다. 하나를 적으면 다음과 같습니다. $\mathbb{Q}^4$의 네 벡터
$$
\begin{gathered}
(0, 0, 0, 1), \quad (1, -1, 0, 0), \\
(1, 1, 1, 0), \quad (1, 1, -2, 0)
\end{gathered}
$$
은 둘씩 내적이 $0$이고 성분의 제곱의 합이 차례로 $1$, $2$, $3$, $6$입니다. 이 벡터들을 기저로 잡으면 $x_1^2 + x_2^2 + x_3^2 + x_4^2$이 $\mathsf{q}[1, 2, 3, 6]$이 됩니다.
:::

:::example[$\mathsf{q}[1, 2, 7, 14]$를 $\mathsf{q}[1, 1, 7, 7]$로 바꾸기]
같은 줄의 다른 짝도 손으로 확인해 봅시다. (2)에 의해 $\mathsf{q}[2, 7]$은 $\mathsf{q}[1, 14]$와 동치이므로, $\mathsf{q}[1, 2, 7, 14]$는 $\mathsf{q}[1, 1, 14, 14]$와 동치입니다. $14 = 7 \cdot 2$이고 $2 = 1^2 + 1^2$이므로 $\mathsf{q}[14, 14]$는 $\mathsf{q}[7, 7]$과 동치입니다. 구체적으로 $7(x - y)^2 + 7(x + y)^2 = 14x^2 + 14y^2$입니다. 이어 붙이면 $\mathsf{q}[1, 1, 7, 7]$이 됩니다.
:::

:::counterexample[정수로 변수를 바꾸면 달라지는 [1, 14]와 [2, 7]]
$\mathsf{q}[1, 14]$와 $\mathsf{q}[2, 7]$은 유리수 위에서 동치이지만, 정수를 성분으로 갖고 역행렬의 성분도 정수인 행렬로는 서로 바꿀 수 없습니다. 그런 행렬이 있다면 정수 좌표에서 갖는 값의 집합이 같아야 합니다. $x^2 + 14y^2$은 $(1, 0)$에서 $1$이지만, $2x^2 + 7y^2 = 1$인 정수 $x$, $y$는 없습니다. 이 단원의 판정은 유리수 위의 동치에 관한 것이고 정수 위의 동치는 더 섬세한 문제입니다.
:::

:::counterexample[한 소수에서만 본 [1, 1, 3, 3]과 [1, 1, 7, 7]]
두 대각형은 $\mathbb{Q}_2$에서 동치입니다. 차원이 같고, 행렬식 $9$와 $49$가 모두 제곱이고, $\mathsf{s}_2$가 둘 다 $-1$이기 때문입니다([[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]의 (1)). $\mathbb{R}$에서도 동치입니다. 그러나 $\mathbb{Q}_3$과 $\mathbb{Q}_7$에서 하세 불변량이 달라 $\mathbb{Q}$ 위에서는 동치가 아닙니다. $\mathbb{R}$와 $\mathbb{Q}_2$만 보고 답할 수 없습니다.
:::

## 확인 질문

:::check[$\mathsf{q}[3, 42]$와 $\mathsf{q}[6, 21]$은 $\mathbb{Q}$ 위에서 동치입니까?]
동치입니다. 두 이차형식은 $\mathsf{q}[1, 14]$와 $\mathsf{q}[2, 7]$에 $3$을 곱한 것이고, 동치인 두 이차형식에 같은 수를 곱해도 동치입니다(이차형식의 동치의 (3)의 (iv)).
:::

:::check[$\mathsf{q}[1, 1, 3, 3]$과 $\mathsf{q}[1, 1, 1, 1]$에 저마다 $3$을 곱하면 동치가 됩니까?]
아닙니다. $3$을 곱한 두 이차형식이 동치라면 다시 $\frac{1}{3}$을 곱해 처음의 둘도 동치가 되어 (1)의 (ii)와 어긋납니다. 그런데 배율을 곱한 제곱의 합의 (4)의 (iii)에 의해 $\mathsf{q}[3, 3, 3, 3]$은 $\mathsf{q}[1, 1, 1, 1]$과 동치입니다. $\mathsf{q}[3, 3, 9, 9]$도 $\mathsf{q}[1, 1, 3, 3]$과 동치입니다. $9 = 3^2$을 떼고 순서를 바꾸면 되기 때문입니다.
:::
