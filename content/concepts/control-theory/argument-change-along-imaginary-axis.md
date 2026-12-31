---
title: 허수축을 따라 변하는 편각
title_en: Change of Argument along the Imaginary Axis
aliases: [허수축 위의 편각의 변화, 후르비츠 다항식, Hurwitz polynomial, stable polynomial, argument principle for polynomials]
kind: theorem
field: control-theory
msc: ["93D20", "30C15", "26C10"]
level: undergrad
summary: 허수축 위에 근이 없는 실계수 다항식의 값은 허수축을 아래에서 위로 지나는 동안 편각이 π(ℓ − r)만큼 변한다. ℓ과 r은 왼쪽 반평면과 오른쪽 반평면의 근의 개수이다.
requires: [polynomials-and-polynomial-functions, factorization-of-real-polynomials, polar-form, complex-exponential-function, integrals-of-real-rational-functions, periodicity-of-trigonometric-functions, intermediate-value-theorem, complex-field, finite-sum-of-reals]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.1절 Reminders on stability notions, p.58"
    checked: original
    note: "출처는 다항식의 근의 실수부가 모두 음수인지를 계수로 정하는 루스의 판정을 적고, 복소해석으로 증명할 수 있다고만 말한다. 이 항목은 그 증명에 쓸 편각의 셈을 적분 없이 일차인수마다 한다."
  - ref: holtz-hermite-biehler-routh-hurwitz
    loc: "2절 Proofs, Theorem 2 앞의 문단, p.2"
    checked: original
    note: "출처는 루스–후르비츠 판정을 다룬 책들의 증명이 코시 지표, 스튀름 열, 편각의 원리를 쓴다고 소개하고, 자신은 다른 길로 간다. 이 항목은 앞의 길에 쓰는 사실이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$p \in \mathbb{R}[X]$가 영다항식이 아니고 차수가 $n \ge 0$이라 하자. 복소수 $s$에서의 값을 $p(s)$로, $p$의 복소수 근을 줄여서 근으로 쓴다. $c$가 $p$의 최고차계수이면 [[polynomials-and-polynomial-functions|복소수 위에서의 인수분해]]에 의해
$$
p(s) = c(s - z_1)(s - z_2)\cdots(s - z_n)
$$
인 복소수 $z_1, \dots, z_n$이 있다. 이 열에서 실수부가 음수인 항의 개수를 $\ell$, 양수인 항의 개수를 $r$이라 하고 **왼쪽 반평면의 근의 개수**, **오른쪽 반평면의 근의 개수**라 한다. 같은 근은 나타나는 횟수만큼 센다.

**후르비츠 다항식.** $p$의 모든 근의 실수부가 음수일 때 $p$를 **후르비츠 다항식**(Hurwitz polynomial)이라 한다. $0$이 아닌 상수 다항식은 근이 없으므로 후르비츠 다항식이다.

$p$가 허수축 위에 근을 갖지 않는다고 하자. 곧 모든 실수 $\omega$에서 $p(i\omega) \ne 0$이다. 다음이 성립한다.

1. (연속인 편각) 연속함수 $\theta : \mathbb{R} \to \mathbb{R}$가 있어 모든 실수 $\omega$에서
   $$
   p(i\omega) = |p(i\omega)|\exp(i\theta(\omega))
   $$
   이다. $\theta_1$도 그러한 함수이면 어떤 정수 $k$가 있어 모든 $\omega$에서 $\theta_1(\omega) = \theta(\omega) + 2\pi k$이다.
2. (편각의 변화) (1)의 $\theta$는 $\omega$가 $\infty$로 갈 때와 $-\infty$로 갈 때 실수로 수렴하고, 두 극한의 차는
   $$
   \begin{aligned}
   &\lim_{\omega \to \infty}\theta(\omega) - \lim_{\omega \to -\infty}\theta(\omega) \\
   &\quad = \pi(\ell - r)
   \end{aligned}
   $$
   이다.
3. (안정한 경우) $\ell + r = n$이다. $p$가 후르비츠 다항식인 것은 정확히 (2)의 차가 $n\pi$일 때이다.
:::

:::english
Let $p \in \mathbb{R}[X]$ be nonzero of degree $n \ge 0$ with leading coefficient $c$, and write $p(s) = c(s - z_1)\cdots(s - z_n)$ with complex numbers $z_1, \dots, z_n$. Let $\ell$ be the number of terms of this list with negative real part and $r$ the number with positive real part, so that roots are counted with multiplicity. $p$ is a **Hurwitz polynomial** if all its complex roots have negative real part; a nonzero constant is Hurwitz.

Assume that $p(i\omega) \ne 0$ for all real $\omega$.

1. There is a continuous $\theta : \mathbb{R} \to \mathbb{R}$ with $p(i\omega) = |p(i\omega)|\exp(i\theta(\omega))$ for all $\omega$. Any other such function differs from $\theta$ by a constant $2\pi k$ with $k$ an integer.
2. The function $\theta$ has real limits as $\omega \to \infty$ and as $\omega \to -\infty$, and the first limit minus the second equals $\pi(\ell - r)$.
3. $\ell + r = n$, and $p$ is Hurwitz if and only if the difference in (2) equals $n\pi$.
:::

## 직관

복소평면에 못 하나를 $z$에 박고, 허수축을 아래에서 위로 걸어 올라가면서 못에서 나를 가리키는 화살표를 봅시다. 화살표가 $i\omega - z$입니다. 못이 왼쪽에 있으면 나는 못의 오른쪽을 지나갑니다. 화살표는 처음에 아래를, 나중에 위를 가리키며 그 사이에 오른쪽을 지나므로 반시계 방향으로 반 바퀴 돕니다. 못이 오른쪽에 있으면 화살표는 왼쪽을 지나며 시계 방향으로 반 바퀴 돕니다.

$p(i\omega)$는 이런 화살표를 모두 곱한 수이고, 복소수를 곱하면 편각은 더해집니다. 그래서 전체 편각은 왼쪽 못 하나마다 $\pi$씩 늘고 오른쪽 못 하나마다 $\pi$씩 줍니다. 최고차계수는 움직이지 않는 수이므로 변화에 아무 몫이 없습니다.

이 정리의 쓸모는 근을 모르고도 근의 자리를 셀 수 있다는 데 있습니다. $p(i\omega)$의 편각은 계수만으로 따라갈 수 있고, 그 변화를 보면 왼쪽과 오른쪽에 근이 몇 개씩 있는지 나옵니다.

## 증명

:::idea
일차식 $i\omega - z$의 편각을 아크탄젠트로 적고, 모두 더한다.
:::

:::hint
$z = a + ib$이고 $a > 0$이면 $i\omega - z = -(a - i(\omega - b))$로 고쳐 쓰십시오. 괄호 안의 실수부는 양수입니다.
:::

:::proof
**실수부가 양수인 수의 편각.** $u > 0$이고 $v$가 실수이면
$$
u + iv = |u + iv|\exp\bigl(i\arctan(v/u)\bigr)
$$
이다. $|u + iv| = u\sqrt{1 + (v/u)^2}$이고, [[integrals-of-real-rational-functions|아크탄젠트]]의 (1)의 (ii)에 의해 $\cos(\arctan(v/u))$와 $\sin(\arctan(v/u))$는 $1$과 $v/u$를 $\sqrt{1 + (v/u)^2}$으로 나눈 것이기 때문이다.

**일차식 하나.** $z = a + ib$이고 $a \ne 0$이라 하자. $\omega$에 대한 함수 $\theta_z$를 다음과 같이 정한다.
$$
\begin{aligned}
&\theta_z(\omega) \\
&=
\begin{cases}
\arctan\Bigl(\frac{\omega - b}{|a|}\Bigr) &(a < 0), \\[2ex]
\pi - \arctan\Bigl(\frac{\omega - b}{a}\Bigr) &(a > 0)
\end{cases}
\end{aligned}
$$
여기서 $a < 0$이면 $i\omega - z = |a| + i(\omega - b)$이므로 앞 문단에 의해 $i\omega - z = |i\omega - z|\exp(i\theta_z(\omega))$이다. $a > 0$이면 $i\omega - z = -(a - i(\omega - b))$이다. $\arctan(-x) = -\arctan x$이고 $\exp(i\pi) = -1$이므로 이때도 같은 식이 성립한다. $\theta_z$는 연속이다.

$\arctan$는 순증가이고 그 값 전체는 $(-\pi/2, \pi/2)$이므로 $\infty$에서 $\pi/2$로, $-\infty$에서 $-\pi/2$로 수렴한다. 따라서 $\theta_z$의 $\infty$에서의 극한에서 $-\infty$에서의 극한을 뺀 값은 $a < 0$이면 $\pi$, $a > 0$이면 $-\pi$이다.

**(1), (2)** $p$가 허수축 위에 근을 갖지 않으므로 모든 $j$에서 $\operatorname{Re}z_j \ne 0$이고 $\ell + r = n$이다. $c > 0$이면 $\theta_0 = 0$, $c < 0$이면 $\theta_0 = \pi$로 두면 $c = |c|\exp(i\theta_0)$이다. [[polar-form|극형식과 편각]]의 (5)에 의해 곱의 편각으로 편각의 합을 쓸 수 있으므로
$$
\theta(\omega) = \theta_0 + \sum_{j=1}^{n}\theta_{z_j}(\omega)
$$
는 (1)의 식을 만족하는 연속함수이다($n = 0$이면 합은 $0$이다). 두 극한의 차는 각 항의 차를 더한 $\pi\ell - \pi r$이다.

$\theta_1$도 (1)의 식을 만족하면 $\exp(i\theta_1(\omega)) = \exp(i\theta(\omega))$이므로 $(\theta_1(\omega) - \theta(\omega))/(2\pi)$는 언제나 정수이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)). 이것은 $\omega$의 연속함수이므로 두 정수 값을 가지면 [[intermediate-value-theorem|사잇값 정리]]에 의해 그 사이의 정수 아닌 값도 갖게 되어 모순이다. 따라서 하나의 정수 $k$이다. 상수를 더해도 극한의 차는 같으므로 (2)는 (1)을 만족하는 모든 함수에 대하여 성립한다.

**(3)** $r = n - \ell$이므로 $\ell - r = n - 2r$이다. 이것이 $n$인 것은 정확히 $r = 0$일 때이고, 허수축 위에 근이 없으므로 $r = 0$은 $p$가 후르비츠 다항식이라는 것과 같다.
:::

## 예시와 반례

:::example[이차식의 값이 그리는 곡선]
$p = X^2 + X + 1$이면 $p(i\omega) = (1 - \omega^2) + i\omega$입니다. $\omega < 0$이고 $|\omega|$가 아주 크면 이 점은 왼쪽 아래 멀리에 있고, 원점에서 본 방향은 음의 실수축에 가깝습니다. $\omega = -1$에서 $-i$, $\omega = 0$에서 $1$, $\omega = 1$에서 $i$를 지나 다시 왼쪽 위 멀리로 갑니다. 원점의 둘레를 반시계 방향으로 돌아 편각은 $-\pi$에서 $\pi$까지 $2\pi$만큼 늘어납니다. $n = 2$이므로 (3)에 의해 $p$는 후르비츠 다항식입니다. 근은 실수부가 $-1/2$인 두 수입니다.
:::

:::example[근이 양쪽에 하나씩 있는 경우]
$p = X^2 - 1$이면 $p(i\omega) = -\omega^2 - 1$은 언제나 음수입니다. $\theta$로 상수함수 $\pi$를 쓸 수 있고 편각의 변화는 $0$입니다. $\ell = r = 1$이므로 $\pi(\ell - r) = 0$과 맞습니다.
:::

:::counterexample[허수축 위에 근이 있는 경우]
$p = X$이면 $p(i\omega) = i\omega$는 $\omega < 0$에서 편각이 $-\pi/2$, $\omega > 0$에서 $\pi/2$이고 $\omega = 0$에서 $0$이 됩니다. $0$에서는 등식 $p(0) = |p(0)|\exp(i\theta(0))$이 $\theta(0)$이 무엇이든 성립하지만, $\theta$를 $0$에서 연속이 되게 잡을 수는 없습니다. 그래서 허수축 위에 근이 없다는 가정을 두었습니다.
:::

## 확인 질문

:::check[$p$가 허수축 위에 근이 없는 $0$이 아닌 다항식이고 편각의 변화가 $-n\pi$이면 근은 어디에 있는가?]
$\ell - r = -n$이고 $\ell + r = n$이므로 $\ell = 0$, $r = n$입니다. 모든 근의 실수부가 양수입니다.
:::

:::check[차수가 $3$이고 허수축 위에 근이 없는 다항식에서 편각의 변화로 나올 수 있는 값은 무엇인가?]
$\ell - r = 3 - 2r$이고 $r = 0, 1, 2, 3$이므로 $3\pi$, $\pi$, $-\pi$, $-3\pi$입니다. $0$은 나올 수 없습니다.
:::
