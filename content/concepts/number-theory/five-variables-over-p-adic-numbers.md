---
title: p진수 위의 다섯 변수 이차형식
title_en: Quadratic Forms in Five Variables over the p-adic Numbers
aliases: [다섯 변수 이상의 p진 이차형식, p진수에서 다섯 변수면 등방, quadratic forms in at least five variables over Q_p are isotropic, u-invariant of Q_p]
kind: theorem
field: number-theory
msc: ["11E08", "11E20"]
level: undergrad
summary: p진수체 위에서 변수가 다섯 이상인 이차형식은 모두 등방이다. 세 변수가 놓치는 값은 많아야 한 종류이고 두 변수가 나타내는 값은 두 종류 이상이라 언제나 만나기 때문이다. 따라서 네 변수 이상의 비퇴화 이차형식은 0 이 아닌 모든 p진수를 나타낸다. 실수체에서는 성립하지 않고, 다섯을 넷으로 줄일 수도 없다.
proof: full
requires: [prime-number, p-adic-numbers, dimension-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, ternary-form-with-unit-coefficients, real-quadratic-forms-up-to-equivalence, values-of-binary-forms-over-p-adic-numbers, common-values-of-two-binary-forms]
sources:
  - ref: jayyswan-hasse-minkowski-lean
    loc: "isotropic_weightedSumSquares_five, isotropic_weightedSumSquares_of_five_le, HasseMinkowski/HilbertSymbol/Local.lean:776–910"
    checked: original
    note: "계수가 모두 0 이 아닌 대각형에 대한 (1)의 형식 증명이다. 출처도 다섯 변수를 둘과 셋으로 나누고, 두 변수의 값 가운데 세 변수가 놓치지 않는 것을 힐베르트 기호의 두 조건으로 찾는다. 이 항목은 종류의 개수를 견준다. 다섯보다 많은 변수는 출처도 나머지 좌표를 0 으로 둔다."
  - ref: schulze-pillot-quadratic-forms
    loc: "5.4절 Maximal lattices, Theorem 5.31, p.71–72; 7.4절 Classifying invariants over local and global fields, Theorem 7.32 의 증명, p.94"
    checked: original
    note: "Theorem 5.31 은 비등방인 이차형식의 차원이 4 이하라는 것을 완비 이산 값매김환의 격자를 써서 증명하고, 4차원의 비등방 이차형식이 모든 값을 나타낸다(universal)는 것도 적는다. (1)과, (2)의 비등방인 경우이다. Theorem 7.32 의 증명은 (2)를 [−1] 을 덧붙여 1 을 나타낸다는 꼴로 쓴다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "isotropic_weightedSumSquares_three_units, isotropic_of_three_units, HasseMinkowski/HighRank.lean:42, 71"
    checked: original
    note: "p 가 홀수이면 계수 셋이 가역원인 대각형이 등방이라는 정리이다. 예시 '3진수에서 지수가 같은 세 계수 찾기' 는 3 을 떼어 낸 세 계수에 같은 일을 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$는 [[prime-number|소수]]이고 $V$는 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$ 위의 유한차원 벡터공간이며 $q$는 $V$ 위의 이차형식이다. $n = \dim_{\mathbb{Q}_p} V$라 하자. 유한차원과 차원은 [[dimension-over-a-field|체 위의 차원]], 이차형식은 [[quadratic-form-over-a-field|체 위의 이차형식]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 등방, 비등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. 다음이 성립한다.

1. (다섯 변수) $n \ge 5$이면 $q$는 등방이다.
2. (네 변수가 나타내는 값) $n \ge 4$이고 $q$가 비퇴화이면 $q$는 $\mathbb{Q}_p^{\times}$의 모든 원소를 나타낸다.
3. (비등방인 차원) $\mathbb{Q}_p$ 위에 비등방인 $m$차원의 이차형식이 있는 것은 정확히 $0 \le m \le 4$일 때이다.
:::

:::english
Let $p$ be a prime number, let $V$ be a finite-dimensional vector space over $\mathbb{Q}_p$, and let $q$ be a quadratic form on $V$. Put $n = \dim_{\mathbb{Q}_p} V$. The following hold.

1. (Five variables) If $n \ge 5$, then $q$ is isotropic.
2. (Values in four variables) If $n \ge 4$ and $q$ is nondegenerate, then $q$ represents every element of $\mathbb{Q}_p^{\times}$.
3. (Dimensions of anisotropic forms) There is an anisotropic quadratic form of dimension $m$ over $\mathbb{Q}_p$ exactly when $0 \le m \le 4$.
:::

## 직관

다섯 변수를 셋과 둘로 나눕니다. $p$진수를 제곱을 곱하는 차이를 빼고 세면 넷이나 여덟 종류입니다. 세 변수 쪽은 이 가운데 많아야 하나를 놓치고, 두 변수 쪽은 적어도 둘을 나타냅니다. 하나를 피해 둘 가운데서 고를 수 있으니 양쪽이 함께 나타내는 값이 언제나 있습니다.

$p$가 홀수이면 더 손에 잡히는 길도 있습니다. 계수에 제곱을 곱해 $p$의 지수를 $0$이나 $1$로 맞추면, 다섯 계수 가운데 셋은 지수가 같습니다. 그 셋에서 공통인 $p$를 떼어 내면 가역원을 계수로 갖는 세 변수의 식이 되고, [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)가 해를 줍니다. $p = 2$에서는 $x^2 + y^2 + z^2 = 0$에 $(0, 0, 0)$이 아닌 $2$진수해가 없으므로 이 길이 막히고, 종류를 세는 길은 그대로 통합니다.

실수체에서는 제곱을 곱하는 차이를 빼면 두 종류뿐이고 두 변수의 식이 한 종류만 나타낼 수 있습니다. 그래서 변수가 아무리 많아도 제곱의 합은 $0$이 아닌 벡터에서 양수입니다.

## 증명

:::idea
대각형으로 고쳐 처음 세 계수와 나머지 두 계수로 나눈다. 두 변수가 나타내는 값 가운데 세 변수가 놓칠 수 있는 종류가 아닌 것을 잡으면 공통값이 된다.
:::

:::hint
$\mathsf{q}[a_1, \dots, a_5]$가 등방이려면 $\mathsf{q}[a_1, a_2, a_3]$과 $\mathsf{q}[-a_4, -a_5]$가 함께 나타내는 값이 있으면 됩니다.
:::

:::proof
**(1)의 증명.** $q$가 퇴화하면 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (4)에 의해 등방이다. $q$가 비퇴화라 하자. [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (2)의 (ii)에 의해 $q$는 어떤 대각형 $\mathsf{q}[a_1, \dots, a_n]$과 [[equivalent-quadratic-forms|동치]]이고, 비퇴화 이차형식의 (2)와 이차형식의 대각화의 (1)의 (ii)에 의해 $a_1, \dots, a_n$은 모두 $0$이 아니다.

[[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]의 (3)의 (iii)을 $e_0 = -a_1a_2a_3$으로 쓰면, $\mathsf{q}[-a_4, -a_5]$가 나타내고 $e/e_0$이 제곱이 아닌 $e \in \mathbb{Q}_p^{\times}$가 있다. [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]의 (2)의 (i)에 의해 $\mathsf{q}[a_1, a_2, a_3]$도 $e$를 나타낸다. 두 이차형식이 $e$를 함께 나타내므로 [[represented-values-and-isotropy|나타내는 값의 판정]]의 (3)에 의해 $\mathsf{q}[a_1, a_2, a_3, a_4, a_5]$는 등방이다. 등방인 이차형식과 나타내는 값의 (3)의 (ii)에 의해 $\mathsf{q}[a_1, \dots, a_n]$도 등방이고, 같은 항목의 (1)의 (i)에 의해 $q$도 등방이다.

**(2)의 증명.** $e \in \mathbb{Q}_p^{\times}$라 하고, $q$와 동치이고 계수가 모두 $0$이 아닌 대각형 $\mathsf{q}[a_1, \dots, a_n]$을 잡는다. $n + 1 \ge 5$이므로 (1)에 의해 $\mathsf{q}[a_1, \dots, a_n, -e]$는 등방이다. 나타내는 값의 판정의 (2)에 의해 $\mathsf{q}[a_1, \dots, a_n]$은 $e$를 나타내고, 등방인 이차형식과 나타내는 값의 (1)의 (ii)에 의해 $q$도 $e$를 나타낸다.

**(3)의 증명.** (1)에 의해 $m \ge 5$이면 없다. $m = 0$이면 $\{0_V\}$ 위의 이차형식이 비등방이다(등방인 이차형식과 나타내는 값의 (5)의 (i)). 두 변수 이차형식 둘이 함께 나타내는 값의 (3)에 의해 비등방인 $4$차원의 대각형 $\mathsf{q}[a_1, a_2, a_3, a_4]$가 있다. $1 \le m \le 4$이면 등방인 이차형식과 나타내는 값의 (3)의 (ii)에 의해 $\mathsf{q}[a_1, \dots, a_m]$도 비등방이다.
:::

## 예시와 반례

:::example[2진수에서 다섯 제곱의 합]
$\mathbb{Q}_2$에서 $\mathsf{q}[1, 1, 1, 1, 1]$은 (1)에 의해 등방입니다. 실제로 $1^2 + 1^2 + 1^2 + 2^2 = 7$이고, $-7 \equiv 1 \pmod 8$이므로 $-7 = z^2$인 $2$진수 $z$가 있어서 $(1, 1, 1, 2, z)$에서 값이 $0$입니다. 네 제곱의 합 $\mathsf{q}[1, 1, 1, 1]$은 비등방입니다.
:::

:::example[3진수에서 지수가 같은 세 계수 찾기]
$\mathbb{Q}_3$에서 $\mathsf{q}[1, 1, 3, 3, 3]$을 봅시다. 계수에서 $3$의 지수가 $1$인 것이 셋 있으므로 그 셋만 씁니다. $3$을 떼어 내면 $x^2 + y^2 + z^2 = 0$입니다. $x = y = 1$로 두면 $z^2 = -2$이고, $-2 \equiv 1 \pmod 3$이므로 그런 $3$진수 $z$가 있습니다. 따라서 $(0, 0, 1, 1, z)$에서 값이 $0$입니다.
:::

:::counterexample[실수체의 제곱의 합]
$\mathbb{R}$에서는 (1)도 (2)도 거짓입니다. 모든 $n \ge 1$에 대하여 $n$개의 제곱의 합은 $0$이 아닌 벡터에서 양수이므로 비등방이고 $-1$을 나타내지 않습니다. 실수체에서 등방인지는 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (6)처럼 계수의 부호로 정해집니다.
:::

:::counterexample[퇴화한 이차형식이 나타내는 값]
(2)에서 비퇴화라는 가정을 뺄 수 없습니다. $\mathbb{Q}_p$에서 $\mathsf{q}[1, 0, 0, 0]$은 $4$차원이지만 $0$이 아닌 제곱만 나타냅니다. $\mathbb{Q}_p$에서 제곱이 아닌 $p$는 나타내지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $\mathbb{Q}_p$를 $\mathbb{R}$로 바꾸면 어디에서 막히는가?]
두 변수의 식이 $e_0 = -a_1a_2a_3$과 종류가 다른 값을 나타낸다는 단계입니다. 다섯 계수가 모두 양수이면 $\mathsf{q}[-a_4, -a_5]$는 음수만 나타내고, $\mathsf{q}[a_1, a_2, a_3]$이 놓치는 것도 음수입니다. 세 변수가 놓치는 종류가 많아야 하나라는 것은 실수체에서도 참입니다.
:::

:::check[비등방인 이차형식의 차원이 $4$라는 것을 알면 나타내는 값에 대해 무엇을 말할 수 있는가?]
비등방이면 비퇴화이므로 (2)에 의해 $\mathbb{Q}_p^{\times}$의 모든 원소를 나타냅니다. $0$은 $0$벡터에서만 값이 되고, 나머지 모든 $p$진수는 값이 됩니다.
:::
