---
title: 뉴먼 정리의 예
title_en: Examples for Newman's Theorem
aliases: [뉴먼의 타우버 정리의 예, examples for Newman's Tauberian theorem]
kind: proposition
field: complex-analysis
msc: ["30", "44"]
level: undergrad
summary: "양의 실수 a 에 대한 exp(−at) 는 뉴먼의 타우버 정리의 가정을 만족하고, 정리가 주는 값은 이상적분의 값 1/a 과 같다. 코사인의 잘린 라플라스 변환은 Re z > 0 에서 z/(z² + 1) 로 수렴하고 이 식은 0 의 둘레에서 정칙이지만, ∫_0^T cos = sin T 는 수렴하지 않는다. 연장이 0 의 둘레에서만 되는 것으로는 모자라고 허수축 전체를 넘어야 한다는 예이다."
requires: [newman-tauberian-theorem, truncated-laplace-transform, improper-integral, p-integrals, limit-at-infinity, unbounded-interval-notation, exponential-function, limits-of-exponential-logarithm-and-powers, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, archimedean-property, fundamental-theorem-for-complex-valued-functions, derivative-of-complex-valued-function, complex-exponential-function, addition-law-of-complex-exponential, complex-derivative, complex-derivative-rules, complex-plane-as-metric-space, open-set-in-metric-space, power-of-a-complex-number, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "10절 Newman's Tauberian Theorem, Theorem 10.1 (p.16)"
    checked: original
    note: "두 예가 보이는 것은 출처의 Theorem 10.1 의 가정(Re z ≥ 0 의 근방으로의 해석적 연장)이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Example 3.4.5, trench_real_analysis.tex:11244–11251; 연습문제 3.4.4 (c), tex:11986–12007; 연습문제 3.4.5 (b), tex:12009–12021"
    checked: original
    note: "Example 3.4.5 는 cos x 의 0 부터 c 까지의 적분이 sin c 이고 c 를 키울 때 극한이 없어 이상적분이 발산한다는 것이고, (2)의 (iii)과 같은 사실이다. 연습문제 3.4.4 (c)는 e^{−px} 의 0 부터 ∞ 까지의 이상적분이 있는 p 를 묻고, (1)의 (ii)의 이상적분과 같은 대상이다. 연습문제 3.4.5 (b)는 e^{−x} sin x 의 0 부터 ∞ 까지의 적분을 구하는 문제이고, 확인 질문 '$f(t) = \\exp(-t)\\cos t$이면 정리를 쓸 수 있는가?' 의 적분은 거기서 사인을 코사인으로 바꾼 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
구간 $[0, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 이상적분은 [[improper-integral|이상적분]], $f$의 잘린 라플라스 변환 $g_T$는 [[truncated-laplace-transform|잘린 라플라스 변환]]의 것이다. 복소수, $\operatorname{Re}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 거듭제곱은 [[power-of-a-complex-number]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다($d$는 [[complex-plane-as-metric-space|복소평면의 거리]]). 실수의 지수함수는 [[exponential-function]], 복소 지수함수는 [[complex-exponential-function]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 아래에서 $T$는 양의 실수이다.

1. (**감소하는 지수함수**) $a$가 양의 실수이고 $f(t) = \exp(-at)$($0 \le t$)라 하자.
   - (i) $z \ne -a$인 모든 복소수 $z$에서
     $$
     \begin{aligned}
     &g_T(z) \\
     &\quad = \frac{1 - \exp(-(z + a)T)}{z + a}
     \end{aligned}
     $$
     이다.
   - (ii) $U = \mathbb{C} - \{-a\}$와 $z \in U$에서의 값이 $1/(z + a)$인 $G : U \to \mathbb{C}$는 $B = 1$로 [[newman-tauberian-theorem|뉴먼의 타우버 정리]]의 가정을 모두 만족하고, $\int_0^\infty \exp(-at)\,dt = 1/a = G(0)$이다.
2. (**코사인**) $f(t) = \cos t$($0 \le t$)라 하자.
   - (i) $z \ne i$이고 $z \ne -i$인 모든 복소수 $z$에서 $z^2 + 1 \ne 0$이고
     $$
     \begin{aligned}
     g_T(z) &= \frac{z}{z^2 + 1} \\
     &\quad + \frac{\exp(-Tz)}{z^2 + 1} \\
     &\quad \cdot (\sin T - z\cos T)
     \end{aligned}
     $$
     이다.
   - (ii) $\operatorname{Re} z > 0$이면 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어, $0 < T$이고 $K < T$인 모든 $T$에서 $\bigl|g_T(z) - \frac{z}{z^2 + 1}\bigr| < \varepsilon$이다. $z$에서의 값이 $\frac{z}{z^2 + 1}$인 함수 $\mathbb{C} - \{i, -i\} \to \mathbb{C}$는 정칙함수이고 $0$에서의 값이 $0$이다.
   - (iii) $\int_0^T \cos t\,dt = \sin T$이고, 이상적분 $\int_0^\infty \cos t\,dt$는 수렴하지 않는다.
   - (iv) $\operatorname{Re} z \ge 0$인 모든 복소수 $z$를 원소로 갖는 열린집합 $U$와, $\operatorname{Re} z > 0$인 모든 $z$에서 $G(z) = \frac{z}{z^2 + 1}$인 정칙함수 $G : U \to \mathbb{C}$는 없다.
:::

:::english
The interval $[0, \infty)$ is that of the entry on notation for unbounded intervals, improper integrals are those of their entry, and the truncated Laplace transform $g_T$ of $f$ is that of its entry. Complex numbers, $\operatorname{Re}$ and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in place of complex numbers are those of the entry on the field of complex numbers; powers and absolute values are those of their entries. Holomorphic functions are those of the entry on the complex derivative, and open sets are those in $(\mathbb{C}, d)$ in the sense of the entry on open sets in a metric space, where $d$ is the metric of the entry on the complex plane as a metric space. The real exponential function, the complex exponential function, and cosine and sine are those of their entries. Below, $T$ is a positive real number.

1. (**A decreasing exponential function**) Let $a$ be a positive real number and $f(t) = \exp(-at)$ ($0 \le t$).
   - (i) For every complex number $z$ with $z \ne -a$,
     $$
     \begin{aligned}
     &g_T(z) \\
     &\quad = \frac{1 - \exp(-(z + a)T)}{z + a}.
     \end{aligned}
     $$
   - (ii) The set $U = \mathbb{C} - \{-a\}$ and the function $G : U \to \mathbb{C}$ whose value at $z \in U$ is $1/(z + a)$ satisfy all the hypotheses of Newman's Tauberian theorem with $B = 1$, and $\int_0^\infty \exp(-at)\,dt = 1/a = G(0)$.
2. (**Cosine**) Let $f(t) = \cos t$ ($0 \le t$).
   - (i) For every complex number $z$ with $z \ne i$ and $z \ne -i$, we have $z^2 + 1 \ne 0$ and
     $$
     \begin{aligned}
     g_T(z) &= \frac{z}{z^2 + 1} \\
     &\quad + \frac{\exp(-Tz)}{z^2 + 1} \\
     &\quad \cdot (\sin T - z\cos T).
     \end{aligned}
     $$
   - (ii) If $\operatorname{Re} z > 0$, then for every positive real number $\varepsilon$ there is a real number $K$ such that $\bigl|g_T(z) - \frac{z}{z^2 + 1}\bigr| < \varepsilon$ for every $T$ with $0 < T$ and $K < T$. The function $\mathbb{C} - \{i, -i\} \to \mathbb{C}$ whose value at $z$ is $\frac{z}{z^2 + 1}$ is holomorphic, and its value at $0$ is $0$.
   - (iii) $\int_0^T \cos t\,dt = \sin T$, and the improper integral $\int_0^\infty \cos t\,dt$ does not converge.
   - (iv) There are no open set $U$ having every complex number $z$ with $\operatorname{Re} z \ge 0$ as an element and holomorphic function $G : U \to \mathbb{C}$ with $G(z) = \frac{z}{z^2 + 1}$ for every $z$ with $\operatorname{Re} z > 0$.
:::

## 직관

(1)은 정리 없이도 답을 아는 경우입니다. $\exp(-at)$의 이상적분은 바로 계산되고 $1/a$입니다. 잘린 라플라스 변환의 극한 $1/(z + a)$는 $-a$ 한 점에서만 말썽을 부리는데, 그 점은 허수축보다 $a$만큼 왼쪽에 있어서 정리의 가정에 걸리지 않습니다. 정리가 주는 값 $G(0) = 1/a$도 같습니다.

(2)는 정리의 가정에서 무엇을 확인해야 하는지 보여 줍니다. 우리가 궁금한 것은 $0$에서의 일이므로, 극한 함수가 $0$의 둘레에서만 정칙이면 될 것 같기도 합니다. 코사인의 극한 함수 $z/(z^2 + 1)$은 $0$의 둘레에서 아무 문제가 없고 $0$에서의 값도 $0$입니다. 그런데 $\int_0^T \cos t\,dt = \sin T$는 $-1$과 $1$ 사이를 끝없이 오갑니다.

말썽은 $0$이 아니라 $\pm i$에서 생깁니다. 극한 함수의 분모가 거기서 $0$이고, 두 점은 허수축 위에 있어 정리의 $U$에 들어야 하는 점입니다. $\cos t$가 $\exp(it)$와 $\exp(-it)$로 되어 있어 정확히 이 두 점에서 무게 $\exp(-zt)$와 맞물리는 것입니다. [[newman-tauberian-theorem|뉴먼의 타우버 정리]]의 증명으로 말하면, 반지름 $R$이 $1$보다 크면 원의 안쪽에 $\pm i$가 들어와 거기서 정칙인 $G$를 잡을 수 없고, $R$을 키우지 못하면 $2B/R$을 작게 할 수 없습니다.

## 증명

:::idea
두 $g_T$는 피적분함수의 원시함수를 찾아 계산한다. (2)의 (iv)는 (ii), (iii)과 뉴먼의 타우버 정리를 함께 쓴 귀류법이다.
:::

:::hint
$t$에서의 값이 $\exp(-zt)(\sin t - z\cos t)$인 함수를 미분해 본다.
:::

:::proof
$f$가 연속이면 $[0, \infty)$에서 국소 적분가능하다([[improper-integral|이상적분]]의 (1)의 (iii)). $\exp(-at)$의 함수와 $\cos$는 연속이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)) $g_T$가 정해진다.

**1의 (i)의 증명.** [[complex-exponential-function]]의 (2)와 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 피적분함수는 $\exp(-(z + a)t)$이다. $z + a \ne 0$이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)을 $c_0 = -(z + a)$로 쓰면
$$
\begin{aligned}
g_T(z) &= \frac{\exp(-(z + a)T) - 1}{-(z + a)} \\
&= \frac{1 - \exp(-(z + a)T)}{z + a}
\end{aligned}
$$
이다.

**1의 (ii)의 증명.** $a > 0$이고 $t \ge 0$이면 $0 < \exp(-at) \le 1$이므로 $B = 1$로 둘 수 있다. $U$는 열린집합이고 $G$는 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). $\operatorname{Re} z \ge 0$이면 $\operatorname{Re} z \ne -a$이므로 $z \in U$이다. $x = \operatorname{Re} z > 0$이면 (i)에 의해
$$
|g_T(z) - G(z)| = \frac{\exp(-(x + a)T)}{|z + a|}
$$
이고, $x + a > 0$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 주어진 $\varepsilon$에 대하여 충분히 큰 $T$에서 이 값은 $\varepsilon$보다 작다. 곧 정리의 가정 (가)가 성립한다. 따라서 뉴먼의 타우버 정리의 (2)에 의해 이상적분의 값을 $\iota$로 옮긴 것은 $G(0) = 1/a$이고, 이것은 [[p-integrals|p-적분]]의 (4)의 값과 같다.

**2의 (i)의 증명.** $zz = -1$인 복소수는 $i$와 $-i$뿐이므로([[complex-field]]의 (5)) $z^2 + 1 \ne 0$이다. $t$에서의 값이
$$
\psi(t) = \exp(-zt)(\sin t - z\cos t)
$$
인 함수 $\psi : [0, T] \to \mathbb{C}$를 생각하자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3), (4), (5), (8)과 코사인과 사인의 도함수의 (1)에 의해 $\psi$는 연속미분가능하고
$$
\begin{aligned}
\psi'(t) &= -z\exp(-zt)(\sin t - z\cos t) \\
&\quad + \exp(-zt)(\cos t + z\sin t) \\
&= (z^2 + 1)\cos t\,\exp(-zt)
\end{aligned}
$$
이다. 복소수값 함수의 미적분의 기본정리의 (1)에 의해 $(z^2 + 1)g_T(z) = \psi(T) - \psi(0)$이고, $\psi(0) = -z$이다. $z^2 + 1$로 나누면 (i)의 식이다.

**2의 (ii)의 증명.** $x = \operatorname{Re} z > 0$이면 $z \ne \pm i$이고, $|\sin T| \le 1$, $|\cos T| \le 1$이므로 (i)과 삼각부등식([[complex-triangle-inequality]]의 (2))에 의해
$$
\begin{aligned}
&\left| g_T(z) - \frac{z}{z^2 + 1} \right| \\
&\quad \le \frac{(1 + |z|)\exp(-Tx)}{|z^2 + 1|}
\end{aligned}
$$
이다. 1의 (ii)에서와 같이 충분히 큰 $T$에서 오른쪽은 $\varepsilon$보다 작다. $z^2 + 1$은 정함수이고 $\mathbb{C} - \{i, -i\}$에서 $0$이 아니므로, 복소 미분의 법칙의 (3)의 (iv)에 의해 $z/(z^2 + 1)$의 함수는 정칙함수이다. $0$에서의 값은 $0/1 = 0$이다.

**2의 (iii)의 증명.** [[truncated-laplace-transform|잘린 라플라스 변환]]의 (6)과 (i)을 $z = 0$에서 쓰면 $\int_0^T \cos t\,dt = \sin T$이다. $T$에서의 값이 $\sin T$인 함수가 $\infty$에서 실수 $L$로 수렴한다고 하자([[limit-at-infinity|무한대에서의 극한]]). $\varepsilon = 1/2$에 대하여 $K < T$인 모든 $T > 0$에서 $|\sin T - L| < 1/2$인 실수 $K$가 있다. $K < 2\pi n$인 자연수 $n$을 잡으면([[archimedean-property]]의 (2)), $T_1 = 2\pi n$과 $T_2 = 2\pi n + \pi/2$는 $K$보다 크고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), (2)에 의해 $\sin T_1 = 0$, $\sin T_2 = 1$이다. 그러면
$$
\begin{aligned}
1 &= |\sin T_2 - \sin T_1| \\
&\le |\sin T_2 - L| + |L - \sin T_1| \\
&< 1
\end{aligned}
$$
이 되어 모순이다. 이상적분의 (4)에 의해 $\int_0^\infty \cos t\,dt$는 수렴하지 않는다.

**2의 (iv)의 증명.** 그런 $U$와 $G$가 있다고 하자. 모든 $t$에서 $|\cos t| \le 1$이고, (ii)에 의해 정리의 가정 (가)가 성립한다. 뉴먼의 타우버 정리의 (2)에 의해 $\int_0^\infty \cos t\,dt$가 수렴하는데, 이것은 (iii)에 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[a = 2 일 때의 수]
$f(t) = \exp(-2t)$이면 $g_T(0) = (1 - \exp(-2T))/2$이고 $G(0) = 1/2$입니다. $T = 1$에서 $g_1(0) = (1 - \exp(-2))/2$는 약 $0.432$이고, $T = 3$에서 $g_3(0)$은 약 $0.499$입니다. 차이는 정확히 $\exp(-2T)/2$입니다.
:::

:::counterexample[0 의 둘레에서만 이어지는 것으로는 모자라는 예]
$f = \cos$에서 $H(z) = z/(z^2 + 1)$은 열린집합 $V = \mathbb{C} - \{i, -i\}$ 위의 정칙함수이고, $V$는 $\operatorname{Re} z > 0$인 점과 $0$을 모두 품습니다. $V$에 없는 점은 $i$와 $-i$ 둘뿐입니다. 그런데도 $\int_0^\infty \cos t\,dt$는 수렴하지 않습니다. $V$가 $\operatorname{Re} z \ge 0$인 점을 모두 품지는 않으므로 [[newman-tauberian-theorem|뉴먼의 타우버 정리]]와 어긋나지 않습니다.
:::

## 확인 질문

:::check[(2)의 (iv)를 뉴먼의 타우버 정리 없이 $i$ 근처의 값만 보고 증명할 수 있는가?]
할 수 있습니다. 그런 $G$가 있으면 $G$는 $i$에서 연속입니다. 양의 실수 $s$에 대하여 $z = i + s$이면 $z^2 + 1 = (z - i)(z + i) = s(2i + s)$이므로
$$
|G(i + s)| = \frac{|i + s|}{s\,|2i + s|}
$$
이고, $s \le 1$이면 $|i + s| \ge 1$, $|2i + s| \le 3$이므로 이 값은 $1/(3s)$ 이상입니다. $s$를 작게 잡으면 어떤 실수보다도 커져 $i$에서 연속이라는 것과 어긋납니다.
:::

:::check[$f(t) = \exp(-t)\cos t$이면 정리를 쓸 수 있는가?]
쓸 수 있습니다. 이 $f$의 잘린 라플라스 변환의 $z$에서의 값은 $\cos$의 것의 $z + 1$에서의 값이므로, $\operatorname{Re} z > 0$에서 $(z + 1)/((z + 1)^2 + 1)$로 수렴합니다. 분모가 $0$인 점은 $-1 + i$와 $-1 - i$이고 둘 다 실수부가 음수입니다. $|f(t)| \le 1$이므로 정리에 의해 $\int_0^\infty \exp(-t)\cos t\,dt = 1/(1 + 1) = 1/2$입니다.
:::
