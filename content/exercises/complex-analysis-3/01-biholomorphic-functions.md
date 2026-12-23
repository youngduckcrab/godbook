---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "2.2절 Exercise 2.2.16, p. 37 — 문제 '부채꼴 위의 $z^4$'과 같은 주제(출처는 z² 이 ℂ ∖ {0} 에서 도함수가 0 이 아니면서 2-to-1 임을, 또 오른쪽 반평면에서 ℂ ∖ (−∞, 0] 으로의 쌍정칙 함수임을 보이게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "2.2절 Exercise 2.2.17, p. 37 — 문제 '반띠에서 상반평면으로'의 풀이가 쓰는 함수 z + 1/z 와 같은 대상(출처는 이 함수가 단위 원판의 바깥과 𝔻 ∖ {0} 을 각각 ℂ ∖ [−2, 2] 로 보내는 쌍정칙 함수임을 보이게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "2.2절 Exercise 2.2.13, p. 35 — 문제 '반평면의 닮음을 원판으로 옮기기'의 바탕이 되는 사실(출처는 자기동형 전체 Aut(U) 가 합성으로 군임을 확인하게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "3장 연습문제 ex_mobiusunitcircletounitcircle, source/exercises-chap3.ptx:85–116 — 문제 '반평면의 닮음을 원판으로 옮기기'에 나오는 함수와 같은 꼴(출처는 |a| < 1 인 a 에 대한 f_a(z) = (z − a)/(1 − āz) 의 성질을 묻는다)"
added: 2026-12-23
---

:::exercise[두 함수가 옮긴 방향]
$v = 1$, $w = 1 + i$라 하자. 방향의 비 $\operatorname{dir}$은 [[holomorphic-functions-preserve-angles|정칙함수와 각]]의 것이다.

1. $z$에서의 값이 $f(z) = z^2 + z$인 함수 $f : \mathbb{C} \to \mathbb{C}$와 $p = i$에 대하여 $v' = f'(p)v$, $w' = f'(p)w$, $|v'|$, $|w'|$와 $\operatorname{dir}(v', w')$를 구하고 $\operatorname{dir}(v, w)$와 견주어라.
2. $z$에서의 값이 $T(z) = 2z + \overline{z}$인 함수 $T : \mathbb{C} \to \mathbb{C}$에 대하여 $T(v)$, $T(w)$와 $\operatorname{dir}(T(v), T(w))$를 구하고, $T$가 어느 점에서도 복소 미분가능하지 않음을 보여라.
:::

:::solution
먼저 $\operatorname{dir}(v, w) = \dfrac{\overline{1}\,(1 + i)}{1 \cdot \sqrt{2}} = \dfrac{1 + i}{\sqrt{2}}$이다.

**(1)** [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 $f'(z) = 2z + 1$이므로 $f'(i) = 1 + 2i$이다. 따라서
$$
\begin{aligned}
v' &= 1 + 2i, \\
w' &= (1 + 2i)(1 + i) = -1 + 3i
\end{aligned}
$$
이고 $|v'| = \sqrt{5}$, $|w'| = \sqrt{10}$이다. 또
$$
\begin{aligned}
\overline{v'}\,w' &= (1 - 2i)(-1 + 3i) \\
&= 5 + 5i
\end{aligned}
$$
이므로
$$
\operatorname{dir}(v', w') = \frac{5 + 5i}{\sqrt{5}\sqrt{10}} = \frac{1 + i}{\sqrt{2}}
$$
이다. 이것은 $\operatorname{dir}(v, w)$와 같다. $f'(i) \ne 0$이므로 정칙함수와 각의 (2)가 말하는 그대로이고, 길이는 둘 다 $|f'(i)| = \sqrt{5}$배가 되었다.

**(2)** $T(v) = 3$이고 $T(w) = 2 + 2i + 1 - i = 3 + i$이므로
$$
\operatorname{dir}(T(v), T(w)) = \frac{3(3 + i)}{3\sqrt{10}} = \frac{3 + i}{\sqrt{10}}
$$
이다. 실수부가 $3/\sqrt{10}$과 $1/\sqrt{2}$로 다르므로($9/10 \ne 1/2$) 방향의 비도, 정칙함수와 각의 (1)에 의해 사이의 각도 보존되지 않는다.

$\varpi$를 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 사상이라 하자. 모든 실수 $s$와 복소수 $z$, $z'$에서 $T(z + z') = T(z) + T(z')$, $T(sz) = sT(z)$이므로 $\varpi^{-1} \circ T \circ \varpi$는 $\mathbb{R}^2$ 위의 선형사상이다. [[total-derivative|전미분]]의 (3)에 의해 이 사상은 모든 점에서 미분가능하고 전미분은 자기 자신이다. 따라서 정칙함수와 각의 (3)의 사상은 어느 점에서나 $T$ 자신이고, (3)의 (i)의 두 복소수는 $\alpha = 2$, $\beta = 1$이다. $\beta \ne 0$이므로 (3)의 (ii)에 의해 $T$는 어느 점에서도 복소 미분가능하지 않다.
:::

:::exercise[부채꼴 위의 $z^4$]
$0 < \theta \le \pi$인 실수 $\theta$에 대하여 $S_\theta = \operatorname{Sect}(-\theta, \theta)$로 두고($\operatorname{Sect}$는 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 부채꼴), $z \in S_\theta$에서의 값이 $f(z) = z^4$인 함수를 생각하자.

1. $S_\theta$의 모든 점에서 $f'(z) \ne 0$이고, $f$가 $S_\theta$에서 단사인 것은 정확히 $\theta \le \pi/4$일 때임을 보여라.
2. $\theta = \pi/4$일 때 $f$의 상과 역함수를 구하고, 역함수의 $16$에서의 미분계수를 구하라.
:::

:::solution
**(1)** [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (i)에 의해 $f'(z) = 4z^3$이고 $0 \notin S_\theta$이므로 $f'(z) \ne 0$이다.

$\theta \le \pi/4$이면 $4 \cdot 2\theta \le 2\pi$이므로 기본 함수가 주는 쌍정칙 함수의 (3)을 $m = 4$로 쓰면 $f$는 $S_\theta$에서 단사이다.

$\theta > \pi/4$이면 두 점 $\exp(i\pi/4)$, $\exp(-i\pi/4)$가 $S_\theta$에 속한다. 둘의 비는 $\exp(i\pi/2) = i \ne 1$이므로([[definition-of-pi|원주율]]의 (3)의 (ii)) 두 점은 다르다. 그런데 네제곱은 $\exp(i\pi)$와 $\exp(-i\pi)$이고 둘 다 $-1$이다. 따라서 $f$는 $S_\theta$에서 단사가 아니다.

도함수가 어디서도 $0$이 아니라는 것만으로는 단사를 얻지 못한다는 예이다. [[injective-holomorphic-function|단사인 정칙함수]]의 (3)은 한 점 가까이에서만 단사를 준다.

**(2)** 기본 함수가 주는 쌍정칙 함수의 (3), (2)에 의해 $f$는 $\operatorname{Sect}(-\pi/4, \pi/4)$에서 $\operatorname{Sect}(-\pi, \pi) = \Omega$로의 쌍정칙 함수를 준다. 상은 $\Omega$이다.

$w \in \Omega$라 하자. [[principal-logarithm|주 로그]]의 (3)에 의해 $-\pi < \operatorname{Im} \operatorname{Log} w < \pi$이므로 $\tfrac14\operatorname{Log} w$는 $\operatorname{Strip}(-\pi/4, \pi/4)$의 점이고, $z = \exp\bigl(\tfrac14\operatorname{Log} w\bigr)$는 $\operatorname{Sect}(-\pi/4, \pi/4)$의 점이다. 또 $z^4 = \exp(\operatorname{Log} w) = w$이다. $f$가 단사이므로 역함수의 $w$에서의 값은 $\exp\bigl(\tfrac14\operatorname{Log} w\bigr)$이다.

$f(2) = 16$이고 $f'(2) = 32$이므로 [[biholomorphic-function|쌍정칙 함수]]의 (1)에 의해 구하는 미분계수는 $1/32$이다.
:::

:::exercise[반띠에서 상반평면으로]
$S = \{z \in \mathbb{C} : 0 < \operatorname{Re} z,\ 0 < \operatorname{Im} z < \pi\}$로 두자.

1. $z$에서의 값이 $f(z) = \exp(z) + \exp(-z)$인 함수가 $S$에서 $\mathfrak{H}$로의 쌍정칙 함수를 줌을 보여라.
2. $p = \ln 2 + \tfrac{\pi}{2} i$에 대하여 $f(p)$를 구하고, 역함수의 $f(p)$에서의 미분계수를 구하라.
:::

:::solution
**(1)** $A = \{w \in \mathfrak{H} : 1 < |w|\}$로 두자. [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (2)에 의해 $\exp$는 $\operatorname{Strip}(0, \pi)$에서 $\operatorname{Sect}(0, \pi) = \mathfrak{H}$로의 쌍정칙 함수를 준다. $z \in \operatorname{Strip}(0, \pi)$에서 $|\exp(z)| = \exp(\operatorname{Re} z)$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) $\exp(z) \in A$인 것은 정확히 $0 < \operatorname{Re} z$, 곧 $z \in S$일 때이다. 따라서 $\exp$를 $S$로 제한한 것은 $S$에서 $A$로의 전단사인 정칙함수, 곧 쌍정칙 함수이다.

기본 함수가 주는 쌍정칙 함수의 (4)의 (iii)에 의해 $w + 1/w$는 $A$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다. $1/\exp(z) = \exp(-z)$이므로 $f$는 두 함수의 합성이고, [[biholomorphic-function|쌍정칙 함수]]의 (2)에 의해 $S$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다.

**(2)** $\exp(p) = 2\exp(i\pi/2) = 2i$이고([[definition-of-pi|원주율]]의 (3)의 (ii)) $\exp(-p) = 1/(2i) = -i/2$이므로
$$
f(p) = 2i - \frac{i}{2} = \frac{3i}{2}
$$
이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)에 의해 $f'(z) = \exp(z) - \exp(-z)$이므로 $f'(p) = 2i + \tfrac{i}{2} = \tfrac{5i}{2}$이다. 쌍정칙 함수의 (1)에 의해 역함수의 $\tfrac{3i}{2}$에서의 미분계수는
$$
\frac{1}{5i/2} = -\frac{2i}{5}
$$
이다.
:::

:::exercise[$\exp(z) - 1 - z$의 국소 꼴]
$z$에서의 값이 $f(z) = \exp(z) - 1 - z$인 정함수 $f$를 생각하자.

1. 어떤 양의 실수 $r$에서도 $f$가 $B(p, r)$ 위에서 단사가 아닌 점 $p$를 모두 구하라.
2. (1)의 점 $p$마다 [[local-form-of-a-holomorphic-function|정칙함수의 국소 꼴]]의 $m$을 구하고, (1)의 식 $f(z) = f(p) + \zeta(z)^m$에서 $\zeta'(p)^2$의 값을 구하라.
3. 양의 실수 $s_0$과 $0$을 품는 열린집합 $V$가 있어, $0 < |w| < s_0$인 모든 복소수 $w$에 대하여 $f(z) = w$인 $z \in V$가 정확히 두 개임을 보여라.
:::

:::solution
[[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1), (2)에 의해 $f'(z) = \exp(z) - 1$이고 $f''(z) = \exp(z)$이다.

**(1)** [[injective-holomorphic-function|단사인 정칙함수]]의 (3)에 의해 구하는 점은 정확히 $f'(p) = 0$인 점이다. $\exp(p) = 1 = \exp(0)$인 것은 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 정확히 $p = 2\pi i k$인 정수 $k$가 있을 때이다.

**(2)** $p = 2\pi i k$라 하자. $\mathbb{C}$는 영역이고 $f$는 상수함수가 아니므로($f'(1) = \exp(1) - 1 \ne 0$) 국소 꼴의 가정은 모든 점에서 성립한다. $f - f(p)$는 $p$에서 값이 $0$, 미분계수가 $0$이고 이계 미분계수가 $\exp(p) = 1 \ne 0$이므로, [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (ii)에 의해 중복도는 $m = 2$이다.

$V$ 위에서 $f(z) = f(p) + \zeta(z)^2$이고 $\zeta(p) = 0$이다. 양변을 두 번 미분하면 $V$의 모든 점에서
$$
\begin{aligned}
f'(z) &= 2\zeta(z)\zeta'(z), \\
f''(z) &= 2\zeta'(z)^2 + 2\zeta(z)\zeta''(z)
\end{aligned}
$$
이다. $z = p$로 두면 $1 = 2\zeta'(p)^2$이므로 $\zeta'(p)^2 = \tfrac12$이다. 국소 꼴은 $\zeta$를 하나로 정하지 않지만($-\zeta$도 같은 식을 만족한다) 이 값은 어느 $\zeta$에서나 같다.

**(3)** $p = 0$에서 $f(0) = 0$이고 $m = 2$이다. 국소 꼴의 (1)을 $\varepsilon = 1$로 써서 $V$, $s$, $\zeta$를 얻고 $s_0 = s^2$으로 두면, 국소 꼴의 (2)에 의해 $0 < |w| < s_0$인 모든 $w$에 대하여 $f(z) = w$인 $z \in V$는 정확히 두 개이다.
:::

:::exercise[도함수의 실수부로 보는 단사]
$G$를 $\mathbb{C}$의 열린집합이라 하고, 모든 $z$, $w \in G$와 $0 \le t \le 1$인 모든 실수 $t$에서 $w + t(z - w) \in G$라 하자. $f : G \to \mathbb{C}$를 정칙함수라 하자.

1. $G$의 모든 점에서 $0 < \operatorname{Re} f'(z)$이면 $f$가 $G$에서 $f(G)$로의 쌍정칙 함수를 줌을 보여라.
2. $z$에서의 값이 $z + \exp(z)$인 함수가 $\operatorname{Strip}(-\pi/2, \pi/2)$에서 단사임을 보여라.
3. $\alpha > \pi$이면 (2)의 함수가 $\operatorname{Strip}(-\alpha, \alpha)$에서 단사가 아님을 보여라.
:::

:::solution
**(1)** $z$, $w$를 $G$의 서로 다른 점이라 하자. $t \in [0, 1]$에서의 값이
$$
g(t) = \frac{f(w + t(z - w))}{z - w}
$$
인 함수 $g : [0, 1] \to \mathbb{C}$를 생각하자. [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)과 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4), (9)에 의해 $g$는 미분가능하고
$$
g'(t) = f'(w + t(z - w))
$$
이다. 따라서 실함수 $\operatorname{Re} g$의 도함수는 $\operatorname{Re} g'(t) > 0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\operatorname{Re} g$는 순증가이다. 특히 $\operatorname{Re} g(0) < \operatorname{Re} g(1)$이므로 $g(0) \ne g(1)$이고, $f(w) \ne f(z)$이다.

그러므로 $f$는 단사이고, [[biholomorphic-function|쌍정칙 함수]]의 (4)에 의해 $G$에서 $f(G)$로의 쌍정칙 함수를 준다.

**(2)** $f(z) = z + \exp(z)$의 도함수는 $f'(z) = 1 + \exp(z)$이다. $z = x + yi$이고 $|y| < \pi/2$이면 [[cosine-and-sine|코사인과 사인]]의 (5)와 [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해
$$
\operatorname{Re} f'(z) = 1 + \exp(x)\cos y > 1
$$
이다. 띠의 두 점을 잇는 선분 위의 점의 허수부는 두 점의 허수부 사이에 있으므로 띠는 문제의 조건을 만족한다. (1)에 의해 $f$는 이 띠에서 단사이다.

**(3)** $\alpha > \pi$이면 $i\pi \in \operatorname{Strip}(-\alpha, \alpha)$이고 $f'(i\pi) = 1 + \exp(i\pi) = 0$이다. [[injective-holomorphic-function|단사인 정칙함수]]의 (1)에 의해 $f$는 이 띠에서 단사가 아니다.
:::

:::exercise[반평면의 닮음을 원판으로 옮기기]
양의 실수 $a$에 대하여 $w \in \mathbb{H}_0$에서의 값이 $g_a(w) = aw$인 함수를 $g_a$라 하고, $z \in \mathbb{D}$에서의 값이 $f(z) = \dfrac{1 + z}{1 - z}$인 함수를 $f$라 하자.

1. $g_a \in \operatorname{Bih}(\mathbb{H}_0)$이고, $c = \dfrac{a - 1}{a + 1}$로 두면 $-1 < c < 1$이며 $\mathbb{D}$의 모든 $z$에서
   $$
   (f^{-1} \circ g_a \circ f)(z) = \frac{z + c}{1 + cz}
   $$
   임을 보여라.
2. $-1 < c < 1$인 실수 $c$마다 $z \in \mathbb{D}$에서의 값이 $\dfrac{z + c}{1 + cz}$인 함수를 $h_c$라 하자. $h_c \in \operatorname{Bih}(\mathbb{D})$이고, $-1 < c, d < 1$이면 $h_c \circ h_d = h_e$, $e = \dfrac{c + d}{1 + cd}$임을 (1)로 보여라.
:::

:::solution
[[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 (i)에 의해 $f$는 $\mathbb{D}$에서 $\mathbb{H}_0$으로의 쌍정칙 함수이고 $f^{-1}(w) = (w - 1)/(w + 1)$이다.

**(1)** $a > 0$이므로 $\operatorname{Re} w > 0$인 것은 정확히 $\operatorname{Re}(aw) > 0$일 때이다. 기본 함수가 주는 쌍정칙 함수의 (1)에 의해 $g_a \in \operatorname{Bih}(\mathbb{H}_0)$이다. $|a - 1| < a + 1$이므로 $-1 < c < 1$이다. $z \in \mathbb{D}$이면
$$
\begin{aligned}
f^{-1}\bigl(a f(z)\bigr)
&= \frac{a(1 + z) - (1 - z)}{a(1 + z) + (1 - z)} \\
&= \frac{(a - 1) + (a + 1)z}{(a + 1) + (a - 1)z} \\
&= \frac{c + z}{1 + cz}
\end{aligned}
$$
이다. 마지막에서 분자와 분모를 $a + 1$로 나누었다.

**(2)** $-1 < c < 1$이면 $a = \dfrac{1 + c}{1 - c}$는 양의 실수이고
$$
\frac{a - 1}{a + 1} = \frac{(1 + c) - (1 - c)}{(1 + c) + (1 - c)} = c
$$
이다. 따라서 (1)에 의해 $h_c = f^{-1} \circ g_a \circ f$이다. [[biholomorphic-function|쌍정칙 함수]]의 (6)을 쌍정칙 함수 $f^{-1} : \mathbb{H}_0 \to \mathbb{D}$에 쓰면, $g$에 $f^{-1} \circ g \circ f$를 대응시키는 함수는 $\operatorname{Bih}(\mathbb{H}_0)$에서 $\operatorname{Bih}(\mathbb{D})$로의 군의 동형사상이다. 그러므로 $h_c \in \operatorname{Bih}(\mathbb{D})$이다.

$b = \dfrac{1 + d}{1 - d}$로 두면 $g_a \circ g_b = g_{ab}$이므로 $h_c \circ h_d$는 $g_{ab}$에 대응하는 함수이고, (1)에 의해 $h_e$이다. 여기서
$$
\begin{aligned}
e &= \frac{ab - 1}{ab + 1} \\
&= \frac{(1 + c)(1 + d) - (1 - c)(1 - d)}{(1 + c)(1 + d) + (1 - c)(1 - d)} \\
&= \frac{2(c + d)}{2(1 + cd)} = \frac{c + d}{1 + cd}
\end{aligned}
$$
이다. 곱셈으로 쉬운 군을 옮겨 놓으니 분수식의 합성이 저절로 계산되었다.
:::

:::exercise[단사이지만 각을 보존하지 않는 함수]
$z \in \mathbb{D}$에서의 값이 $f(z) = z + \tfrac12\overline{z}^2$인 함수 $f : \mathbb{D} \to \mathbb{C}$를 생각하자. $F$를 [[holomorphic-functions-preserve-angles|정칙함수와 각]]에서처럼 $f$를 $\mathbb{R}^2$로 옮긴 사상이라 하자.

1. $f$가 단사임을 보여라.
2. $p \in \mathbb{D}$이고 $a = \varpi^{-1}(p)$이면 $F$가 $a$에서 미분가능하고 $DF(a)$가 가역임을 보여라.
3. $f$가 $p$에서 정칙함수와 각의 (5)의 뜻으로 사이의 각을 보존하는 점 $p \in \mathbb{D}$를 모두 구하라. [[injective-holomorphic-function|단사인 정칙함수]]의 (1)의 어느 가정이 빠졌는가?
:::

:::solution
**(1)** $z$, $w \in \mathbb{D}$이면
$$
\begin{aligned}
&f(z) - f(w) \\
&\quad = (z - w) + \tfrac12(\overline{z} - \overline{w})(\overline{z} + \overline{w})
\end{aligned}
$$
이다. [[modulus-of-complex-number|복소수의 절댓값]]의 삼각부등식과 $|\overline{z} - \overline{w}| = |z - w|$에 의해
$$
\begin{aligned}
&|f(z) - f(w)| \\
&\quad \ge |z - w|\bigl(1 - \tfrac12|z + w|\bigr)
\end{aligned}
$$
이고, $|z + w| \le |z| + |w| < 2$이므로 $z \ne w$이면 오른쪽은 양수이다. 따라서 $f(z) \ne f(w)$이다.

**(2)** $h$가 복소수이고 $p + h \in \mathbb{D}$이면
$$
\begin{aligned}
&f(p + h) - f(p) \\
&\quad = h + \overline{p}\,\overline{h} + \tfrac12\overline{h}^2
\end{aligned}
$$
이다. $T(z) = z + \overline{p}\,\overline{z}$로 두면 오차는 $\bigl|\tfrac12\overline{h}^2\bigr| = \tfrac12|h|^2$이고, $|h| \le 2\varepsilon$이면 $\varepsilon|h|$ 이하이다. $T$는 $\varpi$로 옮기면 $\mathbb{R}^2$ 위의 선형사상이고 $\varpi$는 거리를 보존하므로, [[total-derivative|전미분]]의 정의에 의해 $F$는 $a$에서 미분가능하고 정칙함수와 각의 (3)의 사상이 이 $T$이다. 곧 $\alpha = 1$, $\beta = \overline{p}$이고
$$
\det[DF(a)] = 1 - |p|^2 > 0
$$
이므로 $DF(a)$는 가역이다.

**(3)** 정칙함수와 각의 (5)에 의해 각이 보존되는 것은 정확히 $f$나 $\overline{f}$가 $p$에서 복소 미분가능하고 그 미분계수가 $0$이 아닐 때이다. (3)의 (ii)에 의해 $f$가 $p$에서 복소 미분가능한 것은 정확히 $\beta = \overline{p} = 0$일 때이고, 그때 미분계수는 $1$이다. $\alpha = 1 \ne 0$이므로 $\overline{f}$는 어느 점에서도 복소 미분가능하지 않다. 따라서 구하는 점은 $p = 0$ 하나이다.

빠진 가정은 $f$가 정칙함수라는 것이다. 정칙이고 단사이면 도함수가 $0$이 아니어서 모든 점에서 각이 보존되지만, 단사이고 전미분이 모든 점에서 가역이라는 것만으로는 그렇지 않다.
:::
