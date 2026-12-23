---
written_by: Claude
status: reviewed
sources:
  - ref: beck-first-course-complex-analysis
    loc: "6장 연습문제, source/exercises-chap6.ptx:29–50 — 문제 '조화함수를 실수부로 갖는 정함수'와 같은 종류(출처는 u(x, y) = e^x sin y 가 조화함수임을 보이고 u 를 실수부로 갖는 정함수를 찾게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "7.1절 Exercise 7.1.3, p. 168 — 문제 '절댓값이 $|z|^a$인 정칙함수'와 같은 발상(출처는 단일연결 영역 위의 조화함수 f 에 대하여 f(z) = log|φ(z)| 인 정칙함수 φ 가 있음을 보이게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "4.3절 Exercise 4.3.1, p. 99 — 문제 '단일연결 영역 가리기'와 같은 주제(출처는 별 모양 영역이 단일연결이고 ℂ ∖ {0} 이 단일연결이 아님을 보이게 한다)"
added: 2026-12-23
---

:::exercise[조화함수를 실수부로 갖는 정함수]
실수 $x$, $y$에 대하여 $z = x + yi$에서의 값이
$$
u(z) = \exp(x)\,(x\cos y - y\sin y)
$$
인 함수 $u : \mathbb{C} \to \mathbb{R}$를 생각하자.

1. $u$가 조화함수임을 보이고, $u_x(z) - u_y(z)i$를 $z$의 식으로 구하라.
2. $v(0) = 0$인 $u$의 조화켤레 $v$를 $x$와 $y$의 식으로 구하라.
3. $\operatorname{Re} f = u$이고 $f(0) = 3i$인 정함수 $f$를 모두 구하라.
:::

:::solution
**(1)** $z$에서의 값이 $F(z) = z\exp(z)$인 함수는 정함수이고, [[cosine-and-sine|코사인과 사인]]의 (5)에 의해
$$
\begin{aligned}
&(x + yi)\exp(x)(\cos y + i\sin y) \\
&\quad = \exp(x)(x\cos y - y\sin y) \\
&\qquad + \exp(x)(x\sin y + y\cos y)\,i
\end{aligned}
$$
이므로 $\operatorname{Re} F = u$이다. [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 (2)에 의해 $u$는 조화함수이고, 같은 항목의 (3)에 의해
$$
\begin{aligned}
u_x(z) - u_y(z)i &= F'(z) \\
&= (1 + z)\exp(z)
\end{aligned}
$$
이다.

**(2)** $F$가 정칙함수이므로 [[harmonic-conjugate|조화켤레]]의 정의에 의해 $\operatorname{Im} F$는 $u$의 조화켤레이고 $\operatorname{Im} F(0) = 0$이다. $\mathbb{C}$는 단일연결 영역이므로 조화켤레의 (4)에 의해 그런 것은 하나뿐이다. 따라서
$$
v(z) = \exp(x)(x\sin y + y\cos y)
$$
이다.

**(3)** 그런 $f$의 허수부는 $u$의 조화켤레이므로 조화켤레의 (2)에 의해 $\operatorname{Im} f = v + c$인 실수 $c$가 있다. $f(0) = 3i$에서 $c = 3$이다. 따라서 $f(z) = z\exp(z) + 3i$ 하나이고, 이 함수는 조건을 만족한다.
:::

:::exercise[단일연결 영역 가리기]
다음 열린집합이 단일연결 영역인지 가려라.

1. $G_1 = \{z \in \mathbb{C} : 1 < |z|\} - \{\iota(t) : t \in \mathbb{R},\ 1 < t\}$
2. $G_2 = \mathbb{C} - \{\iota(t)i : t \in \mathbb{R},\ -1 \le t \le 1\}$
3. $G_3 = B(0, 1) \cup B(1, 1)$
4. $G_4 = \bigl(B(0, 1) \cup B(1, 1)\bigr) - \{1/2\}$
:::

:::solution
**(1)** 단일연결 영역이다. $R = \{w \in \mathbb{C} : 0 < \operatorname{Re} w,\ 0 < \operatorname{Im} w < 2\pi\}$는 열린집합이고 두 점을 잇는 선분을 늘 품으므로 [[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)에 의해 단일연결 영역이다. $R$의 두 점의 허수부의 차는 절댓값이 $2\pi$보다 작으므로 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 $\exp$는 $R$에서 단사이다.

$\exp(R) = G_1$이다. $w \in R$이면 $|\exp(w)| = \exp(\operatorname{Re} w) > 1$이고, $\exp(w)$가 양의 실수이면 $\operatorname{Im} w \in 2\pi\mathbb{Z}$여야 하므로 $\exp(w) \in G_1$이다. 거꾸로 $z \in G_1$이면 $0 \le \theta < 2\pi$인 $z$의 편각 $\theta$가 있고, $z$가 양의 실수가 아니므로 $\theta \ne 0$이다. $w = \ln|z| + \theta i$는 $R$의 점이고 $\exp(w) = z$이다.

그러므로 단일연결 영역의 예의 (2)에 의해 $G_1$은 단일연결 영역이다.

**(2)** 단일연결 영역이 아니다. $\{z : |z| = 2\} \subseteq G_2$이고 $0 \notin G_2$이므로 단일연결 영역의 예의 (4)를 $a = b = 0$, $r = 2$로 쓰면 된다.

**(3)** 단일연결 영역이다. 두 열린 공은 단일연결 영역이다. 교집합은 $1/2$을 품어 공집합이 아니고, 두 점을 잇는 선분을 늘 품으므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (i)에 의해 $\mathbb{C}$의 연결 부분집합이다. 단일연결 영역의 예의 (5)의 (i)에 의해 $G_3$은 단일연결 영역이다. $G_3$은 두 점을 잇는 선분을 늘 품지는 않는다. 예컨대 $\tfrac{9}{10}i$와 $1 + \tfrac{9}{10}i$는 $G_3$의 점이지만 가운뎃점 $\tfrac12 + \tfrac{9}{10}i$는 두 중심에서의 거리의 제곱이 $\tfrac14 + \tfrac{81}{100} > 1$이어서 $G_3$에 들지 않는다.

**(4)** 단일연결 영역이 아니다. $G_3$은 열린집합이고 $1/2 \in G_3$이므로 단일연결 영역의 예의 (4)의 (ii)에 의해 그렇다.
:::

:::exercise[$1/(1 + z^2)$의 원시함수]
$A = \mathbb{C} - \{\iota(t)i : t \in \mathbb{R},\ 1 \le |t|\}$라 하자.

1. $A$가 $0$에 대해 별 모양인 열린집합임을 보이고, $z \in A$에서의 값이 $1/(1 + z^2)$인 함수의 복소 원시함수 $F$로서 $F(0) = 0$인 것이 정확히 하나 있음을 보여라.
2. $z \in A$이면 $\dfrac{1 + iz}{1 - iz} \in \Omega$이고
   $$
   F(z) = \frac{1}{2i}\operatorname{Log}\left(\frac{1 + iz}{1 - iz}\right)
   $$
   임을 보여라. $F(1)$을 구하라.
3. $z$에서의 값이 $1/(1 + z^2)$인 함수 $\mathbb{C} - \{i, -i\} \to \mathbb{C}$는 복소 원시함수를 갖지 않음을 보여라.
:::

:::solution
**(1)** $A$는 $\operatorname{Re} z \ne 0$이거나 $|\operatorname{Im} z| < 1$인 $z$ 전체이다. 실수부와 허수부는 연속이므로 $A$는 열린집합이다. $z \in A$이고 $0 \le s \le 1$이라 하자. $sz \notin A$이면 $sz = \iota(t)i$이고 $1 \le |t|$인 실수 $t$가 있다. 그러면 $s \ne 0$이고 $z = \iota(t/s)i$이며 $|t/s| \ge |t| \ge 1$이 되어 $z \in A$에 어긋난다. 따라서 $A$는 $0$에 대해 별 모양이고, [[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)에 의해 단일연결 영역이다.

$1 + z^2 = 0$인 것은 정확히 $z = i$이거나 $z = -i$일 때이고 둘은 $A$의 점이 아니다. 따라서 $1/(1 + z^2)$은 $A$ 위의 정칙함수이고, [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 (3)에 의해 $F(0) = 0$인 원시함수가 정확히 하나 있다.

**(2)** $z \in A$이면 $z \ne -i$이므로 $1 - iz \ne 0$이다. $\dfrac{1 + iz}{1 - iz} = t$이고 $t \le 0$인 실수 $t$가 있다고 하자. $t = -1$이면 $1 + iz = -1 + iz$가 되어 모순이다. $t \ne -1$이면 $iz = \dfrac{t - 1}{t + 1}$이고, $t \le 0$에서
$$
|t - 1| = 1 + |t| \ge |1 + t|
$$
이므로 $z = -i\,\dfrac{t - 1}{t + 1}$은 $A$의 점이 아니다. 모순이므로 $\dfrac{1 + iz}{1 - iz} \in \Omega$이다.

오른쪽의 함수를 $K$라 하자. [[principal-logarithm|주 로그]]의 (2)와 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $K$는 정칙함수이고
$$
\begin{aligned}
K'(z) &= \frac{1}{2i} \cdot \frac{1 - iz}{1 + iz} \cdot \frac{2i}{(1 - iz)^2} \\
&= \frac{1}{1 + z^2}
\end{aligned}
$$
이다. $K(0) = \tfrac{1}{2i}\operatorname{Log} 1 = 0$이므로 (1)의 유일성에 의해 $K = F$이다. $\dfrac{1 + i}{1 - i} = i = \exp(i\pi/2)$이므로 주 로그의 (4)에 의해 $\operatorname{Log} i = i\pi/2$이고 $F(1) = \tfrac{\pi}{4}$이다.

**(3)** $z \ne i$, $z \ne -i$이면
$$
\frac{1}{1 + z^2} = \frac{1}{2i}\left(\frac{1}{z - i} - \frac{1}{z + i}\right)
$$
이다. 원 경로 $\gamma_{i,1}$의 상은 두 점 $i$, $-i$를 원소로 갖지 않는다. $|-i - i| = 2 > 1$이므로 [[integrals-over-circles|원 경로 위의 적분]]의 (3), (4)에 의해
$$
\begin{aligned}
\int_{\gamma_{i,1}} \frac{1}{1 + z^2}\,dz &= \frac{1}{2i}(2\pi i - 0) \\
&= \pi \ne 0
\end{aligned}
$$
이다. [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (3)에 의해 원시함수는 없다. $A$에서는 반직선 둘을 빼 두었기 때문에 이런 원을 돌 수 없다.
:::

:::exercise[로그는 없지만 제곱근은 있는 함수]
$D = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ -1 \le t \le 1\}$로 두자. $D$ 위의 정칙함수로서 다음 값을 갖는 세 함수에 대하여, 정칙 로그와 정칙 제곱근이 있는지 각각 가려라.

1. $z$에서의 값이 $\dfrac{z - 1}{z + 1}$인 함수
2. $z$에서의 값이 $z^2 - 1$인 함수
3. $z$에서의 값이 $z + 1$인 함수
:::

:::solution
세 함수 모두 $D$에서 값이 $0$이 아니다.

**(1)** 둘 다 있다. $z \in D$이고 $\dfrac{z - 1}{z + 1} = t$이며 $t \le 0$인 실수 $t$가 있다고 하자. 그러면 $z = \dfrac{1 + t}{1 - t}$이고, $t \le 0$에서 $|1 + t| \le 1 - t$이므로 $z$는 $-1$ 이상 $1$ 이하인 실수가 되어 $z \in D$에 어긋난다. 따라서 이 함수의 값은 모두 $\Omega$에 속하고, $z$에서의 값이
$$
L(z) = \operatorname{Log}\left(\frac{z - 1}{z + 1}\right)
$$
인 함수 $L$은 [[principal-logarithm|주 로그]]의 (2), (3)에 의해 정칙 로그이다. [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (4)의 (i)에 의해 정칙 제곱근도 있다.

**(2)** 정칙 로그는 없고 정칙 제곱근은 있다. $f(z) = z^2 - 1$에 정칙 로그가 있으면 정칙 로그와 정칙 n제곱근의 (1)의 (i)에 의해 그것은 $f'/f$의 복소 원시함수이다. 그런데 상이 $D$의 부분집합인 원 경로 $\gamma_{0,2}$에서 [[integrals-over-circles|원 경로 위의 적분]]의 (3)에 의해
$$
\begin{aligned}
&\int_{\gamma_{0,2}} \frac{2z}{z^2 - 1}\,dz \\
&\quad = \int_{\gamma_{0,2}} \left(\frac{1}{z - 1} + \frac{1}{z + 1}\right)dz \\
&\quad = 4\pi i \ne 0
\end{aligned}
$$
이므로 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (3)에 어긋난다.

제곱근은 (1)의 $L$로 만든다. $z^2 - 1 = (z + 1)^2 \cdot \dfrac{z - 1}{z + 1}$이므로 $z$에서의 값이
$$
g(z) = (z + 1)\exp\bigl(\tfrac12L(z)\bigr)
$$
인 함수 $g : D \to \mathbb{C}$는 정칙함수이고 $g(z)^2 = z^2 - 1$이다.

**(3)** 둘 다 없다. 정칙 로그가 있으면 정칙 로그와 정칙 n제곱근의 (4)의 (i)에 의해 정칙 제곱근도 있으므로, 제곱근이 없음을 보이면 된다. $g : D \to \mathbb{C}$가 정칙함수이고 $g(z)^2 = z + 1$이라 하자. $G = \{w \in \mathbb{C} : w - 1 \in D\}$로 두면 $G$는 $\mathbb{C}$에서 $0$ 이상 $2$ 이하인 실수를 모두 뺀 열린집합이고 $\{w : |w| = 3\} \subseteq G \subseteq \mathbb{C} - \{0\}$이다. $w$에서의 값이 $g(w - 1)$인 함수 $G \to \mathbb{C}$는 연속이고 그 제곱은 $w$이다. 이것은 정칙 로그와 정칙 n제곱근의 (7)의 (ii)에 어긋난다.

$D$에서 $z^2 - 1$의 두 근은 한꺼번에 돌 수밖에 없어서 부호가 두 번 바뀌어 제자리로 오지만, $z + 1$의 근은 하나여서 한 번만 바뀐다.
:::

:::exercise[타원을 원으로 줄여 구하는 적분]
$a$, $b$를 양의 실수라 하고, $t \in [0, 1]$에서의 값이
$$
\begin{aligned}
e(t) &= a\cos(2\pi t) + ib\sin(2\pi t), \\
c(t) &= a\exp(2\pi i t)
\end{aligned}
$$
인 두 경로 $e$, $c : [0, 1] \to \mathbb{C}$를 생각하자.

1. $e$가 $c$와 $\mathbb{C} - \{0\}$에서 경로 호모토픽임을 보이고 $\displaystyle\int_e \frac{1}{z}\,dz$를 구하라.
2. (1)의 적분의 허수부를 견주어
   $$
   \begin{aligned}
   &\int_0^{2\pi} \frac{d\tau}{a^2(\cos\tau)^2 + b^2(\sin\tau)^2} \\
   &\quad = \frac{2\pi}{ab}
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**(1)** [[cosine-and-sine|코사인과 사인]]의 (1), (3)에 의해
$$
\begin{aligned}
e(t) &= \frac{a + b}{2}\exp(2\pi it) \\
&\quad + \frac{a - b}{2}\exp(-2\pi it)
\end{aligned}
$$
이므로 $e$와 $c$는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4), (8)에 의해 $[0, 1]$ 위의 C¹ 경로이다. 둘 다 $a$에서 시작해 $a$에서 끝난다. $s$, $t \in [0, 1]$이면
$$
\begin{aligned}
&(1 - s)e(t) + s\,c(t) \\
&\quad = a\cos(2\pi t) \\
&\qquad + i\bigl((1 - s)b + sa\bigr)\sin(2\pi t)
\end{aligned}
$$
이다. $a > 0$이고 $(1 - s)b + sa > 0$이며 코사인과 사인은 함께 $0$이 되지 않으므로 이 값은 $0$이 아니다. [[path-homotopy|경로 호모토피와 경로류]]의 (2)를 $S = \mathbb{C} - \{0\}$으로 쓰면 $e$는 $c$와 $\mathbb{C} - \{0\}$에서 경로 호모토픽이다. 그러므로 [[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]의 (3)에 의해
$$
\begin{aligned}
\int_e \frac{1}{z}\,dz &= \int_c \frac{1}{z}\,dz \\
&= \int_0^1 \frac{2\pi i\,c(t)}{c(t)}\,dt = 2\pi i
\end{aligned}
$$
이다.

**(2)** (1)의 식을 미분하면 $e'(t) = 2\pi\bigl(-a\sin(2\pi t) + ib\cos(2\pi t)\bigr)$이다. 또 $1/e(t) = \overline{e(t)}/|e(t)|^2$이고
$$
\begin{aligned}
&\operatorname{Im}\bigl(e'(t)\overline{e(t)}\bigr) \\
&\quad = 2\pi ab\bigl((\sin(2\pi t))^2 \\
&\qquad\quad + (\cos(2\pi t))^2\bigr) \\
&\quad = 2\pi ab
\end{aligned}
$$
이다. $q(\tau) = a^2(\cos\tau)^2 + b^2(\sin\tau)^2$으로 두면 $|e(t)|^2 = q(2\pi t)$이다. (1)의 적분의 허수부를 취하면([[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (1))
$$
\int_0^1 \frac{2\pi ab}{q(2\pi t)}\,dt = 2\pi
$$
이다. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (3)의 일차 치환을 $m = 2\pi$, $k = 0$으로 쓰면 왼쪽은 $ab\displaystyle\int_0^{2\pi} \frac{d\tau}{q(\tau)}$이다. 양변을 $ab$로 나누면 된다. $a = b$이면 피적분함수가 상수 $1/a^2$이어서 바로 확인된다.
:::

:::exercise[절댓값이 $|z|^a$인 정칙함수]
$a$를 실수라 하자. $|z|^a$는 양의 실수 $|z|$의 실수 거듭제곱 $\exp(a\ln|z|)$이다.

1. $G$가 $0$을 원소로 갖지 않는 단일연결 영역이면, $G$의 모든 $z$에서 $|F(z)| = |z|^a$인 정칙함수 $F : G \to \mathbb{C}$가 있음을 보여라.
2. $\mathbb{C} - \{0\}$의 모든 $z$에서 $|F(z)| = |z|^a$인 정칙함수 $F : \mathbb{C} - \{0\} \to \mathbb{C}$가 있으면, 모든 $z \ne 0$에서 $F'(z) = \dfrac{a}{z}F(z)$임을 보여라.
3. (2)의 $F$가 있는 것은 정확히 $a$가 정수일 때임을 보여라.
:::

:::solution
**(1)** [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)에 의해 $G$의 모든 $z$에서 $\exp(L(z)) = z$인 정칙함수 $L$이 있다. $|z| = \exp(\operatorname{Re} L(z))$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) $\operatorname{Re} L(z) = \ln|z|$이다. $F(z) = \exp(aL(z))$로 두면 $F$는 정칙함수이고
$$
|F(z)| = \exp(a\operatorname{Re} L(z)) = |z|^a
$$
이다.

**(2)** $p \ne 0$이라 하고 $B = B(p, |p|)$로 두자. $B$는 $0$을 원소로 갖지 않는 단일연결 영역이고 $F$의 값은 $0$이 아니다. 정칙 로그와 정칙 n제곱근의 (5)에 의해 $B$의 모든 $z$에서 $\exp(L(z)) = z$이고 $\exp(M(z)) = F(z)$인 정칙함수 $L$, $M : B \to \mathbb{C}$가 있다. $B$의 모든 $z$에서
$$
\begin{aligned}
\operatorname{Re} M(z) &= \ln|F(z)| \\
&= a\ln|z| = \operatorname{Re}(aL(z))
\end{aligned}
$$
이다. 따라서 $z$에서의 값이 $i(M(z) - aL(z))$인 정칙함수의 값은 모두 실수이고, [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (5)의 (i)에 의해 상수이다. 그러므로 $M' = aL'$이고, 정칙 로그와 정칙 n제곱근의 (1)의 (i)에 의해 $B$에서
$$
\frac{F'(z)}{F(z)} = M'(z) = aL'(z) = \frac{a}{z}
$$
이다. $z = p$로 두면 된다.

**(3)** $a$가 정수이면 $F(z) = z^a$가 조건을 만족한다.

거꾸로 (2)의 $F$가 있다고 하자. 실수 $t$에서의 값이 $h(t) = F(\exp(it))$인 함수의 도함수는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)과 (2)에 의해
$$
\begin{aligned}
h'(t) &= F'(\exp(it)) \cdot i\exp(it) \\
&= ia\,h(t)
\end{aligned}
$$
이다. 그러면 $t$에서의 값이 $h(t)\exp(-iat)$인 함수의 도함수는 $0$이므로, [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (7)에 의해 이 함수는 상수이고 $h(t) = h(0)\exp(iat)$이다. $h(2\pi) = F(1) = h(0) \ne 0$이므로 $\exp(2\pi ia) = 1$이다. [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 $a$는 정수이다.

예컨대 $|F(z)| = \sqrt{|z|}$인 정칙함수 $F$는 $\Omega$ 위에는 있지만 $\mathbb{C} - \{0\}$ 위에는 없다.
:::

:::exercise[한 점을 뺀 영역 위의 원시함수와 조화함수]
1. $G$가 단일연결 영역이고 $p \in G$이며 $f : G - \{p\} \to \mathbb{C}$가 정칙함수라 하자. $f$가 $G - \{p\}$ 위의 복소 원시함수를 갖는 것은 정확히 $\operatorname{Res}(f, p) = 0$일 때임을 보여라.
2. $R$이 양의 실수이고 $B^* = B(p, R) - \{p\}$이며 $u$가 $B^*$ 위의 조화함수라 하자. $z$에서의 값이 $g(z) = u_x(z) - u_y(z)i$인 정칙함수 $g : B^* \to \mathbb{C}$의 $p$에서의 유수 $c$가 실수임을 보여라.
3. (2)에서, $B^*$의 모든 $z$에 대하여
   $$
   u(z) = c\ln|z - p| + \operatorname{Re} F(z)
   $$
   인 정칙함수 $F : B^* \to \mathbb{C}$가 있음을 보여라.
:::

:::hint
(1)에서는 [[principal-part|주요부]]를 떼어 내고 나머지를 $G$ 전체로 넓혀 보라. (2)에서는 원 위에서 $u$의 값이 한 바퀴 돌아 제자리로 온다는 것을 쓴다.
:::

:::solution
**(1)** $B(p, R) \subseteq G$이고 $0 < r < R$인 실수 $r$, $R$을 잡자. 원시함수가 있으면 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (3)에 의해 $\int_{\gamma_{p,r}} f = 0$이고, [[residue|유수]]의 (1)에 의해 $\operatorname{Res}(f, p) = 0$이다.

거꾸로 $\operatorname{Res}(f, p) = 0$이라 하고 $P : \mathbb{C} - \{p\} \to \mathbb{C}$를 $f$의 $p$에서의 주요부라 하자. 주요부의 (3)에 의해 $f - P$는 $p$를 제거가능 특이점으로 가지므로, $G - \{p\}$에서 $f - P$와 같은 정칙함수 $h : G \to \mathbb{C}$가 있다. $G$는 단일연결 영역이므로 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 (1)에 의해 $h$는 원시함수 $H$를 갖는다.

상이 $\mathbb{C} - \{p\}$의 부분집합인 모든 닫힌 경로열 $\Gamma$에서 주요부의 (4)에 의해
$$
\begin{aligned}
\int_\Gamma P &= \operatorname{Res}(f, p)\int_\Gamma (z - p)^{-1}\,dz \\
&= 0
\end{aligned}
$$
이다. $\mathbb{C} - \{p\}$는 $z$에서의 값이 $p + \exp(z)$인 연속함수에 의한 $\mathbb{C}$의 상이므로([[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)) 연결이고([[continuous-image-of-connected|연결공간의 연속 상]]의 (2)), 열린집합이므로 영역이다. 단일연결 영역의 코시 정리의 (4)에 의해 $P$는 $\mathbb{C} - \{p\}$ 위의 원시함수 $K$를 갖는다. $G - \{p\}$에서 $H + K$의 도함수는 $h + P = f$이다.

**(2)** $0 < r < R$인 $r$을 잡고, $t \in [0, 2\pi]$에서의 값이 $\phi(t) = u(\gamma_{p,r}(t))$인 실함수를 생각하자. [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 (4)의 (i)에 의해 원 위의 각 점 가까이에서 $u = \operatorname{Re} h$인 정칙함수 $h$가 있고, 같은 항목의 (3)에 의해 $h' = g$이다. 따라서 복소 원시함수와 경로 적분의 (1)에 의해 $\phi$는 미분가능하고
$$
\phi'(t) = \operatorname{Re}\bigl(g(\gamma_{p,r}(t))\,\gamma_{p,r}'(t)\bigr)
$$
이다. 오른쪽은 $t$의 연속함수이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)과 유수의 (1)에 의해
$$
\begin{aligned}
0 &= \phi(2\pi) - \phi(0) \\
&= \operatorname{Re}\int_{\gamma_{p,r}} g \\
&= \operatorname{Re}(2\pi i c) = -2\pi\operatorname{Im} c
\end{aligned}
$$
이다. 곧 $c$는 실수이다.

**(3)** $z$에서의 값이 $g(z) - \dfrac{c}{z - p}$인 함수의 $p$에서의 유수는 유수의 (3), (5)에 의해 $c - c = 0$이다. (1)을 $G = B(p, R)$로 쓰면 이 함수는 $B^*$ 위의 원시함수 $F_0$을 갖는다. $z$에서의 값이
$$
\begin{aligned}
w(z) &= u(z) - c\ln|z - p| \\
&\quad - \operatorname{Re} F_0(z)
\end{aligned}
$$
인 함수 $w : B^* \to \mathbb{R}$를 생각하자.

$q \in B^*$라 하고 $q$를 중심으로 하고 $B^*$에 드는 열린 공 $B$를 잡자. $B$ 위에서 $u = \operatorname{Re} h$, $h' = g$인 정칙함수 $h$가 있고, $B$는 단일연결이므로 $z - p$의 정칙 로그 $L$이 있다([[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)). 그러면 $\operatorname{Re} L(z) = \ln|z - p|$이고 $L'(z) = 1/(z - p)$이므로, $B$에서 $w$는 정칙함수 $h - cL - F_0$의 실수부이고 그 도함수는
$$
g(z) - \frac{c}{z - p} - F_0'(z) = 0
$$
이다. 따라서 $w$는 $B$에서 상수이다. 그러므로 $z$에서의 값이 $w(z)$인 복소함수 $B^* \to \mathbb{C}$는 정칙함수이고 도함수가 $0$이다. $B^*$는 원환 영역 $\operatorname{ann}(p; 0, R)$이어서 영역이므로([[annulus|원환 영역]]의 (2), (3)) [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (3)에 의해 $w$는 상수이다. 그 값을 $C$라 하면 $F = F_0 + C$가 구하는 함수이다.
:::
