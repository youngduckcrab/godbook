---
title: 관을 지나는 흐름과 유량
title_en: Flow through a Pipe and Its Flow Rate
aliases: [하겐–푸아죄유 법칙, 관의 유량, 관 속의 평행류, 타원관의 흐름, Hagen–Poiseuille law, pipe flow, flow rate, elliptical pipe, annular pipe]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "35J05", "35Q30"]
level: grad
summary: 단면이 변하지 않는 곧은 관을 지나는 정상 흐름은 단면 위의 푸아송 방정식으로 정해지고, 유량은 단면의 비틀림 강성에 비례한다. 원, 타원, 정사각형, 고리의 유량을 구하고 비교한다. 유량은 단면의 크기의 네제곱에 비례하며 단면을 키우면 줄지 않는다.
requires: [incompressible-navier-stokes-equations, parallel-flow-method, torsion-of-a-square-bar, classical-solvability-of-the-poisson-problem, boundary-continuity-by-barriers, weak-solution-of-the-dirichlet-problem, l2-space-of-an-open-set, integral-on-an-open-set, polar-coordinates-in-rn, change-of-variables-on-open-sets, connected-space, natural-logarithm]
proof: full
sources:
  - ref: bazant-unidirectional-flows
    loc: "II.A절 (p.3), II.B절 (p.4), 식 (8), (10) (p.6), V.D절, 식 (28) (p.11), VIII절 (p.21)"
    checked: original
    note: "출처의 II.A절은 관의 정상 흐름을 단면 위의 푸아송 방정식으로 적고, II.B절은 막대의 비틀림과 같은 방정식임을 말한다. 식 (8)의 타원과 식 (10)의 원의 속도는 k = G/ν 로 두면 이 항목의 (3)과 (2)의 것이다. 식 (28)은 축이 같은 두 원기둥 사이의 속도를 1 − r² − β ln r 의 꼴로 적는다. 이 항목의 (5)의 속도가 이 꼴이고, 두 벽에서 0 이 되게 상수를 정했다. VIII절에는 둘레가 정해진 관 가운데 원형 관의 저항이 가장 작다는 말이 증명 없이 있다. 유량의 식들과 비교는 이 사이트에서 계산했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^2$는 공집합이 아닌 유계 [[connected-space|연결]] 열린집합이고 $\partial D$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다고 하자. $\Omega = \{x \in \mathbb{R}^3 : (x_1, x_2) \in D\}$는 단면이 $D$인 곧은 관이다. 나비에–스토크스 방정식, 정상해, $\nu > 0$은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고 밀도는 $1$, 힘은 $0$이다. $\mathsf{T}(D)$는 [[torsion-of-a-square-bar|정사각형 막대의 비틀림]]의 비틀림 강성, $D$ 위의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], $J_D$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다.

다음이 성립한다.

1. (**흐름과 유량**) $G$가 실수라 하자. $\overline{D}$에서 연속이고 $\partial D$에서 $0$인 함수 $w$ 가운데 $u(x) = (0, 0, w(x_1, x_2))$와 $p(x) = -Gx_3$이 정상해인 것이 정확히 하나 있다. 이 $w$는 $D$에서 $-\nu\operatorname{lap} w = G$인 함수이다. **유량**은
   $$
   \Phi(D) = \int_D w = \frac{G}{4\nu}\,\mathsf{T}(D)
   $$
   이다.
2. (**원: 하겐–푸아죄유 법칙**) $D$가 중심이 원점이고 반지름이 $a$인 원판이면
   $$
   \begin{aligned}
   w(x) &= \frac{G}{4\nu}(a^2 - |x|^2), \\
   \Phi(D) &= \frac{\pi Ga^4}{8\nu}
   \end{aligned}
   $$
   이다.
3. (**타원**) $a, b > 0$이고 $D = \{x \in \mathbb{R}^2 : x_1^2/a^2 + x_2^2/b^2 < 1\}$이면
   $$
   \begin{aligned}
   w(x) &= \frac{Ga^2b^2}{2\nu(a^2 + b^2)} \\
   &\quad \cdot \Bigl(1 - \frac{x_1^2}{a^2} - \frac{x_2^2}{b^2}\Bigr), \\
   \Phi(D) &= \frac{\pi Ga^3b^3}{4\nu(a^2 + b^2)}
   \end{aligned}
   $$
   이다.
4. (**정사각형**) $G > 0$이고 $D$가 한 변의 길이가 $\ell$인 정사각형이면
   $$
   \begin{aligned}
   0.0351\,\frac{G\ell^4}{\nu} &< \Phi(D) \\
   &< 0.0352\,\frac{G\ell^4}{\nu}
   \end{aligned}
   $$
   이다. 넓이가 같은 원판의 유량은 $\dfrac{G\ell^4}{8\pi\nu}$이고 이보다 크다.
5. (**고리**) $0 < b < a$이고 $D = \{x \in \mathbb{R}^2 : b < |x| < a\}$이면
   $$
   \begin{aligned}
   w(x) &= \frac{G}{4\nu}\Bigl(a^2 - |x|^2 \\
   &\ - (a^2 - b^2)\,\frac{\log(a/|x|)}{\log(a/b)}\Bigr), \\
   \Phi(D) &= \frac{\pi G}{8\nu}\Bigl(a^4 - b^4 \\
   &\quad - \frac{(a^2 - b^2)^2}{\log(a/b)}\Bigr)
   \end{aligned}
   $$
   이다.
6. (**크기와 비교**) $G \ge 0$이라 하자. $s > 0$이고 $sD = \{sx : x \in D\}$이면 $\Phi(sD) = s^4\,\Phi(D)$이다. $D'$도 $D$와 같은 조건을 만족하고 $D \subseteq D'$이면 $\Phi(D) \le \Phi(D')$이다.
:::

:::english
Let $D \subseteq \mathbb{R}^2$ be a nonempty bounded connected open set that satisfies the exterior ball condition at every point of $\partial D$, and let $\Omega = \{x \in \mathbb{R}^3 : (x_1, x_2) \in D\}$ be the straight pipe with cross-section $D$. The Navier–Stokes equations, steady solutions and $\nu > 0$ are those of the entry on the incompressible Navier–Stokes equations. The density is $1$ and there is no force. $\mathsf{T}(D)$ is the torsional rigidity of the entry on the torsion of a square bar. Integrals over $D$ and $J_D$ are those of their entries.

The following hold.

1. (The flow and its flow rate) Let $G$ be real. Among the functions $w$ that are continuous on $\overline{D}$ and zero on $\partial D$ there is exactly one for which $u(x) = (0, 0, w(x_1, x_2))$ and $p(x) = -Gx_3$ form a steady solution. It is the one with $-\nu\operatorname{lap} w = G$ in $D$. The **flow rate** is $\Phi(D) = \int_D w = \frac{G}{4\nu}\,\mathsf{T}(D)$.
2. (Circle: the Hagen–Poiseuille law) If $D$ is the disc of radius $a$ about the origin, then $w(x) = \frac{G}{4\nu}(a^2 - |x|^2)$ and $\Phi(D) = \frac{\pi Ga^4}{8\nu}$.
3. (Ellipse) If $a, b > 0$ and $D = \{x \in \mathbb{R}^2 : x_1^2/a^2 + x_2^2/b^2 < 1\}$, then $w(x) = \frac{Ga^2b^2}{2\nu(a^2 + b^2)}\bigl(1 - \frac{x_1^2}{a^2} - \frac{x_2^2}{b^2}\bigr)$ and $\Phi(D) = \frac{\pi Ga^3b^3}{4\nu(a^2 + b^2)}$.
4. (Square) If $G > 0$ and $D$ is a square of side $\ell$, then $0.0351\,\frac{G\ell^4}{\nu} < \Phi(D) < 0.0352\,\frac{G\ell^4}{\nu}$. The disc of the same area has flow rate $\frac{G\ell^4}{8\pi\nu}$, which is larger.
5. (Annulus) If $0 < b < a$ and $D = \{x \in \mathbb{R}^2 : b < |x| < a\}$, then $w(x) = \frac{G}{4\nu}\bigl(a^2 - |x|^2 - (a^2 - b^2)\,\frac{\log(a/|x|)}{\log(a/b)}\bigr)$ and $\Phi(D) = \frac{\pi G}{8\nu}\bigl(a^4 - b^4 - \frac{(a^2 - b^2)^2}{\log(a/b)}\bigr)$.
6. (Scaling and comparison) Let $G \ge 0$. If $s > 0$ and $sD = \{sx : x \in D\}$, then $\Phi(sD) = s^4\,\Phi(D)$. If $D'$ satisfies the same conditions as $D$ and $D \subseteq D'$, then $\Phi(D) \le \Phi(D')$.
:::

## 직관

관 속에서는 압력이 미는 힘이 단면의 어디에서나 같고, 벽에서 속도가 $0$입니다. 단면에 막을 팽팽히 걸고 고르게 부풀린 모양이 속도의 그래프입니다. 유량은 부풀어 오른 막 아래의 부피입니다.

반지름의 네제곱이 이 항목의 핵심입니다. 반지름이 두 배면 단면의 넓이는 네 배이고 평균 속도도 네 배여서 유량은 열여섯 배입니다. 거꾸로 반지름이 $10\,\%$ 줄면 같은 압력 차로 흐르는 양은 $0.9^4 \approx 0.656$배, 곧 삼분의 일쯤 줄어듭니다.

넓이가 같아도 모양에 따라 유량이 다릅니다. 벽에서 먼 곳이 많을수록 잘 흐릅니다. 넓이가 같은 타원 가운데에서는 원이 가장 많이 흐르고, 납작할수록 적게 흐릅니다. (3)에서 $ab$를 고정하면 분자는 그대로이고 $a^2 + b^2$은 $a = b$일 때 가장 작기 때문입니다.

막대의 비틀림과 같은 방정식이라는 것은 우연이 아니라 도움이 됩니다. 비틀림에서 얻은 어림이 그대로 유량의 어림이 됩니다.

정상류의 식이 있다고 실제의 관에서 언제나 그렇게 흐르는 것은 아닙니다. 레이놀즈 수가 크면 흐름이 어지러워질 수 있고, 그러면 같은 압력 차에서 흐르는 양은 (1)의 값보다 작습니다.

## 증명

:::idea
평행류의 방법으로 푸아송 방정식을 얻고, 그 해가 비틀림 함수의 $G/(2\nu)$배임을 본다. 나머지는 답을 방정식에 넣어 확인하고 적분한다.
:::

:::hint
고리에서는 상수와 $\log|x|$가 모두 조화함수이다.
:::

:::proof
**1의 증명.** [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (1)에 의해, 적힌 $(u, p)$가 정상해인 것은 정확히 $w$가 $D$에서 두 번 연속미분가능하고 $-\nu\operatorname{lap} w = G$일 때이다. 그런 $w$는 [[classical-solvability-of-the-poisson-problem|푸아송 문제의 고전적 해]]의 (2)에 의해 정확히 하나 있다. 그 항목의 (3)에 의해 $J_Dw$는 $-\operatorname{lap} w = G/\nu$의 디리클레 문제의 약한 해이다. 비틀림 함수 $w_D$는 오른쪽이 $2$인 문제의 약한 해이고 약한 해는 하나뿐이며 문제가 선형이므로([[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)와 (4)), $J_Dw = \frac{G}{2\nu}w_D$이다. 따라서
$$
\begin{aligned}
\int_D w &= \frac{G}{2\nu}\langle J_D1, w_D\rangle \\
&= \frac{G}{4\nu}\,\mathsf{T}(D)
\end{aligned}
$$
이다.

(2), (3), (5)에서는 적힌 $w$가 $\overline{D}$에서 연속이고 $\partial D$에서 $0$이며 $-\nu\operatorname{lap} w = G$인 것을 보이면 (1)의 유일성에 의해 그것이 답이다. 원판과 타원의 안은 볼록하고 고리는 볼록한 집합에서 닫힌 공을 뺀 것이므로 바깥 공 조건을 만족한다(고전적 해 항목의 (1)).

**2의 증명.** (3)에서 $a = b$로 둔 것이다.

**3의 증명.** 괄호 안의 라플라시안은 $-2/a^2 - 2/b^2 = -2(a^2 + b^2)/(a^2b^2)$이므로 $\operatorname{lap} w = -G/\nu$이다. 단위원판을 $B$라 하자. $x = (ay_1, by_2)$로 두면 [[change-of-variables-on-open-sets|열린집합 위의 변수변환]]의 (3)과 (5)에 의해
$$
\begin{aligned}
&\int_D \Bigl(1 - \frac{x_1^2}{a^2} - \frac{x_2^2}{b^2}\Bigr)dx \\
&\ = ab\int_B (1 - |y|^2)\,dy \\
&\ = 2\pi ab\int_0^1 (1 - r^2)r\,dr = \frac{\pi ab}{2}
\end{aligned}
$$
이다. 둘째 등호는 [[polar-coordinates-in-rn|극좌표 적분]]이다.

**4의 증명.** 정사각형 막대의 비틀림의 (2)에 의해 $0.1405\,\ell^4 < \mathsf{T}(D) < 0.1407\,\ell^4$이다. 정사각형을 평행이동하거나 돌려도 (1)의 $w$가 함께 옮겨질 뿐이므로 유량은 같다. 넷으로 나누면 $0.035125$와 $0.035175$이다. 넓이가 $\ell^2$인 원판은 $\pi a^2 = \ell^2$이므로 (2)에 의해 유량이 $G\ell^4/(8\pi\nu)$이고, $1/(8\pi) > 0.0397$이다.

**5의 증명.** 원점을 뺀 평면에서 $\operatorname{lap}|x|^2 = 4$이고 $\operatorname{lap}\log|x| = 0$이므로($\partial_j\log|x| = x_j/|x|^2$을 한 번 더 미분한다) $\operatorname{lap} w = -G/\nu$이다. $|x| = a$이면 $w = 0$이고, $|x| = b$이면 $\log(a/|x|)/\log(a/b) = 1$이므로 $w = 0$이다. 극좌표로
$$
\begin{aligned}
&2\pi\int_b^a (a^2 - r^2)r\,dr = \frac{\pi}{2}(a^2 - b^2)^2, \\
&2\pi\int_b^a r\log(a/r)\,dr \\
&\ = \frac{\pi}{2}(a^2 - b^2) - \pi b^2\log(a/b)
\end{aligned}
$$
이다. 둘째 식은 $\frac{r^2}{2}\log(a/r) + \frac{r^2}{4}$을 미분해 확인한다. 그러므로
$$
\begin{aligned}
\int_D w &= \frac{G}{4\nu}\Bigl(\frac{\pi}{2}(a^2 - b^2)^2 \\
&\quad + \pi b^2(a^2 - b^2) \\
&\quad - \frac{\pi(a^2 - b^2)^2}{2\log(a/b)}\Bigr)
\end{aligned}
$$
이고, 앞의 두 항의 합은 $\frac{\pi}{2}(a^2 - b^2)(a^2 + b^2) = \frac{\pi}{2}(a^4 - b^4)$이다.

**6의 증명.** $D$의 답이 $w$이면 $sD$의 점 $x$에서 값이 $s^2w(x/s)$인 함수는 $\partial(sD)$에서 $0$이고 라플라시안이 $-G/\nu$이므로 $sD$의 답이다. $x = sy$로 변수를 바꾸어 적분하면 $s^2 \cdot s^2$배이다. 둘째 말은 (1)과 정사각형 막대의 비틀림의 (5)에서 나온다.
:::

## 예시와 반례

:::example[주삿바늘]
안쪽 반지름이 $a = 0.1\ \mathrm{mm}$, 길이가 $3\ \mathrm{cm}$인 바늘로 물 $1\ \mathrm{mL}$를 $10$초에 밀어 넣으려 합니다. 유량은 $10^{-7}\ \mathrm{m^3/s}$이고 $\nu = 10^{-6}\ \mathrm{m^2/s}$이므로 (2)에서 $G = 8\nu\Phi/(\pi a^4) \approx 2546\ \mathrm{m/s^2}$입니다. 밀도 $1000\ \mathrm{kg/m^3}$과 길이를 곱하면 필요한 압력 차는 약 $7.6 \times 10^4\ \mathrm{Pa}$입니다. 바늘의 반지름이 $0.05\ \mathrm{mm}$이면 열여섯 배인 약 $1.2 \times 10^6\ \mathrm{Pa}$가 듭니다. 바늘이 조금만 가늘어져도 손으로 밀기 어려워지는 까닭입니다.
:::

:::example[납작하게 눌린 관]
둘레가 그대로인 채로 눌린 관보다 셈하기 쉬운, 넓이가 그대로인 타원관을 봅시다. 반지름 $a$인 원관을 반축이 $2a$와 $a/2$인 타원관으로 바꾸면 (3)의 유량은 $\pi Ga^6/(4\nu \cdot \tfrac{17}{4}a^2) = \pi Ga^4/(17\nu)$입니다. 원관의 $8/17$, 곧 절반이 조금 안 됩니다.
:::

:::counterexample[관 가운데의 가는 철사]
반지름 $a$인 관의 가운데에 반지름 $b = a/100$인 철사를 넣으면 단면의 넓이는 만분의 일만 줄어듭니다. (5)에 의해 유량은 철사가 없을 때의
$$
1 - 10^{-8} - \frac{(1 - 10^{-4})^2}{\log 100} \approx 0.783
$$
배입니다. 넓이의 변화가 작으면 유량의 변화도 작을 것이라는 짐작은 틀립니다. 철사가 가장 빠른 곳의 유체를 붙잡기 때문입니다. $b$가 $0$으로 가면 유량은 철사가 없는 관의 것으로 가지만, $1/\log(a/b)$의 빠르기라서 매우 느립니다.
:::

:::counterexample[둘레가 긴 단면]
넓이가 같아도 유량은 얼마든지 작아질 수 있습니다. 반축이 $k$와 $1/k$인 타원은 넓이가 모두 $\pi$이지만 유량은 $\pi G/(4\nu(k^2 + k^{-2}))$이어서 $k$가 커지면 $0$으로 갑니다.
:::

## 확인 질문

:::check[지름이 같은 가는 관 여러 개로 굵은 관 하나를 대신하려면 몇 개가 필요한가? 가는 관의 반지름은 굵은 관의 반이다.]
(2)의 유량이 반지름의 네제곱에 비례하므로 압력 기울기가 같으면 $16$개입니다. 단면의 넓이만 맞춘 $4$개로는 유량이 넷째로 줄어듭니다.
:::

:::check[정상류에서 벽이 유체를 붙잡는 힘은 압력이 미는 힘과 어떤 관계인가?]
원관에서 확인해 봅시다. 길이 $1$인 토막에 압력이 주는 힘은 $G\pi a^2$입니다. 벽의 마찰은 넓이 $1$마다 $\nu\cdot Ga/(2\nu) = Ga/2$이고 둘레가 $2\pi a$이므로 합은 $\pi a^2G$입니다. 두 힘이 같아서 유체가 빨라지지도 느려지지도 않습니다.
:::
