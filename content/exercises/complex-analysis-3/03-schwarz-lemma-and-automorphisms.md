---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.2절 Theorem 7.2.7, p. 179 — 문제 '실수부가 양수인 함수의 어림'의 (1)과 같은 꼴의 부등식(출처는 원판 위의 0 이상인 조화함수에 대한 하르낙 부등식으로 진술한다)"
  - ref: lebl-guide-complex-analysis
    loc: "3.5절 Exercise 3.5.10, p. 90 — 문제 '두 점에서의 값이 정해진 정칙함수'가 쓰는 정리(출처는 𝔻 에서 𝔻 로 가는 정칙함수의 슈바르츠–픽 보조정리를 증명하게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "6.3절 Exercise 6.3.5, p. 159 — 문제 '두 점에서의 값이 정해진 정칙함수'의 (3)과 같은 주제(출처는 ℂ 전체가 아닌 단일연결 영역에서 자신으로 가는 정칙함수가 서로 다른 두 점을 고정하면 항등함수임을 보이고 U = ℂ 에서의 반례를 찾게 한다)"
added: 2026-12-23
---

:::exercise[조건으로 정해지는 원판의 자기동형]
$f \in \operatorname{Bih}(\mathbb{D})$이고 $f(i/2) = 0$이며 $f(0)$은 양의 실수라 하자.

1. $f(z)$를 $\dfrac{\alpha z + \beta}{\gamma z + \delta}$ 꼴로 구하라.
2. $f(0)$과 $f'(i/2)$를 구하라.
:::

:::solution
**(1)** [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)에 의해 $|\lambda| = 1$인 복소수 $\lambda$가 있어 $f = \lambda\varphi_{i/2}$이다. 같은 항목의 (1)에 의해 $\varphi_{i/2}(0) = -i/2$이므로 $f(0) = -\tfrac{i}{2}\lambda$이다. 이것이 양의 실수이고 절댓값이 $\tfrac12$이므로 $-i\lambda = 1$, 곧 $\lambda = i$이다. $\overline{i/2} = -i/2$이므로
$$
\begin{aligned}
f(z) &= i \cdot \frac{z - i/2}{1 + (i/2)z} \\
&= \frac{1 + 2iz}{2 + iz}
\end{aligned}
$$
이다. 거꾸로 이 함수는 같은 항목의 (3)에 의해 $\operatorname{Bih}(\mathbb{D})$의 원소이고 두 조건을 만족한다.

**(2)** $f(0) = \tfrac12$이다. 같은 항목의 (1)에 의해
$$
\begin{aligned}
f'(i/2) &= i\,\varphi_{i/2}'(i/2) \\
&= \frac{i}{1 - 1/4} = \frac{4i}{3}
\end{aligned}
$$
이다.
:::

:::exercise[되풀이하면 항등함수가 되는 정함수]
1. $f : \mathbb{C} \to \mathbb{C}$가 정함수이고 모든 복소수 $z$에서 $f(f(z)) = z$이다. 이런 $f$를 모두 구하라.
2. $f : \mathbb{C} \to \mathbb{C}$가 정함수이고 모든 복소수 $z$에서 $f(f(f(z))) = z$이다. 이런 $f$를 모두 구하라.
:::

:::solution
두 경우 모두 $f(z) = f(w)$이면 $f$를 몇 번 더 적용해 $z = w$를 얻으므로 $f$는 단사이다. [[injective-entire-functions|단사인 정함수]]의 (1)에 의해 복소수 $a \ne 0$과 $b$가 있어 $f(z) = az + b$이다.

**(1)** $f(f(z)) = a^2z + (a + 1)b$이다. 이것이 모든 $z$에서 $z$와 같은 것은 정확히 $a^2 = 1$이고 $(a + 1)b = 0$일 때이다. $a = 1$이면 $b = 0$이고, $a = -1$이면 $b$는 아무 복소수여도 된다. 따라서 구하는 함수는 항등함수와, 복소수 $b$에 대하여 $z$에서의 값이 $-z + b$인 함수이다.

**(2)** $f(f(f(z))) = a^3z + (a^2 + a + 1)b$이다. 조건은 $a^3 = 1$이고 $(a^2 + a + 1)b = 0$이라는 것이다. $a = 1$이면 $3b = 0$에서 $b = 0$이다. $a \ne 1$이면 $(a - 1)(a^2 + a + 1) = a^3 - 1 = 0$에서 $a^2 + a + 1 = 0$이므로 $b$는 아무 복소수여도 된다. [[roots-of-unity|1 의 n제곱근]]의 (1)에 의해 그런 $a$는 $\exp(2\pi i/3)$과 $\exp(4\pi i/3)$이다. 따라서 구하는 함수는 항등함수와, 이 두 $a$와 복소수 $b$에 대하여 $z$에서의 값이 $az + b$인 함수이다.
:::

:::exercise[두 점에서의 값이 정해진 정칙함수]
$0 \le r < 1$인 실수 $r$에 대하여, $f(1/2) = r$이고 $f(-1/2) = -r$인 정칙함수 $f : \mathbb{D} \to \mathbb{D}$를 찾는다.

1. 그런 $f$가 있으면 $r \le \tfrac12$임을 보여라.
2. $r \le \tfrac12$이면 그런 $f$가 있음을 보여라.
3. $r = \tfrac12$이면 그런 $f$는 항등함수 하나뿐임을 보여라.
:::

:::solution
$\rho_{\mathbb{D}}$를 [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 것이라 하면
$$
\begin{gathered}
\rho_{\mathbb{D}}\bigl(\tfrac12, -\tfrac12\bigr) = \frac{1}{1 + \tfrac14} = \frac45, \\
\rho_{\mathbb{D}}(r, -r) = \frac{2r}{1 + r^2}
\end{gathered}
$$
이다.

**(1)** 슈바르츠–픽 정리의 (1)에 의해 $\dfrac{2r}{1 + r^2} \le \dfrac45$이다. 정리하면 $2r^2 - 5r + 2 \ge 0$, 곧 $(2r - 1)(r - 2) \ge 0$이다. $r < 1$이므로 $r - 2 < 0$이고, 따라서 $2r - 1 \le 0$이다.

**(2)** $z$에서의 값이 $2rz$인 함수를 잡는다. $0 \le 2r \le 1$이므로 $|2rz| \le |z| < 1$이고, $\tfrac12$과 $-\tfrac12$에서의 값은 $r$과 $-r$이다.

**(3)** $r = \tfrac12$이면 서로 다른 두 점 $\tfrac12$, $-\tfrac12$에서 슈바르츠–픽 부등식이 등식이다. 슈바르츠–픽 정리의 (3)에 의해 $f \in \operatorname{Bih}(\mathbb{D})$이고, [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)에 의해 $|\lambda| = 1$, $a \in \mathbb{D}$가 있어 $f = \lambda\varphi_a$이다. $f(z) = z$라는 조건은 $\lambda(z - a) = z(1 - \overline{a}z)$, 곧
$$
\overline{a}z^2 + (\lambda - 1)z - \lambda a = 0
$$
이다. $z = \tfrac12$과 $z = -\tfrac12$을 넣은 두 식을 빼면 $\lambda - 1 = 0$이고, 더하면 $\tfrac14\overline{a} = \lambda a = a$이다. 절댓값을 견주면 $|a| = \tfrac14|a|$이므로 $a = 0$이다. 따라서 $f$는 항등함수이다.
:::

:::exercise[실수부가 양수인 함수의 어림]
$f : \mathbb{D} \to \mathbb{C}$가 정칙함수이고 $f(0) = 1$이며 $\mathbb{D}$의 모든 $z$에서 $0 < \operatorname{Re} f(z)$라 하자.

1. $\mathbb{D}$의 모든 $z$에서
   $$
   \frac{1 - |z|}{1 + |z|} \le |f(z)| \le \frac{1 + |z|}{1 - |z|}
   $$
   임을 보여라.
2. $|f'(0)| \le 2$이고, 등호가 성립하는 것은 정확히 $|\lambda| = 1$인 복소수 $\lambda$가 있어 $\mathbb{D}$의 모든 $z$에서 $f(z) = \dfrac{1 + \lambda z}{1 - \lambda z}$일 때임을 보여라.
:::

:::solution
[[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 (i)에 의해 $(w - 1)/(w + 1)$은 $\mathbb{H}_0$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. 따라서 $z$에서의 값이
$$
g(z) = \frac{f(z) - 1}{f(z) + 1}
$$
인 함수 $g : \mathbb{D} \to \mathbb{D}$는 정칙함수이고 $g(0) = 0$이다. 또 $f(z) = \dfrac{1 + g(z)}{1 - g(z)}$이다.

**(1)** [[schwarz-lemma|슈바르츠 보조정리]]의 (1)에 의해 $|g(z)| \le |z|$이다. 그러므로
$$
\begin{gathered}
1 - |z| \le |1 + g(z)| \le 1 + |z|, \\
1 - |z| \le |1 - g(z)| \le 1 + |z|
\end{gathered}
$$
이고, 두 줄을 나누면 부등식이 나온다.

**(2)** [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $f'(z) = \dfrac{2g'(z)}{(1 - g(z))^2}$이므로 $f'(0) = 2g'(0)$이다. 슈바르츠 보조정리의 (1)에 의해 $|g'(0)| \le 1$이므로 $|f'(0)| \le 2$이다.

$|f'(0)| = 2$이면 $|g'(0)| = 1$이므로 슈바르츠 보조정리의 (2)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $g(z) = \lambda z$이고, $f$는 문제의 꼴이다. 거꾸로 $|\lambda| = 1$이고 $f(z) = \dfrac{1 + \lambda z}{1 - \lambda z}$이면, $\lambda z \in \mathbb{D}$이므로 $f$의 값은 $\mathbb{H}_0$에 속하고 $f(0) = 1$이며 $f'(0) = 2\lambda$이다.
:::

:::exercise[상반평면의 두 점을 두 점으로]
$q \in \mathfrak{H}$라 하고 $\kappa = \left|\dfrac{q - i}{q + i}\right|$로 두자.

1. $f(i) = i$이고 $f(3i) = q$인 $f \in \operatorname{Bih}(\mathfrak{H})$가 있는 것은 정확히 $\kappa = \tfrac12$일 때이고, 그때 그런 $f$는 하나뿐임을 보여라.
2. $f(i) = i$이고 $f(3i) = q$인 정칙함수 $f : \mathfrak{H} \to \mathfrak{H}$가 있는 것은 정확히 $\kappa \le \tfrac12$일 때임을 보여라.
3. $q = \dfrac{4 + 5i}{3}$일 때 (1)의 $f$가 $f(z) = \dfrac{3z - 1}{z + 3}$임을 확인하라.
4. $q = 1 + i$이면 (1)의 $f$는 없지만 (2)의 $f$는 있음을 확인하라.
:::

:::solution
$C(z) = \dfrac{z - i}{z + i}$로 두면 [[cayley-transform|케일리 변환]]의 (3)에 의해 $C$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수를 주고
$$
\begin{gathered}
C(i) = 0, \quad C(3i) = \frac{2i}{4i} = \frac12, \\
|C(q)| = \kappa
\end{gathered}
$$
이다. 정칙함수 $f : \mathfrak{H} \to \mathfrak{H}$마다 $g = C \circ f \circ C^{-1}$로 두면 $g : \mathbb{D} \to \mathbb{D}$는 정칙함수이고, $f = C^{-1} \circ g \circ C$이다. $f$가 (2)의 조건을 만족하는 것은 정확히 $g(0) = 0$이고 $g(\tfrac12) = C(q)$일 때이다. 또 [[biholomorphic-function|쌍정칙 함수]]의 (6)에 의해 $f \in \operatorname{Bih}(\mathfrak{H})$인 것은 정확히 $g \in \operatorname{Bih}(\mathbb{D})$일 때이다.

**(1)** [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)에 의해 $g(0) = 0$인 $g \in \operatorname{Bih}(\mathbb{D})$는 정확히 $|\lambda| = 1$인 $\lambda$를 곱하는 함수이다. $\tfrac12\lambda = C(q)$이고 $|\lambda| = 1$인 $\lambda$가 있는 것은 정확히 $\kappa = \tfrac12$일 때이고, 그때 $\lambda = 2C(q)$ 하나이다.

**(2)** $g(0) = 0$이면 [[schwarz-lemma|슈바르츠 보조정리]]의 (1)에 의해 $\kappa = |g(\tfrac12)| \le \tfrac12$이다. 거꾸로 $\kappa \le \tfrac12$이면 $\mu = 2C(q)$는 $|\mu| \le 1$이고, $z$에서의 값이 $\mu z$인 함수 $\mathbb{D} \to \mathbb{D}$를 $g$로 잡으면 된다.

**(3)** 행렬 $\begin{pmatrix} 3 & -1 \\ 1 & 3 \end{pmatrix}$의 성분은 실수이고 행렬식은 $10 > 0$이므로 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1)에 의해 $f \in \operatorname{Bih}(\mathfrak{H})$이다. 또
$$
\begin{aligned}
f(i) &= \frac{3i - 1}{i + 3} = \frac{i(3 + i)}{3 + i} = i, \\
f(3i) &= \frac{9i - 1}{3 + 3i} \\
&= \frac{(-1 + 9i)(1 - i)}{6} \\
&= \frac{8 + 10i}{6} = \frac{4 + 5i}{3}
\end{aligned}
$$
이다. (1)에 의해 그런 $f$는 이것 하나이다.

**(4)** $\kappa = \left|\dfrac{1}{1 + 2i}\right| = \dfrac{1}{\sqrt{5}}$이다. $\sqrt{5} > 2$이므로 $\kappa < \tfrac12$이고, (1)과 (2)에 의해 자기동형은 없지만 정칙함수는 있다.
:::

:::exercise[$f(z) + f(-z)$의 어림]
$f : \mathbb{D} \to \mathbb{D}$가 정칙함수이고 $f(0) = 0$이라 하자.

1. $\mathbb{D}$의 모든 $z$에서 $|f(z) + f(-z)| \le 2|z|^2$임을 보여라.
2. $z_0 \ne 0$인 어떤 $z_0 \in \mathbb{D}$에서 (1)이 등식이면, $|\lambda| = 1$인 복소수 $\lambda$가 있어 $\mathbb{D}$의 모든 $z$에서 $f(z) = \lambda z^2$임을 보여라.
:::

:::hint
$f$를 $g(z) = \tfrac12(f(z) + f(-z))$와 $h(z) = \tfrac12(f(z) - f(-z))$의 합으로 나누고 $|g(z)|^2 + |h(z)|^2$을 어림해 보라.
:::

:::solution
힌트의 $g$, $h : \mathbb{D} \to \mathbb{C}$는 정칙함수이고 $f(z) = g(z) + h(z)$, $f(-z) = g(z) - h(z)$이다.

**(1)** $|g(z)| \le \tfrac12(|f(z)| + |f(-z)|) < 1$이고 $g(0) = 0$이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (5)에 의해 $g'(z) = \tfrac12(f'(z) - f'(-z))$이므로 $g'(0) = 0$이다. [[schwarz-lemma|슈바르츠 보조정리]]의 (3)을 $m = 2$로 쓰면 $|g(z)| \le |z|^2$이다.

**(2)** 등식이면 $|g(z_0)| = |z_0|^2$이므로 슈바르츠 보조정리의 (3)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $g(z) = \lambda z^2$이다. $h = 0$임을 보이면 된다. 복소수 $a$, $b$에서 $|a + b|^2 + |a - b|^2 = 2|a|^2 + 2|b|^2$이므로 $\mathbb{D}$의 모든 $z$에서
$$
\begin{aligned}
&|g(z)|^2 + |h(z)|^2 \\
&\quad = \tfrac12\bigl(|f(z)|^2 + |f(-z)|^2\bigr) < 1
\end{aligned}
$$
이고, 따라서 $|h(z)|^2 < 1 - |z|^4$이다.

$w \in \mathbb{D}$를 잡고 $|w| < r < 1$인 실수 $r$을 생각하자. $h$는 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)에 의해 $C(0, r)$의 어떤 점 $c$에서 $|h|$의 최댓값을 갖는다. $|c| < r$이면 [[maximum-modulus-principle|최대 절댓값 원리]]의 (2)에 의해 $h$는 $B(0, r)$에서 상수이고, 그 값은 $h(0) = 0$이다. $|c| = r$이면 $|h(w)|^2 \le |h(c)|^2 < 1 - r^4$이다. 어느 경우에나 $|h(w)|^2 < 1 - r^4$이고, 이것이 $|w| < r < 1$인 모든 $r$에서 성립하므로 $h(w) = 0$이다. 따라서 $f(z) = g(z) = \lambda z^2$이다.
:::

:::exercise[선분을 뺀 상반평면]
$S$를 $\mathfrak{H}$에서 $0 < t \le 1$인 실수 $t$에 대한 점 $it$를 모두 뺀 집합이라 하자.

1. $z$에서의 값이
   $$
   f(z) = i\exp\bigl(\tfrac12\operatorname{Log}(-z^2 - 1)\bigr)
   $$
   인 함수가 $S$에서 $\mathfrak{H}$로의 쌍정칙 함수를 줌을 보여라.
2. $S$의 모든 $z$에서 $f(z)^2 = z^2 + 1$임을 보이고, $f(2i)$와 $f'(2i)$를 구하라.
:::

:::solution
**(1)** [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (3)을 $m = 2$로 쓰면 $z^2$은 $\mathfrak{H} = \operatorname{Sect}(0, \pi)$에서 $\operatorname{Sect}(0, 2\pi)$로의 쌍정칙 함수를 준다. $\operatorname{Sect}(0, 2\pi)$는 $\mathbb{C}$에서 $0$ 이상인 실수를 모두 뺀 집합이다. $0 < t$이면 $(it)^2 = -t^2$이므로, $\mathfrak{H}$에서 뺀 점 $it$($0 < t \le 1$)들의 상은 $-1 \le s < 0$인 실수 $s$ 전체이다. 따라서 $z^2$은 $S$에서
$$
W = \mathbb{C} - \{\iota(s) : s \in \mathbb{R},\ -1 \le s\}
$$
로의 전단사를 준다. $W$는 열린집합이고, $S$는 $z^2$에 의한 $W$의 $\mathfrak{H}$에서의 원상이므로 열린집합이다. 이 전단사는 정칙함수이므로 쌍정칙 함수이다.

$w \in W$인 것은 정확히 $-w - 1$이 $0$ 이하인 실수가 아닐 때, 곧 $-w - 1 \in \Omega$일 때이다. 기본 함수가 주는 쌍정칙 함수의 (1)에 의해 $-w - 1$은 $W$에서 $\Omega$로의 쌍정칙 함수를 준다. 같은 항목의 (3)의 (i)에 의해 $\exp(\tfrac12\operatorname{Log} w)$는 $\Omega$에서 $\mathbb{H}_0$으로의 쌍정칙 함수를 주고, [[upper-half-plane|상반평면]]의 (2)와 기본 함수가 주는 쌍정칙 함수의 (1)에 의해 $iw$는 $\mathbb{H}_0$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다. $f$는 이 넷의 합성이므로 [[biholomorphic-function|쌍정칙 함수]]의 (2)에 의해 $S$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다.

**(2)** [[principal-logarithm|주 로그]]의 (3)에 의해
$$
\begin{aligned}
f(z)^2 &= -\exp\bigl(\operatorname{Log}(-z^2 - 1)\bigr) \\
&= z^2 + 1
\end{aligned}
$$
이다. $z = 2i$이면 $-z^2 - 1 = 3$이고 주 로그의 (6)에 의해 $\operatorname{Log} 3 = \ln 3$이므로 $f(2i) = i\sqrt{3}$이다. $f(z)^2 = z^2 + 1$을 미분하면 $2f(z)f'(z) = 2z$이므로
$$
f'(2i) = \frac{2i}{i\sqrt{3}} = \frac{2}{\sqrt{3}}
$$
이다.
:::
