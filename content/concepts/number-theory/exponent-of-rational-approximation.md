---
title: 지수 μ 로 근사되는 수
title_en: Real Numbers Approximable with a Given Exponent
aliases: [근사 지수, 유리수 근사의 지수, 지수 μ 로 근사된다, approximable with exponent, LiouvilleWith]
kind: definition
field: number-theory
msc: ["11J04", "11J82"]
level: undergrad
summary: "실수를 분모 q 인 분수로 근사할 때 오차가 q 의 μ 제곱의 역수의 상수배보다 작은 분수가 분모를 아무리 크게 잡아도 있으면 그 수가 지수 μ 로 근사된다고 한다. 모든 실수는 1 이하의 지수로, 무리수는 2 이하의 지수로 근사되고 유리수는 1 보다 큰 지수로 근사되지 않는다는 것, 유리수를 더하거나 0 이 아닌 유리수를 곱해도 지수가 유지된다는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, real-power, square-root-exists, rational-and-irrational-numbers, rationals-are-dense, rational-numbers-field, floor-function, even-and-odd, prime-number, dirichlet-approximation-theorem, convergent-error-bounds, best-approximation-of-the-second-kind, convergents-are-best-approximations, irrationality-by-small-integer-combinations]
sources:
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Liouville_LiouvilleWith.lean:14–35 (파일의 설명 글), :43–52, LiouvilleWith, :54–67, liouvilleWith_one, :73–85, exists_pos, :87–108, mono, frequently_lt_rpow_neg, :110–232, mul_rat, mul_rat_iff, add_rat, add_rat_iff, sub_rat_iff, :284–291, irrational"
    checked: original
    note: "정의는 출처의 LiouvilleWith p x 를 옮긴 것이다. 출처는 지수 p 를 모든 실수로 두고 상수 C 가 양수라고 하지 않으며 분모 0 도 허락한다. 이 항목은 지수와 C 를 양수로, 분모를 자연수로 정했고, C 와 분모를 이렇게 바꾸어도 된다는 것은 출처의 exists_pos 이다. 출처가 분모가 무한히 많다(∃ᶠ n in atTop)고 적은 것을, 이 항목은 모든 N 에 대하여 N 이상인 분모가 있다는 말로 적었다. (2)는 mono 와 frequently_lt_rpow_neg, (4)의 분자는 liouvilleWith_one 의 분자와 같고, (6)은 mul_rat_iff 와 add_rat_iff 이다. (5)의 내용은 출처의 설명 글에 있다. 그 가운데 유리수가 1 보다 큰 지수로 근사되지 않는다는 것은 irrational(지수가 1 보다 크면 무리수이다)의 대우이다. 출처는 지수가 1 보다 크고 2 이하이면 조건이 무리수라는 것과 같다고 적고, 무리수이면 지수 2 로 근사된다는 쪽은 연분수에서 나오지만 아직 형식화하지 않았다고 적는다. 직관에서 말한 지수가 2 보다 큰 경우의 정리도 출처의 설명 글에 이름과 함께 적혀 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 양수 $q$와 실수 $\mu$에 대한 $q^{\mu}$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. 자연수는 양의 정수이다. $x$를 실수, $\mu$를 양의 실수라 하자.

**정의.** $x$가 **지수 $\mu$로 근사된다**(approximable with exponent $\mu$)는 것은 정확히 어떤 양의 실수 $C$가 있어, 모든 자연수 $N$에 대하여
$$
q \ge N, \qquad 0 < \Bigl| x - \frac{p}{q} \Bigr| < \frac{C}{q^{\mu}}
$$
인 자연수 $q$와 정수 $p$가 있을 때이다. $C$는 $x$와 $\mu$에 따라 달라도 되지만 $N$, $p$, $q$보다 먼저 정한다. $p/q$가 기약분수일 필요는 없다.

다음이 성립한다. 아래에서 $\nu$는 양의 실수이다.

1. (근사되지 않는다는 말) $x$가 지수 $\mu$로 근사되지 않는 것은 정확히, 모든 양의 실수 $C$에 대하여 자연수 $N$이 있어 $q \ge N$인 모든 자연수 $q$와 모든 정수 $p$에서 $x = p/q$이거나 $\bigl|x - p/q\bigr| \ge C/q^{\mu}$일 때이다.
2. (지수 줄이기) $x$가 지수 $\mu$로 근사되고 $\nu < \mu$이면 $x$는 지수 $\nu$로 근사된다. 이때 정의의 $C$를 $1$로 잡을 수 있다. 곧 모든 자연수 $N$에 대하여 $q \ge N$이고 $0 < \bigl|x - p/q\bigr| < 1/q^{\nu}$인 자연수 $q$와 정수 $p$가 있다.
3. (거리의 아래 어림) 양의 실수 $c$와 자연수 $N_0$이 있어, $q \ge N_0$인 자연수 $q$와 정수 $p$가 $x \ne p/q$일 때마다 $\bigl|x - p/q\bigr| \ge c/q^{\nu}$라 하자. 그러면 $\mu > \nu$일 때 $x$는 지수 $\mu$로 근사되지 않는다.
4. ($1$ 이하의 지수) $\mu \le 1$이면 모든 실수 $x$가 지수 $\mu$로 근사된다.
5. (유리수와 무리수)
   - (i) $x$가 유리수이면, $x$가 지수 $\mu$로 근사되는 것은 정확히 $\mu \le 1$일 때이다.
   - (ii) $x$가 무리수이면 $x$는 $2$ 이하인 모든 양의 지수로 근사된다. 지수가 $2$일 때 정의의 $C$를 $1$로 잡을 수 있다.
   - (iii) 따라서 $1 < \mu \le 2$이면, $x$가 지수 $\mu$로 근사되는 것은 정확히 $x$가 무리수일 때이다.
6. (유리수와의 계산) $r$, $s$가 유리수이고 $s \ne 0$이면, $x$가 지수 $\mu$로 근사되는 것은 정확히 $sx + r$이 지수 $\mu$로 근사될 때이다.

**앞의 정리들과의 관계.** [[dirichlet-approximation-theorem|디리클레 근사 정리]]는 자연수 $N$이 주어질 때 분모가 $N$ **이하**이고 $\bigl|x - p/q\bigr| < 1/q^2$인 분수를 준다. 위의 정의는 분모가 $N$ **이상**인 분수를 요구하고 $x = p/q$를 허락하지 않는다. (5)의 (ii)는 이 요구에 맞는 [[convergent-error-bounds|수렴분수의 오차 어림]]의 (3)에서 나온다. [[best-approximation-of-the-second-kind|최선 근사]]는 분모가 더 크지 않은 다른 분수들과 견주는 말이고 지수와 상수를 쓰지 않는다. 무리수 $x$에서는 $n \ge 1$인 수렴분수가 모두 최선 근사이다([[convergents-are-best-approximations|수렴분수와 최선 근사]]의 (2)).
:::

:::english
Natural numbers are positive integers. Let $x$ be a real number and let $\mu$ be a positive real number.

**Definition.** We say that $x$ is **approximable with exponent $\mu$** if and only if there is a positive real number $C$ such that for every natural number $N$ there are a natural number $q$ and an integer $p$ with
$$
q \ge N, \qquad 0 < \Bigl| x - \frac{p}{q} \Bigr| < \frac{C}{q^{\mu}}.
$$
The constant $C$ may depend on $x$ and $\mu$, but it is chosen before $N$, $p$ and $q$. The fraction $p/q$ need not be in lowest terms.

Below, $\nu$ is a positive real number.

1. (Negation) $x$ is not approximable with exponent $\mu$ if and only if for every positive real $C$ there is a natural number $N$ such that for all natural numbers $q \ge N$ and all integers $p$, either $x = p/q$ or $|x - p/q| \ge C/q^{\mu}$.
2. (Lowering the exponent) If $x$ is approximable with exponent $\mu$ and $\nu < \mu$, then $x$ is approximable with exponent $\nu$, and one can take $C = 1$ in the definition.
3. (Lower bounds) Suppose there are a positive real $c$ and a natural number $N_0$ such that $|x - p/q| \ge c/q^{\nu}$ for all natural numbers $q \ge N_0$ and all integers $p$ with $x \ne p/q$. Then $x$ is not approximable with exponent $\mu$ for any $\mu > \nu$.
4. (Exponents at most $1$) If $\mu \le 1$, then every real number is approximable with exponent $\mu$.
5. (Rational and irrational numbers)
   - (i) If $x$ is rational, then $x$ is approximable with exponent $\mu$ if and only if $\mu \le 1$.
   - (ii) If $x$ is irrational, then $x$ is approximable with every positive real exponent not exceeding $2$. For the exponent $2$ one can take $C = 1$.
   - (iii) Hence, if $1 < \mu \le 2$, then $x$ is approximable with exponent $\mu$ if and only if $x$ is irrational.
6. (Rational operations) If $r$ and $s$ are rational and $s \ne 0$, then $x$ is approximable with exponent $\mu$ if and only if $sx + r$ is.

**Relation to earlier theorems.** Given $N$, Dirichlet's approximation theorem yields a fraction with denominator **at most** $N$ and $|x - p/q| < 1/q^2$. The definition above asks for denominators **at least** $N$ and excludes $x = p/q$. Part (5)(ii) comes from part (3) of the error bounds for convergents, which meets this requirement. A best approximation is compared with the other fractions whose denominators are not larger; no exponent or constant is involved. For irrational $x$, every convergent with index $n \ge 1$ is a best approximation.
:::

## 직관

눈금 간격이 $1/q$인 자를 떠올려 봅시다. 이 자로 $x$를 재면 가장 가까운 눈금과의 거리는 $1/q$보다 작습니다. 눈금을 촘촘하게 하면 오차가 줄어드는 것은 당연합니다. 궁금한 것은 자의 촘촘함에 비해 오차가 얼마나 더 작아지느냐입니다. 오차가 $1/q$ 정도라면 당연한 만큼이고, $1/q^2$ 정도라면 그 자가 $x$를 유난히 잘 재는 것입니다. 지수 $\mu$는 이 "유난히 잘"의 정도를 나타냅니다.

$C$를 허락하는 까닭은 배율에 흔들리지 않기 위해서입니다. $x$를 $3x$로 바꾸면 오차도 세 배가 되지만 지수는 그대로입니다. (6)은 이것을 유리수 배와 유리수 더하기에 대해 말합니다. 대신 $C$를 $N$보다 먼저 정해야 합니다. $N$이 커질 때마다 $C$를 새로 키워도 된다면 어떤 수든 어떤 지수로든 근사되는 셈이 되어 정의가 쓸모없어집니다.

오차가 $0$인 경우를 뺀 것은 유리수 때문입니다. 유리수 $a/b$는 $2a/2b$, $3a/3b$처럼 분모를 키워 가며 스스로를 정확히 나타냅니다. 이런 것을 빼고 나면 유리수는 다른 분수들과 뜻밖에 멀리 떨어져 있습니다. 분모가 $b$인 분수와 분모가 $q$인 분수가 다르면 그 차이는 $1/(bq)$ 이상이기 때문입니다. 유리수가 다른 유리수로 가장 덜 근사되는 수라는 것이 (5)의 내용입니다.

지수가 $2$보다 크면 이야기가 달라집니다. 무리수라고 해서 모두 그런 지수로 근사되지는 않습니다. 다음에 다루는 리우빌의 근사 정리는 실수인 대수적 수가 그 차수보다 큰 지수로 근사되지 않는다는 것을 보입니다. 이 강의에서 증명하지는 않지만, 무리수인 대수적 수가 $2$보다 큰 어떤 지수로도 근사되지 않는다는 더 강한 정리(투에–지겔–로트 정리)도 알려져 있습니다.

## 증명

:::idea
모든 것이 $q^{\mu - \nu}$의 크기로 정해진다. $\mu > \nu$이면 $q$가 충분히 클 때 $q^{\mu - \nu}$가 미리 정한 어떤 상수보다도 크므로, 지수를 조금 양보하면 상수를 없앨 수 있다. 유리수와의 계산은 분모에 고정된 자연수를 곱하는 것으로 처리한다.
:::

:::hint[상수를 없애는 방법]
$\dfrac{C}{q^{\mu}} = \dfrac{C}{q^{\mu - \nu}} \cdot \dfrac{1}{q^{\nu}}$이다. $q$가 얼마나 크면 첫째 인수가 $1$ 이하가 되는가?
:::

:::hint[지수 1]
$qx$보다 큰 정수 가운데 가장 작은 것을 $p$로 잡아 본다. $x = p/q$가 될 수 있는가?
:::

:::proof
**쓰는 사실.** "실수 거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]을, "순서"는 [[order-properties-of-reals|실수의 순서의 성질]]을 가리킨다. 정수의 합과 곱은 정수이다([[even-and-odd|짝수와 홀수]]의 진술). 자연수 $q$는 $1 \le q$이다([[prime-number|소수]]의 (Z1)). 따라서 $\alpha$가 양의 실수이면 실수 거듭제곱의 (6)의 (ii)와 (4)의 (iv)에 의해 $q^{\alpha} \ge 1^{\alpha} = 1$이다. 다음 사실을 $(*)$라 하자.

$(*)$ $\alpha$와 $K$가 양의 실수이면, 자연수 $N_1$이 있어 $q \ge N_1$인 모든 자연수 $q$에서 $q^{\alpha} \ge K$이다.

[[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K^{1/\alpha} < N_1$인 자연수 $N_1$이 있다. $q \ge N_1$이면 $q > K^{1/\alpha}$이므로 실수 거듭제곱의 (6)의 (ii)와 (4)의 (iii)에 의해 $q^{\alpha} > (K^{1/\alpha})^{\alpha} = K$이다.

**(1)의 증명.** 정의의 부정을 그대로 적은 것이다. "$0 < |x - p/q| < C/q^{\mu}$"가 거짓인 것은 정확히 $|x - p/q| = 0$이거나 $|x - p/q| \ge C/q^{\mu}$일 때이고, $|x - p/q| = 0$인 것은 정확히 $x = p/q$일 때이다(절댓값의 (2)).

**(2)의 증명.** $C$를 지수 $\mu$에 대한 정의의 상수라 하고 $N$을 자연수라 하자. $(*)$를 $\alpha = \mu - \nu$, $K = C$에 써서 $N_1$을 얻는다. $N$과 $N_1$ 가운데 작지 않은 것을 $N'$이라 하자. 정의에 의해 $q \ge N'$이고 $0 < |x - p/q| < C/q^{\mu}$인 자연수 $q$와 정수 $p$가 있다. 실수 거듭제곱의 (4)의 (ii)에 의해 $q^{\mu} = q^{\mu - \nu} q^{\nu} \ge C q^{\nu}$이므로 $C/q^{\mu} \le 1/q^{\nu}$이다. 따라서 $q \ge N$이고 $0 < |x - p/q| < 1/q^{\nu}$이다.

**(3)의 증명.** $x$가 지수 $\mu > \nu$로 근사된다고 가정하고 그 상수를 $C$라 하자. $(*)$를 $\alpha = \mu - \nu$, $K = C/c$에 써서 $N_1$을 얻고, $N_0$과 $N_1$ 가운데 작지 않은 것을 $N$이라 하자. 정의에 의해 $q \ge N$이고 $0 < |x - p/q| < C/q^{\mu}$인 자연수 $q$와 정수 $p$가 있다. $x \ne p/q$이므로 가정에 의해 $c/q^{\nu} \le |x - p/q|$이다. 한편 $q^{\mu} = q^{\mu - \nu} q^{\nu} \ge (C/c)\, q^{\nu}$이므로 $C/q^{\mu} \le c/q^{\nu}$이다. 두 부등식에서 $|x - p/q| < C/q^{\mu} \le c/q^{\nu} \le |x - p/q|$가 되어 모순이다.

**(4)의 증명.** 먼저 $\mu = 1$이라 하고 $C = 2$로 둔다. $N$을 자연수라 하고 $q = N$, $p = \lfloor qx \rfloor + 1$로 두자. [[floor-function|바닥 함수]]의 (1)에 의해 $qx < p \le qx + 1$이다. $q > 0$으로 나누면
$$
0 < \frac{p}{q} - x \le \frac{1}{q} < \frac{2}{q}
$$
이고 $q^1 = q$이므로 $x$는 지수 $1$로 근사된다. $\mu < 1$이면 (2)에 의해 지수 $\mu$로도 근사된다.

**(5)의 증명.** (i) $x$가 유리수라 하자. [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $x = a/b$인 정수 $a$와 자연수 $b$가 있다. 자연수 $q$와 정수 $p$가 $x \ne p/q$이면 $qx - p \ne 0$이고, [[irrationality-by-small-integer-combinations|작은 정수 결합과 무리수 판정]]의 (1)에 의해 $|qx - p| \ge 1/b$이다. $q$로 나누면 $|x - p/q| \ge (1/b)/q$이다. (3)을 $c = 1/b$, $N_0 = 1$, $\nu = 1$에 쓰면 $x$는 $1$보다 큰 지수로 근사되지 않는다. $\mu \le 1$이면 (4)에 의해 근사된다.

(ii) $x$가 무리수이고 $N$이 자연수라 하자. 수렴분수의 오차 어림의 (3)에 의해 $q \ge N$이고 $|x - p/q| < 1/q^2$인 정수 $p$, $q$가 있다. $q \ge N \ge 1$이므로 $q$는 자연수이고, $x$는 유리수가 아니므로 $x \ne p/q$, 곧 $0 < |x - p/q|$이다. 실수 거듭제곱의 (1)에 의해 지수 $2$의 거듭제곱은 $q^2$과 같으므로 $x$는 $C = 1$로 지수 $2$로 근사된다. $\mu < 2$이면 (2)를 쓴다.

(iii) $1 < \mu \le 2$라 하자. $x$가 유리수이면 (i)에 의해 지수 $\mu$로 근사되지 않고, 무리수이면 (ii)에 의해 근사된다.

**(6)의 증명.** $x$가 지수 $\mu$로 근사된다고 하고 그 상수를 $C$라 하자. 유리수체의 (3)에 의해 $bs$와 $br$이 모두 정수인 자연수 $b$가 있다. $C' = |s|\, C\, b^{\mu}$로 두면 $s \ne 0$이므로 $C' > 0$이다. $N$을 자연수라 하고, $q \ge N$이고 $0 < |x - p/q| < C/q^{\mu}$인 자연수 $q$와 정수 $p$를 잡는다. $q' = bq$는 $q' \ge q \ge N$인 자연수이고 $p' = (bs)p + (br)q$는 정수이며
$$
\begin{aligned}
(sx + r) - \frac{p'}{q'} &= sx + r - \frac{sp}{q} - r \\
&= s\Bigl(x - \frac{p}{q}\Bigr)
\end{aligned}
$$
이다. 따라서 $\bigl|(sx + r) - p'/q'\bigr| = |s|\,|x - p/q|$는 양수이고, 실수 거듭제곱의 (4)의 (iv)에 의해 $(bq)^{\mu} = b^{\mu} q^{\mu}$이므로
$$
|s|\,\Bigl|x - \frac{p}{q}\Bigr| < \frac{|s|\,C}{q^{\mu}} = \frac{C'}{(q')^{\mu}}
$$
이다. 곧 $sx + r$은 지수 $\mu$로 근사된다.

거꾸로 $y = sx + r$이 지수 $\mu$로 근사된다고 하자. $1/s$과 $-r/s$은 유리수이고([[rationals-are-dense|유리수의 조밀성]]의 (1)) $1/s \ne 0$이며 $x = (1/s)y + (-r/s)$이다. 앞에서 보인 것을 $y$와 이 두 유리수에 쓰면 $x$가 지수 $\mu$로 근사된다.
:::

## 예시와 반례

:::example[√2 의 지수]
$\sqrt{2}$는 무리수이므로([[square-root-exists|제곱근의 존재]]의 (3)) $2$ 이하의 모든 지수로 근사됩니다. $2$보다 큰 지수로는 근사되지 않습니다. 자연수 $q$와 정수 $p$를 잡고 $d = |\sqrt{2} - p/q|$라 합시다. $d > 1$이면 물론 $d \ge 1/(4q^2)$입니다. $d \le 1$이면 $|\sqrt{2} + p/q| \le 2\sqrt{2} + 1 < 4$이고, $2q^2 - p^2$은 $0$이 아닌 정수이므로
$$
d = \frac{|2q^2 - p^2|}{q^2\,|\sqrt{2} + p/q|} > \frac{1}{4q^2}
$$
입니다. (3)을 $c = 1/4$, $N_0 = 1$, $\nu = 2$에 쓰면 됩니다. $2q^2 - p^2 = 0$이면 $\sqrt{2}$가 유리수가 되므로 이 정수는 $0$이 아닙니다.
:::

:::example[1/3 을 지수 2 로 근사해 보기]
$x = 1/3$과 $C = 100$을 잡아 봅시다. $x \ne p/q$이면 $|x - p/q| \ge 1/(3q)$이므로, $|x - p/q| < 100/q^2$이려면 $q < 300$이어야 합니다. $q$가 작을 때는 조건을 만족하는 분수가 많지만 $N = 300$부터는 하나도 없습니다. $C$를 더 키우면 한계가 $3C$로 밀려날 뿐 없어지지 않습니다. 그래서 $1/3$은 지수 $2$로 근사되지 않습니다.
:::

:::counterexample[0 보다 크다는 조건을 뺀 정의]
조건 $0 < |x - p/q|$를 빼 봅시다. $x = 1/2$이면 $q = 2N$, $p = N$에서 오차가 $0$이므로 모든 지수로 근사된다고 말하게 됩니다. 유리수는 모두 이렇게 되어 (5)의 (i)이 거짓이 됩니다.
:::

:::counterexample[C 를 N 보다 나중에 정한 정의]
"모든 자연수 $N$에 대하여 양의 실수 $C$와 $q \ge N$인 분수 $p/q$가 있어 $0 < |x - p/q| < C/q^{\mu}$"라고 하면, 모든 실수 $x$가 모든 지수 $\mu$로 이 조건을 만족합니다. $x \ne p/q$이고 $q \ge N$인 분수를 아무것이나 하나 잡고 $C = 2\,|x - p/q|\,q^{\mu}$로 두면 되기 때문입니다.
:::

## 확인 질문

:::check[지수 2 로 근사되는 두 수의 합도 지수 2 로 근사되는가?]
그렇지 않을 수 있습니다. $\sqrt{2}$와 $1 - \sqrt{2}$는 무리수이므로 (5)의 (ii)에 의해 둘 다 지수 $2$로 근사됩니다. 그 합은 유리수 $1$이고, (5)의 (i)에 의해 지수 $2$로 근사되지 않습니다. (6)이 더하기를 허락하는 것은 유리수뿐입니다.
:::

:::check[모든 자연수 q 에서 x 와 p/q 의 거리가 1/(100q²) 이상이면 x 는 어떤 지수로 근사되는가? 여기서 p 는 모든 정수이다]
$1/(100q^2)$은 양수이므로 $x$는 어떤 $p/q$와도 같지 않고, 따라서 무리수입니다. (5)의 (ii)에 의해 $2$ 이하의 모든 양의 지수로 근사되고, (3)을 $c = 1/100$, $\nu = 2$에 쓰면 $2$보다 큰 지수로는 근사되지 않습니다. $1/100$이라는 상수의 크기는 답에 영향을 주지 않습니다.
:::
