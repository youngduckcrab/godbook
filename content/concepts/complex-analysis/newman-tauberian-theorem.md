---
title: 뉴먼의 타우버 정리
title_en: Newman's Tauberian Theorem
aliases: [뉴먼의 해석적 정리, 뉴먼 정리, Newman's analytic theorem, Newman's theorem]
kind: theorem
field: complex-analysis
msc: ["30", "40", "44"]
level: grad
summary: "[0, ∞) 에서 유계이고 국소 적분가능한 실함수 f 의 잘린 라플라스 변환이 Re z > 0 에서 닫힌 반평면 Re z ≥ 0 을 품는 열린집합 위의 정칙함수 G 로 수렴하면, f 의 0 부터 ∞ 까지의 이상적분이 수렴하고 그 값은 G(0) 이다. 증명은 반지름 R 인 경로 위의 적분을 어림해 |G(0) − ∫_0^T f| 를 T 와 상관없는 2B/R 과 T 를 키우면 0 으로 가는 항의 합으로 누른다."
requires: [truncated-laplace-transform, weighted-cauchy-formula, newman-kernel, newman-contour, improper-integral, limit-at-infinity, unbounded-interval-notation, star-shaped-open-set, path-in-the-complex-plane, path-integral, length-of-path-and-ml-inequality, properties-of-integral-of-complex-valued-function, integral-of-complex-valued-function, monotonicity-of-the-integral, fundamental-theorem-for-complex-valued-functions, compact-subsets-of-complex-plane, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, exponential-function, laws-of-exponential-function, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, definition-of-pi]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "10절 Newman's Tauberian Theorem, Theorem 10.1 (p.16)과 그 증명 (pp.16–20), Figure 3 (p.17), Figure 4 와 Figure 5 (p.19), Remark 10.13 (p.20), Remark 10.15 (p.21)"
    checked: original
    note: "출처의 Theorem 10.1 은 f : [0, ∞) → ℂ 가 유계이고 모든 a > 0 에서 [0, a] 위에서 조각마다 연속일 때, Re z > 0 에서 0 부터 ∞ 까지의 적분으로 정한 g 가 Re z ≥ 0 의 근방으로 해석적으로 연장되면 g(0) = lim ∫_0^T f 라는 것이다. 이 항목은 f 를 실함수로 하고 조각마다 연속 대신 국소 적분가능을 가정하며, 연장이라는 말 대신 열린집합 U 위의 정칙함수 G 가 Re z > 0 에서 잘린 변환의 극한과 같다고 적는다. 증명의 뼈대(함수 exp(Tz)(1 + z²/R²)/z 를 곱하기, 오른쪽 반원과 왼쪽 반원의 어림, 왼쪽에서 g_T 와 g 를 따로 다루기)는 출처의 것이다. 다른 곳은 셋이다. 출처의 경로는 원과 수직선 Re z = −δ_R 로 되어 있고 여기서는 원호를 ±iR 에서 끝내고 세 선분으로 잇는다. 출처는 Step 6b 에서 왼쪽 경로의 양 끝의 짧은 호 둘을 떼어 내고 상극한을 쓰며, 여기서는 수평 선분 위에서 exp(−δTt) 를 직접 적분해 (1)의 부등식을 얻는다. 출처는 코시 적분 공식을 차 g_T − g 에 한 번 쓴 뒤 왼쪽의 g_T 부분을 코시 정리로 옮기고, 여기서는 G 와 g_T 에 따로 쓴다. 출처의 Step 7 (p.20)은 처음 두 상극한을 T → 0 으로 적었는데, 그 다음 식과 앞의 단계들은 T → ∞ 의 것이다. Remark 10.15 는 (10.12)의 피적분함수가 왼쪽 경로 위에서 0 으로 고르게 수렴하지 않아 리만 적분 이론으로 바로 증명할 수 없다고 적는다. 이름의 유래는 Remark 10.13 이 말하는 만큼만 적었다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
구간 $[0, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 국소 적분가능과 이상적분 $\int_0^\infty f$는 [[improper-integral|이상적분]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 함수 $\iota$는 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것($d$는 [[complex-plane-as-metric-space|복소평면의 거리]]), 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 실수의 지수함수는 [[exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

$f : [0, \infty) \to \mathbb{R}$가 $[0, \infty)$에서 국소 적분가능한 실함수이고, $B$가 $[0, \infty)$의 모든 $t$에서 $|f(t)| \le B$인 실수라 하자. 양의 실수 $T$에 대하여 $g_T$는 $f$의 [[truncated-laplace-transform|잘린 라플라스 변환]], 곧 $g_T(z) = \int_0^T f(t)\exp(-zt)\,dt$이다. $U \subseteq \mathbb{C}$는 $\operatorname{Re} z \ge 0$인 모든 복소수 $z$를 원소로 갖는 열린집합이고, $G : U \to \mathbb{C}$는 정칙함수이며 다음을 만족한다고 하자.

(가) $\operatorname{Re} z > 0$인 모든 복소수 $z$와 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어, $0 < T$이고 $K < T$인 모든 실수 $T$에서 $|g_T(z) - G(z)| < \varepsilon$이다.

그러면 다음이 성립한다.

1. (**어림**) 모든 양의 실수 $R$에 대하여 양의 실수 $\delta$와 $0$ 이상인 실수 $M$이 있어, 모든 양의 실수 $T$에서
   $$
   \begin{aligned}
   &|G(0) - g_T(0)| \\
   &\quad \le \frac{2B}{R} \\
   &\qquad + \frac{M}{\pi}\Bigl(\frac{1}{T} + R\exp(-\delta T)\Bigr)
   \end{aligned}
   $$
   이다. $\delta$와 $M$은 $R$마다 정해지고 $T$와는 상관없다.
2. (**뉴먼의 타우버 정리**) 이상적분 $\int_0^\infty f$는 수렴하고
   $$
   \iota\Bigl(\int_0^\infty f(t)\,dt\Bigr) = G(0)
   $$
   이다. 특히 $\operatorname{Im} G(0) = 0$이다.
:::

:::english
The interval $[0, \infty)$ is that of the entry on notation for unbounded intervals, and local integrability and the improper integral $\int_0^\infty f$ are those of the entry on improper integrals. Complex numbers, $\operatorname{Re}$ and $\operatorname{Im}$ are those of the entry on complex numbers; the function $\iota$ is that of the entry on the field of complex numbers; absolute values are those of the entry on the modulus of a complex number; open sets are those in $(\mathbb{C}, d)$ in the sense of the entry on open sets in a metric space, where $d$ is the metric of the entry on the complex plane as a metric space; and holomorphic functions are those of the entry on the complex derivative. The real exponential function and $\pi$ are those of their entries.

Let $f : [0, \infty) \to \mathbb{R}$ be a real-valued function that is locally integrable on $[0, \infty)$, and let $B$ be a real number with $|f(t)| \le B$ for every $t$ in $[0, \infty)$. For a positive real number $T$, let $g_T$ be the truncated Laplace transform of $f$, that is, $g_T(z) = \int_0^T f(t)\exp(-zt)\,dt$. Let $U \subseteq \mathbb{C}$ be an open set that has every complex number $z$ with $\operatorname{Re} z \ge 0$ as an element, and let $G : U \to \mathbb{C}$ be a holomorphic function satisfying the following.

(A) For every complex number $z$ with $\operatorname{Re} z > 0$ and every positive real number $\varepsilon$ there is a real number $K$ such that $|g_T(z) - G(z)| < \varepsilon$ for every real number $T$ with $0 < T$ and $K < T$.

Then the following hold.

1. (**Estimate**) For every positive real number $R$ there are a positive real number $\delta$ and a real number $M$ with $0 \le M$ such that, for every positive real number $T$,
   $$
   \begin{aligned}
   &|G(0) - g_T(0)| \\
   &\quad \le \frac{2B}{R} \\
   &\qquad + \frac{M}{\pi}\Bigl(\frac{1}{T} + R\exp(-\delta T)\Bigr).
   \end{aligned}
   $$
   Here $\delta$ and $M$ are determined for each $R$ and do not depend on $T$.
2. (**Newman's Tauberian theorem**) The improper integral $\int_0^\infty f$ converges, and
   $$
   \iota\Bigl(\int_0^\infty f(t)\,dt\Bigr) = G(0).
   $$
   In particular, $\operatorname{Im} G(0) = 0$.
:::

## 직관

$\operatorname{Re} z > 0$이면 무게 $\exp(-zt)$가 $t$와 함께 작아지므로 $T$를 키울 때 $g_T(z)$가 수렴하는 것은 저절로입니다([[truncated-laplace-transform|잘린 라플라스 변환]]의 (5)). $z = 0$에서는 무게가 $1$이어서 그런 도움이 없고, $\int_0^T f$가 수렴할지는 $f$가 유계라는 것만으로는 알 수 없습니다. 이 정리는 극한 함수 $G$가 허수축 너머까지 정칙으로 이어져 있으면 $0$에서도 수렴한다고 말합니다.

증명은 $G(0) - g_T(0)$을 $0$을 둘러싼 [[newman-contour|뉴먼의 경로]] 위의 적분으로 쓰고 부분마다 다른 방법으로 누릅니다.

- 오른쪽 반원에서는 $G - g_T$가 적분의 남은 꼬리이므로 작습니다. 크기는 $B\exp(-Tx)/x$이고, [[newman-kernel|뉴먼의 핵]]이 $\exp(-Tx)$와 $1/x$를 모두 지워 $2B/R^2$만 남깁니다. 길이 $\pi R$을 곱하면 $2\pi B/R$입니다.
- 왼쪽에서는 $G - g_T$를 한꺼번에 누를 길이 없어 둘을 나눕니다. $g_T$는 정함수이므로 $U$ 밖으로 나가도 되고, 왼쪽 반원으로 돌면 오른쪽과 똑같은 어림이 나옵니다.
- $G$는 $U$ 안에서만 정해져 있으므로 허수축 바로 왼쪽의 세 선분을 지나야 합니다. $G$의 크기에 대해서는 유계라는 것밖에 모르지만, 여기서는 $\operatorname{Re} z < 0$인 곳의 $|\exp(Tz)| = \exp(Tx)$가 $T$와 함께 작아집니다.

세 선분에서 조심할 곳은 양 끝입니다. 수평 선분은 $\operatorname{Re} z = 0$인 점 $\pm iR$에서 허수축에 닿고, 거기서는 $\exp(Tx)$가 $1$이어서 $T$를 키워도 작아지지 않습니다. 그래서 상계 하나에 길이를 곱하는 어림으로는 모자라고, $\exp(-\delta T t)$를 $t$에 대해 직접 적분해 $1/T$을 얻습니다.

순서도 중요합니다. $R$을 먼저 크게 잡아 $2B/R$을 작게 하고, 그 $R$에 맞춰 $\delta$와 $M$을 정한 다음, 마지막에 $T$를 키웁니다. $M$은 $R$과 함께 커질 수 있지만 $T$와는 상관없으므로 이 순서로 하면 문제가 없습니다.

## 증명

:::idea
$h_T(z) = \exp(Tz)(1 + z^2/R^2)$로 두면 $h_T(0) = 1$이고 $h_T(z)/z = \exp(Tz)k_R(z)$이다. [[weighted-cauchy-formula|별 모양 열린집합에서 F(z)/z 의 적분]]을 $Gh_T$와 뉴먼의 경로열에, $g_Th_T$와 두 반원에 각각 쓰고 뺀다. 남는 세 적분을 어림한다.
:::

:::hint
세 선분 위의 $|G(z)k_R(z)|$의 상계 $M$을 $T$를 말하기 전에 정한다. 수평 선분의 $t$에서의 점은 실수부가 $-\delta t$이므로, 피적분함수의 크기는 $M\delta\exp(-\delta Tt)$ 이하이다.
:::

:::hint
원 위의 점 $\pm iR$에서는 $1/|\operatorname{Re} z|$가 없지만 핵 $k_R$이 $0$이므로, [[newman-kernel|뉴먼의 핵]]의 (4)가 그대로 쓰인다.
:::

:::proof
**1단계: $\delta$와 $M$을 정한다.** $R$을 양의 실수라 하자. $k_R$은 [[newman-kernel|뉴먼의 핵]]이고, $\mathcal{C}_R^{+}$, $\mathcal{C}_R^{-}$, $\mathcal{S}_{R,\delta}$, $\mathcal{N}_{R,\delta}$, $D_{R,\eta}$는 [[newman-contour|뉴먼의 경로]]의 것이다. 뉴먼의 경로의 (3)에 의해 $D_{R,\eta} \subseteq U$인 $\eta > 0$이 있다. $D = D_{R,\eta}$로 두고 $\delta = \frac{1}{2}\min\{\eta, 1\}$로 둔다. 뉴먼의 경로의 (2)에 의해 $D$는 $0$에 대해 별 모양인 열린집합이고 $\mathcal{N}_{R,\delta}$의 상은 $D - \{0\}$의 부분집합이다.

$P$를 $\mathcal{S}_{R,\delta}$의 상이라 하자. $P$는 $D - \{0\}$의 부분집합이고, [[path-in-the-complex-plane|경로]]의 (1)에 의해 공집합이 아닌 콤팩트 부분집합이다. $z$에서의 값이 $G(z)k_R(z)$인 함수 $D - \{0\} \to \mathbb{C}$는 정칙함수의 곱이므로 정칙함수이고 연속이다([[complex-derivative|복소 미분]]의 (3)). [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)에 의해 $P$의 모든 $z$에서
$$
|G(z)\,k_R(z)| \le M
$$
인 실수 $M \ge 0$이 있다. $G$, $k_R$, $P$를 정하는 데 $T$를 쓰지 않았으므로 $\delta$와 $M$은 $T$와 상관없다. 이제 $T$를 임의의 양의 실수라 하자.

**2단계: 코시의 공식을 두 번 쓴다.** 모든 복소수 $z$에서 $h(z) = \exp(Tz)(1 + z^2/R^2)$로 둔다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (2), (4)에 의해 $h$는 정함수이다. $h(0) = 1$이고, 뉴먼의 핵의 (1)에 의해 $z \ne 0$이면
$$
\frac{h(z)}{z} = \exp(Tz)\,k_R(z)
$$
이다. $z \in D$에서의 값이 $G(z)h(z)$인 함수 $D \to \mathbb{C}$는 정칙함수이고 $0$에서의 값이 $G(0)$이다. [[weighted-cauchy-formula|별 모양 열린집합에서 F(z)/z 의 적분]]을 이 함수와 $\mathcal{N}_{R,\delta}$에 쓰고 뉴먼의 경로의 (4)를 쓰면
$$
\begin{aligned}
&\int_{\mathcal{N}_{R,\delta}} G(z)\exp(Tz)k_R(z)\,dz \\
&\quad = 2\pi i\,G(0)
\end{aligned}
$$
이다. 또 [[truncated-laplace-transform|잘린 라플라스 변환]]의 (2)에 의해 $g_T$는 정함수이므로 $g_Th$도 정함수이고, $\mathbb{C}$는 별 모양 열린집합이다([[star-shaped-open-set|별 모양 열린집합]]의 (1)). $(\mathcal{C}_R^{+}, \mathcal{C}_R^{-})$의 상의 점은 $|z| = R$을 만족해 $0$이 아니므로, 같은 보조정리와 뉴먼의 경로의 (4)에 의해
$$
\begin{aligned}
&\int_{(\mathcal{C}_R^{+},\,\mathcal{C}_R^{-})} g_T(z)\exp(Tz)k_R(z)\,dz \\
&\quad = 2\pi i\,g_T(0)
\end{aligned}
$$
이다. 경로열의 적분은 각 경로의 적분의 합이므로, 두 식을 빼고 [[path-integral|경로 적분]]의 (1)을 쓰면
$$
\begin{aligned}
&2\pi i\,\bigl(G(0) - g_T(0)\bigr) \\
&\quad = I_1 + I_2 - I_3
\end{aligned}
$$
이고, 여기서
$$
\begin{aligned}
I_1 &= \int_{\mathcal{C}_R^{+}} \bigl(G(z) - g_T(z)\bigr) \\
&\qquad\qquad \cdot \exp(Tz)k_R(z)\,dz, \\
I_2 &= \int_{\mathcal{S}_{R,\delta}} G(z)\exp(Tz)k_R(z)\,dz, \\
I_3 &= \int_{\mathcal{C}_R^{-}} g_T(z)\exp(Tz)k_R(z)\,dz
\end{aligned}
$$
이다.

**3단계: 두 반원 위의 어림.** $\mathcal{C}_R^{+}$의 상의 점 $z$에서 $|z| = R$이고 $x = \operatorname{Re} z \ge 0$이다(뉴먼의 경로의 (1)의 (i)). $x > 0$이면 가정 (가)에 의해 $G(z)$는 잘린 라플라스 변환의 (5)의 조건을 만족하는 복소수이므로, 그 항목의 (5)의 (ii)에 의해
$$
|G(z) - g_T(z)| \le \frac{B\exp(-Tx)}{x}
$$
이다. 따라서 $x > 0$이든 $x = 0$이든 뉴먼의 핵의 (4)를 $w = G(z) - g_T(z)$로 쓸 수 있고($0 \le |f(0)| \le B$), $I_1$의 피적분함수의 절댓값은 $2B/R^2$ 이하이다. $\mathcal{C}_R^{+}$의 길이는 $\pi R$이므로 [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 (2)의 (i)에 의해
$$
|I_1| \le \frac{2B}{R^2} \cdot \pi R = \frac{2\pi B}{R}
$$
이다.

$\mathcal{C}_R^{-}$의 상의 점 $z$에서는 $|z| = R$이고 $x \le 0$이다. $x < 0$이면 잘린 라플라스 변환의 (4)에 의해 $|g_T(z)| \le B\exp(-Tx)/|x|$이므로, 뉴먼의 핵의 (4)를 $w = g_T(z)$로 쓰면 $x = 0$인 두 점까지 포함해 $I_3$의 피적분함수의 절댓값은 $2B/R^2$ 이하이다. 길이가 $\pi R$이므로 $|I_3| \le 2\pi B/R$이다.

**4단계: 세 선분 위의 어림.** $P$의 점 $z$에서 뉴먼의 핵의 (3)과 $M$의 뜻에 의해
$$
\begin{aligned}
&|G(z)\exp(Tz)k_R(z)| \\
&\quad \le M\exp(T\operatorname{Re} z)
\end{aligned}
$$
이다.

*수평 선분.* $\sigma = \sigma_{iR,\,-\delta+iR}$이면 $0 \le t \le 1$에서 $\operatorname{Re}\sigma(t) = -\delta t$이고 $\sigma'(t) = -\delta$이다. 경로 적분의 정의와 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3), [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해 $\sigma$ 위의 적분의 절댓값은
$$
\begin{aligned}
&\int_0^1 M\exp(-\delta Tt)\,\delta\,dt \\
&\quad = M\delta \cdot \frac{1 - \exp(-\delta T)}{\delta T} \\
&\quad \le \frac{M}{T}
\end{aligned}
$$
이하이다. 가운데 등식은 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)을 $c_0 = \iota(-\delta T)$로 쓰고 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)로 실수의 식으로 옮긴 것이다. $\sigma_{-\delta-iR,\,-iR}$에서는 $t$에서의 점의 실수부가 $-\delta(1 - t)$이고 도함수가 $\delta$이므로, 적분의 절댓값은
$$
\begin{aligned}
&M\delta\exp(-\delta T)\int_0^1 \exp(\delta Tt)\,dt \\
&\quad = M\delta\exp(-\delta T) \cdot \frac{\exp(\delta T) - 1}{\delta T} \\
&\quad = \frac{M\bigl(1 - \exp(-\delta T)\bigr)}{T} \le \frac{M}{T}
\end{aligned}
$$
이하이다.

*수직 선분.* $\sigma_{-\delta+iR,\,-\delta-iR}$의 상에서는 $\operatorname{Re} z = -\delta$이므로 피적분함수의 절댓값은 $M\exp(-\delta T)$ 이하이고, 길이는 $|-2iR| = 2R$이다(경로의 길이와 적분의 어림의 (1)). 따라서 그 위의 적분의 절댓값은 $2RM\exp(-\delta T)$ 이하이다.

셋을 더하면
$$
|I_2| \le \frac{2M}{T} + 2RM\exp(-\delta T)
$$
이다.

**1의 증명.** 2단계의 등식과 삼각부등식([[complex-triangle-inequality]]의 (2)), 3단계와 4단계에 의해
$$
\begin{aligned}
&2\pi\,|G(0) - g_T(0)| \\
&\quad \le |I_1| + |I_2| + |I_3| \\
&\quad \le \frac{4\pi B}{R} \\
&\qquad + 2M\Bigl(\frac{1}{T} + R\exp(-\delta T)\Bigr)
\end{aligned}
$$
이다. $2\pi$로 나누면 (1)의 부등식이다.

**2의 증명.** $\varepsilon$을 양의 실수라 하자. $R = 4B/\varepsilon + 1$로 두면 $R > 0$이고 $R\varepsilon > 4B$이므로 $2B/R < \varepsilon/2$이다. 이 $R$에 (1)을 써서 $\delta$와 $M$을 얻는다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $\exp(\delta T) \ge 1 + \delta T > \delta T$이므로 $\exp(-\delta T) < 1/(\delta T)$이고, 모든 $T > 0$에서
$$
\begin{aligned}
&\frac{M}{\pi}\Bigl(\frac{1}{T} + R\exp(-\delta T)\Bigr) \\
&\quad \le \frac{M}{\pi}\Bigl(1 + \frac{R}{\delta}\Bigr)\frac{1}{T}
\end{aligned}
$$
이다. $K = \dfrac{2M}{\pi\varepsilon}\Bigl(1 + \dfrac{R}{\delta}\Bigr)$로 두면 $K \ge 0$이고, $K < T$인 모든 실수 $T$에서 오른쪽은 $\varepsilon/2$보다 작다. 따라서 $K < T$이면 $|G(0) - g_T(0)| < \varepsilon$이다.

잘린 라플라스 변환의 (6)에 의해 $g_T(0) = \iota\bigl(\int_0^T f\bigr)$이다. [[modulus-of-complex-number]]의 (6)을 $g_T(0) - G(0)$에 쓰면, $K < T$인 모든 $T$에서
$$
\begin{gathered}
\Bigl| \int_0^T f - \operatorname{Re} G(0) \Bigr| < \varepsilon, \\
|\operatorname{Im} G(0)| < \varepsilon
\end{gathered}
$$
이다. $\varepsilon$은 임의의 양의 실수였다. 첫째 식에 의해 $T$에서의 값이 $\int_0^T f$인 함수는 $\infty$에서 $\operatorname{Re} G(0)$으로 수렴하므로([[limit-at-infinity|무한대에서의 극한]]), [[improper-integral|이상적분]]의 (4)에 의해 $\int_0^\infty f$는 수렴하고 그 값은 $\operatorname{Re} G(0)$이다. 둘째 식에 의해 $\operatorname{Im} G(0) = 0$이다. 따라서 $G(0) = \iota\bigl(\int_0^\infty f\bigr)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[어림 (1)의 두 부분이 하는 일]
$B = 1$이라 하고 $|G(0) - \int_0^T f|$를 $1/10$보다 작게 하고 싶다고 합시다. $R = 40$으로 잡으면 (1)의 첫 항은 $2/40 = 1/20$입니다. $R = 40$을 정해 둔 채로 $T$를 키우면 둘째 항은 $0$으로 가므로, 어느 $T$부터는 둘째 항도 $1/20$보다 작습니다. 거꾸로 $T$를 먼저 정하고 $R$을 키우면 첫 항은 작아지지만 둘째 항의 $M$, $\delta$가 $R$에 따라 바뀌므로 (1)만으로는 둘째 항이 작다고 말할 수 없습니다.
:::

:::counterexample[0 에서 정칙으로 이어지지 않는 상수함수]
모든 $t$에서 $f(t) = 1$이면 $f$는 유계이고, $\operatorname{Re} z > 0$에서 $g_T(z)$는 $1/z$로 갑니다([[truncated-laplace-transform|잘린 라플라스 변환]]의 예시). $\int_0^T f = T$이므로 이상적분은 수렴하지 않습니다. 정리와 어긋나지 않습니다. $0 < x$인 실수 $x$를 작게 잡으면 $1/x$이 어떤 실수보다도 커지므로, $\operatorname{Re} z > 0$에서 $1/z$과 같고 $0$에서 연속인 함수는 없고, 따라서 가정의 $U$와 $G$가 없습니다.
:::

## 역사

출처(Garcia, Remark 10.13)는 약한 수렴과 덧붙인 가정에서 수렴을 이끌어 내는 정리를 타우버 정리(Tauberian theorem)라 부르며, 이 말은 하디(G. H. Hardy)와 리틀우드(J. E. Littlewood)가 타우버(A. Tauber)를 기려 만들었다고 적습니다.

## 확인 질문

:::check[증명에서 $G$에 왼쪽 반원 $\mathcal{C}_R^{-}$를 쓰지 않은 까닭은 무엇인가?]
$G$는 $U$ 위에서만 정해져 있고, $U$가 왼쪽 반원까지 품는다는 가정이 없기 때문입니다. $g_T$는 정함수이므로 그런 걱정이 없습니다. 게다가 왼쪽 반원에서 쓴 어림 $B\exp(-Tx)/|x|$는 $g_T$에 대한 것이고 $G$에는 그런 어림이 없습니다.
:::

:::check[$f$가 유계라는 가정은 증명의 어디에서 쓰이는가?]
3단계에서 쓰입니다. $B$는 $|G(z) - g_T(z)|$와 $|g_T(z)|$의 어림에 들어가고, 두 반원 위의 적분을 $2\pi B/R$ 이하로 누릅니다. $g_T$가 정함수라는 것과 세 선분 위의 어림에는 $B$를 쓰지 않습니다.
:::
