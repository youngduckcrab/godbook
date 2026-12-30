---
title: 기약 다항식에서의 차수와 로그 미분
title_en: Order at an Irreducible Polynomial and Logarithmic Derivatives
aliases: [유리함수의 차수, 기약 다항식에서의 차수, 극이 없다, order at a prime of the polynomial ring, poles of a rational function]
kind: theorem
field: field-theory
msc: ["12H05", "12J10"]
level: undergrad
summary: 유리함수가 기약 다항식 p 를 몇 번 인수로 갖는지를 정수로 나타낸 것이 p 에서의 차수이다. p 가 자기 미분을 나누지 않으면 미분은 0 이 아닌 차수를 정확히 1 낮추고, 로그 미분은 p 의 로그 미분에 차수를 곱한 것과 p 에서 극이 없는 것의 합이다.
requires: [field, derivations-on-a-rational-function-field, partial-fractions-over-a-field, derivation-of-a-ring, differential-constants, discrete-valuation-ring, degree-of-a-polynomial, irreducible-polynomial, irreducible-polynomial-and-maximal-ideal, factorization-into-irreducible-polynomials, coprime-polynomials-and-bezout, squarefree-polynomial-test, separable-polynomial, multiple-roots-and-derivative, splitting-field, formal-derivative, characteristic-of-a-ring, subring, product-over-a-finite-set-in-a-commutative-ring]
proof: full
sources:
  - ref: chen-kauers-koutschan-creative-telescoping
    loc: "1.2절 Rational Integration: Ostrogradsky–Hermite reduction, Lemma 1 의 증명, p. 10"
    checked: original
    note: "출처는 분모의 근에서 미분한 유리함수의 분모에 근의 거듭제곱이 하나 더 나온다는 것을 계산한다. 이 항목은 근 대신 기약 다항식에서 같은 계산을 하고, 변수의 미분이 1 이라는 가정 대신 p 가 자기 미분을 나누지 않는다는 가정을 둔다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "2절, Proposition 2.5, p. 6"
    checked: original
    note: "출처는 상수체를 늘리지 않고 초월 원소 t 를 붙인 미분체에서, 로그 미분의 일차결합과 v′ 의 합이 t 의 다항식일 때 v 와 로그 안의 원소가 어떤 꼴인지를 진술하고 증명은 Rosenlicht 의 논문(Ros68)을 인용한다. 이 항목의 (3)과 (4)는 그런 합의 극을 기약 다항식마다 따질 때 쓰는 식이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 p∤p' 의 가정이 빠졌던 직관을 고치고 유일성 증명의 끝 경우를 보충했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$K$가 [[field|체]]이고 $K(t)$가 $K$ 위의 $t$의 [[derivations-on-a-rational-function-field|유리함수체]]라 하자. $K[t]$의 원소의 차수, 모닉, 기약, 나누어떨어짐, 서로소, 제곱 인수가 없다는 것, $K(t)$의 원소의 분모와 분자는 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 것이다. $p$는 $K[t]$의 모닉 기약인 원소이다.

**$p$에서의 차수.** $f \in K(t)$, $f \ne 0$이면 $f = p^n\dfrac{u}{v}$이고 $p \nmid u$, $p \nmid v$인 $u, v \in K[t]$가 있는 정수 $n$이 정확히 하나 있다. 이 $n$을 $f$의 $p$에서의 **차수**(order at $p$)라 하고 $\operatorname{ord}_p(f)$로 쓴다. $\operatorname{ord}_p(0)$은 정하지 않는다. $f = 0$이거나 $\operatorname{ord}_p(f) \ge 0$일 때 $f$는 **$p$에서 극이 없다**고 하고, 그렇지 않으면 **$p$에서 극이 있다**고 한다. $p = t - \alpha$, $\alpha \in K$이면 $\operatorname{ord}_{t - \alpha}$를 $\operatorname{ord}_\alpha$로 줄여 쓰고 $\alpha$에서의 차수라 한다. 다항식의 차수 $\deg$와 다른 수이고, 정수론에서 법 $p$에 대한 위수를 나타내는 $\operatorname{ord}_p$와 글자는 같지만 여기서 $p$는 다항식이다.

다음이 성립한다. $f, g \in K(t)$이다.

1. (차수의 계산)
   - (i) $f, g \ne 0$이면 $\operatorname{ord}_p(fg) = \operatorname{ord}_p(f) + \operatorname{ord}_p(g)$이고 $\operatorname{ord}_p(f^{-1}) = -\operatorname{ord}_p(f)$이다.
   - (ii) $f, g, f + g \ne 0$이면 $\operatorname{ord}_p(f + g)$는 $\operatorname{ord}_p(f)$와 $\operatorname{ord}_p(g)$ 가운데 작은 쪽 이상이다. $f, g \ne 0$이고 $\operatorname{ord}_p(f) \ne \operatorname{ord}_p(g)$이면 $f + g \ne 0$이고 $\operatorname{ord}_p(f + g)$는 둘 가운데 작은 쪽이다.
   - (iii) $\operatorname{ord}_p$는 $K(t)$의 [[discrete-valuation-ring|이산 값매김]]이고, $p$에서 극이 없는 원소 전체는 $K[t]$를 포함하는 $K(t)$의 부분환이다.
   - (iv) $a \in K[t]$, $a \ne 0$이면 $\operatorname{ord}_p(a)$는 $p^n \mid a$인 정수 $n \ge 0$ 가운데 가장 큰 것이다. 따라서 $\operatorname{ord}_p(a) \ge 1$인 것은 정확히 $p \mid a$일 때이다. $c \in K$, $c \ne 0$이면 $\operatorname{ord}_p(c) = 0$이다.
2. (인수분해) $f \ne 0$이고 $S$가 $\operatorname{ord}_q(f) \ne 0$인 모닉 기약 $q$ 전체의 집합이라 하자. $S$는 유한집합이고
   $$
   f = c \prod_{q \in S} q^{\operatorname{ord}_q(f)}
   $$
   인 $c \in K$, $c \ne 0$이 정확히 하나 있다.
   - (i) $f$의 분모는 $\operatorname{ord}_q(f) < 0$인 $q \in S$에 걸친 $q^{-\operatorname{ord}_q(f)}$의 곱이다. $f \in K[t]$인 것은 정확히 $f$가 모든 모닉 기약 $q$에서 극이 없을 때이다.
   - (ii) $f \in K$인 것은 정확히 모든 모닉 기약 $q$에서 $\operatorname{ord}_q(f) = 0$일 때이다.
   - (iii) $f$가 $p$가 아닌 모든 모닉 기약 $q$에서 극이 없는 것은 정확히 $f = ap^{-m}$인 $a \in K[t]$와 정수 $m \ge 0$이 있을 때이다. $p$가 아닌 모든 모닉 기약 $q$에서 $\operatorname{ord}_q(f) = 0$인 것은 정확히 $f = cp^m$인 $c \in K$, $c \ne 0$과 정수 $m$이 있을 때이다.

(3)–(5)에서 $K$는 [[derivation-of-a-ring|미분체]]이고, $K(t)$는 $K$의 미분을 늘이는 미분을 가지며 $t' \in K[t]$라 하자. 그러면 $K[t]$는 미분 부분환이고 $p' \in K[t]$이다. $p'$은 원소 $p$의 미분이고, $p = h(t)$, $h \in K[X]$일 때 $p' = h^{\delta}(t) + h'(t)\,t'$이다.

3. (미분과 차수) $f \ne 0$이고 $n = \operatorname{ord}_p(f)$라 하자.
   - (i) $f' = 0$이거나 $\operatorname{ord}_p(f') \ge n - 1$이다. $f$가 $p$에서 극이 없으면 $f'$도 $p$에서 극이 없다.
   - (ii) $p \nmid p'$이고 $K$의 [[characteristic-of-a-ring|표수]]가 $0$이며 $n \ne 0$이면 $f' \ne 0$이고 $\operatorname{ord}_p(f') = n - 1$이다. 특히 $n < 0$이면 $\operatorname{ord}_p(f') \le -2$이다.
   - (iii) $p \mid p'$이면 $f' = 0$이거나 $\operatorname{ord}_p(f') \ge n$이다.
4. (로그 미분) $r \ge 0$이고 $c_1, \dots, c_r \in K$이며 $u_1, \dots, u_r \in K(t)$가 모두 $0$이 아니면
   $$
   \begin{aligned}
   &\sum_{i=1}^{r} c_i\frac{u_i'}{u_i} \\
   &\quad = \Bigl(\sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i\Bigr)\frac{p'}{p} + h
   \end{aligned}
   $$
   이고 $p$에서 극이 없는 $h \in K(t)$가 있다. 따라서 왼쪽은 $0$이거나 $p$에서의 차수가 $-1$ 이상이다. $p \nmid p'$이면 $\operatorname{ord}_p\bigl(\frac{p'}{p}\bigr) = -1$이므로, 왼쪽이 $p$에서 극이 없는 것은 정확히 $\sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i = 0$일 때이다. $p \mid p'$이면 왼쪽은 언제나 $p$에서 극이 없다.
5. ($p \nmid p'$인 경우)
   - (i) $t' \in K$이면 $p' = 0$이거나 $\deg p' < \deg p$이다. 따라서 이때 $p \mid p'$인 것은 정확히 $p' = 0$일 때이다.
   - (ii) $K$의 표수가 $0$이고 $K$의 원소가 모두 [[differential-constants|상수]]이며 $t' = 1$이면, $a = h(t) \in K[t]$에서 $a' = h'(t)$이고($h'$은 [[formal-derivative|형식적 도함수]]이다), 모든 모닉 기약 $p$에서 $p \nmid p'$이다.
   - (iii) (ii)의 가정에서 $a \in K[t]$, $a \ne 0$이라 하자. $a$가 제곱 인수가 없는 것은 정확히 $a$와 $a'$이 서로소일 때이다. 이때 $K$가 체 $E$의 부분체이고 $a = h(t)$의 $h$가 $E$에서 [[splitting-field|분해되면]], $h$의 $E$에서의 일차식 분해 $h = c(X - \alpha_1) \cdots (X - \alpha_m)$에서 $\alpha_1, \dots, \alpha_m$은 서로 다르다.
:::

:::english
Let $K$ be a field and $K(t)$ a field of rational functions in $t$ over $K$. Degrees, monic and irreducible elements, divisibility, coprimality and squarefreeness in $K[t]$, and numerators and denominators in $K(t)$, are those of the item on partial fractions over a field. Let $p$ be a monic irreducible element of $K[t]$.

**Order at $p$.** For $f \in K(t)$, $f \ne 0$, there is exactly one integer $n$ such that $f = p^n\dfrac{u}{v}$ for some $u, v \in K[t]$ with $p \nmid u$ and $p \nmid v$. This $n$ is the **order of $f$ at $p$**, written $\operatorname{ord}_p(f)$. We do not define $\operatorname{ord}_p(0)$. If $f = 0$ or $\operatorname{ord}_p(f) \ge 0$, we say that $f$ **has no pole at $p$**; otherwise $f$ **has a pole at $p$**. If $p = t - \alpha$ with $\alpha \in K$, we abbreviate $\operatorname{ord}_{t - \alpha}$ to $\operatorname{ord}_\alpha$ and speak of the order at $\alpha$. This number is different from the degree $\deg$ of a polynomial. The notation is the same as for the multiplicative order modulo $p$ in number theory, but here $p$ is a polynomial.

The following hold for $f, g \in K(t)$.

1. (Computing orders)
   - (i) If $f, g \ne 0$, then $\operatorname{ord}_p(fg) = \operatorname{ord}_p(f) + \operatorname{ord}_p(g)$ and $\operatorname{ord}_p(f^{-1}) = -\operatorname{ord}_p(f)$.
   - (ii) If $f, g, f + g \ne 0$, then $\operatorname{ord}_p(f + g)$ is at least the smaller of $\operatorname{ord}_p(f)$ and $\operatorname{ord}_p(g)$. If $f, g \ne 0$ and $\operatorname{ord}_p(f) \ne \operatorname{ord}_p(g)$, then $f + g \ne 0$ and $\operatorname{ord}_p(f + g)$ is the smaller of the two.
   - (iii) $\operatorname{ord}_p$ is a discrete valuation of $K(t)$, and the elements without a pole at $p$ form a subring of $K(t)$ containing $K[t]$.
   - (iv) If $a \in K[t]$, $a \ne 0$, then $\operatorname{ord}_p(a)$ is the largest integer $n \ge 0$ with $p^n \mid a$. Hence $\operatorname{ord}_p(a) \ge 1$ exactly when $p \mid a$. If $c \in K$, $c \ne 0$, then $\operatorname{ord}_p(c) = 0$.
2. (Factorization) Let $f \ne 0$ and let $S$ be the set of all monic irreducible $q$ with $\operatorname{ord}_q(f) \ne 0$. Then $S$ is finite and there is exactly one $c \in K$, $c \ne 0$, with
   $$
   f = c \prod_{q \in S} q^{\operatorname{ord}_q(f)}.
   $$
   - (i) The denominator of $f$ is the product of $q^{-\operatorname{ord}_q(f)}$ over the $q \in S$ with $\operatorname{ord}_q(f) < 0$. We have $f \in K[t]$ exactly when $f$ has no pole at any monic irreducible $q$.
   - (ii) $f \in K$ exactly when $\operatorname{ord}_q(f) = 0$ for every monic irreducible $q$.
   - (iii) $f$ has no pole at any monic irreducible $q$ other than $p$ exactly when $f = ap^{-m}$ for some $a \in K[t]$ and some integer $m \ge 0$. We have $\operatorname{ord}_q(f) = 0$ for every monic irreducible $q$ other than $p$ exactly when $f = cp^m$ for some $c \in K$, $c \ne 0$, and some integer $m$.

In (3)–(5) let $K$ be a differential field, let $K(t)$ have a derivation extending that of $K$, and let $t' \in K[t]$. Then $K[t]$ is a differential subring and $p' \in K[t]$. Here $p'$ is the derivative of the element $p$; if $p = h(t)$ with $h \in K[X]$, then $p' = h^{\delta}(t) + h'(t)\,t'$.

3. (Derivatives and order) Let $f \ne 0$ and $n = \operatorname{ord}_p(f)$.
   - (i) $f' = 0$ or $\operatorname{ord}_p(f') \ge n - 1$. If $f$ has no pole at $p$, then neither has $f'$.
   - (ii) If $p \nmid p'$, $K$ has characteristic $0$ and $n \ne 0$, then $f' \ne 0$ and $\operatorname{ord}_p(f') = n - 1$. In particular $\operatorname{ord}_p(f') \le -2$ if $n < 0$.
   - (iii) If $p \mid p'$, then $f' = 0$ or $\operatorname{ord}_p(f') \ge n$.
4. (Logarithmic derivatives) If $r \ge 0$, $c_1, \dots, c_r \in K$, and $u_1, \dots, u_r \in K(t)$ are all nonzero, then
   $$
   \begin{aligned}
   &\sum_{i=1}^{r} c_i\frac{u_i'}{u_i} \\
   &\quad = \Bigl(\sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i\Bigr)\frac{p'}{p} + h
   \end{aligned}
   $$
   for some $h \in K(t)$ without a pole at $p$. Hence the left-hand side is $0$ or has order at least $-1$ at $p$. If $p \nmid p'$, then $\operatorname{ord}_p\bigl(\frac{p'}{p}\bigr) = -1$, so the left-hand side has no pole at $p$ exactly when $\sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i = 0$. If $p \mid p'$, the left-hand side never has a pole at $p$.
5. (When $p \nmid p'$)
   - (i) If $t' \in K$, then $p' = 0$ or $\deg p' < \deg p$. Hence in this case $p \mid p'$ exactly when $p' = 0$.
   - (ii) If $K$ has characteristic $0$, all elements of $K$ are constants and $t' = 1$, then $a' = h'(t)$ for $a = h(t) \in K[t]$, where $h'$ is the formal derivative, and $p \nmid p'$ for every monic irreducible $p$.
   - (iii) Under the assumptions of (ii), let $a \in K[t]$, $a \ne 0$. Then $a$ is squarefree exactly when $a$ and $a'$ are coprime. In that case, if $K$ is a subfield of a field $E$ and the $h$ with $a = h(t)$ splits in $E$, then $\alpha_1, \dots, \alpha_m$ are distinct in the factorization $h = c(X - \alpha_1) \cdots (X - \alpha_m)$ in $E[X]$.
:::

## 직관

정수가 소수 $5$로 몇 번 나누어떨어지는지 세듯이, 유리함수가 기약 다항식 $p$를 인수로 몇 번 갖는지 셉니다. 분자에 있으면 양수로, 분모에 있으면 음수로 셉니다. 곱하면 더해지고, 더하면 작은 쪽보다 작아지지 않습니다.

미분은 이 수를 어떻게 바꿀까요? $f = p^nu$를 미분하면 $f' = np^{n-1}p'u + p^nu'$입니다. $n \ne 0$이고 $p$가 $p'$을 나누지 않으면 첫째 항에 $p$가 정확히 $n - 1$번 들어 있습니다. 표수가 $0$이면 $n$은 체에서도 $0$이 아니므로, 이때 극은 미분하면 더 깊어집니다. $\frac{1}{p}$은 미분하면 분모가 $p^2$이 됩니다. 그래서 **표수가 $0$이고 $p \nmid p'$이면, 분모에 $p$가 한 번만 있는 유리함수는 유리함수의 미분이 될 수 없습니다.**

분모에 $p$가 한 번만 나오는 것은 로그 미분입니다. $\frac{u'}{u}$에서 $\frac{p'}{p}$의 계수는 $u$에 $p$가 들어 있는 횟수입니다. 로그 미분은 인수의 횟수를 읽어 내는 도구인 셈입니다.

$p \nmid p'$이라는 조건은 $t' = 1$이고 $K$의 원소가 상수이며 표수가 $0$이면 언제나 성립합니다. 미분하면 차수가 내려가기 때문입니다. $t$가 지수함수처럼 $t' = t$를 만족하면 $p = t$에서 이 조건이 깨집니다. $\frac{1}{t}$을 미분하면 $-\frac{1}{t}$이고 극이 깊어지지 않습니다.

## 증명

:::idea
$f = p^n\frac{u}{v}$의 로그 미분은 $n\frac{p'}{p} + \frac{u'}{u} - \frac{v'}{v}$이고, $u$와 $v$는 $p$로 나누어떨어지지 않으므로 뒤의 두 항은 $p$에서 극이 없다. 나머지는 모두 이 식에서 나온다.
:::

:::hint
$p \nmid u$이면 $\frac{u'}{u}$의 분모에는 $p$가 없습니다.
:::

:::hint
$f' = f \cdot \frac{f'}{f}$입니다. $n\frac{p'}{p}f$와 나머지 항의 차수를 비교하세요.
:::

:::proof
$p$가 기약이므로, $p \nmid a$이고 $p \nmid b$인 $a, b \in K[t]$에서 $p \nmid ab$이다([[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (5)). 이것을 (소)라 부른다.

**차수의 정의.** $a \in K[t]$, $a \ne 0$이고 $p^i \mid a$이면 $i \le i\deg p \le \deg a$이므로 그런 $i \ge 0$ 가운데 가장 큰 것이 있고, 그때 $a = p^iu$, $p \nmid u$이다. $f = \frac{a}{b}$이고 $a = p^iu$, $b = p^jv$이면 $f = p^{i-j}\frac{u}{v}$이다. $p^n\frac{u}{v} = p^{n_1}\frac{u_1}{v_1}$이고 $p$가 $u, v, u_1, v_1$을 나누지 않으며 $n \ge n_1$이라 하자. $p^{n - n_1}uv_1 = u_1v$이고 (소)에 의해 오른쪽은 $p$로 나누어떨어지지 않으므로 $n = n_1$이다.

**1.** $f = p^n\frac{u}{v}$, $g = p^{l}\frac{u_1}{v_1}$이 정의의 꼴이라 하자.

(i) $fg = p^{n+l}\frac{uu_1}{vv_1}$이고 (소)에 의해 이것도 정의의 꼴이다. $f^{-1} = p^{-n}\frac{v}{u}$이다.

(ii) $n \le l$이라 해도 된다. $w = uv_1 + p^{l-n}u_1v \in K[t]$로 두면 $f + g = p^n\frac{w}{vv_1}$이다. $f + g \ne 0$이면 $w \ne 0$이고, $w = p^iw_1$, $p \nmid w_1$, $i \ge 0$으로 쓰면 $\operatorname{ord}_p(f + g) = n + i \ge n$이다. $n < l$이면 $p \nmid uv_1$이므로 $p \nmid w$이고, 따라서 $w \ne 0$이며 $i = 0$이다.

(iv) $a = p^iu$, $p \nmid u$이면 $a = p^i\frac{u}{1}$이 정의의 꼴이다. $c \in K$, $c \ne 0$이면 $\deg p \ge 1$이므로 $p \nmid c$이다.

(iii) (i)과 $\operatorname{ord}_p(p) = 1$에 의해 $\operatorname{ord}_p$는 곱셈군에서 $\mathbb{Z}$로 가는 전사인 준동형이고, (ii)에 의해 이산 값매김이다. 극이 없는 원소들의 합과 곱은 (i)과 (ii)에 의해 극이 없다. $-1$과 $K[t]$의 원소는 (iv)에 의해 극이 없으므로 부분환이다.

**2.** $f = \frac{A}{B}$이고 $A$가 분자, $B$가 분모라 하자. [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 (2)의 (i)에 의해 $A$와 $B$는 각각 $K$의 $0$이 아닌 원소와 서로 다른 모닉 기약 다항식의 거듭제곱들의 곱이고, 모닉 기약 $q$의 지수는 (iv)에 의해 $\operatorname{ord}_q(A)$, $\operatorname{ord}_q(B)$이다. $\operatorname{ord}_q(f) = \operatorname{ord}_q(A) - \operatorname{ord}_q(B)$이므로 $S$는 유한집합이고 식이 성립한다. $c$는 $f$와 그 곱의 몫이므로 하나뿐이다.

(i) $A$와 $B$는 서로소이므로 $\operatorname{ord}_q(A)$와 $\operatorname{ord}_q(B)$ 가운데 적어도 하나는 $0$이다. 따라서 $\operatorname{ord}_q(B) \ge 1$인 것은 정확히 $\operatorname{ord}_q(f) < 0$일 때이고, 그때 $\operatorname{ord}_q(B) = -\operatorname{ord}_q(f)$이다. $B$가 모닉이므로 첫 주장을 얻는다. 어디서도 극이 없으면 $B = 1$이고 $f \in K[t]$이다. 역은 (1)의 (iii)이다. (ii) 모든 차수가 $0$이면 $S = \emptyset$이고 $f = c$이다. 역은 (1)의 (iv)이다.

(iii) 첫 주장에서, $f$가 $p$ 밖에서 극이 없고 $m \ge 0$이 $m \ge -\operatorname{ord}_p(f)$인 정수이면 $fp^m$은 어디서도 극이 없으므로 (i)에 의해 $K[t]$에 속한다. 둘째에서 $m = \operatorname{ord}_p(f)$로 두면 $fp^{-m}$의 차수는 모두 $0$이므로 (ii)에 의해 $K$에 속한다. 서로 다른 모닉 기약 $p$, $q$에서 $\operatorname{ord}_q(p) = 0$이므로([[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)) 두 역도 성립한다.

**(3)–(5)의 앞부분.** $t' \in K[t]$이므로 $K[t]$는 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (4)에 의해 미분 부분환이고, $p'$의 식도 그 항목의 것이다.

**4.** $u = p^n\frac{a}{b}$가 정의의 꼴이면 [[derivation-of-a-ring|환의 미분]]의 (3)에 의해
$$
\frac{u'}{u} = n \cdot \frac{p'}{p} + \frac{a'}{a} - \frac{b'}{b}
$$
이다. $a', b' \in K[t]$이고 $\operatorname{ord}_p(a) = \operatorname{ord}_p(b) = 0$이므로 (1)에 의해 뒤의 두 항은 $p$에서 극이 없다. $u = u_i$마다 이 식에 $c_i$를 곱해 더하면 주어진 식이 되고, $h$는 극이 없는 원소들의 합이다. $e = \sum_{i} \operatorname{ord}_p(u_i) \cdot c_i \in K$로 두자. $p' = 0$이거나 $\operatorname{ord}_p\bigl(\frac{p'}{p}\bigr) \ge -1$이므로 왼쪽은 $0$이거나 차수가 $-1$ 이상이다. $p \nmid p'$이면 $\operatorname{ord}_p(p') = 0$이고 $\operatorname{ord}_p\bigl(\frac{p'}{p}\bigr) = -1$이다. 이때 $e \ne 0$이면 $\operatorname{ord}_p\bigl(e\frac{p'}{p}\bigr) = -1$이고 $h$는 극이 없으므로 (1)의 (ii)에 의해 합의 차수는 $-1$이다. $e = 0$이면 합은 $h$이다. $p \mid p'$이면 $\frac{p'}{p} \in K[t]$이다.

**3.** (4)를 $r = 1$, $c_1 = 1$, $u_1 = f$에 쓰고 $f$를 곱하면, $p$에서 극이 없는 $h$에 대하여
$$
f' = n \cdot \frac{p'}{p}f + hf
$$
이다. $hf$는 $0$이거나 차수가 $n$ 이상이다.

(i) $\frac{p'}{p}f$는 $0$이거나 차수가 $n - 1$ 이상이므로 첫 주장이 성립한다. $n \ge 1$이면 $n - 1 \ge 0$이고, $n = 0$이면 $f' = hf$이므로 둘째 주장이 성립한다($f = 0$이면 $f' = 0$이다). (ii) 표수가 $0$이고 $n \ne 0$이면 $n \cdot 1 \in K$는 $0$이 아니다. 첫째 항의 차수는 정확히 $n - 1$이고 $hf$는 $0$이거나 차수가 그보다 크므로 (1)의 (ii)에 의해 $\operatorname{ord}_p(f') = n - 1$이다. (iii) $\frac{p'}{p} \in K[t]$이므로 첫째 항도 $0$이거나 차수가 $n$ 이상이다.

**5.** (i) $p = h(t)$이고 $d = \deg h \ge 1$이면 $h$가 모닉이므로 환의 미분의 (5)의 (iii)에 의해 $h^{\delta}$는 $0$이거나 차수가 $d$보다 작고, 형식적 도함수의 (1)에 의해 $h'$도 그렇다. $t' \in K$이므로 $p' = h^{\delta}(t) + t'h'(t)$는 $0$이거나 차수가 $d$보다 작다. $p$로 나누어떨어지는 $0$이 아닌 원소의 차수는 $d$ 이상이다.

(ii) 계수가 상수이므로 $h^{\delta} = 0$이고 $a' = h'(t)$이다. $p = h(t)$이면 $\deg h \ge 1$이고 표수가 $0$이므로 형식적 도함수의 (5)에 의해 $h' \ne 0$, 곧 $p' \ne 0$이다. (i)에 의해 $p \nmid p'$이다.

(iii) $a$가 제곱 인수가 없다고 하고, $a$와 $a'$이 서로소가 아니라 하자. 둘을 나누는 $1$이 아닌 모닉 다항식이 있고 그 차수는 $1$ 이상이므로, 그것을 나누는 모닉 기약 $q$가 있다([[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (1)). $q \mid a$이고 $q^2 \nmid a$이므로 $\operatorname{ord}_q(a) = 1$이고, (ii)와 (3)의 (ii)에 의해 $\operatorname{ord}_q(a') = 0$이다. 이것은 $q \mid a'$에 어긋난다.

거꾸로 $a$에 제곱 인수가 있다고 하자. $q^2 \mid a$인 기약 $q$가 있고, $q$를 그 최고차계수로 나누어 모닉이라 해도 된다. 그러면 $\operatorname{ord}_q(a) \ge 2$이고, (3)의 (i)에 의해 $a' = 0$이거나 $\operatorname{ord}_q(a') \ge 1$이다. 어느 쪽이든 $q$가 $a$와 $a'$을 나누므로 둘은 서로소가 아니다.

$a = h(t)$가 제곱 인수가 없고 $h$가 $E$에서 분해된다고 하자. [[coprime-polynomials-and-bezout|베주 항등식]]에 의해 $u_1h + v_1h' = 1$인 $u_1, v_1 \in K[X]$가 있으므로 $h(\alpha) = h'(\alpha) = 0$인 $\alpha \in E$는 없다. [[multiple-roots-and-derivative|중근과 도함수]]의 (1)에 의해 $h$는 $E$ 안에 중근을 갖지 않고, [[separable-polynomial|근이 서로 다른 다항식]]의 (1)에 의해 $\alpha_1, \dots, \alpha_m$은 서로 다르다.
:::

## 예시와 반례

:::example[여러 곳에서의 차수]
$\mathbb{Q}(t)$에서 $f = \dfrac{t^3}{(t - 1)^2(t^2 + 1)}$이라 합시다. $\operatorname{ord}_0(f) = 3$, $\operatorname{ord}_1(f) = -2$, $\operatorname{ord}_{t^2 + 1}(f) = -1$이고 다른 모닉 기약 다항식에서는 $0$입니다. $\mathbb{Q}$의 원소를 상수로 두고 $t' = 1$로 정하면 (3)의 (ii)에 의해 $f'$의 차수는 $0$에서 $2$, $1$에서 $-3$, $t^2 + 1$에서 $-2$입니다. $f'$을 직접 계산하지 않고도 $f'$의 분모가 $(t - 1)^3(t^2 + 1)^2$이라는 것을 알 수 있습니다. 차수가 $0$인 곳에서는 (3)의 (i)에 의해 새로 극이 생기지 않기 때문입니다.
:::

:::example[로그 미분에서 읽는 횟수]
위의 $f$의 로그 미분은
$$
\frac{f'}{f} = \frac{3}{t} - \frac{2}{t - 1} - \frac{2t}{t^2 + 1}
$$
입니다. 세 항은 $\frac{p'}{p}$에 $p$에서의 차수 $3$, $-2$, $-1$을 곱한 것입니다.
:::

:::counterexample[t 의 미분이 t 인 경우]
$\mathbb{Q}$의 원소를 상수로 두고 $t' = t$로 정합시다. $p = t$이면 $p' = t$이므로 $p \mid p'$이고, $f = t^{-3}$의 미분은 $-3t^{-3}$입니다. 차수는 $-3$ 그대로입니다. 로그 미분 $\frac{f'}{f} = -3$은 $f$가 $t$를 분모에 세 번 갖는데도 $t$에서 극이 없습니다.
:::

:::counterexample[표수가 3 인 경우]
$K = \mathbb{Z}_3$의 원소를 상수로 두고 $t' = 1$로 정합시다. $p = t$이면 $p' = 1$이므로 $p \nmid p'$이지만, $f = t^{-3}$의 미분은 $-3 \cdot t^{-4} = 0$입니다. (3)의 (ii)에는 표수의 가정이 필요합니다.
:::

## 확인 질문

:::check[ℚ(t) 에서 ℚ 의 원소가 상수이고 t 의 미분이 1 일 때, 1/(t² + 1) 은 어떤 유리함수의 미분입니까?]
어떤 유리함수의 미분도 아닙니다. $\frac{1}{t^2 + 1}$의 $p = t^2 + 1$에서의 차수는 $-1$입니다. $g$가 $p$에서 극이 없으면 $g'$도 극이 없고, 극이 있으면 $g'$의 차수는 $-2$ 이하입니다. 어느 쪽도 $-1$이 아닙니다.
:::

:::check[두 유리함수가 모든 모닉 기약 다항식에서 차수가 같으면 두 함수는 같습니까?]
$0$이 아닌 $f$와 $g$의 차수가 모두 같으면 $\frac{f}{g}$의 차수가 모두 $0$이므로 (2)의 (ii)에 의해 $\frac{f}{g} \in K$입니다. 곧 $g$는 $f$에 $K$의 $0$이 아닌 원소를 곱한 것입니다. $K = \mathbb{Q}$에서 $t$와 $2t$는 차수가 모두 같지만 서로 다릅니다.
:::
