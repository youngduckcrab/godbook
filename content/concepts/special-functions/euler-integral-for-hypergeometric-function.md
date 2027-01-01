---
title: 초기하함수의 오일러 적분
title_en: Euler's Integral for the Hypergeometric Function
aliases: [오일러 적분 표시, 초기하급수의 적분 표시, "Euler integral representation", "Euler's integral formula for 2F1"]
kind: theorem
field: special-functions
msc: ["33C05"]
level: undergrad
summary: "c 의 실수부가 b 의 실수부보다 크고 그것이 양수일 때, 초기하급수의 합에 베타 함수의 값을 곱한 것은 t^(b−1)(1−t)^(c−b−1)(1−zt)^(−a) 의 0 부터 1 까지의 적분이다. 이 적분은 1 이상의 실수를 뺀 복소평면에서 정칙이므로 급수의 합을 그 영역까지 하나뿐인 방법으로 넓힌다."
requires: [complex-number, complex-field, complex-power-of-a-positive-real, complex-exponential-function, principal-logarithm, complex-derivative, complex-derivative-rules, continuity-of-complex-operations, composition-of-continuous-maps, improper-integral-of-complex-valued-function, uniform-convergence-and-complex-valued-integrals, termwise-integration-of-improper-integrals, holomorphic-improper-parameter-integral, compact-subsets-of-complex-plane, closed-interval-is-compact, product-of-compact-spaces, max-metric-and-product-topology, extreme-value-theorem-for-compact-spaces, star-shaped-open-set, identity-theorem, complex-beta-function, hypergeometric-series, complex-plane-as-metric-space, gauss-summation-theorem]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 3.2절 Euler's integral representation, 정리 9.9 와 그 증명, 식 (9.38)–(9.43), p.126–129; 9장 연습문제 5, p.138–139; 연습문제 7, p.139; Remark 9.4 의 (ii), (vi)와 3.1절의 첫 문단, p.125"
    checked: original
    note: "진술과 증명의 길이 같다. |x| < 1 에서 이항급수를 넣고 항별로 적분한 뒤, 적분이 x 의 정칙함수임을 보인다. 출처는 항별 적분과 매개변수에 대한 정칙성에 르베그 적분의 정리를 쓰고, 이 항목은 이상적분의 항별 적분과 매개변수에 대해 정칙인 이상적분을 쓴다. 출처는 피적분함수의 어림 (9.43)을 연습문제 5 로 남기고 상수를 식으로 제안하지만, 이 항목은 콤팩트 집합 위의 최댓값으로 대신한다. 확인 질문 '$z = 1$에서의 적분'은 연습문제 7 이 가우스의 합 공식을 다시 얻는 길과 같다. 예시 '$a = b = 1$, $c = 2$'의 함수는 Remark 9.4 의 (ii)이고, 출처도 3.1절 첫 문단에서 이 함수로 |x| < 1 밖으로의 연장을 설명한다. 예시 '$z = -1$에서의 값'의 함수는 (vi)의 아크탄젠트이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], $\Omega$와 $\operatorname{Log}$는 [[principal-logarithm|주 로그]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. $(0, 1)$ 위의 이상적분과 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], $\operatorname{Beta}$는 [[complex-beta-function|복소 변수의 베타 함수]], 열린 공 $B(0, 1)$은 [[complex-plane-as-metric-space|복소평면의 거리]], ${}_2F_1$은 [[hypergeometric-series|초기하급수]]의 것이다.

$a$, $b$, $c$가 $\operatorname{Re} c > \operatorname{Re} b > 0$인 복소수라 하고
$$
\begin{aligned}
D = \{&z \in \mathbb{C} : 1 \text{ 이상인 모든} \\
&\text{실수 } x \text{에서 } z \ne x\}
\end{aligned}
$$
로 두자. $z \in D$이고 $0 \le t \le 1$이면 $1 - zt \in \Omega$이다. 다음이 성립한다.

1. (**오일러 적분**) $z \in D$이면 $(0, 1)$ 위의 이상적분
   $$
   \begin{aligned}
   &H(z) = \int_0^1 t^{b-1}(1 - t)^{c-b-1} \\
   &\qquad \cdot \exp\bigl(-a\operatorname{Log}(1 - zt)\bigr)\,dt
   \end{aligned}
   $$
   는 절대수렴하고, $|z| < 1$이면
   $$
   \begin{aligned}
   &\operatorname{Beta}(b, c - b)\;{}_2F_1(a, b; c; z) \\
   &\quad = H(z)
   \end{aligned}
   $$
   이다.
2. (**넓힌 함수**) $H$는 $D$에서 정칙이다. 따라서 $z$에서의 값이 $H(z)/\operatorname{Beta}(b, c - b)$인 함수는 $D$에서 정칙이고 $B(0, 1)$에서 ${}_2F_1(a, b; c; z)$와 같다. $D$에서 정칙이고 $B(0, 1)$에서 ${}_2F_1(a, b; c; z)$와 같은 함수는 이것 하나뿐이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, complex powers of positive numbers those of the entry on complex powers of a positive real, the complex exponential function $\exp$ that of the entry on the complex exponential function, $\Omega$ and $\operatorname{Log}$ those of the entry on the principal logarithm, and holomorphic functions those of the entry on complex differentiation. Improper integrals over $(0, 1)$ and absolute convergence are those of the entry on improper integrals of complex-valued functions, $\operatorname{Beta}$ that of the entry on the beta function of complex variables, the open ball $B(0, 1)$ that of the entry on the metric of the complex plane, and ${}_2F_1$ that of the entry on the hypergeometric series.

Let $a$, $b$, $c$ be complex numbers with $\operatorname{Re} c > \operatorname{Re} b > 0$, and put
$$
\begin{aligned}
D = \{&z \in \mathbb{C} : z \ne x \text{ for every} \\
&\text{real number } x \text{ at least } 1\} .
\end{aligned}
$$
If $z \in D$ and $0 \le t \le 1$, then $1 - zt \in \Omega$. The following hold.

1. (Euler's integral) If $z \in D$, the improper integral over $(0, 1)$
   $$
   \begin{aligned}
   &H(z) = \int_0^1 t^{b-1}(1 - t)^{c-b-1} \\
   &\qquad \cdot \exp\bigl(-a\operatorname{Log}(1 - zt)\bigr)\,dt
   \end{aligned}
   $$
   converges absolutely, and if $|z| < 1$, then
   $$
   \begin{aligned}
   &\operatorname{Beta}(b, c - b)\;{}_2F_1(a, b; c; z) \\
   &\quad = H(z) .
   \end{aligned}
   $$
2. (The extended function) $H$ is holomorphic on $D$. Hence the function whose value at $z$ is $H(z)/\operatorname{Beta}(b, c - b)$ is holomorphic on $D$ and equals ${}_2F_1(a, b; c; z)$ on $B(0, 1)$. It is the only function holomorphic on $D$ that equals ${}_2F_1(a, b; c; z)$ on $B(0, 1)$.
:::

## 직관

계수에 든 몫 $\frac{b^{\overline{n}}}{c^{\overline{n}}}$은 베타 적분으로 쓸 수 있습니다. $b$와 $c - b$가 양의 실수일 때 $t^{b-1}(1 - t)^{c-b-1}$을 그 적분으로 나누면 $(0, 1)$ 위의 밀도가 되고, 그 밀도로 $t^n$을 평균한 값이 바로 $\frac{b^{\overline{n}}}{c^{\overline{n}}}$입니다. 그러면 초기하급수는 더 단순한 이항급수 $\sum \frac{a^{\overline{n}}}{n!}(zt)^n$을 $t$에 대해 평균한 것이 되고, 이항급수의 합은 $(1 - zt)^{-a}$입니다. 급수의 분모에서 $c$가 없어지고 그 대신 적분이 하나 생긴 것입니다.

적분으로 쓰면 급수로는 갈 수 없던 곳이 보입니다. 급수는 $|z| < 1$에서만 쓸 수 있지만, 적분은 $1 - zt$가 $0$이나 음의 실수가 되지 않기만 하면 뜻이 있습니다. $t$가 $0$과 $1$ 사이를 움직일 때 그런 일이 생기는 것은 $z$가 $1$ 이상의 실수일 때뿐입니다.

적분이 수렴하려면 $\operatorname{Re} c > \operatorname{Re} b > 0$이 필요하므로 이 표시는 모든 매개변수에서 쓸 수 있는 것은 아닙니다. 책에서는 $\exp\bigl(-a\operatorname{Log}(1 - zt)\bigr)$을 $(1 - zt)^{-a}$으로 적습니다.

## 증명

:::idea
$|z| < 1$이면 $\exp(-a\operatorname{Log}(1 - zt))$를 이항급수로 펴고 항별로 적분한다. 각 항의 적분은 베타 함수의 값이고, 그 점화식이 $b^{\overline{n}}/c^{\overline{n}}$을 낸다. $D$에서의 정칙성은 적분 안의 함수를 $z$의 둘레에서 한 함수로 누르면 나온다.
:::

:::hint
$\int_0^1 t^{b+n-1}(1 - t)^{c-b-1}\,dt$와 $\operatorname{Beta}(b, c - b)$의 비는 무엇인가?
:::

:::hint
$z$가 $D$ 안의 닫힌 원판을 움직이고 $t$가 $[0, 1]$을 움직일 때 $1 - zt$가 움직이는 범위는 $\Omega$의 콤팩트 부분집합이다.
:::

:::proof
$g(t) = t^{b-1}(1 - t)^{c-b-1}$로 두고 $\sigma = \operatorname{Re} b$, $\tau = \operatorname{Re}(c - b)$라 하자. 둘은 양수이다. [[complex-beta-function|복소 변수의 베타 함수]]의 (1)에 의해 $g$는 $(0, 1)$에서 연속이고 $\int_0^1 |g| = \operatorname{Beta}(\sigma, \tau)$이다. $c \in P$인 것은 $\operatorname{Re} c > 0$에서 나온다.

**1단계: $1 - zt \in \Omega$.** $z \in D$이면 $1 - z$는 $0$ 이하의 실수가 아니므로 $1 - z \in \Omega$이다. [[principal-logarithm|주 로그]]의 (1)의 (iii)에 의해 $\Omega$는 $1$에 대해 별 모양이므로 $0 \le t \le 1$에서 $1 - zt = 1 + t\bigl((1 - z) - 1\bigr) \in \Omega$이다. 또 $D$는 $z$에서의 값이 $1 - z$인 연속함수에 의한 $\Omega$의 역상이므로 열린집합이다.

**2단계: 정칙성.** $(t, z) \in [0, 1] \times D$에서 $k(t, z) = \exp\bigl(-a\operatorname{Log}(1 - zt)\bigr)$로 두자. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)과 $\operatorname{Log}$, $\exp$의 연속, [[composition-of-continuous-maps|위상공간의 연속함수의 합성]]에 의해 $k$는 연속이고, $h(t, z) = g(t)\,k(t, z)$는 $(0, 1) \times D$에서 연속이다. $t$를 고정하면 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $h(t, z)$는 $z$의 정칙함수이다.

$p \in D$라 하자. $D$가 열린집합이므로 $C(p, r) \subseteq D$인 양의 실수 $r$이 있다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1), [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2), [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (4)에 의해 $[0, 1] \times C(p, r)$은 콤팩트이고, 연속함수 $|k|$는 그 위에서 최댓값 $M$을 가진다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). 곱집합의 위상은 최대 거리의 위상과 같다([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]). 따라서 $(0, 1)$의 모든 $t$와 $B(p, r)$의 모든 $z$에서 $|h(t, z)| \le M\,|g(t)|$이고 오른쪽의 이상적분은 수렴한다. [[holomorphic-improper-parameter-integral|매개변수에 대해 정칙인 이상적분]]의 (1)에 의해 $z \in D$마다 $H(z)$의 이상적분은 절대수렴하고 $H$는 $D$에서 정칙이다.

**3단계: $|z| < 1$인 경우.** $|z| < 1$이면 $z \in D$이다. $0 < t < 1$이면 $|zt| < 1$이므로 [[hypergeometric-series|초기하급수]]의 (6)에 의해
$$
\begin{aligned}
h(t, z) &= \sum_{n=0}^{\infty} f_n(t), \\
f_n(t) &= \frac{a^{\overline{n}}}{n!}\,z^n\,t^n g(t)
\end{aligned}
$$
이다. $t^n t^{b-1} = t^{b+n-1}$이다. [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]의 (4)의 가정을 확인하자. $u_n = \frac{|a^{\overline{n}}|}{n!}\,|z|^n$으로 두면 $\sum u_n$은 초기하급수의 (1)의 (iii)에 의해 수렴한다(매개변수가 $a$, $1$, $1$인 급수의 절대수렴이다).

- $0 < d_1 < d_2 < 1$이면 연속함수 $|g|$는 $[d_1, d_2]$에서 어떤 수 $K$ 이하이므로 그 구간에서 $|f_n(t)| \le K u_n$이다. [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 함수항 급수는 그 위에서 고르게 수렴한다.
- $|f_n(t)| \le u_n\,|g(t)|$이므로 $\int_0^1 |f_n| \le u_n \operatorname{Beta}(\sigma, \tau)$이고, 이 수들의 급수는 수렴한다.

따라서 $H(z) = \sum_{n=0}^{\infty} \int_0^1 f_n$이고
$$
\begin{aligned}
&\int_0^1 f_n \\
&\quad = \frac{a^{\overline{n}}}{n!}\,z^n \operatorname{Beta}(b + n, c - b)
\end{aligned}
$$
이다. 베타 함수의 (2)와, (3)의 되풀이한 식을 $(c - b, b)$에 쓴 것에 의해
$$
\begin{aligned}
&\operatorname{Beta}(b + n, c - b) \\
&\quad = \frac{b^{\overline{n}}}{c^{\overline{n}}}\,\operatorname{Beta}(b, c - b)
\end{aligned}
$$
이므로 $H(z) = \operatorname{Beta}(b, c - b)\,{}_2F_1(a, b; c; z)$이다.

**4단계: 2의 나머지.** 베타 함수의 (4)에 의해 $\operatorname{Beta}(b, c - b) \ne 0$이므로 나눌 수 있다. $D$는 $0$에 대해 별 모양이다. $z \in D$, $0 \le t \le 1$인데 $tz$가 $1$ 이상의 실수이면 $t > 0$이고 $z = (tz)/t$도 $1$ 이상의 실수가 되기 때문이다. [[star-shaped-open-set|별 모양 열린집합]]의 (2)에 의해 $D$는 영역이고 $B(0, 1) \subseteq D$이므로, [[identity-theorem|일치 정리]]의 (3)에 의해 $B(0, 1)$에서 같은 두 정칙함수는 $D$에서 같다.
:::

## 예시와 반례

:::example[$a = b = 1$, $c = 2$]
$\operatorname{Beta}(1, 1) = 1$이고 $g(t) = 1$이므로 $z \in D$, $z \ne 0$일 때
$$
H(z) = \int_0^1 \frac{dt}{1 - zt} = -\frac{\operatorname{Log}(1 - z)}{z}
$$
입니다. $t$에서의 값이 $-\frac{1}{z}\operatorname{Log}(1 - zt)$인 함수의 도함수가 $\frac{1}{1 - zt}$이기 때문입니다. 아래에서는 ${}_2F_1$의 첨자를 빼고 $F$로 씁니다. $|z| < 1$이면 이것이 $F(1, 1; 2; z)$의 값이고, 오른쪽은 $z = -5$나 $z = 3i$에서도 뜻이 있습니다.
:::

:::example[$z = -1$에서의 값]
$z = -1$은 수렴원 위의 점이지만 $D$의 점입니다. $a = 1$, $b = \frac{1}{2}$, $c = \frac{3}{2}$이면 $\operatorname{Beta}(\frac{1}{2}, 1) = 2$이므로 넓힌 함수의 값은
$$
\frac{1}{2}\int_0^1 \frac{t^{-1/2}}{1 + t}\,dt = \int_0^1 \frac{ds}{1 + s^2} = \frac{\pi}{4}
$$
입니다. $t = s^2$으로 치환했습니다.
:::

:::counterexample[$1$보다 큰 실수까지는 이어지지 않을 수 있다]
$D$를 정할 때 $1$ 이상의 실수를 뺀 것은 적분의 모양 때문만이 아닙니다. $a = b = 1$, $c = 2$일 때 $H(z) = -\operatorname{Log}(1 - z)/z$이고, $z$가 $2$로 위쪽 반평면에서 다가가면 $1 - z$는 $-1$로 아래쪽에서 다가가므로 $\operatorname{Log}(1 - z)$의 허수부는 $-\pi$로 갑니다. 아래쪽 반평면에서 다가가면 $\pi$로 갑니다. 두 극한이 다르므로 $H$를 $2$에서 연속이게 넓힐 수 없습니다.
:::

## 확인 질문

:::check[$z = 1$에서의 적분]
$\operatorname{Re} c > \operatorname{Re} b > 0$이고 $\operatorname{Re}(c - a - b) > 0$일 때, 적분의 $z$ 자리에 $1$을 넣으면 어떤 수가 나옵니까? [[gauss-summation-theorem|가우스의 합 공식]]과 맞습니까?

**답.** $0 < t < 1$에서 $\exp\bigl(-a\operatorname{Log}(1 - t)\bigr) = (1 - t)^{-a}$이므로 적분은 $\operatorname{Beta}(b, c - a - b) = \frac{\Gamma(b)\,\Gamma(c - a - b)}{\Gamma(c - a)}$입니다($\operatorname{Re}(c - a) > \operatorname{Re} b > 0$). $\operatorname{Beta}(b, c - b) = \frac{\Gamma(b)\,\Gamma(c - b)}{\Gamma(c)}$로 나누면 $\frac{\Gamma(c)\,\Gamma(c - a - b)}{\Gamma(c - a)\,\Gamma(c - b)}$이고, 가우스의 합 공식의 오른쪽과 같습니다.
:::

:::check[$a$가 음의 정수일 때]
$a = -1$이면 (1)의 등식은 무엇을 말합니까?

**답.** $\exp\bigl(\operatorname{Log}(1 - zt)\bigr) = 1 - zt$이므로 $H(z) = \operatorname{Beta}(b, c - b) - z\operatorname{Beta}(b + 1, c - b)$이고, 베타 함수의 점화식에 의해 이것은 $\operatorname{Beta}(b, c - b)\bigl(1 - \frac{b}{c}z\bigr)$입니다. $F(-1, b; c; z) = 1 - \frac{b}{c}z$와 맞습니다. 이 경우 넓힌 함수는 다항식이라 복소평면 전체로 이어집니다.
:::
