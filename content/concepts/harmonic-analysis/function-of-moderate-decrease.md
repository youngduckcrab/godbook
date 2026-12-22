---
title: 알맞게 감소하는 함수
title_en: Functions of Moderate Decrease
aliases: [적당히 감소하는 함수, 1/(1+x²) 로 눌리는 연속함수, functions of moderate decrease, moderately decreasing function, continuous function dominated by 1/(1+x^2)]
kind: definition
field: harmonic-analysis
msc: ["42A38", "26A42"]
level: undergrad
summary: "실수 전체에서 연속이고 어떤 상수 A 에 대하여 절댓값이 A/(1+x²) 이하인 복소수값 함수를 알맞게 감소하는 함수라 한다. 실수 전체 위의 이상적분이 절대수렴하고, 자른 적분과의 차이가 상수 A 만으로 어림되며, 합과 곱, 평행이동, 크기 바꾸기에 닫혀 있고 고르게 연속이다."
requires: [complex-number, complex-field, complex-conjugate, modulus-of-complex-number, continuous-map, uniformly-continuous-map, continuity-of-complex-operations, improper-integral-of-complex-valued-function, definition-of-pi, integral-of-inverse-powers-of-one-plus-square, calculus-of-complex-valued-improper-integrals, p-integrals, complex-triangle-inequality, composition-of-continuous-maps, closed-interval-is-compact, continuous-on-compact-is-uniformly-continuous]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Notation (p.79), Theorem 14.2 (p.80); 23장 Periodization and Poisson summation, Theorem 23.5 의 식 (23.1) (p.137)"
    checked: original
    note: "출처는 푸리에 변환을 L¹ 함수에 대해 정의한다. 이 항목의 함수는 연속이고 이상적분이 절대수렴하므로 L¹ 함수의 일부이다. 출처의 Notation 은 무한대에서 0 으로 가는 연속함수의 공간을 C₀(ℝ^d) 로 쓰며, (4)의 끝값이 0 이라는 것이 이 항목의 함수가 거기에 든다는 말이다. 같은 곳에 무한대에서의 행동 때문에 L² 에는 들고 L¹ 에는 들지 않는 예로 1/(1 + |x|) 가 있고, 반례 '이상적분이 발산하는 함수: 1/(1 + |x|)'가 같은 함수를 쓴다. 출처의 푸아송 합 공식(Theorem 23.5)은 |f(x)| ≤ C/(1 + |x|)^{d+ε} 를 가정하는데, d = 1, ε = 1 이면 상수를 바꾸어 이 항목의 조건과 같은 조건이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$와 $\mathbb{C}$에는 보통의 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]], 고르게 연속은 [[uniformly-continuous-map|거리공간 사이의 고르게 연속인 사상]]의 것이다. $f + g$, $wf$, $fg$, $\overline{f}$, $|f|$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이다. 이상적분 $\int_{-\infty}^{\infty} f$, 절대수렴, 왼쪽·오른쪽 끝값은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]에서 구간을 $\mathbb{R}$로 둔 것이다. 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

**알맞게 감소하는 함수.** $f : \mathbb{R} \to \mathbb{C}$를 함수라 하고 $A$를 $0$ 이상인 실수라 하자. $f$가 **상수 $A$로 알맞게 감소한다**는 것은 정확히 $f$가 연속이고 모든 실수 $x$에서
$$
|f(x)| \le \frac{A}{1 + x^2}
$$
일 때이다. $f$가 **알맞게 감소한다**(of moderate decrease)는 것은 정확히 그런 실수 $A \ge 0$이 있을 때이다. 실함수 $g : \mathbb{R} \to \mathbb{R}$에 대해서는 $\iota \circ g$가 알맞게 감소할 때 $g$가 알맞게 감소한다고 하고, 상수도 같게 말한다.

다음이 성립한다. 아래에서 $f$는 상수 $A$로, $g$는 상수 $B$로 알맞게 감소하는 함수 $\mathbb{R} \to \mathbb{C}$이고, $w$는 복소수, $m$, $k$는 실수이며 $m \ne 0$이다.

1. (적분과 꼬리)
   - (i) $\int_{-\infty}^{\infty} \frac{1}{1 + x^2}\,dx = \pi$이다. $f$의 이상적분은 절대수렴하고
     $$
     \begin{aligned}
     &\Bigl|\int_{-\infty}^{\infty} f(x)\,dx\Bigr| \\
     &\quad \le \int_{-\infty}^{\infty} |f(x)|\,dx \le \pi A
     \end{aligned}
     $$
     이다.
   - (ii) $R > 0$이고 $c \le -R$, $R \le d$이면
     $$
     \begin{aligned}
     &\Bigl|\int_{-\infty}^{\infty} f - \int_c^d f\Bigr| \\
     &\quad \le \int_{-\infty}^{\infty} |f| - \int_c^d |f| \\
     &\quad \le \frac{2A}{R}
     \end{aligned}
     $$
     이다.
2. (연산)
   - (i) $f + g$는 상수 $A + B$로, $wf$는 상수 $|w|A$로, $\overline{f}$와 $|f|$는 상수 $A$로 알맞게 감소한다.
   - (ii) $h : \mathbb{R} \to \mathbb{C}$가 연속이고 $C \ge 0$이 모든 실수 $x$에서 $|h(x)| \le C$인 실수이면 $hf$는 상수 $CA$로 알맞게 감소한다. 특히 $fg$는 상수 $AB$로 알맞게 감소한다.
3. (옮기기와 크기 바꾸기)
   - (i) 모든 실수 $x$, $y$에서 $1 + (x + y)^2 \le 2(1 + x^2)(1 + y^2)$이다.
   - (ii) $x$에서의 값이 $f(x + k)$인 함수는 상수 $2(1 + k^2)A$로 알맞게 감소한다.
   - (iii) $x$에서의 값이 $f(mx)$인 함수는 상수 $(1 + m^{-2})A$로 알맞게 감소한다.
4. (유계, 끝값, 고른 연속) 모든 실수 $x$에서 $|f(x)| \le A$이다. $f$의 왼쪽 끝값과 오른쪽 끝값은 모두 $0$이고, $f$는 고르게 연속이다.
5. (판정) $u : \mathbb{R} \to \mathbb{C}$가 연속이고 $B_0$, $B_2$가 실수이며 모든 실수 $x$에서 $|u(x)| \le B_0$이고 $x^2|u(x)| \le B_2$이면, $u$는 상수 $B_0 + B_2$로 알맞게 감소한다.
:::

:::english
Complex numbers, the operations of the field $\mathbb{C}$, the map $\iota$, the convention for writing real numbers in place of complex ones, conjugates and moduli are those of their entries. $\mathbb{R}$ and $\mathbb{C}$ carry their usual metrics; continuity is that of the entry on continuous maps between topological spaces, and uniform continuity that of the entry on uniformly continuous maps between metric spaces. The functions $f + g$, $wf$, $fg$, $\overline{f}$, $|f|$ are those of the preamble of the entry on continuity of complex operations. The improper integral $\int_{-\infty}^{\infty} f$, absolute convergence, and the left and right end values are those of the entry on the improper integral of a complex-valued function with the interval $\mathbb{R}$. The number $\pi$ is that of its entry.

**Functions of moderate decrease.** Let $f : \mathbb{R} \to \mathbb{C}$ be a function and let $A$ be a real number with $A \ge 0$. We say that $f$ is **of moderate decrease with constant $A$** exactly when $f$ is continuous and
$$
|f(x)| \le \frac{A}{1 + x^2}
$$
for every real $x$. We say that $f$ is **of moderate decrease** exactly when such a real number $A \ge 0$ exists. A real-valued function $g : \mathbb{R} \to \mathbb{R}$ is said to be of moderate decrease when $\iota \circ g$ is, with the same constant.

The following hold. Here $f$ and $g$ are functions $\mathbb{R} \to \mathbb{C}$ of moderate decrease with constants $A$ and $B$ respectively, $w$ is a complex number, and $m$, $k$ are real numbers with $m \ne 0$.

1. (Integral and tails)
   - (i) $\int_{-\infty}^{\infty} \frac{1}{1 + x^2}\,dx = \pi$. The improper integral of $f$ converges absolutely, and
     $$
     \begin{aligned}
     &\Bigl|\int_{-\infty}^{\infty} f(x)\,dx\Bigr| \\
     &\quad \le \int_{-\infty}^{\infty} |f(x)|\,dx \le \pi A.
     \end{aligned}
     $$
   - (ii) If $R > 0$, $c \le -R$ and $R \le d$, then
     $$
     \begin{aligned}
     &\Bigl|\int_{-\infty}^{\infty} f - \int_c^d f\Bigr| \\
     &\quad \le \int_{-\infty}^{\infty} |f| - \int_c^d |f| \\
     &\quad \le \frac{2A}{R}.
     \end{aligned}
     $$
2. (Operations)
   - (i) $f + g$ is of moderate decrease with constant $A + B$, $wf$ with constant $|w|A$, and $\overline{f}$ and $|f|$ with constant $A$.
   - (ii) If $h : \mathbb{R} \to \mathbb{C}$ is continuous and $C \ge 0$ is a real number with $|h(x)| \le C$ for every real $x$, then $hf$ is of moderate decrease with constant $CA$. In particular $fg$ is of moderate decrease with constant $AB$.
3. (Translation and scaling)
   - (i) $1 + (x + y)^2 \le 2(1 + x^2)(1 + y^2)$ for all real $x$, $y$.
   - (ii) The function with value $f(x + k)$ at $x$ is of moderate decrease with constant $2(1 + k^2)A$.
   - (iii) The function with value $f(mx)$ at $x$ is of moderate decrease with constant $(1 + m^{-2})A$.
4. (Boundedness, end values, uniform continuity) $|f(x)| \le A$ for every real $x$. The left and right end values of $f$ are both $0$, and $f$ is uniformly continuous.
5. (Criterion) If $u : \mathbb{R} \to \mathbb{C}$ is continuous, and $B_0$, $B_2$ are real numbers with $|u(x)| \le B_0$ and $x^2|u(x)| \le B_2$ for every real $x$, then $u$ is of moderate decrease with constant $B_0 + B_2$.
:::

## 직관

실수 전체에서 적분하려면 함수가 양쪽 먼 곳에서 충분히 빨리 작아져야 합니다. 얼마나 빨리 작아져야 하는지를 하나로 정해 두면 정리마다 수렴을 따로 확인하지 않아도 됩니다. 이 강의는 기준을 $1/(1 + x^2)$으로 잡습니다. 적분이 $\pi$로 정확히 계산되고, 옮기거나 늘여도 상수만 바뀌기 때문입니다.

상수 $A$를 이름에 붙여 두는 까닭은 어림에 있습니다. (1)의 (ii)는 $[-R, R]$ 밖에서 잃는 양이 $2A/R$ 이하라고 말하는데, 여기에 $f$에 관한 정보는 $A$뿐입니다. 그래서 같은 상수로 알맞게 감소하는 함수가 여럿 있으면 하나의 $R$로 모두의 꼬리를 한꺼번에 누를 수 있습니다. 푸리에 변환에서는 진동수마다 다른 함수 $f(x)\exp(-2\pi i x\xi)$를 적분하지만 절댓값은 모두 $|f(x)|$이므로 상수가 같습니다.

연속이라는 조건은 두 군데에 쓰입니다. 닫힌구간마다 적분할 수 있게 하고, (4)에서 고르게 연속이라는 결론을 줍니다. 가운데의 넓은 닫힌구간에서는 콤팩트성이, 그 밖에서는 함숫값 자체가 작다는 것이 고른 연속을 줍니다.

## 증명

:::idea
$1/(1 + x^2)$의 적분은 이미 아는 $[0, \infty)$ 위의 값을 뒤집어 붙여 얻는다. 나머지는 $1/(1 + x^2)$에 대한 부등식 몇 개와 비교이다. 고른 연속은 $[-R, R]$ 근처와 바깥으로 나누어 보인다.
:::

:::hint
(3)의 (i)은 $(x + y)^2 \le 2x^2 + 2y^2$에서 시작해 봅니다. (4)의 고른 연속에서는 가까운 두 점이 모두 $[-R, R]$ 밖에 있는 경우와 하나라도 안에 있는 경우를 나누어 봅니다.
:::

:::proof
**(1)의 (i).** [[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]의 (1)에서 $n = 1$이면 $\int_0^\infty (1 + x^2)^{-1}\,dx = \pi/2$이다. $1/(1 + x^2)$은 $x$를 $-x$로 바꾸어도 같으므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (ii)에 의해 $\int_{-\infty}^0 (1 + x^2)^{-1}\,dx = \pi/2$이다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)에서 $p = 0$으로 잡으면 $\int_{-\infty}^{\infty} (1 + x^2)^{-1}\,dx = \pi$이다(실함수에는 그 항목의 (2)로 옮겨 쓴다). 그 항목의 (5)에 의해 $A/(1 + x^2)$의 이상적분은 $\pi A$이고, $f$는 연속이므로 그 항목의 (1)의 (ii)에 의해 국소 적분가능하다. $|f(x)| \le A/(1 + x^2)$이므로 그 항목의 (6)의 (i)이 결론을 준다.

**(1)의 (ii).** 첫 부등식은 같은 항목의 (8)의 (i)에서 누르는 함수를 $|f|$로 둔 것이다. 그 항목의 (7)을 $c$와 $d$에서 한 번씩 쓰면
$$
\begin{aligned}
&\int_{-\infty}^{\infty} |f| - \int_c^d |f| \\
&\quad = \int_{-\infty}^{c} |f| + \int_d^\infty |f|
\end{aligned}
$$
이다. $x \ge d > 0$이면 $|f(x)| \le A/(1 + x^2) \le A x^{-2}$이므로 [[p-integrals]]의 (1)에서 $p = 2$로 두면 $\int_d^\infty |f| \le A/d \le A/R$이다. $x \le c < 0$에서는 뒤집은 함수 $|f(-x)| \le A x^{-2}$을 $[-c, \infty)$에서 적분하여 $\int_{-\infty}^c |f| \le A/(-c) \le A/R$을 얻는다. 더하면 $2A/R$ 이하이다.

**(2).** [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 적은 함수들은 연속이다($|f|$는 $\iota$로 옮겨 본다). [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $|f(x) + g(x)| \le (A + B)/(1 + x^2)$이고, [[modulus-of-complex-number]]의 (2)와 (3)에 의해 $|wf(x)| = |w|\,|f(x)|$, $|\overline{f(x)}| = |f(x)|$, $|h(x)f(x)| \le C|f(x)|$이다. $1 \le 1 + x^2$이므로 $|g(x)| \le B$이고, $h = g$, $C = B$로 두면 $fg$에 대한 주장이 나온다.

**(3).** (i) $(x + y)^2 + (x - y)^2 = 2x^2 + 2y^2$이므로 $(x + y)^2 \le 2x^2 + 2y^2$이다. 따라서
$$
\begin{aligned}
&1 + (x + y)^2 \\
&\quad \le 2 + 2x^2 + 2y^2 + 2x^2y^2 \\
&\quad = 2(1 + x^2)(1 + y^2)
\end{aligned}
$$
이다.

(ii) (i)에서 $x$ 자리에 $x + k$, $y$ 자리에 $-k$를 넣으면 $1 + x^2 \le 2(1 + (x + k)^2)(1 + k^2)$이다. 그러므로
$$
\begin{aligned}
|f(x + k)| &\le \frac{A}{1 + (x + k)^2} \\
&\le \frac{2(1 + k^2)A}{1 + x^2}
\end{aligned}
$$
이다.

(iii) $(1 + m^{-2})(1 + m^2x^2) = 1 + x^2 + m^{-2} + m^2x^2 \ge 1 + x^2$이므로 $|f(mx)| \le A/(1 + m^2x^2) \le (1 + m^{-2})A/(1 + x^2)$이다. 두 함수는 연속함수의 합성이므로 연속이다([[composition-of-continuous-maps|연속함수의 합성]]의 (1)).

**(4).** $1 \le 1 + x^2$이므로 $|f(x)| \le A$이다. 양의 실수 $\varepsilon$에 대하여 $r = 1 + A/\varepsilon$으로 두면 $r \ge 1$이고 $r > A/\varepsilon$이므로, $|x| \ge r$일 때
$$
|f(x)| \le \frac{A}{1 + x^2} \le \frac{A}{r^2} \le \frac{A}{r} < \varepsilon
$$
이다($A = 0$이면 왼쪽이 $0$이다). 따라서 두 끝값은 $0$이다.

고른 연속을 보인다. $\varepsilon > 0$을 잡는다. 방금 보인 것에서 $R > 0$이 있어 $|x| \ge R$이면 $|f(x)| < \varepsilon/2$이다. [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)에 의해 $K = [-R, R]$은 콤팩트이므로, [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 $\delta > 0$이 있어 $p \in K$이고 $|p - q| < \delta$인 모든 실수 $p$, $q$에서 $|f(p) - f(q)| < \varepsilon$이다. $|x - y| < \delta$인 실수 $x$, $y$를 잡자. $x$나 $y$가 $K$의 원소이면 $|f(x) - f(y)| < \varepsilon$이다. 둘 다 $K$의 원소가 아니면 $|f(x) - f(y)| \le |f(x)| + |f(y)| < \varepsilon$이다.

**(5).** 두 부등식을 더하면 $(1 + x^2)|u(x)| \le B_0 + B_2$이다. $x = 0$을 넣으면 $B_0 + B_2 \ge 0$이다. 양수 $1 + x^2$으로 나누면 된다.
:::

## 예시와 반례

:::example[상수 A 를 직접 구하는 예: 분모가 4 + x² 인 함수]
$f(x) = \frac{1}{4 + x^2}$이라 합시다. $1 + x^2 \le 4 + x^2$이므로 $f$는 상수 $1$로 알맞게 감소합니다. $f(x) = \frac{1}{4} \cdot \frac{1}{1 + (x/2)^2}$로 보고 (3)의 (iii)을 $m = 1/2$로 쓰면 상수 $\frac{1}{4}(1 + 4) = \frac{5}{4}$가 나옵니다. 정리가 주는 상수가 가장 작은 상수는 아닐 수 있습니다. 적분은 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i)에 의해 $\frac{1}{4} \cdot 2\pi = \frac{\pi}{2}$이고, (1)의 (i)의 어림 $\pi \cdot 1$보다 작습니다.
:::

:::example[자르는 구간을 정하는 예]
$f$가 상수 $5$로 알맞게 감소하고, $f$의 적분을 오차 $0.01$ 이하로 구하고 싶다고 합시다. (1)의 (ii)에 의해 $R = 1000$이면 $[-1000, 1000]$ 위의 적분과의 차이가 $10/1000 = 0.01$ 이하입니다. $f$의 식을 몰라도 상수 $5$만으로 $R$이 정해집니다.
:::

:::counterexample[이상적분이 발산하는 함수: 1/(1 + |x|)]
$f(x) = \frac{1}{1 + |x|}$는 연속이고 양 끝값이 $0$이지만 알맞게 감소하지 않습니다. $x \ge 1$이면 $f(x) \ge \frac{1}{2x}$인데 [[p-integrals]]의 (1)에 의해 $\int_1^\infty x^{-1}\,dx$가 발산하므로 $f$의 이상적분이 발산하고, (1)의 (i)에 어긋나기 때문입니다. 끝값이 $0$이라는 것만으로는 부족합니다.
:::

:::counterexample[이상적분은 절대수렴하지만 알맞게 감소하지 않는 함수: (1 + x²) 의 −3/4 제곱]
$f(x) = (1 + x^2)^{-3/4}$라 합시다. $x \ge 1$에서 $f(x) \le x^{-3/2}$이고 $f$는 $x$를 $-x$로 바꾸어도 같으므로 $f$의 이상적분은 절대수렴합니다. 그러나 $(1 + x^2)f(x) = (1 + x^2)^{1/4}$은 유계가 아니므로 어떤 상수 $A$로도 $f(x) \le A/(1 + x^2)$이 모든 $x$에서 성립하지 않습니다. 알맞게 감소한다는 것은 적분이 절대수렴한다는 것보다 강한 조건입니다.
:::

## 확인 질문

:::check[상수 0 으로 알맞게 감소하는 함수는 무엇인가?]
값이 모두 $0$인 함수 하나뿐입니다. $|f(x)| \le 0$이면 $f(x) = 0$이고, 거꾸로 영함수는 연속이며 부등식을 만족합니다. 영함수는 다른 상수 $A > 0$으로도 알맞게 감소합니다. 상수는 하나로 정해지지 않습니다.
:::

:::check[f 가 알맞게 감소하면 x 를 곱한 xf(x) 도 알맞게 감소하는가?]
그렇지 않을 수 있습니다. $f(x) = 1/(1 + x^2)$이면 $xf(x) = x/(1 + x^2)$이고, $x \ge 1$에서 $1/(2x)$ 이상이므로 이상적분이 발산합니다. (2)의 (ii)는 곱하는 함수가 유계일 때의 것이고, $x$는 유계가 아닙니다.
:::
