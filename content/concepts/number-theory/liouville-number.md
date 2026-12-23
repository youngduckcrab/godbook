---
title: 리우빌 수
title_en: Liouville Numbers
aliases: [리우빌 수, Liouville number]
kind: definition
field: number-theory
msc: ["11J81", "11J82"]
level: undergrad
summary: "모든 자연수 n 에 대하여 분모 q 가 2 이상이고 오차가 0 보다 크며 q 의 n 제곱의 역수보다 작은 분수가 있는 실수를 리우빌 수라 한다. 그런 분수의 분모를 얼마든지 크게 잡을 수 있다는 것, 리우빌 수는 모든 자연수 지수로 근사되는 실수와 같다는 것, 리우빌 수는 초월수라는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, power-of-a-real-number, real-power, bernoulli-inequality, square-root-exists, rational-and-irrational-numbers, floor-function, factorial, divisibility, even-and-odd, prime-number, algebraic-number, exponent-of-rational-approximation, liouville-approximation-theorem]
sources:
  - ref: kumar-thangadurai-waldschmidt-liouville
    loc: "1절 Introduction (p.1)"
    checked: original
    note: "출처는 정의를 두 꼴로 적는다. 둘째 꼴은 자연수 n 마다 분모가 2 이상이고 거리가 0 보다 크며 분모의 n 제곱의 역수 이하인 유리수가 있다는 것으로, 이 항목과 달리 등호를 허락한다. n + 1 에 대한 분수를 쓰면 등호 없는 꼴이 나오므로 같은 수를 정한다. (3)의 앞 문장은 출처가 'any Liouville number is transcendental' 이라고 인용하는 사실이고 출처에는 증명이 없다."
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Liouville_Basic.lean:31–36, Liouville, :40–72, irrational, :178–219, transcendental; NumberTheory_Transcendental_Liouville_LiouvilleWith.lean:299–323, frequently_exists_num, :325–331, liouvilleWith, :335–342, forall_liouvilleWith_iff; NumberTheory_Transcendental_Liouville_LiouvilleNumber.lean:15–26 (파일의 설명 글); NumberTheory_Transcendental_Liouville_Measure.lean:121–122, ae_not_liouville"
    checked: original
    note: "정의는 출처의 Liouville x 와 같다. 출처는 n 에 0 도 넣고 분모를 1 보다 큰 정수로 둔다. (1)은 frequently_exists_num, (2)는 forall_liouvilleWith_iff 이다. 출처는 (2)에서 모든 실수 지수를 쓴다. (1)의 증명에서 출처는 N 보다 작은 분모마다 모든 분자에 한꺼번에 맞도록 지수를 충분히 크게 잡지만, 이 항목은 N 의 계승을 공통분모로 써서 거리의 하한 하나를 식으로 정한다. 출처의 첫 증명은 무리수임을 먼저 보이고, 이 항목은 무리수임을 (3)에서 얻는다. 예시 '2 의 거듭제곱의 역수로 만든 수' 는 LiouvilleNumber 의 설명 글이 m = 2 로 적는 수에서 i = 0 의 항을 뺀 것이다. ae_not_liouville 은 거의 모든 실수가 리우빌 수가 아니라는 것으로, 확인 질문 '초월수이면 리우빌 수인가?' 의 답과 이어진다."
  - ref: afp-transcendental-numbers
    loc: "Liouville_Numbers.thy:37–53, liouville, :55–93, irrational, :211–240, transcendental"
    checked: original
    note: "출처는 분수의 열 p_n/q_n 이 주어진 꼴로 정의한다. 이 항목은 n 마다 분수가 있다고만 말하므로 분수의 열을 고르지 않는다. 출처도 무리수임을 먼저 보이고 초월수임을 보인다."
  - ref: metamath-set-mm
    loc: "set.mm:385233–385235, aaliou3"
    checked: original
    note: "예시 '2 의 거듭제곱의 역수로 만든 수' 와 같은 합이다. 출처는 2^{-k!} 을 자연수 k 에 걸쳐 더한 수가 대수적 수가 아님을 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
절댓값은 [[absolute-value|절댓값]]의 것, 자연수 $n$에 대한 거듭제곱 $q^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것, 초월수와 대수적 수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, "지수 $\mu$로 근사된다"는 [[exponent-of-rational-approximation|지수 μ 로 근사되는 수]]의 것이다. $x$를 실수라 하자.

**정의.** $x$가 **리우빌 수**(Liouville number)인 것은 정확히 모든 자연수 $n$에 대하여
$$
q \ge 2, \qquad 0 < \Bigl| x - \frac{p}{q} \Bigr| < \frac{1}{q^n}
$$
인 자연수 $q$와 정수 $p$가 있을 때이다.

다음이 성립한다.

1. (큰 분모) $x$가 리우빌 수이면, 모든 자연수 $n$과 $N$에 대하여 $q \ge N$이고 $q \ge 2$이며 $0 < \bigl|x - p/q\bigr| < 1/q^n$인 자연수 $q$와 정수 $p$가 있다.
2. (지수로 하는 판정) 다음 세 조건은 서로 동치이다.
   - (i) $x$는 리우빌 수이다.
   - (ii) 모든 자연수 $n$에 대하여 $x$는 지수 $n$으로 근사된다.
   - (iii) 모든 양의 실수 $\mu$에 대하여 $x$는 지수 $\mu$로 근사된다.

   따라서 $x$가 지수 $\mu$로 근사되지 않는 양의 실수 $\mu$가 하나라도 있으면 $x$는 리우빌 수가 아니다.
3. (초월성) 리우빌 수는 초월수이다. 따라서 리우빌 수는 무리수이고, 유리수를 비롯한 실수인 대수적 수는 리우빌 수가 아니다.
:::

:::english
Let $x$ be a real number.

**Definition.** The number $x$ is a **Liouville number** if and only if for every natural number $n$ there are a natural number $q$ and an integer $p$ with
$$
q \ge 2, \qquad 0 < \Bigl| x - \frac{p}{q} \Bigr| < \frac{1}{q^n}.
$$

The following hold.

1. (Large denominators) If $x$ is a Liouville number, then for all natural numbers $n$ and $N$ there are a natural number $q$ and an integer $p$ with $q \ge N$, $q \ge 2$ and $0 < |x - p/q| < 1/q^n$.
2. (Characterization by exponents) The following are equivalent.
   - (i) $x$ is a Liouville number.
   - (ii) $x$ is approximable with exponent $n$ for every natural number $n$.
   - (iii) $x$ is approximable with exponent $\mu$ for every positive real number $\mu$.

   Hence, if there is a positive real $\mu$ such that $x$ is not approximable with exponent $\mu$, then $x$ is not a Liouville number.
3. (Transcendence) Every Liouville number is transcendental. Hence Liouville numbers are irrational, and no real algebraic number, in particular no rational number, is a Liouville number.
:::

## 직관

분모가 $1000$인 분수로 오차 $1/1000$을 얻는 것은 평범한 일입니다. 오차 $1/1000^2$은 무리수라면 가끔 얻는 행운입니다. 리우빌 수는 어떤 분모 $q$에서 오차가 $1/q^{10}$보다 작고, 다른 분모에서는 $1/q^{100}$보다도 작고, 이런 일이 끝없이 이어지는 수입니다. 소수 전개로 보면 $0$이 아주 길게 이어지는 구간이 점점 더 길게 나타나는 수를 떠올리면 됩니다.

$q \ge 2$라는 조건은 사소해 보이지만 꼭 필요합니다. $q = 1$이면 $1/q^n$은 $n$이 얼마이든 $1$입니다. 이것을 허락하면 정수가 아닌 모든 실수가 바로 아래의 정수로 조건을 만족해 버립니다.

(1)은 분모를 크게 하라고 따로 요구하지 않아도 저절로 커진다는 말입니다. 작은 분모만으로는 $x$에 다가가는 데 한계가 있는데, 지수를 키우면 요구되는 오차가 그 한계보다 작아지기 때문입니다. 이것 덕분에 정의를 (2)처럼 앞 항목의 말로 바꿀 수 있습니다.

(3)은 리우빌의 근사 정리의 따름입니다. 차수가 $d$인 대수적 수는 $d$보다 큰 지수로 근사되지 않는데 리우빌 수는 모든 지수로 근사됩니다. 어떤 수가 초월수임을 다항식을 하나하나 따지지 않고 분수로 근사되는 정도만 보고 아는 방법입니다.

## 증명

:::idea
분모가 $N$ 이하인 분수는 모두 $j/N!$ 꼴이다. $x$와 다른 이런 수들은 $x$에서 일정한 거리 $\delta$ 이상 떨어져 있다. $1/2^{n'} < \delta$가 되도록 지수 $n'$을 크게 잡으면, 정의가 주는 분수의 분모는 $N$보다 클 수밖에 없다.
:::

:::hint[거리의 하한]
$D = N!$이라 하자. $Dx$와 다른 정수 가운데 $Dx$에 가장 가까운 것까지의 거리는 얼마인가? $Dx$가 정수일 때와 아닐 때를 나누어 본다.
:::

:::hint[(ii)에서 (i)로]
상수 $C$가 붙은 근사에서 상수를 없애려면 지수를 하나 양보하면 된다.
:::

:::proof
**쓰는 사실.** "거듭제곱"은 [[power-of-a-real-number|실수의 거듭제곱]], "순서"는 [[order-properties-of-reals|실수의 순서의 성질]]을 가리킨다. 정수의 합과 곱은 정수이고([[even-and-odd|짝수와 홀수]]의 진술), $0$이 아닌 정수의 절댓값은 $1$ 이상이다([[prime-number|소수]]의 (Z1)). [[real-power|양수의 실수 거듭제곱]]의 (1)에 의해 자연수 $n$에 대한 실수 거듭제곱 $q^n$은 이 항목의 $q^n$과 같다.

**(1)의 증명.** 자연수 $n$, $N$을 잡고 $D = N!$로 두자. $D$는 자연수이다. 양의 실수 $\delta$를 다음과 같이 정한다. $Dx$가 정수이면 $\delta = 1/D$이다. $Dx$가 정수가 아니면 $j = \lfloor Dx \rfloor$에 대하여 $j < Dx < j + 1$이고([[floor-function|바닥 함수]]의 (1), (3)), $Dx - j$와 $j + 1 - Dx$ 가운데 크지 않은 것을 $D$로 나눈 수가 $\delta$이다. 어느 경우이든 $0 < \delta \le 1/D \le 1$이고,

$(*)$ $k$가 $k \ne Dx$인 정수이면 $|x - k/D| \ge \delta$이다.

$Dx$가 정수이면 $Dx - k$는 $0$이 아닌 정수이므로 $|Dx - k| \ge 1$이다. $Dx$가 정수가 아니면 $k \le j$이거나 $k \ge j + 1$이므로 $|Dx - k|$는 $Dx - j$ 이상이거나 $j + 1 - Dx$ 이상이다. $D$로 나누면 $(*)$를 얻는다.

[[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $1/\delta < n'$이고 $n \le n'$인 자연수 $n'$이 있다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $2^{n'} \ge 1 + n' > 1/\delta$이므로 $1/2^{n'} < \delta$이다. $x$가 리우빌 수이므로 정의를 $n'$에 써서 $q \ge 2$이고 $0 < |x - p/q| < 1/q^{n'}$인 자연수 $q$와 정수 $p$를 얻는다. $q^{n'} \ge 2^{n'}$이므로 $|x - p/q| < \delta$이다.

$q \le N$이라 하자. [[factorial|계승]]의 (2)에 의해 $q$는 $D$를 나누므로([[divisibility|약수와 배수]]) $D = qm$인 정수 $m$이 있고 $p/q = pm/D$이다. $x \ne p/q$이므로 $pm \ne Dx$이고, $(*)$에 의해 $|x - p/q| \ge \delta$가 되어 모순이다. 따라서 $q > N$이다. $n \le n'$이고 $q \ge 1$이므로 $1/q^{n'} \le 1/q^n$이고, 이 $p$, $q$가 구하는 것이다.

**(2)의 증명.** (i)이면 (ii): 자연수 $n$에 대하여, (1)이 주는 분수는 상수 $C = 1$로 지수 $n$의 정의를 만족한다.

(ii)이면 (iii): 양의 실수 $\mu$에 대하여 $\mu < n$인 자연수 $n$이 있고(아르키메데스 성질의 (1)), $x$는 지수 $n$으로 근사되므로 지수 μ 로 근사되는 수의 (2)에 의해 지수 $\mu$로 근사된다.

(iii)이면 (i): 자연수 $n$을 잡는다. $x$는 지수 $n + 1$로 근사되므로 지수 μ 로 근사되는 수의 (2)를 $\nu = n$, $N = 2$에 쓰면 $q \ge 2$이고 $0 < |x - p/q| < 1/q^n$인 자연수 $q$와 정수 $p$가 있다.

마지막 문장은 (i)이면 (iii)이라는 것의 대우이다.

**(3)의 증명.** $x$가 리우빌 수이면 (2)에 의해 모든 자연수 $n$에 대하여 지수 $n$으로 근사된다. [[liouville-approximation-theorem|리우빌의 근사 정리]]의 (3)에 의해 $x$는 초월수이다. 대수적 수와 초월수의 (3)의 (i)에 의해 유리수는 대수적 수이므로 나머지가 따라온다.
:::

## 예시와 반례

:::example[2 의 거듭제곱의 역수로 만든 수]
$s = 2^{-1} + 2^{-2} + 2^{-6} + 2^{-24} + \cdots$처럼 지수가 $1!, 2!, 3!, 4!, \dots$로 커지는 합을 생각해 봅시다. 처음 세 항의 합은 $49/64$이고, 남은 부분은 $2^{-24}$보다 조금 큽니다. $64^3 = 2^{18}$이므로 분모 $64$인 분수의 오차가 $1/64^3$보다 작습니다. 처음 네 항까지 더하면 분모가 $2^{24}$이고 남은 부분은 $2^{-120}$ 정도여서 오차가 $1/(2^{24})^4 = 2^{-96}$보다 작습니다. 이렇게 더할수록 지수가 올라갑니다. 이런 합이 정말로 리우빌 수가 된다는 증명은 이 단원의 항목 '리우빌 상수'에서 합니다.
:::

:::example[√2 는 n = 4 에서 걸린다]
$\sqrt{2}$는 차수가 $2$인 대수적 수이므로 (3)에 의해 리우빌 수가 아닙니다. 정의에서 직접 볼 수도 있습니다. 모든 분수에서 $|\sqrt{2} - p/q| \ge 1/(4q^2)$입니다. $|p/q - \sqrt{2}| \le 1$이면 $|2q^2 - p^2| \ge 1$을 $q^2\,|\sqrt{2} + p/q| < 4q^2$으로 나누어 얻고, $|p/q - \sqrt{2}| > 1$이면 당연합니다. 그래서 $|\sqrt{2} - p/q| < 1/q^4$이려면 $q^2 < 4$, 곧 $q = 1$이어야 합니다. $q \ge 2$인 분수로는 $n = 4$의 조건을 채울 수 없습니다. $n = 3$까지는 $3/2$가 통과합니다. $|\sqrt{2} - 3/2| = 0.0857\dots$은 $1/2^3$보다 작습니다.
:::

:::counterexample[분모 1 을 허락한 정의]
$q \ge 2$를 $q \ge 1$로 바꾸면 $\sqrt{2}$도 리우빌 수가 됩니다. $q = 1$, $p = 1$이면 $0 < \sqrt{2} - 1 < 1 = 1/1^n$이 모든 $n$에서 성립하기 때문입니다. 정수가 아닌 실수 $x$는 모두 $p = \lfloor x \rfloor$로 같은 일을 겪습니다.
:::

:::counterexample[거리 0 을 허락한 정의]
$0 < |x - p/q|$를 빼면 $1/2$이 리우빌 수가 됩니다. $p/q = 1/2$에서 거리가 $0$이고 $0 < 1/2^n$이기 때문입니다. 그러면 (3)이 거짓이 됩니다.
:::

## 확인 질문

:::check[x 가 리우빌 수일 때, 정의의 n 마다 서로 다른 분수가 필요한가?]
그렇습니다. 하나의 분수 $p/q$가 정의의 부등식을 만족하는 $n$은 유한 개뿐입니다. $\delta = |x - p/q| > 0$이고 $q \ge 2$이므로 $1/q^n \le 1/2^n$은 $n$이 커지면 $\delta$보다 작아집니다. 그래서 끝없이 많은 분수가 쓰이고, (1)에 의해 그 분모도 얼마든지 크게 잡을 수 있습니다.
:::

:::check[초월수이면 리우빌 수인가?]
(3)은 그 역을 말하지 않습니다. 실제로 역은 거짓입니다. 리우빌 수가 아닌 초월수가 있다는 것은 이 단원의 마지막 항목에서 증명합니다.
:::
