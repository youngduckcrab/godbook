---
title: 주기 연분수는 이차 무리수 (오일러)
title_en: Periodic Continued Fractions Are Quadratic Irrationals (Euler)
aliases: [오일러의 주기 연분수 정리, 주기 연분수의 값, 순순환 연분수의 이차식, Euler's theorem on periodic continued fractions, value of a periodic continued fraction]
kind: theorem
field: number-theory
msc: ["11A55", "11J70"]
level: undergrad
summary: 순순환 연분수의 값 y 는 그 마디의 수렴분수로 만든 정수 계수 이차식 q_{ℓ−1}t² + (q_{ℓ−2} − p_{ℓ−1})t − p_{ℓ−2} 의 근이고, 그 두 근은 y 와 y′ 이다. 주기가 n₀ ≥ 1 부터 시작하면 값은 y 의 분수 일차식이다. 따라서 주기 연분수의 값은 이차 무리수이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, rational-and-irrational-numbers, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, continued-fraction-tail, rational-iff-terminating-expansion, quadratic-field-in-reals, quadratic-irrational, periodic-continued-fraction]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.5절 Quadratic Irrationals, 도입 (pp.110–111), Example 5.5.4 (p.112), Theorem 5.5.5 와 (⇒) 증명 (pp.112–113); 5.8절 Exercises, 연습문제 5.3 (p.121)
    checked: original
    note: "Theorem 5.5.5(p.112)는 무한 단순 연분수가 주기적인 것은 정확히 그 값이 이차 무리수일 때라고 진술하고, 이 항목은 그 (⇒) 방향이다. 출처의 (⇒) 증명(pp.112–113)은 α = [aₙ₊₁, aₙ₊₂, …] 로 두고 α = [aₙ₊₁, …, aₙ₊ₕ, α] 에 Proposition 5.2.5 를 써서 α = (αpₙ₊ₕ + pₙ₊ₕ₋₁)/(αqₙ₊ₕ + qₙ₊ₕ₋₁) 이라 적는다(PDF 그림으로 확인했다). 그런데 유한 연분수 [aₙ₊₁, …, aₙ₊ₕ, α] 에 Proposition 5.2.5 를 쓰면 나오는 것은 마디 aₙ₊₁, …, aₙ₊ₕ 자신의 수렴분수(그 마디에서 번호 h−1, h−2)이고, 처음 연분수의 pₙ₊ₕ, pₙ₊ₕ₋₁ 이 아니다. 이 항목의 (1)은 순순환 연분수의 수렴분수 p_{ℓ−1}, p_{ℓ−2} 로 적고, (2)에서 앞부분 a₀, …, a_{n₀−1} 의 수렴분수를 따로 쓴다. 출처는 이어서 [a0, …, aₙ, α] 가 c + dα (c, d 유리수) 꼴이므로 이차식을 만족한다고 적고, 값이 무리수라는 것은 Proposition 5.3.12 로 얻는다(p.113). 이 항목은 c + dα 꼴 대신 이차 무리수의 분수 일차식 판정(이차 무리수 (5))을 쓰고, 행렬식 항등식으로 uz − vw = (−1)^{n₀} 임을 보여 값이 유리수가 아님을 함께 얻는다. 출처의 도입(pp.110–111)은 이 결과를 '소수 전개가 결국 되풀이되는 것은 정확히 유리수일 때'라는 사실의 연분수판으로 볼 수 있다고 적는다. Example 5.5.4(p.112)는 순순환 연분수 [1, 2, 1, 2, …] 의 값을 α = 1 + 1/(2 + 1/α) 에서 2α² − 2α − 1 = 0 으로 풀어 (1 + √3)/2 를 얻으며, 예시 '$[\\overline{2; 5}]$의 값' 과 확인 질문 '$[\\overline{4}]$의 값과 그 켤레는?' 과 같은 발상(한 마디를 떼면 같은 값이 남는 등식)이다. 연습문제 5.3(p.121)은 1, 2, 1 에 윗줄을 그은 [2, 1, 2, 1] 의 값을 구하라고 하며, 앞에 항 하나가 붙은 주기 연분수의 값을 구한다는 점에서 예시 '$[2; \\overline{1, 3}]$의 값' 과 같은 일이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 循环连分数 절, 二次无理数 소절과 定理（Euler）, continued-fraction.md:1349–1378"
    checked: original
    note: "출처는 'Euler 的结果说明，所有循环连分数都是二次无理数'(1351행)라 적고 定理（Euler）'循环连分数表示的都是二次无理数'(1353–1354행)를 진술한다. 증명(1356–1378행)은 x = [a0, …, a_{k−1}, y], y = [a_k, …, a_{k+L−1}, y] 를 분수 선형 변환 L₀, L₁ 로 쓰고 x = L₀∘L₁∘L₀⁻¹(x) 에서 cx² + (d − a)x − b = 0 을 얻으며, 무한 연분수는 무리수이므로 이차 무리수라고 맺는다. 이 항목은 y 의 이차식을 먼저 정수 계수로 적고((1)) x 는 y 의 분수 일차식으로 옮긴다((2)). 출처는 L₀ 가 역을 갖는다는 것과 c ≠ 0 을 따로 보이지 않는다. 이 항목에서는 (1)의 q_{ℓ−1} ≥ 1 과 (2)의 uz − vw = (−1)^{n₀} 가 그 자리를 맡는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, $(-1)^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 무한 단순 연분수와 그 값은 [[infinite-continued-fraction|무한 단순 연분수]]의 것이고, 수렴분수의 분자와 분모 $p_k$, $q_k$($k \ge -1$)는 [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)의 것, 꼬리와 완전몫 $r_n$은 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 것이다. 이차 무리수와 그 켤레 $\alpha'$은 [[quadratic-irrational|이차 무리수]]의 것이고, $\mathbb{Q}(\sqrt{d})$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것, 주기와 순순환은 [[periodic-continued-fraction|주기 연분수]]의 것이다.

1. (순순환 연분수의 이차식) $b$가 무한 단순 연분수 $b_0, b_1, b_2, \dots$이고 $0$부터 주기 $\ell$을 갖는다고 하자. $y = [b_0; b_1, b_2, \dots]$로 두고 $p_k$, $q_k$를 $b$의 수렴분수의 분자와 분모라 하자.
   - (i) $p_{\ell - 1}$, $p_{\ell - 2}$, $q_{\ell - 1}$, $q_{\ell - 2}$는 정수이고 $q_{\ell - 1} \ge 1$이다. 모든 실수 $t$에 대하여
     $$
     \begin{aligned}
     f(t) = q_{\ell - 1} t^2 &+ (q_{\ell - 2} - p_{\ell - 1}) t \\
     &- p_{\ell - 2}
     \end{aligned}
     $$
     로 두면 $f(y) = 0$이다. $\ell = 1$이면 $f(t) = t^2 - b_0 t - 1$이다.
   - (ii) $y$는 이차 무리수이고, 모든 실수 $t$에 대하여 $f(t) = q_{\ell - 1}(t - y)(t - y')$이다. 따라서 $f(t) = 0$인 실수 $t$는 정확히 $y$와 $y'$이다.
   - (iii) $y + y' = \dfrac{p_{\ell - 1} - q_{\ell - 2}}{q_{\ell - 1}}$이고 $yy' = -\dfrac{p_{\ell - 2}}{q_{\ell - 1}}$이다.
2. (앞부분을 붙이기) $a$가 무한 단순 연분수 $a_0, a_1, a_2, \dots$이고 $n_0 \ge 1$부터 주기 $\ell$을 갖는다고 하자. $x = [a_0; a_1, a_2, \dots]$, $y = r_{n_0}$으로 두고 $p_k$, $q_k$를 $a$의 수렴분수의 분자와 분모라 하자.
   - (i) $y$는 순순환 연분수 $a_{n_0}, a_{n_0 + 1}, \dots$의 값이고 이차 무리수이다.
   - (ii) $y q_{n_0 - 1} + q_{n_0 - 2} > 0$이고
     $$
     \begin{aligned}
     p_{n_0 - 1} q_{n_0 - 2} &- p_{n_0 - 2} q_{n_0 - 1} \\
     &= (-1)^{n_0} \ne 0
     \end{aligned}
     $$
     이다.
   - (iii) $x$는 이차 무리수이고, 제곱수가 아닌 자연수 $d$에 대하여 $y \in \mathbb{Q}(\sqrt{d})$이면 $x \in \mathbb{Q}(\sqrt{d})$이며, $y' q_{n_0 - 1} + q_{n_0 - 2} \ne 0$이고
     $$
     \begin{gathered}
     x = \frac{y p_{n_0 - 1} + p_{n_0 - 2}}{y q_{n_0 - 1} + q_{n_0 - 2}}, \\
     x' = \frac{y' p_{n_0 - 1} + p_{n_0 - 2}}{y' q_{n_0 - 1} + q_{n_0 - 2}}
     \end{gathered}
     $$
     이다.
3. (오일러) 주기 연분수의 값은 이차 무리수이다. 따라서 무리수 $x$의 연분수 전개가 주기적이면 $x$는 이차 무리수이다.
:::

:::english
Arithmetic and order of real numbers and $(-1)^n$ are as in the corresponding entries; infinite simple continued fractions and their values, the numerators and denominators $p_k$, $q_k$ ($k \ge -1$) of the convergents (item (6) of the entry on convergents), tails and complete quotients $r_n$, quadratic irrationals and their conjugates $\alpha'$, $\mathbb{Q}(\sqrt{d})$, periods and pure periodicity are as in the corresponding entries.

1. (The quadratic of a purely periodic continued fraction) Let $b$ be an infinite simple continued fraction $b_0, b_1, b_2, \dots$ with period $\ell$ from $0$ on. Put $y = [b_0; b_1, b_2, \dots]$ and let $p_k$, $q_k$ be the numerators and denominators of the convergents of $b$.
   - (i) $p_{\ell - 1}$, $p_{\ell - 2}$, $q_{\ell - 1}$, $q_{\ell - 2}$ are integers and $q_{\ell - 1} \ge 1$. With
     $$
     \begin{aligned}
     f(t) = q_{\ell - 1} t^2 &+ (q_{\ell - 2} - p_{\ell - 1}) t \\
     &- p_{\ell - 2}
     \end{aligned}
     $$
     for every real $t$, we have $f(y) = 0$. If $\ell = 1$, then $f(t) = t^2 - b_0 t - 1$.
   - (ii) $y$ is a quadratic irrational, and $f(t) = q_{\ell - 1}(t - y)(t - y')$ for every real $t$. Hence the real numbers $t$ with $f(t) = 0$ are exactly $y$ and $y'$.
   - (iii) $y + y' = \dfrac{p_{\ell - 1} - q_{\ell - 2}}{q_{\ell - 1}}$ and $yy' = -\dfrac{p_{\ell - 2}}{q_{\ell - 1}}$.
2. (Attaching the initial part) Let $a$ be an infinite simple continued fraction $a_0, a_1, a_2, \dots$ with period $\ell$ from $n_0 \ge 1$ on. Put $x = [a_0; a_1, a_2, \dots]$ and $y = r_{n_0}$, and let $p_k$, $q_k$ be the numerators and denominators of the convergents of $a$.
   - (i) $y$ is the value of the purely periodic continued fraction $a_{n_0}, a_{n_0 + 1}, \dots$ and is a quadratic irrational.
   - (ii) $y q_{n_0 - 1} + q_{n_0 - 2} > 0$ and
     $$
     \begin{aligned}
     p_{n_0 - 1} q_{n_0 - 2} &- p_{n_0 - 2} q_{n_0 - 1} \\
     &= (-1)^{n_0} \ne 0.
     \end{aligned}
     $$
   - (iii) $x$ is a quadratic irrational; for every nonsquare natural number $d$ with $y \in \mathbb{Q}(\sqrt{d})$ we have $x \in \mathbb{Q}(\sqrt{d})$; moreover $y' q_{n_0 - 1} + q_{n_0 - 2} \ne 0$, and
     $$
     \begin{gathered}
     x = \frac{y p_{n_0 - 1} + p_{n_0 - 2}}{y q_{n_0 - 1} + q_{n_0 - 2}}, \\
     x' = \frac{y' p_{n_0 - 1} + p_{n_0 - 2}}{y' q_{n_0 - 1} + q_{n_0 - 2}}.
     \end{gathered}
     $$
3. (Euler) The value of a periodic continued fraction is a quadratic irrational. Hence if the continued fraction expansion of an irrational number $x$ is periodic, then $x$ is a quadratic irrational.
:::

## 직관

순순환 연분수 $y = [\overline{b_0; b_1, \dots, b_{\ell - 1}}]$에서 한 마디를 떼어 내면 남은 꼬리가 다시 $y$입니다. 그래서
$$
y = [b_0; b_1, \dots, b_{\ell - 1}, y]
$$
라는, $y$가 자기 자신을 품은 등식이 생깁니다. 오른쪽은 마지막에 $y$를 붙인 유한 연분수이므로 수렴분수의 공식으로 펴면 $y$의 분수 일차식이 되고, 분모를 걷으면 이차식이 됩니다. 순환소수 $0.\overline{36}$을 $100z - z = 36$으로 푸는 것과 같은 꾀입니다. 소수에서는 자리를 옮기는 것이 일차식이라 $z$가 유리수로 나오지만, 연분수에서는 마디를 옮기는 것이 분수 일차식이라 이차식이 나옵니다.

이차식이 생겼다고 해서 곧바로 이차 무리수인 것은 아닙니다. 근이 유리수일 수도 있기 때문입니다. 무리수라는 것은 이차식에서가 아니라 "항이 정수이고 끝없이 이어진다"는 데서 옵니다(무한 단순 연분수의 값은 무리수이다). 주기가 늦게 시작하는 연분수는 앞부분 $a_0, \dots, a_{n_0 - 1}$을 $y$ 앞에 붙인 것이고, 붙이는 일도 분수 일차식이므로 이차 무리수가 이차 무리수로 옮겨 갑니다. 이때 계수의 행렬식이 $\pm 1$이라서 값이 유리수로 무너지지 않습니다.

## 증명

:::idea
(1)은 꼬리 공식을 $n = \ell$에 쓰고 $r_\ell = y$(주기 연분수 (5))를 넣어 분모를 걷는다. (2)는 꼬리 공식을 $n = n_0$에 쓰고, 이차 무리수 (5)의 분수 일차식 판정에 행렬식 항등식을 넣는다. (3)은 $n_0 = 0$이면 (1), $n_0 \ge 1$이면 (2)이다.
:::

:::hint
(2)에서 이차 무리수 (5)의 $u$, $v$, $w$, $z$를 $p_{n_0 - 1}$, $p_{n_0 - 2}$, $q_{n_0 - 1}$, $q_{n_0 - 2}$로 잡으면 $uz - vw$는 행렬식 항등식의 $k = n_0 - 1$인 경우이다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 아래에서 [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 번호는 "꼬리 (4)"처럼, [[quadratic-irrational|이차 무리수]]의 번호는 "이차 무리수 (5)"처럼, [[periodic-continued-fraction|주기 연분수]]의 번호는 "주기 연분수 (5)"처럼 짚는다.

**(1)** (i) $b$는 무한 단순 연분수이므로 $b_0$은 정수이고 $k \ge 1$인 $b_k$는 자연수이다. [[continued-fraction-convergents|수렴분수와 점화식]]의 (6)에 의해 $k \ge -1$인 $p_k$, $q_k$는 정수이고, 같은 (6)에 의해 그 항목의 (5)가 모든 $k \ge 0$에서 성립하므로 $k \ge 0$이면 $q_k \ge 1$이다. $\ell \ge 1$이므로 $\ell - 1 \ge 0$, $\ell - 2 \ge -1$이고, 따라서 네 수는 정수이고 $q_{\ell - 1} \ge 1$이다.

주기 연분수 (5)에 의해 $r_\ell = y$이다. 꼬리 (4)의 둘째 식을 $n = \ell \ge 1$에 쓰면 $D = y q_{\ell - 1} + q_{\ell - 2} > 0$이고
$$
y = \frac{y p_{\ell - 1} + p_{\ell - 2}}{y q_{\ell - 1} + q_{\ell - 2}}
$$
이다. 양변에 $D$를 곱하면 $y^2 q_{\ell - 1} + y q_{\ell - 2} = y p_{\ell - 1} + p_{\ell - 2}$이고, 이것을 옮기면 $f(y) = 0$이다. $\ell = 1$이면 $q_0 = 1$, $q_{-1} = 0$, $p_0 = b_0$, $p_{-1} = 1$이므로 $f(t) = t^2 + (0 - b_0)t - 1 = t^2 - b_0 t - 1$이다.

(ii) [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 $y$는 무리수이다. $f(y) = 0$의 세 계수는 정수이고 이차항의 계수 $q_{\ell - 1}$은 $1$ 이상이어서 $0$이 아니므로, 이차 무리수의 정의에 의해 $y$는 이차 무리수이다. 정수는 유리수이므로 이차 무리수 (4)(ii)를 $a = q_{\ell - 1}$, $b = q_{\ell - 2} - p_{\ell - 1}$, $c = -p_{\ell - 2}$에 쓰면 나머지 주장을 얻는다.

(iii) (ii)의 등식의 오른쪽을 펴면
$$
\begin{aligned}
&q_{\ell - 1}(t - y)(t - y') \\
&= q_{\ell - 1} t^2 - q_{\ell - 1}(y + y')t + q_{\ell - 1} yy'
\end{aligned}
$$
이다. 이것과 $f(t)$가 모든 실수 $t$에서 같으므로 $t = 0$을 넣으면 $q_{\ell - 1} yy' = -p_{\ell - 2}$이고, $t = 1$을 넣어 이 결과를 빼면 $q_{\ell - 1} - q_{\ell - 1}(y + y') = q_{\ell - 1} + q_{\ell - 2} - p_{\ell - 1}$, 곧 $q_{\ell - 1}(y + y') = p_{\ell - 1} - q_{\ell - 2}$이다. $q_{\ell - 1} \ne 0$이므로 양변을 나누면 된다.

**(2)** (i) [[continued-fraction-tail|꼬리]]의 정의에 의해 $y = r_{n_0}$은 $n_0$번째 꼬리 $a_{n_0}, a_{n_0 + 1}, \dots$의 값이고, 주기 연분수 (5)에 의해 이 꼬리는 $0$부터 주기 $\ell$을 갖는 순순환 연분수이다. (1)(ii)를 이 꼬리에 쓰면 $y$는 이차 무리수이다.

(ii) 꼬리 (4)의 둘째 식을 $n = n_0 \ge 1$에 쓰면 $y q_{n_0 - 1} + q_{n_0 - 2} > 0$이고
$$
x = \frac{y p_{n_0 - 1} + p_{n_0 - 2}}{y q_{n_0 - 1} + q_{n_0 - 2}}
$$
이다. [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (1)을 그 항목의 (6)에 의해 $a$의 $k = n_0 - 1 \ge 0$에 쓰면
$$
\begin{aligned}
p_{n_0 - 1} q_{n_0 - 2} &- p_{n_0 - 2} q_{n_0 - 1} \\
&= (-1)^{(n_0 - 1) + 1} = (-1)^{n_0}
\end{aligned}
$$
이고, $(-1)^{n_0}$은 $1$이나 $-1$이므로 $0$이 아니다.

(iii) $d$를 $y \in \mathbb{Q}(\sqrt{d})$인 제곱수가 아닌 자연수라 하자. 이차 무리수 (3)에 의해 그런 $d$가 있다. $u = p_{n_0 - 1}$, $v = p_{n_0 - 2}$, $w = q_{n_0 - 1}$, $z = q_{n_0 - 2}$로 두면 이것들은 정수이므로 유리수이고, (ii)에 의해 $wy + z > 0$이어서 $0$이 아니며 $uz - vw = (-1)^{n_0} \ne 0$이다. $x = \dfrac{uy + v}{wy + z}$이므로 이차 무리수 (5)(i)에 의해 $x \in \mathbb{Q}(\sqrt{d})$이고 $wy' + z \ne 0$이며, 이차 무리수 (5)(iii)에 의해 $x$는 이차 무리수이고 $x' = \dfrac{uy' + v}{wy' + z}$이다.

**(3)** $a$가 주기 연분수이면 $a$는 어떤 $n_0 \in \mathbb{Z}_{\ge 0}$부터 어떤 주기 $\ell$을 갖는다. $n_0 = 0$이면 (1)(ii)에 의해, $n_0 \ge 1$이면 (2)(iii)에 의해 $a$의 값은 이차 무리수이다. $x$가 무리수이고 그 연분수 전개가 주기적이면, [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (4)에 의해 그 전개는 값이 $x$인 무한 단순 연분수이므로 앞의 결과에 의해 $x$는 이차 무리수이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[\overline{2; 5}]$의 값]
$b_0 = 2$, $b_1 = 5$, $\ell = 2$입니다. 수렴분수는 $p_0 = 2$, $q_0 = 1$, $p_1 = 5 \cdot 2 + 1 = 11$, $q_1 = 5 \cdot 1 + 0 = 5$이므로 (1)의 이차식은
$$
\begin{aligned}
f(t) &= 5t^2 + (1 - 11)t - 2 \\
&= 5t^2 - 10t - 2
\end{aligned}
$$
입니다. 근의 공식으로 $t = 1 \pm \dfrac{\sqrt{35}}{5}$이고, 순순환 연분수의 값은 $1$보다 크므로(주기 연분수 (1))
$$
y = 1 + \frac{\sqrt{35}}{5}, \quad y' = 1 - \frac{\sqrt{35}}{5}
$$
입니다. (1)(iii)대로 $y + y' = \dfrac{11 - 1}{5} = 2$, $yy' = -\dfrac{2}{5}$입니다.
:::

:::example[$[2; \overline{1, 3}]$의 값]
$n_0 = 1$, $\ell = 2$입니다. 먼저 꼬리 $y = r_1 = [\overline{1; 3}]$은 $p_0 = 1$, $q_0 = 1$, $p_1 = 4$, $q_1 = 3$이므로 $3t^2 - 3t - 1 = 0$의 근 가운데 $1$보다 큰 것, 곧
$$
y = \frac{3 + \sqrt{21}}{6}
$$
입니다. 앞부분 $a_0 = 2$의 수렴분수는 $p_0 = 2$, $q_0 = 1$, $p_{-1} = 1$, $q_{-1} = 0$이고, 행렬식은 $2 \cdot 0 - 1 \cdot 1 = -1 = (-1)^1$입니다. (2)(iii)에 의해
$$
x = \frac{2y + 1}{y} = 2 + \frac{1}{y} = \frac{1 + \sqrt{21}}{2}
$$
이고, 같은 식에 $y' = \dfrac{3 - \sqrt{21}}{6}$을 넣으면 $x' = \dfrac{1 - \sqrt{21}}{2}$입니다.
:::

:::counterexample[항이 모두 $\dfrac{3}{2}$인 열의 고정점 등식]
(1)의 논법에서 이차식이 나오는 것은 "마디를 하나 떼면 같은 값이 남는다"는 등식뿐이고, 항이 정수라는 것은 쓰지 않습니다. 그러나 근이 무리수라는 결론에는 항이 정수라는 것이 필요합니다. 모든 항이 $\dfrac{3}{2}$인 열(단순 연분수가 아니다)을 흉내 내어 $y = \dfrac{3}{2} + \dfrac{1}{y}$인 양수 $y$를 찾으면 $2y^2 - 3y - 2 = (2y + 1)(y - 2) = 0$에서 $y = 2$로 유리수입니다. 같은 모양의 이차식이라도 근이 무리수인지는 이차식이 아니라 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)이 정해 줍니다.
:::

## 역사와 맥락

OI Wiki의 연분수 문서는 모든 주기 연분수가 이차 무리수라는 것을 오일러(Euler)의 결과로 소개하고, 그 역은 라그랑주(Lagrange)의 결과라고 적는다. Stein은 "연분수 전개가 결국 되풀이되는 것은 정확히 이차 무리수일 때"라는 이 절의 주요 결과를, 소수 전개가 결국 되풀이되는 것은 정확히 유리수일 때라는 익숙한 사실의 연분수판으로 볼 수 있다고 적는다(pp.110–111).

## 확인 질문

:::check[$[\overline{4}]$의 값과 그 켤레는?]
$\ell = 1$, $b_0 = 4$이므로 (1)의 이차식은 $t^2 - 4t - 1$이고, 근은 $2 \pm \sqrt{5}$입니다. 값은 $1$보다 크므로 $y = 2 + \sqrt{5}$이고 $y' = 2 - \sqrt{5}$입니다. (1)(iii)대로 $yy' = 4 - 5 = -1$입니다.
:::

:::check[$[1; \overline{4}]$의 값 $x$와 $x'$을 (2)로 구하면?]
$n_0 = 1$이고 꼬리는 $y = [\overline{4}] = 2 + \sqrt{5}$입니다. $p_0 = 1$, $q_0 = 1$, $p_{-1} = 1$, $q_{-1} = 0$이므로 $x = \dfrac{y + 1}{y} = 1 + \dfrac{1}{y}$이고, $\dfrac{1}{2 + \sqrt{5}} = \sqrt{5} - 2$이므로 $x = \sqrt{5} - 1$입니다. 같은 식에 $y' = 2 - \sqrt{5}$를 넣으면 $\dfrac{1}{2 - \sqrt{5}} = -2 - \sqrt{5}$이므로 $x' = -1 - \sqrt{5}$이고, 이것은 $\sqrt{5} - 1$의 켤레와 같습니다.
:::
