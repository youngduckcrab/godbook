---
title: 3-4-1 부등식
title_en: The 3-4-1 Inequality
aliases: [삼사일 부등식, 제타 함수의 로그 도함수의 3-4-1 부등식, 3-4-1 trigonometric inequality]
kind: lemma
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "3 + 4cos x + cos 2x 는 2(1 + cos x)² 과 같아서 0 이상이다. 이것을 제타 함수의 로그 도함수의 급수에 항마다 쓰면, u, u + it, u + 2it 에서의 값의 실수부를 3 : 4 : 1 로 더한 것이 0 이상이다."
requires: [riemann-zeta-function, logarithmic-derivative-of-zeta, von-mangoldt-function, cosine-and-sine, trigonometric-addition-formulas, real-power, natural-logarithm, sum-of-a-series, complex-number, complex-field, order-properties-of-reals]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "Theorem 6.1 의 증명, pp.11–12; Lemma 5.5, p.11"
    checked: original
    note: "출처는 식 3 + 4 cos x + cos 2x = 2(1 + cos x)² ≥ 0 을 적고, log|ζ(s)| 를 0 이상인 계수 c_n 의 급수 Σ c_n cos(t log n)/n^σ 로 나타낸 Lemma 5.5 에 써서 3 log|ζ(s)| + 4 log|ζ(s + it)| + log|ζ(s + 2it)| ≥ 0 을 얻는다. (1)은 같은 식이고, (2)는 log|ζ| 대신 −ζ′/ζ 의 급수에 같은 식을 쓴 것이다."
  - ref: mathlib4-zeta
    loc: "re_log_comb_nonneg', Nonvanishing.lean:227–245; norm_LSeries_product_ge_one, 288–309"
    checked: original
    note: "출처는 0 ≤ a < 1, |z| = 1 일 때 −log(1 − a), −log(1 − az), −log(1 − az²) 의 실수부를 3, 4, 1 배로 더한 것이 0 이상임을 2aⁿ(Re zⁿ + 1)² ≥ 0 으로 보이고, 소수마다 더해 |L(χ⁰, 1 + x)³ L(χ, 1 + x + iy)⁴ L(χ², 1 + x + 2iy)| ≥ 1 을 얻는다. zⁿ 의 실수부가 cos 이므로 (1)과 같은 식이다."
  - ref: hol-light-prime-number-theorem
    loc: "ZETA_MULTIPLE_BOUND, pnt.ml:613–755"
    checked: original
    note: "출처의 부등식은 지수가 3, 4, 2 인 꼴 1 ≤ |ζ(x)³ ζ(x + iy)⁴ ζ(x + 2iy)²| 이고, (2)와는 다른 부등식이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
코사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 제타 함수 $\zeta$는 [[riemann-zeta-function|리만 제타 함수]], 로그 도함수 $\zeta'(s)/\zeta(s)$는 [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]], 폰 망골트 함수 $\Lambda$는 [[von-mangoldt-function|폰 망골트 함수]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 합 $\sum_{n=1}^{\infty}$은 [[sum-of-a-series|급수의 합의 기호]]의 것이다. 다음이 성립한다.

1. (**3-4-1 부등식**) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &3 + 4\cos x + \cos(2x) \\
   &\quad = 2(1 + \cos x)^2 \ge 0
   \end{aligned}
   $$
   이다.
2. (**로그 도함수의 꼴**) $u$, $t$가 실수이고 $1 < u$이면, $u$, $u + it$, $u + 2it$의 실수부는 모두 $u$이고
   $$
   \begin{aligned}
   &3\operatorname{Re}\Bigl(-\frac{\zeta'(u)}{\zeta(u)}\Bigr) \\
   &\quad + 4\operatorname{Re}\Bigl(-\frac{\zeta'(u + it)}{\zeta(u + it)}\Bigr) \\
   &\quad + \operatorname{Re}\Bigl(-\frac{\zeta'(u + 2it)}{\zeta(u + 2it)}\Bigr) \\
   &= \sum_{n=1}^{\infty} 2\Lambda(n)\,n^{-u} \\
   &\qquad \cdot \bigl(1 + \cos(t \ln n)\bigr)^2 \\
   &\ge 0
   \end{aligned}
   $$
   이다. $t = 0$이거나 $t < 0$이어도 된다.
:::

:::english
Cosine is that of the entry on cosine and sine. The zeta function $\zeta$, the logarithmic derivative $\zeta'(s)/\zeta(s)$, the von Mangoldt function $\Lambda$ and the natural logarithm $\ln$ are those of their own entries. $\operatorname{Re}$, the convention of writing a real number in place of a complex number, and the sum $\sum_{n=1}^{\infty}$ are those of the entries on complex numbers, the field of complex numbers and the notation for the sum of a series. The following hold.

1. (**The 3-4-1 inequality**) For every real number $x$,
   $$
   \begin{aligned}
   &3 + 4\cos x + \cos(2x) \\
   &\quad = 2(1 + \cos x)^2 \ge 0.
   \end{aligned}
   $$
2. (**The form for the logarithmic derivative**) If $u$, $t$ are real numbers and $1 < u$, then $u$, $u + it$, $u + 2it$ all have real part $u$ and
   $$
   \begin{aligned}
   &3\operatorname{Re}\Bigl(-\frac{\zeta'(u)}{\zeta(u)}\Bigr) \\
   &\quad + 4\operatorname{Re}\Bigl(-\frac{\zeta'(u + it)}{\zeta(u + it)}\Bigr) \\
   &\quad + \operatorname{Re}\Bigl(-\frac{\zeta'(u + 2it)}{\zeta(u + 2it)}\Bigr) \\
   &= \sum_{n=1}^{\infty} 2\Lambda(n)\,n^{-u} \\
   &\qquad \cdot \bigl(1 + \cos(t \ln n)\bigr)^2 \\
   &\ge 0.
   \end{aligned}
   $$
   Here $t = 0$ and $t < 0$ are allowed.
:::

## 직관

$\cos x$와 $\cos(2x)$는 서로 묶여 있습니다. $\cos x$가 $-1$에 가까우면 $\cos(2x)$는 $1$에 가까울 수밖에 없습니다. 시소의 한쪽이 바닥에 닿으면 다른 쪽이 가장 높이 올라가는 것과 비슷합니다. 비유와 다른 점은 거꾸로는 성립하지 않는다는 것입니다. $\cos(2x)$가 $1$이어도 $\cos x$는 $1$일 수 있습니다. 이 묶임을 부등식 하나로 적은 것이 (1)입니다.

(2)는 이 부등식을 $\zeta$로 옮긴 것입니다. $-\zeta'(s)/\zeta(s)$는 $\Lambda(n)\,n^{-s}$의 합이고, $s = u + it$에서 그 실수부는 $\Lambda(n)\,n^{-u}$에 $\cos(t \ln n)$을 곱한 것의 합입니다. $t$를 $2t$로 바꾸면 각이 두 배가 됩니다. $\Lambda(n) \ge 0$이므로 (1)에 $\Lambda(n)\,n^{-u}$을 곱해 항마다 더해도 $0$ 이상입니다. 그래서 $u + it$에서의 값이 크게 음수가 되면 $u$와 $u + 2it$에서의 값이 그것을 메워야 합니다.

## 증명

"로그 (n)"은 [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의, "합 (n)"은 [[sum-of-a-series|급수의 합의 기호]]의 번호입니다.

:::idea
배각 공식으로 (1)을 얻고, (1)을 $x = t \ln n$으로 써서 $\Lambda(n)\,n^{-u} \ge 0$을 곱해 더한다.
:::

:::hint
$\cos(2x) = 2(\cos x)^2 - 1$을 넣어 $\cos x$만의 식으로 적어 보라.
:::

:::proof
**1의 증명.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos(2x) = 2(\cos x)^2 - 1$이다. 따라서
$$
\begin{aligned}
&3 + 4\cos x + \cos(2x) \\
&\quad = 2 + 4\cos x + 2(\cos x)^2 \\
&\quad = 2(1 + \cos x)^2
\end{aligned}
$$
이고, 실수의 제곱은 $0$ 이상이다([[order-properties-of-reals|실수의 순서의 성질]]의 (5)).

**2의 증명.** $t$가 실수이므로 세 수의 실수부는 모두 $u$이고, $1 < u$이므로 로그 (3)을 세 수에 쓸 수 있다. 허수부가 $0$, $t$, $2t$이고 [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos(0 \cdot \ln n) = 1$이다. $n$번째 항이
$$
\begin{aligned}
A_n &= \Lambda(n)\,n^{-u}, \\
B_n &= \Lambda(n)\,n^{-u}\cos(t \ln n), \\
C_n &= \Lambda(n)\,n^{-u}\cos(2t \ln n)
\end{aligned}
$$
인 세 실수열의 급수는 수렴하고, 그 합은 차례로 $u$, $u + it$, $u + 2it$에서의 $-\zeta'/\zeta$의 값의 실수부이다. 합 (3)을 두 번 쓰면 $3A_n + 4B_n + C_n$의 급수는 수렴하고, 그 합은 구하는 등식의 왼쪽이다. (1)을 $x = t \ln n$으로 쓰면
$$
\begin{aligned}
&3A_n + 4B_n + C_n \\
&\quad = 2\Lambda(n)\,n^{-u}\bigl(1 + \cos(t \ln n)\bigr)^2
\end{aligned}
$$
이므로 등식이 성립한다. [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)에 의해 $0 \le \Lambda(n)$이고 [[real-power|양수의 실수 거듭제곱]]의 (4)의 (i)에 의해 $0 < n^{-u}$이므로 모든 항이 $0$ 이상이다. 합 (4)의 (ii)에 의해 합도 $0$ 이상이다. $\blacksquare$
:::

## 예시와 반례

:::example[$x = \pi$와 $x = \tfrac{2\pi}{3}$에서의 값]
$x = \pi$이면 $\cos x = -1$, $\cos(2x) = 1$이므로 $3 - 4 + 1 = 0$입니다. 오른쪽도 $2(1 - 1)^2 = 0$입니다. $x = \tfrac{2\pi}{3}$이면 $\cos x = -\tfrac{1}{2}$이고 $\cos(2x) = 2 \cdot \tfrac{1}{4} - 1 = -\tfrac{1}{2}$이므로 $3 - 2 - \tfrac{1}{2} = \tfrac{1}{2} = 2 \cdot \bigl(\tfrac{1}{2}\bigr)^2$입니다.
:::

:::example[$u = 2$, $t = \pi/\ln 2$에서의 세 값]
이때 $n = 2$에서 $\cos(t \ln 2) = \cos \pi = -1$이므로 (2)의 합에서 $n = 2$의 항은 $0$입니다. 계산하면 세 실수부는 차례로 $0.5699\ldots$, $-0.1038\ldots$, $0.0986\ldots$이고, $3$배, $4$배, $1$배로 더하면 $1.3932\ldots$입니다. 가운데 값이 음수여도 합은 $0$ 이상입니다.
:::

:::counterexample[계수 $3$을 $2$로 줄이면]
$2 + 4\cos x + \cos(2x)$는 $x = \pi$에서 $2 - 4 + 1 = -1$로 음수입니다. $4$와 $1$을 그대로 두면 $3$보다 작은 상수로는 모든 $x$에서 $0$ 이상일 수 없습니다.
:::

## 확인 질문

:::check[$t = 0$이면 (2)는 무엇을 말하는가?]
세 수가 모두 $u$이므로 왼쪽은 $8\operatorname{Re}(-\zeta'(u)/\zeta(u))$이고, 오른쪽은 $\sum 2\Lambda(n)\,n^{-u} \cdot 4 = 8\sum \Lambda(n)\,n^{-u}$입니다. $-\zeta'(u)/\zeta(u)$가 $0$ 이상이라는 것만 남습니다.
:::

:::check[$n = 1$의 항은 (2)의 합에 얼마를 보태는가?]
$0$입니다. $\cos(t \ln 1) = \cos 0 = 1$이어서 $(1 + \cos(t \ln 1))^2 = 4$이지만, $\Lambda(1) = 0$이 곱해집니다.
:::
