---
title: p진수 위의 이차형식의 분류
title_en: Classification of Quadratic Forms over the p-adic Numbers
aliases: [p진 이차형식의 동치 판정, p진수체 위의 이차형식의 동치, classification of quadratic forms over Q_p, equivalence of p-adic quadratic forms]
kind: theorem
field: number-theory
msc: ["11E08", "11E12"]
level: undergrad
summary: p진수체 위의 두 비퇴화 이차형식은 차원이 같고, 행렬식의 비가 제곱이고, 하세 불변량이 같을 때에만 동치이다. 두 이차형식이 같은 값을 나타낸다는 것을 써서 계수를 하나씩 떼어 내며 증명한다. 홀수인 소수에서 계수가 가역원인 대각형은 행렬식만으로 가려진다.
proof: full
requires: [prime-number, mathematical-induction, p-adic-numbers, p-adic-integers, dimension-over-a-field, squares-in-p-adic-numbers, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, real-quadratic-forms-up-to-equivalence, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hasse-invariant, isotropy-over-p-adic-numbers-by-invariants]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.4절 Classifying invariants over local and global fields, Theorem 7.32 와 증명, p.94; 7.1절, Lemma 7.10, Lemma 7.11, p.86"
    checked: original
    note: "(1)과 (2)의 진술이다. 출처는 표수가 2 가 아닌 국소체에서 차원, 행렬식, Clifford–Witt 불변량(또는 하세 불변량)이 같으면 동치라고 진술하고, 차원과 행렬식을 정하면 많아야 두 종류라고 적는다. 증명은 3차원까지 Lemma 7.10 과 Lemma 7.11 로 처리하고, 4차원 이상에서 두 이차형식이 1 을 나타낸다는 것으로 계수 1 을 떼어 내며 귀납한다. 이 항목은 1차원부터 같은 방법으로 귀납하고, 떼어 내는 값으로 아무 값이나 쓴다. 출처의 국소체에는 바로 앞의 Lemma 7.30 에서처럼 실수체도 들어간다. 그런데 증명은 5차원 이상이 등방이라는 것을 쓰고, 이것은 실수체에서 참이 아니다. 반례 '세 자료가 같고 동치가 아닌 두 실수 이차형식' 은 4차원의 실수체에서 이 진술이 성립하지 않는다는 것을 보인다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "3절 Invariants for Quadratic forms in dimension n, Remark 22, p.14"
    checked: original
    note: "출처는 유리수의 동치 문제가 실수체와 p진수체에서의 문제로 바뀌고 p진수체에서는 불변량의 비교로 끝난다고 증명 없이 설명한다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1 Classification of quadratic forms over Q in dimension 2, Proposition 6, Theorem 7, p.6–7"
    checked: original
    note: "출처는 p ≡ 3 (mod 4) 이면 ⟨p, p⟩ 와 ⟨1, 1⟩ 이 유리수체에서 동치가 아니라는 것을 보인다. 반례 '행렬식만 같은 두 대각형' 의 뒤쪽 예는 p = 3 인 경우를 ℚ₃ 에서 가린 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$는 [[prime-number|소수]]이다. $q$와 $q'$은 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$ 위의 유한차원 벡터공간 $V$와 $V'$ 위의 [[nondegenerate-quadratic-form|비퇴화 이차형식]]이고, $n = \dim_{\mathbb{Q}_p} V \ge 1$, $n' = \dim_{\mathbb{Q}_p} V' \ge 1$이다. 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다. $d$, $d'$은 저마다 한 기저에 관한 $q$, $q'$의 대칭행렬의 행렬식이다. 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], $\mathsf{s}_p(q)$는 [[hasse-invariant|이차형식의 하세 불변량]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다. 다음이 성립한다.

1. (분류) $q$와 $q'$이 $\mathbb{Q}_p$ 위에서 동치인 것은 정확히 다음 세 조건이 모두 성립할 때이다.
   - (가) $n = n'$이다.
   - (나) $d' = t^2 d$인 $t \in \mathbb{Q}_p^{\times}$가 있다.
   - (다) $\mathsf{s}_p(q) = \mathsf{s}_p(q')$이다.
2. (많아야 둘) $q_1$, $q_2$, $q_3$이 $\mathbb{Q}_p$ 위의 비퇴화 이차형식이고, 셋의 차원이 모두 같은 $n \ge 1$이며, 셋의 대칭행렬의 행렬식의 비가 모두 제곱이라 하자. 그러면 셋 가운데 어떤 둘은 동치이다.
3. (가역원을 계수로 갖는 대각형) $p$가 홀수이고 $a_1, \dots, a_n, b_1, \dots, b_n$이 [[p-adic-integers|p진 정수환]] $\widehat{\mathbb{Z}}_p$의 가역원이라 하자. $\mathsf{q}[a_1, \dots, a_n]$과 $\mathsf{q}[b_1, \dots, b_n]$이 $\mathbb{Q}_p$ 위에서 동치인 것은 정확히 $b_1 \cdots b_n = t^2 a_1 \cdots a_n$인 $t \in \mathbb{Q}_p^{\times}$가 있을 때이다.
:::

:::english
Let $p$ be a prime number. Let $q$ and $q'$ be nondegenerate quadratic forms on finite-dimensional vector spaces $V$ and $V'$ over $\mathbb{Q}_p$, with $n = \dim_{\mathbb{Q}_p} V \ge 1$ and $n' = \dim_{\mathbb{Q}_p} V' \ge 1$. Let $d$ and $d'$ be the determinants of the symmetric matrices of $q$ and $q'$ with respect to some bases. Let $\mathsf{s}_p(q)$ be the Hasse invariant. The following hold.

1. (Classification) $q$ and $q'$ are equivalent over $\mathbb{Q}_p$ exactly when the following three conditions all hold.
   - (a) $n = n'$.
   - (b) $d' = t^2 d$ for some $t \in \mathbb{Q}_p^{\times}$.
   - (c) $\mathsf{s}_p(q) = \mathsf{s}_p(q')$.
2. (At most two) Let $q_1$, $q_2$, $q_3$ be nondegenerate quadratic forms over $\mathbb{Q}_p$ of the same dimension $n \ge 1$ such that the ratios of the determinants of their symmetric matrices are all squares. Then two of the three are equivalent.
3. (Diagonal forms with unit coefficients) Let $p$ be odd and let $a_1, \dots, a_n, b_1, \dots, b_n$ be units of $\widehat{\mathbb{Z}}_p$. Then $\mathsf{q}[a_1, \dots, a_n]$ and $\mathsf{q}[b_1, \dots, b_n]$ are equivalent over $\mathbb{Q}_p$ exactly when $b_1 \cdots b_n = t^2 a_1 \cdots a_n$ for some $t \in \mathbb{Q}_p^{\times}$.
:::

## 직관

두 이차형식이 동치인지를 정의대로 확인하려면 변수를 바꾸는 가역행렬을 찾아야 합니다. 이 정리는 그 대신 세 가지만 비교하면 된다고 말합니다. 차원, 제곱을 곱하는 차이를 뺀 행렬식, 부호 하나입니다. 셋 모두 대각형으로 고치기만 하면 바로 계산됩니다.

증명의 힘은 앞 항목에서 옵니다. 세 자료가 같은 두 이차형식은 나타내는 값도 같습니다. 그러면 공통값 $e$를 하나 잡아 두 이차형식에서 계수 $e$를 떼어 낼 수 있습니다. 남은 조각의 행렬식과 하세 불변량은 전체의 것과 $e$로 계산되므로 역시 서로 같습니다. 이렇게 차원을 하나씩 줄여 갑니다.

실수체에서는 같은 방법이 첫 단계부터 막힙니다. 세 자료가 같아도 나타내는 값이 다를 수 있기 때문입니다. 실수체의 분류에는 음수인 계수의 개수가 필요하고, 하세 불변량은 그 개수를 $4$로 나눈 나머지에 대해서만 말해 줍니다.

## 증명

:::idea
동치이면 세 자료가 같다는 것은 이미 안다. 거꾸로는 차원에 대한 귀납법을 쓴다. 두 이차형식이 함께 나타내는 값 $e$를 첫 계수로 만들고, 남은 계수들의 행렬식과 하세 불변량이 같음을 확인한다.
:::

:::hint
$q$가 $\mathsf{q}[e, c_2, \dots, c_n]$과 동치이면 $\mathsf{s}_p(c_2, \dots, c_n)$을 $\mathsf{s}_p(q)$, $e$, $c_2 \cdots c_n$으로 나타낼 수 있습니다.
:::

:::proof
**(1)의 증명.** $q$와 $q'$이 동치라 하자. 이차형식의 동치의 (3)의 (i)에 의해 (가), 같은 항목의 (6)에 의해 (나), 이차형식의 하세 불변량의 (3)에 의해 (다)가 성립한다.

거꾸로 (가), (나), (다)를 가정하고 $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = 1$이면 $q$는 $\mathsf{q}[d]$와, $q'$은 $\mathsf{q}[d']$과 동치이다(이차형식의 동치의 (5)의 (iii)). (나)와 이차형식의 대각화의 (4)의 (iii)에 의해 $q$와 $q'$은 동치이다.

$n \ge 2$이고 차원이 $n - 1$일 때 성립한다고 하자. $q$는 비퇴화이므로 $q$가 나타내는 $e \in \mathbb{Q}_p^{\times}$가 있다([[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (4)). [[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]]의 (4)에 의해 $q'$도 $e$를 나타낸다. [[represented-values-and-isotropy|나타내는 값의 판정]]의 (1)의 (i)에 의해 $c_2, \dots, c_n, c'_2, \dots, c'_n \in \mathbb{Q}_p^{\times}$가 있어, $q$는 $\mathsf{q}[e, c_2, \dots, c_n]$과, $q'$은 $\mathsf{q}[e, c'_2, \dots, c'_n]$과 동치이다.

$D = c_2 \cdots c_n$, $D' = c'_2 \cdots c'_n$이라 하자. $eD$와 $d$의 비, $eD'$과 $d'$의 비가 모두 제곱이므로 (나)에 의해 $D$와 $D'$의 비도 제곱이다. 이차형식의 하세 불변량의 (2)에 의해
$$
\begin{aligned}
\mathsf{s}_p(q) &= \mathsf{s}_p(c_2, \dots, c_n)\,(e, D)_p, \\
\mathsf{s}_p(q') &= \mathsf{s}_p(c'_2, \dots, c'_n)\,(e, D')_p
\end{aligned}
$$
이다. [[hilbert-symbol|힐베르트 기호]]의 (1)에 의해 $(e, D)_p = (e, D')_p$이므로, (다)에서 $\mathsf{s}_p(c_2, \dots, c_n) = \mathsf{s}_p(c'_2, \dots, c'_n)$을 얻는다. 귀납 가정에 의해 $\mathsf{q}[c_2, \dots, c_n]$과 $\mathsf{q}[c'_2, \dots, c'_n]$은 동치이고, 이차형식의 대각화의 (4)의 (iv)에 의해 $\mathsf{q}[e, c_2, \dots, c_n]$과 $\mathsf{q}[e, c'_2, \dots, c'_n]$은 동치이다. 따라서 $q$와 $q'$은 동치이다.

**(2)의 증명.** 하세 불변량의 값은 $1$과 $-1$뿐이므로 $q_1$, $q_2$, $q_3$ 가운데 어떤 둘의 하세 불변량이 같다. 그 둘에 (1)을 쓴다.

**(3)의 증명.** 두 대각형은 비퇴화이고 행렬식은 $a_1 \cdots a_n$과 $b_1 \cdots b_n$이다. [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (i)에 의해 가역원끼리의 기호는 모두 $1$이므로 두 하세 불변량은 모두 $1$이다. (1)에 의해 나머지 조건은 행렬식의 비가 제곱이라는 것뿐이다.
:::

## 예시와 반례

:::example[행렬식이 같은 두 대각형을 2진수에서 가리기]
$\mathbb{Q}_2$에서 $\mathsf{q}[1, 1, 3]$과 $\mathsf{q}[1, -1, -3]$은 행렬식이 모두 $3$입니다. 앞의 하세 불변량은 $(1, 3)_2 = 1$이고, 뒤의 것은 $(1, -1)_2 (-1, -3)_2$입니다. $-3 \equiv 1 \pmod 4$이므로 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)에 의해 값은 $1$입니다. 두 대각형은 $\mathbb{Q}_2$ 위에서 동치입니다. 실수에서는 음수인 계수의 개수가 $0$과 $2$이므로 동치가 아닙니다.
:::

:::example[7진수에서 계수가 가역원인 두 대각형]
$\mathbb{Q}_7$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 5]$를 봅시다. 행렬식은 $1$과 $15$이고 $15 \equiv 1 \pmod 7$은 $\mathbb{Q}_7$의 제곱이므로([[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)) (3)에 의해 동치입니다. $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 3]$은 $3$이 제곱이 아니므로 동치가 아닙니다.
:::

:::counterexample[세 자료가 같고 동치가 아닌 두 실수 이차형식]
(1)은 실수체에서 거짓입니다. $\mathbb{R}^4$ 위의 $\mathsf{q}[1, 1, 1, 1]$과 $\mathsf{q}[-1, -1, -1, -1]$은 차원이 같고 행렬식이 모두 $1$입니다. 하세 불변량도 이차형식의 하세 불변량의 (4)에 의해 모두 $1$입니다. 그러나 앞의 것은 양수만, 뒤의 것은 음수만 나타내므로 동치가 아닙니다. 실수체에서는 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (3)을 써야 합니다.
:::

:::counterexample[행렬식만 같은 두 대각형]
(3)에서 $p$가 홀수라는 가정을 뺄 수 없습니다. $\mathbb{Q}_2$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[-1, -1]$은 계수가 $\widehat{\mathbb{Z}}_2$의 가역원이고 행렬식이 모두 $1$입니다. 그런데 하세 불변량은 $(1, 1)_2 = 1$과 $(-1, -1)_2 = -1$이므로 동치가 아닙니다. 가역원이라는 가정도 뺄 수 없습니다. $\mathbb{Q}_3$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$의 하세 불변량은 $1$과 $(3, 3)_3 = -1$입니다.
:::

## 확인 질문

:::check[증명에서 $q$와 $q'$이 나타내는 값이 같다는 것은 어디에서 쓰이는가?]
$q$에서 잡은 $e$를 $q'$에서도 첫 계수로 떼어 낼 때입니다. 실수체의 반례에서는 이 단계가 깨집니다. $\mathsf{q}[1, 1, 1, 1]$에서 $e = 1$을 떼어 낼 수 있지만 $\mathsf{q}[-1, -1, -1, -1]$에서는 할 수 없습니다.
:::

:::check[$\mathbb{Q}_p$ 위에서 $q$와 $cq$가 동치일 필요조건을 행렬식으로 말하면?]
$cq$의 행렬식은 $c^n d$이므로 $c^n$이 제곱이어야 합니다. $n$이 짝수이면 이 조건은 늘 성립하고, $n$이 홀수이면 $c$가 제곱이어야 합니다. $c$가 제곱이면 대각형의 계수마다 제곱을 곱한 것이므로 거꾸로 동치입니다. 그래서 $n$이 홀수이면 $q$와 $cq$가 동치인 것은 정확히 $c$가 제곱일 때입니다.
:::
