---
title: 루스의 차수 줄이기
title_en: Routh's Degree Reduction
aliases: [루스 축소, 루스 단계, Routh reduction, Routh step, degree reduction for Hurwitz polynomials]
kind: theorem
field: control-theory
msc: ["93D20", "26C10", "30C15"]
level: undergrad
summary: 실계수 다항식의 앞의 두 계수가 0이 아니면, 계수의 간단한 셈으로 차수가 하나 낮은 다항식을 만들 수 있다. 이때 허수축 위의 근은 그대로이고, 두 계수의 부호가 같으면 왼쪽 근이, 다르면 오른쪽 근이 하나 줄어든다.
requires: [argument-change-along-imaginary-axis, principal-logarithm, polar-form, factorization-of-real-polynomials, polynomials-and-polynomial-functions, degree-of-a-polynomial, complex-field]
proof: full
sources:
  - ref: holtz-hermite-biehler-routh-hurwitz
    loc: "2절, Theorem 2와 그 증명, pp.2–3"
    checked: original
    note: "출처의 Theorem 2도 후르비츠 다항식의 판정을 차수가 하나 낮은 다항식으로 옮기지만, 상수항 쪽에서 차수를 줄이고 에르미트–빌러 정리를 써서 증명한다. 이 항목은 최고차항 쪽에서 줄이고, 근의 개수가 어떻게 바뀌는지도 적는다. 증명은 허수축을 따라 변하는 편각을 비교하는 것으로 이 사이트에서 썼다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.1절 Reminders on stability notions, Definition 6, Theorem 14–15, p.58, Remark 27, p.59"
    checked: original
    note: "출처는 이 단계를 되풀이해 얻는 루스의 표와 판정을 증명 없이 적는다. Remark 27은 최고차계수가 양수일 때 계수가 모두 0 이상인 것이 안정하기 위한 필요조건이지만 충분하지는 않다고 적고 z⁴ + z² + 1을 든다. (3)은 이 필요조건을 0이 아니라는 것까지 진술한 것이고, 반례 '계수가 모두 양수인데 후르비츠 다항식이 아닌 경우'는 출처의 예와 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n \ge 1$이 정수이고 $p = a_nX^n + a_{n-1}X^{n-1} + \cdots + a_0$이 실계수 다항식이며 $a_n \ne 0$, $a_{n-1} \ne 0$이라 하자. $k < 0$이면 $a_k = 0$으로 읽는다. [[argument-change-along-imaginary-axis|후르비츠 다항식]]과 왼쪽, 오른쪽 반평면의 근의 개수는 그 항목의 것이고, 근은 복소수 근을 뜻하며 나타나는 횟수만큼 센다.

**차수 줄이기.** $p$에서 지수가 $n - 1$, $n - 3$, $n - 5$, …인 항만 모은 다항식을 $p_1 = a_{n-1}X^{n-1} + a_{n-3}X^{n-3} + \cdots$라 하고
$$
\begin{aligned}
c &= \frac{a_n}{a_{n-1}}, \\
q &= p - cXp_1
\end{aligned}
$$
로 둔다. $q$를 $p$에서 **루스 단계**(Routh step)로 얻은 다항식이라 한다. $k \ge 0$이 정수일 때 $q$에서 $X^{n-1-2k}$의 계수는 $a_{n-1-2k}$이고 $X^{n-2k}$의 계수는 $a_{n-2k} - ca_{n-1-2k}$이다(지수가 $0$ 이상일 때). 따라서 $q$는 차수가 $n - 1$이고 최고차계수가 $a_{n-1}$이다.

다음이 성립한다.

1. (허수축 위의 근) 실수 $\omega$에 대하여 $p(i\omega) = 0$인 것은 정확히 $q(i\omega) = 0$일 때이다.
2. (근의 개수) $p$가 허수축 위에 근을 갖지 않는다고 하자. $p$의 왼쪽, 오른쪽 반평면의 근의 개수를 $\ell_p$, $r_p$로, $q$의 것을 $\ell_q$, $r_q$로 쓴다. 그러면
   $$
   \begin{aligned}
   &(\ell_q, r_q) \\
   &=
   \begin{cases}
   (\ell_p - 1,\ r_p) & (c > 0), \\
   (\ell_p,\ r_p - 1) & (c < 0)
   \end{cases}
   \end{aligned}
   $$
   이다.
3. (계수의 부호) 차수가 $0$ 이상인 후르비츠 다항식의 계수는, 상수항부터 최고차항까지 모두 $0$이 아니고 부호가 같다.
4. (후르비츠 다항식의 판정) $a_n > 0$이라 하고, 여기서만 $a_{n-1}$이 $0$이어도 된다고 하자. $p$가 후르비츠 다항식인 것은 정확히 $a_{n-1} > 0$이고 $q$가 후르비츠 다항식일 때이다.
:::

:::english
Let $n \ge 1$ and let $p = a_nX^n + \cdots + a_0$ be a real polynomial with $a_n \ne 0$ and $a_{n-1} \ne 0$; read $a_k = 0$ for $k < 0$. Roots are complex roots, counted with multiplicity.

Let $p_1 = a_{n-1}X^{n-1} + a_{n-3}X^{n-3} + \cdots$ collect the terms of $p$ with exponents $n-1, n-3, \dots$, and put $c = a_n/a_{n-1}$ and $q = p - cXp_1$. We say that $q$ is obtained from $p$ by a **Routh step**. For integers $k \ge 0$ (and exponents $\ge 0$) the coefficient of $X^{n-1-2k}$ in $q$ is $a_{n-1-2k}$ and that of $X^{n-2k}$ is $a_{n-2k} - ca_{n-1-2k}$. Hence $q$ has degree $n - 1$ and leading coefficient $a_{n-1}$.

1. For real $\omega$, $p(i\omega) = 0$ if and only if $q(i\omega) = 0$.
2. Suppose $p$ has no roots on the imaginary axis. Write $\ell_p, r_p$ for the numbers of roots of $p$ with negative and with positive real part, and $\ell_q, r_q$ for those of $q$. Then $(\ell_q, r_q) = (\ell_p - 1, r_p)$ if $c > 0$, and $(\ell_q, r_q) = (\ell_p, r_p - 1)$ if $c < 0$.
3. All coefficients of a Hurwitz polynomial of degree $\ge 0$, from the constant term to the leading one, are nonzero and have the same sign.
4. Let $a_n > 0$, and here allow $a_{n-1} = 0$. Then $p$ is Hurwitz if and only if $a_{n-1} > 0$ and $q$ is Hurwitz.
:::

## 직관

다항식의 근이 모두 왼쪽에 있는지를, 근을 구하지 않고 계수만으로 알고 싶습니다. 차수를 하나씩 줄여 가면서 근이 왼쪽에서 사라졌는지 오른쪽에서 사라졌는지를 적어 두면 됩니다. 마지막에 상수가 남으면 장부에 적힌 것이 답입니다.

줄이는 방법은 나눗셈의 첫 줄과 비슷합니다. 최고차항 $a_nX^n$만 떼어 버려도 차수는 줄지만, 그러면 근의 자리를 추적할 수 없습니다. 대신 항을 하나 걸러 모은 $p_1$에 $cX$를 곱해서 뺍니다. 이때 최고차항이 지워집니다. 허수축 위에서 $p$의 항들은 $i^n$으로 나누면 번갈아 실수와 순허수가 되고, $p_1$은 그 순허수 부분, $Xp_1$은 실수가 됩니다. 그래서 허수축 위에서 이 뺄셈은 순허수 부분을 건드리지 않고 실수 부분만 옮깁니다.

높이가 그대로인 채 옆으로만 움직인 점은 원점의 둘레를 돌아 넘어갈 수 없습니다. 그래서 $p(i\omega)$와 $q(i\omega)$의 편각은 늘 $\pi$보다 적게 차이 나고, 전체 편각의 변화는 양 끝에서 생긴 차이만큼만 다릅니다. 그 차이가 근 하나에 해당합니다.

## 증명

:::idea
$i^{-n}p(i\omega)$와 $i^{-n}q(i\omega)$는 허수부가 같다. 따라서 두 수의 몫은 $0$이나 음의 실수가 될 수 없고, 몫의 편각은 $-\pi$와 $\pi$ 사이에서 연속으로 정해진다. 이 편각이 양 끝에서 어디로 가는지를 보면 두 다항식의 편각의 변화가 얼마나 다른지 나온다.
:::

:::hint
$i^{-n}p(i\omega) = \alpha - i\beta$로 쓰면 $i^{-n}q(i\omega) = \alpha - c\omega\beta - i\beta$입니다.
:::

:::hint
(4)에서 $p$가 후르비츠 다항식일 때 $a_{n-1} > 0$이라는 것은 (3)에서 나옵니다.
:::

:::proof
**$q$의 모양.** $p_1$에 들어가는 지수는 $n - 1 - 2k$($k \ge 0$)이다. 따라서 $q$에서 $X^{n-1-2k}$의 계수는 $a_{n-1-2k}$ 그대로이고, $X^{n-2k}$의 계수는 $a_{n-2k} - ca_{n-1-2k}$이다. $k = 0$이면 이것은 $a_n - ca_{n-1} = 0$이다. 그러므로 $q$의 차수는 $n - 1$이고 최고차계수는 $a_{n-1}$이다.

**허수축 위의 값.** 실수 $\omega$에 대하여 지수가 음수인 항은 빼고
$$
\begin{aligned}
\alpha(\omega) &= a_n\omega^n - a_{n-2}\omega^{n-2} \\
&\quad + a_{n-4}\omega^{n-4} - \cdots, \\
\beta(\omega) &= a_{n-1}\omega^{n-1} - a_{n-3}\omega^{n-3} \\
&\quad + a_{n-5}\omega^{n-5} - \cdots
\end{aligned}
$$
로 둔다. 둘 다 실수이다. $i^{-n}(i\omega)^{n-2k} = (-1)^k\omega^{n-2k}$이고 $i^{-n}(i\omega)^{n-1-2k} = -i(-1)^k\omega^{n-1-2k}$이므로
$$
\begin{aligned}
i^{-n}p(i\omega) &= \alpha(\omega) - i\beta(\omega), \\
i^{-n}p_1(i\omega) &= -i\beta(\omega)
\end{aligned}
$$
이다. $i\omega \cdot (-i\beta(\omega)) = \omega\beta(\omega)$이므로
$$
\begin{aligned}
&i^{-n}q(i\omega) \\
&= \bigl(\alpha(\omega) - c\omega\beta(\omega)\bigr) - i\beta(\omega)
\end{aligned}
$$
이다.

**(1)** $p(i\omega) = 0$은 $\alpha(\omega) = \beta(\omega) = 0$과 같고, $q(i\omega) = 0$은 $\alpha(\omega) - c\omega\beta(\omega) = \beta(\omega) = 0$과 같다. $\beta(\omega) = 0$이면 두 수 $\alpha(\omega)$와 $\alpha(\omega) - c\omega\beta(\omega)$가 같으므로 두 조건은 같다.

**(2)의 첫 단계: 몫은 $0$ 이하의 실수가 아니다.** (1)에 의해 $q$도 허수축 위에 근을 갖지 않으므로 $f(\omega) = p(i\omega)/q(i\omega)$는 $\mathbb{R}$에서 정해진 연속함수이고 값이 $0$이 아니다. 어떤 $\omega$에서 $f(\omega) = -\sigma$이고 $\sigma > 0$이라 하자. 그러면 $\alpha - i\beta = -\sigma(\alpha - c\omega\beta - i\beta)$이다. 허수부를 비교하면 $\beta = -\sigma\beta$이므로 $\beta = 0$이다. 그러면 $\alpha = -\sigma\alpha$이므로 $\alpha = 0$이고 $p(i\omega) = 0$이 되어 가정에 어긋난다.

**(2)의 둘째 단계: 몫의 편각.** [[principal-logarithm|주 로그]] $\operatorname{Log}$는 $0$ 이하의 실수를 뺀 복소평면에서 연속이고, 그 허수부는 $-\pi$와 $\pi$ 사이에 있는 편각이다. 따라서 $\eta(\omega) = \operatorname{Im}\operatorname{Log}f(\omega)$는 연속함수이고 $f(\omega) = |f(\omega)|\exp(i\eta(\omega))$이다. [[argument-change-along-imaginary-axis|허수축을 따라 변하는 편각]]의 (1)의 함수를 $q$에 대하여 $\theta_q$로 잡자. 편각은 곱에서 더해지므로([[polar-form|극형식과 편각]]의 (5)) $\theta_p = \theta_q + \eta$는 $p$에 대하여 그 (1)의 식을 만족하는 연속함수이다.

**(2)의 셋째 단계: 양 끝.** $|\omega|$가 $\infty$로 갈 때 $p(i\omega)/(i\omega)^n$은 $a_n$으로, $q(i\omega)/(i\omega)^{n-1}$은 $a_{n-1}$로 수렴한다. 따라서 $f(\omega)/(i\omega)$는 $c$로, $f(\omega)/\omega$는 $ic$로 수렴한다. 양의 실수로 나누어도 $\operatorname{Im}\operatorname{Log}$는 바뀌지 않으므로 $\omega > 0$이면 $\eta(\omega) = \operatorname{Im}\operatorname{Log}(f(\omega)/\omega)$이고, $\omega < 0$이면 $\eta(\omega) = \operatorname{Im}\operatorname{Log}(f(\omega)/|\omega|)$이다. $f(\omega)/|\omega|$는 $\omega$가 $\infty$로 갈 때 $ic$로, $-\infty$로 갈 때 $-ic$로 수렴한다. $\operatorname{Log}$는 이 두 점에서 연속이다. $c > 0$이면 $ic$와 $-ic$의 편각은 $\pi/2$와 $-\pi/2$이고, $c < 0$이면 그 반대이다. 그러므로 $\eta$의 $\infty$에서의 극한에서 $-\infty$에서의 극한을 뺀 값은 $c > 0$이면 $\pi$, $c < 0$이면 $-\pi$이다.

**(2)의 마지막 단계: 개수의 셈.** $\theta_p = \theta_q + \eta$의 양 끝의 극한의 차를 비교하고 허수축을 따라 변하는 편각의 (2)를 두 번 쓰면
$$
\begin{aligned}
&(\ell_p - r_p) - (\ell_q - r_q) \\
&\quad =
\begin{cases}
1 & (c > 0), \\
-1 & (c < 0)
\end{cases}
\end{aligned}
$$
이다. 허수축 위에 근이 없으므로 $\ell_p + r_p = n$이고 $\ell_q + r_q = n - 1$이다. 두 식을 더하고 빼면 $c > 0$일 때 $\ell_p - \ell_q = 1$, $r_p - r_q = 0$이고, $c < 0$일 때 $\ell_p - \ell_q = 0$, $r_p - r_q = 1$이다.

**(3)** $g$가 최고차계수 $a$인 후르비츠 다항식이라 하자. 차수가 $0$이면 할 것이 없다. 차수가 $1$ 이상이면 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (3)에 의해 $g$는 $a$와, $X - \rho$ 꼴의 일차식들과 $(X - \mu)^2 + \nu^2$($\nu > 0$) 꼴의 이차식들의 곱이다. $\rho$와 $\mu + i\nu$는 $g$의 근이므로 $\rho < 0$이고 $\mu < 0$이다. 그러므로 $X - \rho$와 $X^2 - 2\mu X + (\mu^2 + \nu^2)$의 계수는 상수항부터 최고차항까지 모두 양수이다. 이런 성질을 가진 두 다항식의 곱도 그 성질을 갖는다. 차수가 $d$, $e$인 두 다항식의 곱에서 $0 \le k \le d + e$인 $X^k$의 계수는 양수들의 합이고, 더하는 항이 적어도 하나 있기 때문이다. 따라서 $g/a$의 계수는 모두 양수이다.

**(4)** $p$가 후르비츠 다항식이면 (3)에 의해 $a_{n-1}$의 부호는 $a_n$과 같으므로 $a_{n-1} > 0$이고 $c > 0$이다. $p$는 허수축 위에 근이 없고 $r_p = 0$이므로 (1)과 (2)에 의해 $q$도 허수축 위에 근이 없고 $r_q = 0$이다. 곧 $q$는 후르비츠 다항식이다. 거꾸로 $a_{n-1} > 0$이고 $q$가 후르비츠 다항식이면 $c > 0$이고, (1)에 의해 $p$는 허수축 위에 근이 없으며, (2)에 의해 $r_p = r_q = 0$이다.
:::

## 예시와 반례

:::example[삼차식을 한 단계 줄이기]
$p = X^3 + 2X^2 + 3X + 4$이면 $p_1 = 2X^2 + 4$, $c = 1/2$이고
$$
\begin{aligned}
q &= p - \tfrac{1}{2}X(2X^2 + 4) \\
&= 2X^2 + X + 4
\end{aligned}
$$
입니다. $q$의 근의 실수부는 $-1/4$이므로 $q$는 후르비츠 다항식이고, (4)에 의해 $p$도 그렇습니다. $p$의 근을 구하지 않고 알아냈습니다.
:::

:::example[오른쪽 근이 하나 줄어드는 단계]
$p = (X - 1)(X - 2) = X^2 - 3X + 2$이면 $p_1 = -3X$, $c = -1/3$이고 $q = p + \frac{1}{3}X(-3X) = -3X + 2$입니다. $p$의 두 근은 오른쪽에 있고 $q$의 근 $2/3$도 오른쪽에 있습니다. $(\ell_p, r_p) = (0, 2)$이고 $(\ell_q, r_q) = (0, 1)$이므로 (2)의 $c < 0$인 경우와 맞습니다. 남은 근 $2/3$은 $p$의 근이 아닙니다. 단계마다 보존되는 것은 근의 개수이지 근의 값이 아닙니다.
:::

:::counterexample[계수가 모두 양수인데 후르비츠 다항식이 아닌 경우]
(3)의 역은 성립하지 않습니다. $p = X^3 + X^2 + X + 2$는 계수가 모두 양수이지만, $c = 1$, $p_1 = X^2 + 2$이고 $q = X^2 - X + 2$이므로 $q$의 계수의 부호가 섞여 있습니다. (3)에 의해 $q$는 후르비츠 다항식이 아니고 (4)에 의해 $p$도 아닙니다.
:::

## 확인 질문

:::check[$n = 1$이면 $q$는 무엇이고 (2)는 무엇을 말하는가?]
$p = a_1X + a_0$이고 $a_0 \ne 0$입니다. $p_1 = a_0$이고 $q = p - (a_1/a_0)Xa_0 = a_0$은 근이 없는 상수입니다. (2)는 $a_1$과 $a_0$의 부호가 같으면 근 $-a_0/a_1$이 왼쪽에, 다르면 오른쪽에 있다는 말이 됩니다.
:::

:::check[$X^3 + 5X + 1$은 후르비츠 다항식인가?]
아닙니다. $X^2$의 계수가 $0$이므로 (3)에 어긋납니다. (4)로 보아도 $a_{n-1} > 0$이 아닙니다.
:::
