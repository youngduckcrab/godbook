---
title: 임계선 위의 완비 제타 함수
title_en: The Completed Zeta Function on the Critical Line
aliases: [임계선에서의 완비 제타 함수, "completed zeta function on the critical line", "Riemann Xi function"]
kind: theorem
field: number-theory
msc: ["11M06", "11M26"]
level: undergrad
summary: "실수 y 에 Υ(1/2 + iy) 를 대응시키면 실숫값을 갖는 연속인 짝함수가 된다. 이 함수를 코사인이 든 실수의 이상적분으로 적고, 두 점에서의 부호가 다르면 그 사이의 높이에서 제타 함수가 임계선 위에 영점을 가진다는 것을 사잇값 정리로 증명한다."
requires: [completed-zeta-function, zeta-on-the-punctured-plane, theta-function, nontrivial-zeros-of-zeta, complex-number, complex-field, cosine-and-sine, natural-logarithm, real-power, continuous-function, improper-integral-of-complex-valued-function, complex-conjugate, complex-power-of-a-positive-real, extended-gamma-function, theta-tail-integral, complex-derivative, continuity-of-complex-operations, composition-of-continuous-maps, intermediate-value-theorem]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.3절 First proof of the functional equation, p.12; 2.4절 Second proof of the functional equation, p.13; 2.5절 The Riemann Hypothesis, p.14"
    checked: original
    note: "출처는 Ξ(t) = ξ(1/2 + it) 로 쓰고, 함수 방정식의 대칭을 Ξ(t) 가 켤레에 대해 대칭이라는 말로 바꾼다(p.12). p.13 에는 s(1 − s) = t^2 + 1/4 을 써서 얻은, 코사인이 든 적분 표시가 있다. 출처의 ξ 는 Υ(s) 에 s(s − 1)/2 를 곱한 것이고 ψ 는 (𝖳 − 1)/2 이므로, (2)에 −(y^2 + 1/4)/2 를 곱하면 Ξ 의 적분 표시가 된다. 그렇게 곱하면 적분 앞의 인수는 −(t^2 + 1/4) 인데, p.13 에는 그 자리에 −2(t^2 + 1/4)^(−1) 로 인쇄되어 있다. p.14 는 γ 가 Ξ 의 영점인 것은 정확히 1/2 + iγ 가 ξ 의 영점일 때라고 적고 처음 몇 개의 계산값을 싣는다. 예시 '부호가 바뀌는 것으로 계산되는 곳'의 14.1347… 은 그 첫 값 14.134725… 와 같은 수이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
완비 제타 함수 $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 [[completed-zeta-function]], 제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], 세타 함수 $\mathsf{T}$는 [[theta-function]], 임계선은 [[nontrivial-zeros-of-zeta]]의 것이다. 복소수와 $i$는 [[complex-number]], 실수인 복소수를 실수로 읽는 약속은 [[complex-field]], 코사인은 [[cosine-and-sine]], 자연로그 $\ln$은 [[natural-logarithm]], 양의 실수의 실수 거듭제곱은 [[real-power]], 연속함수는 [[continuous-function]]의 것이다. $[1, \infty)$ 위의 이상적분은 [[improper-integral-of-complex-valued-function]]의 것이고, 실함수의 이상적분도 같은 기호로 쓴다.

$y$가 실수이면 $\frac{1}{2} + iy$는 $0$도 $1$도 아니다. 아래 (1)에 의해 $\Upsilon(\frac{1}{2} + iy)$는 실수인 복소수이므로, 이것을 실수로 읽어
$$
v(y) = \Upsilon\Bigl(\frac{1}{2} + iy\Bigr)
$$
로 정한 함수를 $v : \mathbb{R} \to \mathbb{R}$라 하자. $v$는 이 항목에서 정한 이름이다. 다음이 성립한다. 아래에서 $y$는 실수이다.

1. (**실수**) $\Upsilon(\frac{1}{2} + iy)$는 실수인 복소수이다. $v(y) = 0$인 것은 정확히 $\zeta(\frac{1}{2} + iy) = 0$일 때이다.
2. (**적분 표시**) 다음 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   v(y) &= \int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,t^{-3/4} \\
   &\qquad \cdot \cos\Bigl(\frac{y \ln t}{2}\Bigr)\,dt \\
   &\quad - \frac{4}{1 + 4y^2}
   \end{aligned}
   $$
   이다.
3. (짝함수와 연속) $v(-y) = v(y)$이고 $v$는 연속함수이다.
4. (**부호가 바뀌면 영점**) $y_1 < y_2$이고 $v(y_1)$과 $v(y_2)$ 가운데 하나는 양수이고 하나는 음수이면, $y_1 < y < y_2$이고 $\zeta(\frac{1}{2} + iy) = 0$인 실수 $y$가 있다.
5. (높이가 $3$ 이하인 곳) $|y| \le 3$이면 $v(y) < 0$이다.
:::

:::english
The completed zeta function $\Upsilon : \mathbb{C} - \{0, 1\} \to \mathbb{C}$ is that of its own entry, the zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ that of the entry on the zeta function on the punctured plane, the theta function $\mathsf{T}$ that of its own entry, and the critical line that of the entry on nontrivial zeros. Complex numbers and $i$ are those of the entry on complex numbers, the convention for reading a complex number that is real as a real number that of the entry on the field of complex numbers, the cosine that of the entry on cosine and sine, the natural logarithm $\ln$ that of its own entry, real powers of positive real numbers those of the entry on real powers, and continuous functions those of the entry on continuous functions. Improper integrals over $[1, \infty)$ are those of the entry on improper integrals of complex-valued functions, and improper integrals of real functions are written with the same symbol.

If $y$ is a real number, then $\frac{1}{2} + iy$ is neither $0$ nor $1$. By (1) below, $\Upsilon(\frac{1}{2} + iy)$ is a complex number that is real; reading it as a real number, let $v : \mathbb{R} \to \mathbb{R}$ be the function defined by
$$
v(y) = \Upsilon\Bigl(\frac{1}{2} + iy\Bigr) .
$$
The name $v$ is that of this entry. The following hold. Below, $y$ is a real number.

1. (**Real values**) $\Upsilon(\frac{1}{2} + iy)$ is a complex number that is real. $v(y) = 0$ exactly when $\zeta(\frac{1}{2} + iy) = 0$.
2. (**Integral representation**) The following improper integral converges absolutely, and
   $$
   \begin{aligned}
   v(y) &= \int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,t^{-3/4} \\
   &\qquad \cdot \cos\Bigl(\frac{y \ln t}{2}\Bigr)\,dt \\
   &\quad - \frac{4}{1 + 4y^2} .
   \end{aligned}
   $$
3. (Even and continuous) $v(-y) = v(y)$, and $v$ is a continuous function.
4. (**A change of sign gives a zero**) If $y_1 < y_2$ and one of $v(y_1)$ and $v(y_2)$ is positive and the other is negative, then there is a real number $y$ with $y_1 < y < y_2$ and $\zeta(\frac{1}{2} + iy) = 0$.
5. (Heights at most $3$) If $|y| \le 3$, then $v(y) < 0$.
:::

## 직관

임계선은 $\Upsilon$의 두 대칭이 만나는 곳입니다. $s = \frac{1}{2} + iy$이면 $1 - s$와 $\overline{s}$가 같은 점 $\frac{1}{2} - iy$입니다. 한 대칭은 두 점에서의 값이 같다고 하고, 다른 대칭은 두 값이 서로 켤레라고 합니다. 자기 켤레와 같은 복소수는 실수이므로, 임계선 위에서 $\Upsilon$의 값은 실수입니다.

이것이 왜 쓸모 있는지는 영점을 찾을 때 드러납니다. 복소수값 함수가 $0$이 되는지는 값을 어림하는 것만으로 확인하기 어렵습니다. 아주 작은 값과 $0$을 구별할 수 없기 때문입니다. 실숫값 연속함수라면 다릅니다. 한 점에서 음수이고 다른 점에서 양수라는 것은 어림으로 확인할 수 있고, 그러면 사이 어딘가에서 정확히 $0$이 됩니다. 값을 정확히 몰라도 영점이 있다는 결론을 얻고, 그 영점이 임계선에 가까운 것이 아니라 바로 임계선 위에 있다는 것까지 알게 됩니다.

$\zeta(\frac{1}{2} + iy)$ 자체는 대개 실수가 아닙니다. 실수가 되는 것은 $\pi^{-s/2}\,\Gamma(s/2)$를 곱한 다음입니다.

## 증명

:::idea
$\overline{s} = 1 - s$라는 것과 $\Upsilon$의 두 대칭으로 실수임을 보인다. 적분 표시는 $\mathsf{W}(s)$의 정의식에서 두 거듭제곱이 서로 켤레가 되는 것을 쓴다.
:::

:::hint
$s = \frac{1}{2} + iy$이면 $\frac{s}{2} - 1 = -\frac{3}{4} + \frac{iy}{2}$이다. $\frac{1 - s}{2} - 1$은 무엇인가? 두 지수로 쓴 $t$의 거듭제곱을 더하면 어떤 실수가 되는가?
:::

:::proof
$s = \frac{1}{2} + iy$로 쓴다. $\operatorname{Re} s = \frac{1}{2}$이므로 $s$는 $0$도 $1$도 아니다. $1 - s = \frac{1}{2} - iy = \overline{s}$이다.

**1단계: (1).** [[completed-zeta-function]]의 (4)와 (2)에 의해 $\overline{\Upsilon(s)} = \Upsilon(\overline{s}) = \Upsilon(1 - s) = \Upsilon(s)$이다. [[complex-conjugate]]의 (4)에 의해 $\Upsilon(s)$는 실수인 복소수이다.

$s$는 $0, -2, -4, \dots$ 가운데 어느 것도 아니므로 [[zeta-on-the-punctured-plane]]의 (2)의 (ii)에 의해 $\Upsilon(s) = \pi^{-s/2}\,\Gamma(\frac{s}{2})\,\zeta(s)$이고, $\pi^{-s/2}$과 $\Gamma(\frac{s}{2})$는 $0$이 아니다([[complex-power-of-a-positive-real]]의 (2), [[extended-gamma-function]]의 (1)의 (ii)). 따라서 $v(y) = 0$인 것은 정확히 $\zeta(s) = 0$일 때이다.

**2단계: (2).** [[theta-tail-integral]]의 정의에 의해
$$
\begin{aligned}
\mathsf{W}(s) &= \frac{1}{2}\int_1^\infty \bigl(\mathsf{T}(t) - 1\bigr) \\
&\qquad \cdot \bigl(t^{s/2 - 1} + t^{(1 - s)/2 - 1}\bigr)\,dt
\end{aligned}
$$
이고 이 이상적분은 절대수렴한다(같은 항목의 (1)). $\frac{s}{2} - 1 = -\frac{3}{4} + \frac{iy}{2}$이고 $\frac{1 - s}{2} - 1 = -\frac{3}{4} - \frac{iy}{2}$이다. [[complex-power-of-a-positive-real]]의 (4)와 [[cosine-and-sine]]의 (3)에 의해 $t \ge 1$에서
$$
\begin{aligned}
&t^{s/2 - 1} + t^{(1 - s)/2 - 1} \\
&\quad = 2\,t^{-3/4}\cos\Bigl(\frac{y \ln t}{2}\Bigr)
\end{aligned}
$$
이다. 사인이 든 두 항은 부호가 반대여서 사라진다. 피적분함수가 실숫값이므로 [[improper-integral-of-complex-valued-function]]의 (2)에 의해 $\mathsf{W}(s)$는 (2)의 실수 이상적분의 값이고, 이 이상적분은 절대수렴한다.

또 $s(1 - s) = (\frac{1}{2} + iy)(\frac{1}{2} - iy) = \frac{1}{4} + y^2$이므로 $\frac{1}{s(1 - s)} = \frac{4}{1 + 4y^2}$이다. [[completed-zeta-function]]의 (1)의 $\Upsilon(s) = \mathsf{W}(s) - \frac{1}{s(1 - s)}$에 넣으면 (2)이다.

**3단계: (3).** [[completed-zeta-function]]의 (2)에 의해 $v(-y) = \Upsilon(1 - s) = \Upsilon(s) = v(y)$이다. $\Upsilon$은 정칙함수이므로 연속이고([[completed-zeta-function]]의 (1), [[complex-derivative]]의 (3)), $y$에서의 값이 $\frac{1}{2} + iy$인 함수도 연속이다([[continuity-of-complex-operations]]의 (2)와 (3)). 연속함수의 합성은 연속이고([[composition-of-continuous-maps|연속함수의 합성]]의 (1)) 실수부를 취하는 함수도 연속이므로, $v(y) = \operatorname{Re} \Upsilon(\frac{1}{2} + iy)$로 정한 $v$는 연속이다.

**4단계: (4).** $v$를 $[y_1, y_2]$로 제한한 함수에 [[intermediate-value-theorem]]의 (1)을 쓰면 $y_1 < y < y_2$이고 $v(y) = 0$인 $y$가 있다. (1)에 의해 $\zeta(\frac{1}{2} + iy) = 0$이다.

**5단계: (5).** $y = 0$이면 (2)의 코사인은 $1$이므로 $v(0) = \mathsf{W}(\frac{1}{2}) - 4$이다. [[theta-tail-integral]]의 (5)의 (ii)에 의해 $|\mathsf{W}(\frac{1}{2})| < 1$이므로 $v(0) < 0$이다. 어떤 $y$에서 $|y| \le 3$이고 $v(y) \ge 0$이라고 하자. $v(y) = 0$이면 (1)에 의해 $\zeta(\frac{1}{2} + iy) = 0$이고, $v(y) > 0$이면 $y \ne 0$이고 (4)에 의해 $0$과 $y$ 사이의 실수 $y'$에서 $\zeta(\frac{1}{2} + iy') = 0$이다. 어느 쪽이든 실수부가 $\frac{1}{2}$이고 허수부의 절댓값이 $3$ 이하인 $\zeta$의 영점이 있다. 실수부가 양수이므로 이것은 자명하지 않은 영점이고, [[nontrivial-zeros-of-zeta]]의 (3)과 어긋난다.
:::

## 예시와 반례

:::example[y = 0 에서의 값]
$v(0) = \Upsilon(\frac{1}{2}) = \mathsf{W}(\frac{1}{2}) - 4$입니다. $\mathsf{W}(\frac{1}{2})$은 약 $0.0230$이고 $v(0)$은 약 $-3.9770$입니다. $y$가 작을 때는 뺄 항 $\frac{4}{1 + 4y^2}$이 값을 거의 정합니다. $v(1)$은 약 $-0.7772$이고, 이때 $\frac{4}{1 + 4y^2} = 0.8$입니다.
:::

:::example[부호가 바뀌는 것으로 계산되는 곳]
수치로 계산하면 $v(14)$는 약 $-2.05 \cdot 10^{-6}$이고 $v(15)$는 약 $6.27 \cdot 10^{-6}$입니다. 계산의 오차가 이 값들보다 작다는 것까지 증명하면, (4)에 의해 $14 < y < 15$인 어떤 $y$에서 $\zeta(\frac{1}{2} + iy) = 0$이라는 결론이 나옵니다. 알려진 계산값은 $y = 14.1347\ldots$입니다. 이 강의는 그 오차 어림을 하지 않으므로, 이 예는 영점이 있다는 증명이 아니라 (4)를 어떻게 쓰는지를 보이는 것입니다.
:::

:::counterexample[인수를 곱하지 않은 제타 함수]
$\zeta(\frac{1}{2} + i)$는 약 $0.1439 - 0.7221i$이고 실수가 아닙니다. (1)에서 실수라고 한 것은 $\Upsilon(\frac{1}{2} + iy)$입니다. 그래서 $\zeta(\frac{1}{2} + iy)$에 바로 사잇값 정리를 쓸 수는 없습니다.
:::

:::counterexample[(4)를 거꾸로 읽기]
$v$의 부호가 바뀌지 않는다고 해서 그 구간에 영점이 없다고 할 수는 없습니다. 실숫값 연속함수가 $0$에 닿기만 하고 부호를 바꾸지 않을 수 있기 때문입니다. $(y - 1)^2$은 $1$에서 $0$이지만 어디에서도 음수가 아닙니다. (4)는 부호가 바뀌면 영점이 있다는 한 방향의 말입니다.
:::

## 확인 질문

:::check[임계선이 아닌 세로 직선]
$\operatorname{Re} s = \frac{1}{3}$인 직선 위에서도 1단계의 논법으로 $\Upsilon(s)$가 실수라고 할 수 있나요?

**답.** 없습니다. $s = \frac{1}{3} + iy$이면 $\overline{s} = \frac{1}{3} - iy$이고 $1 - s = \frac{2}{3} - iy$입니다. 두 점이 달라서 두 대칭을 이어 붙일 수 없습니다. $\overline{s} = 1 - s$인 것은 정확히 $\operatorname{Re} s = \frac{1}{2}$일 때입니다.
:::

:::check[음수인 y]
$v(14) < 0 < v(15)$라는 것이 증명되었다고 합시다. $\zeta(\frac{1}{2} + iy) = 0$인 음수 $y$에 대해서는 무엇을 알 수 있나요?

**답.** $v$가 짝함수이므로 $v(-15) > 0 > v(-14)$이고, $-15 < y < -14$인 영점이 있습니다. $14$와 $15$ 사이의 영점의 부호를 바꾼 것이 바로 그런 $y$입니다.
:::

:::check[완비 제타 함수의 극]
$\Upsilon$은 $0$과 $1$에서 정의되지 않는데 $v$는 왜 모든 실수에서 정의되나요?

**답.** 임계선 위의 점은 실수부가 $\frac{1}{2}$이라 $0$이나 $1$과 만나지 않습니다. (2)의 식에서도 분모 $1 + 4y^2$은 $0$이 되지 않습니다.
:::
