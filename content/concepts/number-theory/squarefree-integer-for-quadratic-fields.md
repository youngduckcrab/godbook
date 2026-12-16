---
title: 제곱 인수가 없는 정수
title_en: Squarefree Integer
aliases: [제곱 인수 없는 정수, squarefree integer, 이차 수체의 d, "r = dq²"]
kind: definition
field: number-theory
msc: ["11A51", "11R11"]
level: undergrad
summary: 정수 d 가 0 이 아니고 2 이상인 어떤 자연수의 제곱으로도 나누어떨어지지 않으면 d 를 제곱 인수가 없는 정수라 한다. 1 이 아닌 제곱 인수가 없는 정수는 제곱수가 아니고, 4 로 나눈 나머지가 1, 2, 3 가운데 하나이다. d 가 제곱 인수가 없고 dq² 이 정수인 유리수 q 는 정수이며, 0 이 아닌 유리수는 제곱 인수가 없는 정수 d 와 양의 유리수 q 로 dq² 꼴로 정확히 한 가지로 쓰인다. 이 강의는 이차 수체를 이런 d 로 만든다.
requires: [prime-number, well-ordering-principle, even-and-odd, divisibility, greatest-common-divisor, euclids-lemma, integer-cancellation, division-theorem, congruence-modulo-n, squarefree-number, rational-and-irrational-numbers, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-numbers-field, irrationality-of-square-root-of-nonsquare]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절의 연습 [Annoying but straightforward], alg-NT/norm-trace.tex:261–272; Minkowski bound and class groups 장, The discriminant of a number field 절, alg-NT/classgrp.tex:250; alg-NT/pell.tex:167"
    checked: original
    note: "출처는 '제곱 인수가 없는 정수'를 따로 정의하지 않고 'd a squarefree positive integer'(norm-trace.tex:263), 'K = ℚ(√d) for d ≠ 1 squarefree'(classgrp.tex:250), 'Assume d is a squarefree integer'(pell.tex:167)처럼 조건으로 쓴다. norm-trace.tex:261–272 의 연습은 유리수 a, b 에 대하여 2a, a² − db² 가 정수인지를 d 를 4 로 나눈 나머지로 판정하라고 하며, 이 항목의 (3)과 (4)는 그 연습을 풀 때 쓰는 사실이다. 제곱 인수가 없는 정수의 정의, (1)–(6)의 진술과 증명은 이 사이트가 썼다."
  - ref: stein-algebraic-number-theory
    loc: "7.2절 Class Number 1, p.83"
    checked: original
    note: "출처는 실이차체를 ℚ(√d), d 는 'positive and square free' 로 적는다. 제곱 인수가 없다는 조건의 정의는 적지 않는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 틀린 출처 주장 둘(허이차라는 이름, 명제로 없다)과 거짓이던 반례 제목 하나를 고침"
updated: 2026-12-16
---

:::statement
나누어떨어짐 $a \mid b$와 $a \nmid b$는 [[divisibility|나누어떨어짐]]의 것이고, 소수는 [[prime-number|소수]]의 것이며, 자연수의 제곱 인수가 없음은 [[squarefree-number|제곱 인수가 없는 수]]의 것이다. 정수 $m$에 대하여 $m^2 = mm$이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻이고, 합동 $a \equiv b \pmod n$은 [[congruence-modulo-n|합동]]의 것이다. 유리수와 $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Z} \subseteq \mathbb{Q}$이다.

**정의.** 정수 $d$가 **제곱 인수가 없는 정수**(squarefree integer)인 것은 정확히 $d \ne 0$이고, $m \ge 2$이며 $m^2 \mid d$인 자연수 $m$이 없을 때이다.

이 강의는 **$1$이 아닌 제곱 인수가 없는 정수** $d$마다 이차 수체를 하나 만든다. 그런 $d$는 $0$도 $1$도 아니다.

다음이 성립한다.

1. (자연수의 경우와 부호)
   - (i) 정수 $d \ne 0$이 제곱 인수가 없는 정수인 것은 정확히 모든 소수 $p$에 대하여 $p^2 \nmid d$일 때이다.
   - (ii) 자연수 $d$가 제곱 인수가 없는 정수인 것은 정확히 $d$가 제곱 인수가 없는 수일 때이다.
   - (iii) 정수 $d$가 제곱 인수가 없는 정수인 것은 정확히 $-d$가 제곱 인수가 없는 정수일 때이다. 특히 $d < 0$이면 $d$가 제곱 인수가 없는 정수인 것은 정확히 자연수 $-d$가 제곱 인수가 없는 수일 때이다. $1$과 $-1$은 제곱 인수가 없는 정수이다.
2. (제곱수가 아니다) $d$가 $1$이 아닌 제곱 인수가 없는 정수이면 $d$는 제곱수가 아니다. 따라서 $d > 0$이면 $d$는 제곱수가 아닌 자연수이고 $d \ge 2$이며, $d < 0$이면 $-d$는 제곱 인수가 없는 자연수이다.
3. ($4$로 나눈 나머지) $d$가 제곱 인수가 없는 정수이면 $4 \nmid d$이다. 따라서 [[division-theorem|나눗셈 정리]]로 $d$를 $4$로 나눈 나머지 $r$은 $1$, $2$, $3$ 가운데 하나이고, $d \equiv r \pmod 4$이다.
4. (분모가 사라진다) $d$가 제곱 인수가 없는 정수이고 $q$가 유리수이며 $dq^2$이 정수이면 $q$는 정수이다.
5. (같은 제곱 류) $d$와 $e$가 제곱 인수가 없는 정수이고 $q$가 $0$이 아닌 유리수이며 $e = dq^2$이면, $d = e$이고 $q = 1$이거나 $q = -1$이다.
6. ($0$이 아닌 유리수의 꼴) $0$이 아닌 모든 유리수 $r$은 제곱 인수가 없는 정수 $d$와 양의 유리수 $q$로 $r = dq^2$으로 쓰이고, 이런 $d$와 $q$는 정확히 하나씩이다. $r$이 정수이면 $q$는 자연수이다.
:::

:::english
Divisibility $a \mid b$ and $a \nmid b$, primes, squarefree natural numbers, perfect squares, congruence $a \equiv b \pmod n$, rational numbers and $\mathbb{Q}$ are as in the respective entries; $m^2 = mm$ for an integer $m$, and $\mathbb{Z} \subseteq \mathbb{Q}$.

**Definition.** An integer $d$ is a **squarefree integer** if $d \ne 0$ and there is no natural number $m$ with $m \ge 2$ and $m^2 \mid d$.

This course constructs one quadratic field for each **squarefree integer $d$ other than $1$**. Such a $d$ is neither $0$ nor $1$.

The following hold.

1. (Natural numbers and sign)
   - (i) An integer $d \ne 0$ is squarefree exactly when $p^2 \nmid d$ for every prime $p$.
   - (ii) A natural number $d$ is a squarefree integer exactly when $d$ is a squarefree number.
   - (iii) An integer $d$ is squarefree exactly when $-d$ is squarefree. In particular, if $d < 0$, then $d$ is squarefree exactly when the natural number $-d$ is a squarefree number. Both $1$ and $-1$ are squarefree integers.
2. (Not a perfect square) If $d$ is a squarefree integer other than $1$, then $d$ is not a perfect square. Hence if $d > 0$, then $d$ is a natural number that is not a perfect square and $d \ge 2$; if $d < 0$, then $-d$ is a squarefree natural number.
3. (Remainder modulo $4$) If $d$ is a squarefree integer, then $4 \nmid d$. Hence the remainder $r$ of $d$ upon division by $4$ is one of $1$, $2$, $3$, and $d \equiv r \pmod 4$.
4. (Denominators disappear) If $d$ is a squarefree integer, $q$ is a rational number and $dq^2$ is an integer, then $q$ is an integer.
5. (Same square class) If $d$ and $e$ are squarefree integers, $q$ is a nonzero rational number and $e = dq^2$, then $d = e$ and $q = 1$ or $q = -1$.
6. (Form of nonzero rationals) Every nonzero rational number $r$ can be written as $r = dq^2$ with a squarefree integer $d$ and a positive rational number $q$, and such $d$ and $q$ are unique. If $r$ is an integer, then $q$ is a natural number.
:::

## 직관

정수 $d$에서 소수의 제곱을 더는 떼어 낼 수 없을 때 $d$를 제곱 인수가 없다고 합니다. 사진의 해상도를 줄이듯 $d = 12 = 3 \cdot 2^2$에서 제곱 $2^2$을 덜어 내면 $3$이 남고, 이차 수체에서는 $\sqrt{12} = 2\sqrt{3}$이라서 $\sqrt{12}$를 붙이나 $\sqrt{3}$을 붙이나 같은 체가 됩니다. 이 비유에서 "덜어 낸 부분"이 (6)의 $q$이고 "남은 부분"이 $d$입니다.

그래서 이차 수체를 만들 때는 처음부터 제곱 인수가 없는 $d$만 씁니다. 그러면 (5)가 뒤에서 "서로 다른 $d$는 서로 다른 체를 준다"를 보이는 바탕이 되고, (4)에 의해 정수환을 구할 때 분모를 다루기 쉬워집니다. 음수 $d$도 허락하는데, 부호는 제곱으로 덜어 낼 수 없으므로 $d$와 $-d$는 서로 다른 수로 남습니다.

## 증명

:::idea
분모나 제곱 인수에 소수 $p$가 있다고 하면 $p^2$이 $d$를 나누게 되어 가정에 어긋난다. 이 논법 하나를 (4), (5)에 쓰고, (6)은 [[squarefree-number|제곱 인수가 없는 수]]의 (2)로 제곱 부분을 떼어 낸다.
:::

:::hint
$q = a/b$를 기약분수 꼴로 쓰면 $dq^2 = n$은 $nb^2 = da^2$이 된다. $b$의 소인수 $p$는 $a$를 나누지 않는다.
:::

:::hint
소수 $p$가 $a$를 나누지 않고 $p^2 \mid da^2$이면 [[euclids-lemma|유클리드 보조정리]]를 두 번 써서 $p^2 \mid d$를 얻는다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z4)는 [[prime-number|소수]]의 진술에서, 정수의 대소에 관한 성질은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 유리수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로, 부호는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]로 한다. $1$은 소수가 아니므로 소수 $p$는 $p \ge 2$이다(소수의 진술). $0$이 아닌 정수 $m$에 대하여 $m$과 $-m$ 가운데 하나는 자연수이고 그것을 $k$라 하면 $k^2 = m^2$이다($(-m)(-m) = mm$).

**보조 사실 (가).** $p$가 소수이고 $a$, $d$가 정수이며 $p \nmid a$이고 $p^2 \mid da^2$이면 $p^2 \mid d$이다. 증명: $da^2 = p^2 c$인 정수 $c$가 있다. $p \mid d \cdot a \cdot a$이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p \mid d$ 또는 $p \mid a$이고, $p \nmid a$이므로 $p \mid d$이다. $d = pd_1$로 쓰면 $p d_1 a^2 = p^2 c = p(pc)$이고 $p \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $d_1 a^2 = pc$이다. 다시 유클리드 보조정리의 (2)와 $p \nmid a$에 의해 $p \mid d_1$이고, $d_1 = pd_2$로 쓰면 $d = p^2 d_2$이므로 $p^2 \mid d$이다.

**보조 사실 (나).** $a$, $b$가 정수이고 $b \ge 1$이며 $\gcd(a, b) = 1$이고 소수 $p$가 $p \mid b$이면 $p \nmid a$이다. 증명: $p \mid a$라면 $p$는 $a$와 $b$의 공약수이므로 [[greatest-common-divisor|최대공약수]]의 정의에 의해 $p \le \gcd(a, b) = 1$인데, $p \ge 2$에 어긋난다.

**(1)** (i) 정수 $d \ne 0$에 대하여, $m \ge 2$이고 $m^2 \mid d$인 자연수 $m$이 있다고 하자. [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $m$은 소인수 $p$를 갖고, $m = pk$로 쓰면 $m^2 = p^2 k^2$이다. $d = m^2 c$이면 $d = p^2(k^2 c)$이므로 $p^2 \mid d$이다. 거꾸로 어떤 소수 $p$에 대하여 $p^2 \mid d$이면 $m = p$가 $m \ge 2$이고 $m^2 \mid d$인 자연수이다. 따라서 그런 $m$이 없는 것은 정확히 모든 소수 $p$에서 $p^2 \nmid d$일 때이다.

(ii) 자연수 $d$는 $0$이 아니므로, 정의의 조건은 [[squarefree-number|제곱 인수가 없는 수]]의 정의의 조건과 글자 그대로 같다.

(iii) $d \ne 0$인 것은 정확히 $-d \ne 0$일 때이다. 정수 $m$에 대하여 $d = m^2 c$이면 $-d = m^2(-c)$이고, $-d = m^2 c$이면 $d = m^2(-c)$이므로 $m^2 \mid d$인 것은 정확히 $m^2 \mid -d$일 때이다. 따라서 두 조건은 같다. $d < 0$이면 $-d$는 자연수이므로 (ii)에 의해 둘째 문장이 따른다. 제곱 인수가 없는 수의 (1)의 (ii)에 의해 $1$은 제곱 인수가 없는 수이므로, (ii)와 (iii)에 의해 $1$과 $-1$은 제곱 인수가 없는 정수이다.

**(2)** $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $d = m^2$인 정수 $m$이 있다고 하자. $d \ne 0$이므로 $m \ne 0$이고, $k \in \{m, -m\}$인 자연수 $k$로 $d = k^2$이다. $k = 1$이면 $d = 1$이어서 가정에 어긋난다. $k \ge 2$이면 $d = k^2 \cdot 1$에서 $k^2 \mid d$이어서 $d$가 제곱 인수가 없다는 것에 어긋난다. 자연수 $k$는 $k = 1$이거나 $k \ge 2$이므로(Z1) 어느 경우나 모순이고, $d$는 제곱수가 아니다. $d > 0$이면 $d$는 제곱수가 아닌 자연수이고, $d \ne 1$이므로 (Z1)에 의해 $d \ge 2$이다. $d < 0$이면 (1)의 (iii)에 의해 $-d$는 제곱 인수가 없는 자연수이다.

**(3)** $4 \mid d$라면 $m = 2$가 $m \ge 2$이고 $m^2 = 4 \mid d$인 자연수여서 정의에 어긋난다. 따라서 $4 \nmid d$이다. [[division-theorem|나눗셈 정리]]에 의해 $d = 4t + r$이고 $0 \le r < 4$인 정수 $t$, $r$이 있고, (Z1)에 의해 $r$은 $0$, $1$, $2$, $3$ 가운데 하나이다. $r = 0$이면 $d = 4t$이어서 $4 \mid d$가 되므로 $r \ne 0$이다. 또 $d - r = 4t$이므로 $4 \mid (d - r)$이고, [[congruence-modulo-n|합동]]의 정의에 의해 $d \equiv r \pmod 4$이다.

**(4)** [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $q = a/b$이고 $b \ge 1$이며 $\gcd(a, b) = 1$인 정수 $a$, $b$가 있다. $n = dq^2$으로 두면 $n$은 정수이고, $qb = a$이므로
$$
nb^2 = d(qb)^2 = da^2
$$
이다. $b \ge 2$라고 하자. 제곱 인수가 없는 수의 (1)의 (iii)에 의해 $b$는 소인수 $p$를 갖고, $b = pb_1$로 쓰면 $da^2 = p^2(nb_1^2)$이므로 $p^2 \mid da^2$이다. 보조 사실 (나)에 의해 $p \nmid a$이므로 보조 사실 (가)에 의해 $p^2 \mid d$이고, 이것은 (1)의 (i)에 의해 $d$가 제곱 인수가 없다는 것에 어긋난다. 따라서 $b \ge 2$가 아니고, $b \ge 1$이므로 (Z1)에 의해 $b = 1$이다. 그러므로 $q = a$는 정수이다.

**(5)** 유리수체의 (2)의 (ii)에 의해 $q = a/b$이고 $b \ge 1$이며 $\gcd(a, b) = 1$인 정수 $a$, $b$가 있고, $q \ne 0$이므로 $a \ne 0$이다. $e = dq^2$의 양변에 $b^2$을 곱하면 $eb^2 = da^2$이다. $b \ge 2$라면 $b$의 소인수 $p$에 대하여 $p^2 \mid eb^2 = da^2$이고, 보조 사실 (나)에 의해 $p \nmid a$이므로 보조 사실 (가)에 의해 $p^2 \mid d$이어서 (1)의 (i)에 어긋난다. 따라서 $b = 1$이고 $q = a$는 정수이며 $e = da^2$이다. $k \in \{a, -a\}$인 자연수 $k$로 $e = dk^2$이다. $k \ge 2$라면 $k^2 \mid e$이어서 $e$가 제곱 인수가 없다는 것에 어긋나므로 $k = 1$이다. 따라서 $a^2 = 1$이고 $e = d$이며, $a = k$이거나 $a = -k$이므로 $q = 1$이거나 $q = -1$이다.

**(6)** *있다.* 유리수체의 (2)의 (ii)에 의해 $r = a/b$이고 $b \ge 1$인 정수 $a$, $b$가 있고, $r \ne 0$이므로 $a \ne 0$이며 정수 곱셈의 소거 법칙의 (1)에 의해 $ab \ne 0$이다. $ab > 0$이면 $\varepsilon = 1$, $ab < 0$이면 $\varepsilon = -1$로 두면 $n = \varepsilon ab$는 자연수이고 $ab = \varepsilon n$이다. 제곱 인수가 없는 수의 (2)에 의해 $n = a(n)\,b(n)^2$이고 $a(n)$은 제곱 인수가 없는 수, $b(n)$은 자연수이다. $d = \varepsilon a(n)$으로 두면 (1)의 (ii), (iii)에 의해 $d$는 제곱 인수가 없는 정수이다. $q = b(n)/b$로 두면 $b(n) \ge 1$, $b \ge 1$이므로 $q$는 양의 유리수이고
$$
dq^2 = \frac{\varepsilon a(n)\, b(n)^2}{b^2} = \frac{ab}{b^2} = \frac{a}{b} = r
$$
이다.

*하나뿐이다.* $r = dq^2 = es^2$이고 $d$, $e$가 제곱 인수가 없는 정수, $q$, $s$가 양의 유리수라 하자. $s \ne 0$이므로 $e = d(q/s)^2$이고 $q/s$는 $0$이 아닌 유리수이다. (5)에 의해 $d = e$이고 $q/s$는 $1$이거나 $-1$이다. $q$와 $s$가 양수이므로 $q/s > 0$이고, 따라서 $q/s = 1$, 곧 $q = s$이다.

*정수일 때.* $r$이 정수이면 $dq^2 = r$이 정수이므로 (4)에 의해 $q$는 정수이고, $q > 0$이므로 자연수이다. $\blacksquare$
:::

## 예시와 반례

:::example[−12 에서 12 까지]
$-12$부터 $12$까지의 정수 가운데 제곱 인수가 없는 것은
$$
\begin{aligned}
&-11, -10, -7, -6, -5, -3, -2, -1, \\
&1, 2, 3, 5, 6, 7, 10, 11
\end{aligned}
$$
입니다. $0$은 정의에서 빠지고, $\pm 4, \pm 8, \pm 12$는 $2^2$으로, $\pm 9$는 $3^2$으로 나누어떨어집니다. 남은 것을 $4$로 나눈 나머지를 보면, 예컨대 $-1 = 4 \cdot (-1) + 3$이므로 $-1 \equiv 3 \pmod 4$이고, $-3 = 4 \cdot (-1) + 1$이므로 $-3 \equiv 1 \pmod 4$입니다. 나머지가 $0$인 것은 하나도 없습니다.
:::

:::example[−18/5 를 dq² 꼴로]
$r = -18/5$이면 $(-18) \cdot 5 = -90$이고 $90 = 10 \cdot 3^2$입니다. 그래서
$$
-\frac{18}{5} = -\frac{90}{25} = (-10) \cdot \left(\frac{3}{5}\right)^2
$$
이고, (6)의 $d$와 $q$는 $d = -10$, $q = 3/5$입니다.
:::

:::counterexample[제곱 인수가 있으면 분모가 남는다]
(4)에서 제곱 인수가 없다는 가정을 빼면 결론이 깨집니다. $d = 8$, $q = 1/2$이면 $dq^2 = 2$는 정수이지만 $q$는 정수가 아닙니다. 또 $8 \cdot (1/2)^2 = 2 \cdot 1^2$이므로, (5)와 (6)의 하나뿐이라는 것도 제곱 인수를 허락하면 깨집니다.
:::

## 확인 질문

:::check[$-75$를 $dq^2$ 꼴(제곱 인수가 없는 정수 $d$, 양의 유리수 $q$)로 쓰면?]
$75 = 3 \cdot 5^2$이므로 $-75 = (-3) \cdot 5^2$입니다. $d = -3$, $q = 5$이고, $-3$은 제곱 인수가 없습니다.
:::

:::check[$d = -6$을 $4$로 나눈 나머지는?]
$-6 = 4 \cdot (-2) + 2$이고 $0 \le 2 < 4$이므로 나머지는 $2$입니다. $-6 = 4 \cdot (-1) + (-2)$로 쓰면 $-2$는 나머지의 조건 $0 \le r < 4$를 만족하지 않습니다.
:::
