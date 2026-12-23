---
title: p진수 위의 이차형식의 예
title_en: Examples of Quadratic Forms over the p-adic Numbers
aliases: [하세 불변량의 계산 예, 제곱의 합이 등방인 소수, examples of p-adic quadratic forms, computing Hasse invariants]
kind: proposition
field: number-theory
msc: ["11E08", "11E20"]
level: undergrad
summary: 유리수를 계수로 갖는 대각형 몇 개를 실수와 모든 소수의 p진수에서 계산한다. 제곱의 합이 어느 소수에서 등방인지, 행렬식이 같은 x² + 6y² 과 2x² + 3y² 이 어디에서 갈라지는지, 3x² + 5y² = 7z² 에 0 이 아닌 유리수해가 없는 까닭이 3진수와 7진수에서 보인다는 것을 다룬다.
proof: full
requires: [prime-number, p-adic-numbers, rational-numbers-field, legendre-symbol, legendre-symbol-of-minus-one, squares-in-p-adic-numbers, squares-in-2-adic-numbers, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, base-change-of-quadratic-forms, isotropic-quadratic-form, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate, product-formula-and-quadratic-reciprocity, hasse-invariant, isotropy-over-p-adic-numbers-by-invariants, classification-over-p-adic-numbers]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Remark 25, Example 26, p.15"
    checked: original
    note: "Remark 25 는 단위행렬의 Hasse–Minkowski invariant 가 모두 1 이라는 것을 적는다. (1)의 첫 문장과 같다. Example 26 은 계수가 1, 2, 7, 14 인 대각형을 한 소수에서 쌍선형성으로 계산한다. (4)의 계산도 같은 방법이다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms over ℚ_p 절, Lemma represents_zero_iff_rk_3, blueprint/src/quadratic_forms.tex:284–289"
    checked: original
    note: "(1)과 (3)의 세 변수에서 쓰는 판정이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.4절 Classifying invariants over local and global fields, Theorem 7.32, p.94"
    checked: original
    note: "(2)와 (5)에서 두 이차형식이 동치인지 가리는 판정이다."
  - ref: clark-euclidean-adc-forms
    loc: "1. Introduction, Corollary 2 앞의 설명, p.2"
    checked: original
    note: "세 제곱의 합이 홀수인 p 에서 등방이고, ℚ₂ 에서는 7 의 종류를 나타내지 않는다고 적는다. (1)의 (iii)의 n = 3 인 경우와 같은 예이다."
  - ref: liu-mcosker-legendre
    loc: "4 Examples, Example 4.1, Example 4.2, p.7"
    checked: original
    note: "계수가 3, 5, −2 인 대각형은 유리수체에서 등방이고 3, −5, 1 인 대각형은 비등방이라는 것을 르장드르의 정리로 판정한다. (3)의 두 대각형과 계수가 다른 같은 종류의 예이다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "isotropic_of_three_units, HasseMinkowski/HighRank.lean:71; isotropic_weightedSumSquares_of_five_le, HasseMinkowski/HilbertSymbol/Local.lean:860"
    checked: original
    note: "(1)의 (iii)에서 p 가 홀수인 경우와 (iv)는 이 두 정리를 계수가 모두 1 인 대각형에 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이고, 계수가 [[rational-numbers-field|유리수]]일 때 $\mathbb{R}$나 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$($p$는 [[prime-number|소수]]) 위에서 본다는 것은 [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]의 (5)의 뜻이다. 등방과 비등방은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], $\mathsf{s}_{\mathbb{R}}$와 $\mathsf{s}_p$는 [[hasse-invariant|이차형식의 하세 불변량]]의 것이다. 다음이 성립한다.

1. (제곱의 합) $n \ge 1$이고 $q$가 계수 $1$이 $n$개인 대각형 $\mathsf{q}[1, \dots, 1]$이면, 모든 소수 $p$에서 $\mathsf{s}_p(q) = 1$이다. $\mathbb{Q}_p$ 위에서 다음이 성립한다.
   - (i) $n = 1$이면 $q$는 비등방이다.
   - (ii) $n = 2$이면, $q$가 등방인 것은 정확히 $p \equiv 1 \pmod 4$일 때이다.
   - (iii) $n = 3$이나 $n = 4$이면, $q$가 등방인 것은 정확히 $p$가 홀수일 때이다.
   - (iv) $n \ge 5$이면 $q$는 등방이다.
2. (행렬식이 $6$인 두 대각형) $\mathsf{q}[1, 6]$과 $\mathsf{q}[2, 3]$은 $\mathbb{R}$ 위에서, 또 $p \ge 5$인 모든 소수 $p$의 $\mathbb{Q}_p$ 위에서 동치이다. $\mathbb{Q}_2$ 위에서도 $\mathbb{Q}_3$ 위에서도 동치가 아니고, 따라서 $\mathbb{Q}$ 위에서도 동치가 아니다.
3. (세 변수)
   - (i) $\mathsf{q}[3, 5, -7]$은 $\mathbb{R}$와, $3$도 $7$도 아닌 모든 소수 $p$의 $\mathbb{Q}_p$ 위에서 등방이고, $\mathbb{Q}_3$과 $\mathbb{Q}_7$ 위에서 비등방이다. 따라서 $3x^2 + 5y^2 = 7z^2$의 유리수해는 $(0, 0, 0)$뿐이다.
   - (ii) $\mathsf{q}[2, 3, -35]$는 $\mathbb{Q}$ 위에서 등방이고, 따라서 $\mathbb{R}$와 모든 $\mathbb{Q}_p$ 위에서 등방이다.
4. (네 변수) $\mathsf{q}[1, 3, 5, 15]$는 $\mathbb{R}$와 $\mathbb{Q}_5$ 위에서 비등방이고, $5$가 아닌 모든 소수 $p$의 $\mathbb{Q}_p$ 위에서 등방이다. $\mathsf{s}_2 = \mathsf{s}_5 = -1$이고, $\mathbb{R}$와 다른 모든 소수에서 하세 불변량은 $1$이다.
5. ($2$진수에서만 합쳐지는 짝) $\mathsf{q}[1, 1, 1, 1]$과 $\mathsf{q}[1, 1, -3, -3]$은 $\mathbb{Q}_2$ 위에서 동치이고 둘 다 비등방이다. $\mathbb{R}$ 위에서는 동치가 아니다.
:::

:::english
Diagonal forms with rational coefficients are considered over $\mathbb{R}$ and over $\mathbb{Q}_p$ for prime numbers $p$. Let $\mathsf{s}_{\mathbb{R}}$ and $\mathsf{s}_p$ be the Hasse invariants. The following hold.

1. (Sums of squares) Let $n \ge 1$ and let $q = \mathsf{q}[1, \dots, 1]$ with $n$ coefficients equal to $1$. Then $\mathsf{s}_p(q) = 1$ for every prime $p$. Over $\mathbb{Q}_p$ the following hold.
   - (i) If $n = 1$, then $q$ is anisotropic.
   - (ii) If $n = 2$, then $q$ is isotropic exactly when $p \equiv 1 \pmod 4$.
   - (iii) If $n = 3$ or $n = 4$, then $q$ is isotropic exactly when $p$ is odd.
   - (iv) If $n \ge 5$, then $q$ is isotropic.
2. (Two diagonal forms of determinant $6$) $\mathsf{q}[1, 6]$ and $\mathsf{q}[2, 3]$ are equivalent over $\mathbb{R}$ and over $\mathbb{Q}_p$ for every prime $p \ge 5$. They are not equivalent over $\mathbb{Q}_2$ or over $\mathbb{Q}_3$, and hence not over $\mathbb{Q}$.
3. (Three variables)
   - (i) $\mathsf{q}[3, 5, -7]$ is isotropic over $\mathbb{R}$ and over $\mathbb{Q}_p$ for every prime $p$ other than $3$ and $7$, and it is anisotropic over $\mathbb{Q}_3$ and over $\mathbb{Q}_7$. Hence $(0, 0, 0)$ is the only rational solution of $3x^2 + 5y^2 = 7z^2$.
   - (ii) $\mathsf{q}[2, 3, -35]$ is isotropic over $\mathbb{Q}$, and hence over $\mathbb{R}$ and over every $\mathbb{Q}_p$.
4. (Four variables) $\mathsf{q}[1, 3, 5, 15]$ is anisotropic over $\mathbb{R}$ and over $\mathbb{Q}_5$, and isotropic over $\mathbb{Q}_p$ for every prime $p$ other than $5$. We have $\mathsf{s}_2 = \mathsf{s}_5 = -1$, and the Hasse invariant is $1$ over $\mathbb{R}$ and at all other primes.
5. (A pair that merges over the $2$-adic numbers) $\mathsf{q}[1, 1, 1, 1]$ and $\mathsf{q}[1, 1, -3, -3]$ are equivalent over $\mathbb{Q}_2$, and both are anisotropic there. They are not equivalent over $\mathbb{R}$.
:::

## 직관

유리수 계수의 이차형식 하나를 여러 체에서 보면 저마다 다른 판정이 나옵니다. 계산할 곳은 많지 않습니다. 홀수인 소수 $p$가 어느 계수의 분자도 분모도 나누지 않으면 계수끼리의 힐베르트 기호가 모두 $1$이어서 하세 불변량이 $1$입니다. 그러니 $\mathbb{R}$, $2$, 그리고 계수를 나누는 소수만 보면 됩니다.

(2)는 행렬식만으로는 이차형식을 가릴 수 없다는 예입니다. $x^2 + 6y^2$은 $1$을 나타냅니다. $2x^2 + 3y^2$이 $3$진수에서 $1$을 나타낸다면 법 $3$에서 $2$가 제곱이어야 합니다. 부호 하나가 이 차이를 기억합니다.

(3)은 유리수해가 없다는 것을 $p$진수 하나로 증명하는 예입니다. $3x^2 + 5y^2 = 7z^2$은 $\mathbb{Q}_3$ 하나만 보아도 해가 $(0, 0, 0)$뿐임을 압니다. 실수에서는 해가 많으므로 부호만 보아서는 알 수 없습니다.

## 증명

:::idea
모두 하세 불변량을 계산해 등방의 판정과 분류 정리에 넣는다. 계수 가운데 $1$과의 기호는 $1$이고, 홀수인 소수에서는 지수가 모두 $0$이면 하세 불변량이 $1$이므로, 실제로 계산하는 곳은 $\mathbb{R}$, $2$, 계수를 나누는 소수뿐이다.
:::

:::hint
$\mathsf{s}_K(a, b, c) = (a, b)_K (ab, c)_K$로 묶으면 세 변수에서 기호 두 개만 계산하면 됩니다.
:::

:::proof
"하세의 ($n$)", "등방 판정의 ($n$)", "분류의 ($n$)", "홀수 기호의 ($n$)", "2의 기호의 ($n$)"은 차례로 [[hasse-invariant|이차형식의 하세 불변량]], [[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]], [[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]], [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]], [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 번호이다. $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]이다. 기호의 쌍선형성은 [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 (1)이다. 등방 판정의 (1)의 (iv)에 나오는 $(-1, -1)_p$는 $p = 2$에서 $-1$, 홀수인 $p$에서 $1$이다.

**(1)의 증명.** 모든 기호가 $(1, 1)_p = 1$이므로 $\mathsf{s}_p(q) = 1$이고, 행렬식은 $1$이다. (i)과 (iv)는 등방 판정의 (1)의 (i)과 (v)이다. (ii) 같은 항목의 (1)의 (ii)에 의해 $q$가 등방인 것은 정확히 $-1$이 $\mathbb{Q}_p$의 제곱일 때이다. $p = 2$이면 $-1 \equiv 7 \pmod 8$이므로 제곱이 아니다([[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)). $p$가 홀수이면 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)에 의해 $\left(\frac{-1}{p}\right) = 1$과 같고, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $p \equiv 1 \pmod 4$와 같다. (iii) $n = 3$이면 등방인 것은 정확히 $(-1, -1)_p = 1$일 때이고, $n = 4$이면 비등방인 것은 정확히 $1 \ne (-1, -1)_p$일 때이다. 어느 쪽에서나 등방인 것은 정확히 $p$가 홀수일 때이다.

**(2)의 증명.** 행렬식은 모두 $6$이고, $\mathsf{s}_K(1, 6) = (1, 6)_K = 1$, $\mathsf{s}_K(2, 3) = (2, 3)_K$이다. $\mathbb{R}$ 위에서는 계수가 모두 양수이므로 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (3)에 의해 동치이다. $p \ge 5$이면 계수가 모두 $p$로 나누어떨어지지 않으므로 분류의 (3)에 의해 동치이다. 2의 기호의 (3)에 의해 $(2, 3)_2 = -1$이고, 홀수 기호의 (3)의 (ii)에 의해 $(2, 3)_3 = \left(\frac{2}{3}\right) = -1$이다. 따라서 분류의 (1)에 의해 $\mathbb{Q}_2$와 $\mathbb{Q}_3$ 위에서 동치가 아니다. $\mathbb{Q}$ 위에서 동치이면 $\mathbb{Q}_2$ 위에서도 동치이므로(이차형식을 다른 체로 옮기기의 (4)) $\mathbb{Q}$ 위에서도 동치가 아니다.

**(3)의 증명.** (i) $q = \mathsf{q}[3, 5, -7]$의 행렬식은 $-105$이다. 계수에 양수와 음수가 모두 있으므로 $\mathbb{R}$ 위에서 등방이다(실수체 위의 이차형식의 분류의 (6)). 등방 판정의 (1)의 (iii)에 의해 $\mathbb{Q}_p$ 위에서 등방인 것은 정확히 $(-1, 105)_p = \mathsf{s}_p$일 때이고, $\mathsf{s}_p = (3, 5)_p (15, -7)_p$이다.

- $p = 2$: $5$, $-7$, $105$는 모두 $4$로 나눈 나머지가 $1$이므로 2의 기호의 (2)에 의해 $(3, 5)_2$, $(15, -7)_2$, $(-1, 105)_2$는 모두 $1$이다. 등방이다.
- $p = 3$: $(3, 5)_3 = \left(\frac{5}{3}\right) = -1$, $(15, -7)_3 = \left(\frac{-7}{3}\right) = \left(\frac{2}{3}\right) = -1$이므로 $\mathsf{s}_3 = 1$이다. $(-1, 105)_3 = \left(\frac{-1}{3}\right) = -1$이므로 비등방이다.
- $p = 5$: $(3, 5)_5 = \left(\frac{3}{5}\right) = -1$, $(15, -7)_5 = \left(\frac{-7}{5}\right) = \left(\frac{3}{5}\right) = -1$이므로 $\mathsf{s}_5 = 1$이다. $(-1, 105)_5 = \left(\frac{-1}{5}\right) = 1$이므로 등방이다.
- $p = 7$: 홀수 기호의 (3)의 (i)에 의해 $(3, 5)_7 = 1$이고, $(15, -7)_7 = \left(\frac{15}{7}\right) = 1$이므로 $\mathsf{s}_7 = 1$이다. $(-1, 105)_7 = \left(\frac{-1}{7}\right) = -1$이므로 비등방이다.
- $p \ge 11$: $3$, $5$, $7$, $105$에서 $p$의 지수가 모두 $0$이므로 두 값이 모두 $1$이고 등방이다.

$(0, 0, 0)$이 아닌 유리수해는 $\mathbb{Q}_3$의 원소로 읽어도 $(0, 0, 0)$이 아닌 해이므로(이차형식을 다른 체로 옮기기의 (1)) 있을 수 없다.

(ii) $2 \cdot 2^2 + 3 \cdot 3^2 - 35 \cdot 1^2 = 8 + 27 - 35 = 0$이다. 같은 항목의 (1)에 의해 $\mathbb{R}$와 모든 $\mathbb{Q}_p$ 위에서도 등방이다.

**(4)의 증명.** $q = \mathsf{q}[1, 3, 5, 15]$의 행렬식은 $15^2$으로 제곱이다. 하세의 (1)의 (i)과 [[hilbert-symbol|힐베르트 기호]]의 (6)에 의해
$$
\begin{aligned}
\mathsf{s}_K(q) &= (1, 3)_K (3, 5)_K (15, 15)_K \\
&= (3, 5)_K (15, -1)_K
\end{aligned}
$$
이다. $\mathbb{R}$ 위에서는 계수가 모두 양수이므로 비등방이고, 두 기호가 모두 $1$이므로 $\mathsf{s}_{\mathbb{R}} = 1$이다. $\mathbb{Q}_p$ 위에서는 등방 판정의 (1)의 (iv)에 의해 비등방인 것이 정확히 $\mathsf{s}_p \ne (-1, -1)_p$일 때이다.

- $p = 2$: 2의 기호의 (2)에 의해 $(3, 5)_2 = 1$이고, $15 \equiv -1 \equiv 3 \pmod 4$이므로 $(15, -1)_2 = -1$이다. $\mathsf{s}_2 = -1 = (-1, -1)_2$이므로 등방이다.
- $p = 3$: $(3, 5)_3 = \left(\frac{5}{3}\right) = -1$, $(15, -1)_3 = \left(\frac{-1}{3}\right) = -1$이므로 $\mathsf{s}_3 = 1$이고 등방이다.
- $p = 5$: $(3, 5)_5 = \left(\frac{3}{5}\right) = -1$, $(15, -1)_5 = \left(\frac{-1}{5}\right) = 1$이므로 $\mathsf{s}_5 = -1$이고 비등방이다.
- $p \ge 7$: 하세의 (5)의 (ii)에 의해 $\mathsf{s}_p = 1$이고 등방이다.

**(5)의 증명.** 행렬식은 $1$과 $9$로, 비가 제곱이다. $\mathbb{Q}_2$에서 $\mathsf{s}_2(1, 1, 1, 1) = 1$이고, $\mathsf{s}_2(1, 1, -3, -3) = (-3, -3)_2$이다. $-3 \equiv 1 \pmod 4$이므로 2의 기호의 (2)에 의해 이 값은 $1$이다. 분류의 (1)에 의해 둘은 동치이고, (1)의 (iii)에 의해 앞의 것이 비등방이므로 둘 다 비등방이다. $\mathbb{R}$ 위에서는 음의 관성지수가 $0$과 $2$이므로 실수체 위의 이차형식의 분류의 (3)에 의해 동치가 아니다.
:::

## 예시와 반례

:::example[세 변수에서 비등방인 곳의 개수]
$\mathsf{q}[1, 1, 1]$은 $\mathbb{R}$와 $\mathbb{Q}_2$에서, $\mathsf{q}[3, 5, -7]$은 $\mathbb{Q}_3$과 $\mathbb{Q}_7$에서 비등방입니다. 두 번 다 둘입니다. 계수가 $0$이 아닌 유리수인 세 변수의 대각형에서 비등방인 곳의 개수는 늘 짝수입니다. 행렬식을 $d$라 하면 비등방인 곳은 $\mathsf{s}_K \cdot (-1, -d)_K = -1$인 곳이고(실수에서도 그렇습니다), 이 부호는 힐베르트 기호 셋의 곱이므로 [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (1)에 의해 모두 곱하면 $1$이기 때문입니다.
:::

:::example[하세 불변량의 곱 공식으로 검산하기]
(4)에서 $\mathbb{R}$, $2$, $3$, $5$의 하세 불변량은 차례로 $1$, $-1$, $1$, $-1$이고 곱은 $1$입니다. 이차형식의 하세 불변량의 (5)의 (iii)과 맞습니다. 손으로 계산할 때 $p = 2$의 값을 이렇게 검산할 수 있습니다.
:::

:::counterexample[하세 불변량이 1 인데 비등방인 이차형식]
$\mathbb{Q}_3$에서 $\mathsf{q}[3, 5, -7]$의 하세 불변량은 $1$이지만 비등방입니다. 세 변수에서 견줄 값은 $1$이 아니라 $(-1, -d)_p$입니다. $\mathbb{Q}_2$에서 $\mathsf{q}[1, 1, 1, 1]$도 하세 불변량이 $1$이고 비등방입니다.
:::

:::counterexample[행렬식과 실수의 부호가 같고 동치가 아닌 짝]
$\mathsf{q}[1, 6]$과 $\mathsf{q}[2, 3]$은 차원, 행렬식, 실수에서의 관성지수가 모두 같지만 $\mathbb{Q}$ 위에서 동치가 아닙니다. 유리수를 계수로 갖는 이차형식을 가리려면 $p$진수에서의 값도 보아야 합니다.
:::

## 확인 질문

:::check[$2x^2 + 3y^2 = 1$에 유리수해가 있는가?]
없습니다. 유리수해가 있으면 $\mathsf{q}[2, 3]$이 $\mathbb{Q}_3$에서 $1$을 나타내므로 $(2, 3)_3 = 1$이어야 하는데, 이 값은 $-1$입니다. 실수해는 물론 있습니다.
:::

:::check[$\mathsf{q}[3, 5, -7]$이 $\mathbb{Q}_7$에서 나타내지 못하는 $7$진수는 어떤 것인가?]
불변량으로 판정하는 p진수 위의 등방의 (3)의 (iii)에 의해 $105e$가 제곱인 $e$입니다. $105 = 7 \cdot 15$이고 $15 \equiv 1 \pmod 7$은 $\mathbb{Q}_7$의 제곱이므로, $7$에 $0$이 아닌 제곱을 곱한 $7$진수입니다. 예컨대 $3x^2 + 5y^2 - 7z^2 = 7$에는 $7$진수해가 없습니다.
:::
