---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-euclidean-plane
    loc: "11 Neutral plane, B Three angles of a triangle, 11.11 Exercise, p.87; C The defect, 11.12 Classroom exercise, p.87; 13 Geometry of the h-plane, A The angle of parallelism, 13.5 Exercise, p.105"
added: 2026-12-24
---

:::exercise[좌표로 준 삼각형의 변과 각]
$P = 5i$, $Q = 7 + 12i$, $R = 12i$라 하자.

1. $a = d_{\mathfrak{H}}(Q, R)$, $b = d_{\mathfrak{H}}(R, P)$, $c = d_{\mathfrak{H}}(P, Q)$의 쌍곡코사인을 구하고, $PQR$가 쌍곡 삼각형임을 확인하라.
2. 세 각의 코사인을 구하고 가장 큰 각을 찾아라.
3. 쌍곡 사인 법칙이 이 삼각형에서 성립함을 수로 확인하라.
4. $\cos(\alpha + \beta)$를 구하고, 각의 결손이 $\arccos\dfrac{7}{25} - \arccos\dfrac{2016}{4225}$임을 보여라.
:::

:::solution
**(1)** [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
\begin{aligned}
\cosh a &= 1 + \frac{49}{288} = \frac{337}{288}, \\
\cosh b &= 1 + \frac{49}{120} = \frac{169}{120}, \\
\cosh c &= 1 + \frac{98}{120} = \frac{109}{60}
\end{aligned}
$$
이다. $P$와 $R$를 지나는 쌍곡 직선은 허수축이고 $Q$는 그 위에 있지 않으므로 $PQR$는 쌍곡 삼각형이다.

**(2)** $(\sinh x)^2 = (\cosh x)^2 - 1$에서
$$
\begin{gathered}
\sinh a = \frac{175}{288}, \quad \sinh b = \frac{119}{120}, \\
\sinh c = \frac{91}{60}
\end{gathered}
$$
이다. [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (2)에 넣으면
$$
\begin{gathered}
\cos\alpha = \frac{12}{13}, \quad \cos\beta = \frac{253}{325}, \\
\cos\gamma = -\frac{7}{25}
\end{gathered}
$$
이다. $\cos\gamma < 0$이므로 $\gamma > \tfrac{\pi}{2}$이고 나머지 두 각은 $\tfrac{\pi}{2}$보다 작다. 가장 큰 각은 $\gamma$이고, 쌍곡 코사인 법칙의 (5)가 말하는 대로 그 맞은편 변 $c$가 가장 길다.

**(3)** 세 각은 $0$과 $\pi$ 사이에 있으므로 사인은 양수이고 차례로 $\tfrac{5}{13}$, $\tfrac{204}{325}$, $\tfrac{24}{25}$이다. 그러므로
$$
\begin{aligned}
\frac{\sin\alpha}{\sinh a} &= \frac{5}{13} \cdot \frac{288}{175} = \frac{288}{455}, \\
\frac{\sin\beta}{\sinh b} &= \frac{204}{325} \cdot \frac{120}{119} = \frac{288}{455}, \\
\frac{\sin\gamma}{\sinh c} &= \frac{24}{25} \cdot \frac{60}{91} = \frac{288}{455}
\end{aligned}
$$
이다. [[hyperbolic-law-of-sines|쌍곡 사인 법칙과 각의 코사인 법칙]]의 (2)와 맞는다.

**(4)** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해
$$
\begin{aligned}
\cos(\alpha + \beta) &= \frac{12 \cdot 253 - 5 \cdot 204}{13 \cdot 325} \\
&= \frac{2016}{4225}
\end{aligned}
$$
이다. $\alpha$와 $\beta$는 $\tfrac{\pi}{2}$보다 작으므로 $0 < \alpha + \beta < \pi$이고 $\alpha + \beta = \arccos\tfrac{2016}{4225}$이다. 또 $\cos(\pi - \gamma) = \tfrac{7}{25}$이므로 $\pi - \gamma = \arccos\tfrac{7}{25}$이다. 각의 결손은 $(\pi - \gamma) - (\alpha + \beta)$이므로 구하는 식이 나온다. 이 값은 약 $0.2136$이다.
:::

:::exercise[두 변과 그 하나의 맞은편 각]
$c = \ln 3$이고 $\alpha$는 $\cos\alpha = \dfrac{3}{4}$, $0 < \alpha < \pi$인 실수이다. 양의 실수 $a$가 주어졌을 때, $d_{\mathfrak{H}}(P, Q) = c$이고 $P$에서의 각이 $\alpha$이며 $d_{\mathfrak{H}}(Q, R) = a$인 쌍곡 삼각형 $PQR$를 생각한다.

1. $b = d_{\mathfrak{H}}(R, P)$, $x = \exp(b)$로 두면 $\cosh a = \dfrac{x^2 + 4}{3x}$임을 보여라.
2. $\cosh a$가 다음 다섯 값일 때, 이런 삼각형의 $b$를 모두 구하라.
   $$
   \frac{5}{4}, \quad \frac{4}{3}, \quad \frac{41}{30}, \quad \frac{5}{3}, \quad 2
   $$
3. 이런 삼각형이 있는 $a$의 범위를 구하고, 합동을 빼고 정확히 둘 있는 $a$의 범위를 구하라.
:::

:::solution
**(1)** $\cosh c = \tfrac{5}{3}$, $\sinh c = \tfrac{4}{3}$이다. [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (1)에 의해
$$
\begin{aligned}
\cosh a &= \frac{5}{3}\cosh b - \frac{4}{3} \cdot \frac{3}{4}\sinh b \\
&= \frac{5}{6}\Bigl(x + \frac{1}{x}\Bigr) - \frac{1}{2}\Bigl(x - \frac{1}{x}\Bigr) \\
&= \frac{x}{3} + \frac{4}{3x}
\end{aligned}
$$
이다.

**(2)** 거꾸로 $b > 0$마다 두 변의 길이가 $b$, $c$이고 끼인 각이 $\alpha$인 쌍곡 삼각형이 있고([[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 (4)의 (i)), 그 $a$는 (1)의 식으로 정해진다. 그러므로 $u = \cosh a$라 할 때 $x^2 - 3ux + 4 = 0$의 $1$보다 큰 근 $x$를 모두 찾으면 된다.

- $u = \tfrac{5}{4}$: 판별식이 $\tfrac{225}{16} - 16 < 0$이므로 그런 삼각형이 없다.
- $u = \tfrac{4}{3}$: $(x - 2)^2 = 0$이므로 $b = \ln 2$ 하나이다.
- $u = \tfrac{41}{30}$: 근이 $\tfrac{8}{5}$와 $\tfrac{5}{2}$이므로 $b = \ln\tfrac{8}{5}$와 $b = \ln\tfrac{5}{2}$ 둘이다.
- $u = \tfrac{5}{3}$: 근이 $1$과 $4$이므로 $b = \ln 4$ 하나이다. $x = 1$은 $b = 0$이어서 쓰지 않는다.
- $u = 2$: 근이 $3 \pm \sqrt{5}$이고 $3 - \sqrt{5} < 1$이므로 $b = \ln(3 + \sqrt{5})$ 하나이다.

**(3)** $x^2 - 3ux + 4$의 두 근의 곱은 $4$이고, 실근이 있는 것은 $u \ge \tfrac{4}{3}$일 때이다. 이때 두 근은 모두 양수이고 큰 근은 $2$ 이상이므로 삼각형이 있다. 작은 근이 $1$보다 큰 것은, $x = 1$에서의 값 $5 - 3u$가 양수이고 두 근이 모두 $1$보다 작지는 않으므로, 정확히 $u < \tfrac{5}{3}$일 때이다. 따라서 이런 삼각형이 있는 것은 정확히 $\cosh a \ge \tfrac{4}{3}$일 때이고, 두 근이 서로 다르고 모두 $1$보다 큰 것은 정확히 $\tfrac{4}{3} < \cosh a < \tfrac{5}{3}$일 때이다. $b$가 같으면 세 변이나 세 각으로 정해지는 삼각형의 (1)에 의해 합동이고 $b$가 다르면 합동이 아니므로, $\operatorname{arcosh}\tfrac{4}{3} < a < \ln 3$이 합동을 빼고 정확히 둘 있는 범위이다.
:::

:::exercise[빗변을 정한 직각삼각형]
$0 < \theta < \dfrac{\pi}{2}$인 실수 $\theta$에 대하여 $\tau(\theta) = \dfrac{\sin\theta}{\cos\theta}$로 쓴다. $\tau$는 양의 값을 갖고, 분자가 순증가, 분모가 순감소이므로 순증가이다.

1. $\cos\alpha = \dfrac{12}{13}$, $\cos\beta = \dfrac{4}{5}$인 두 예각 $\alpha$, $\beta$를 가진 쌍곡 직각삼각형이 있음을 보이고 세 변의 쌍곡코사인을 구하라.
2. 빗변의 길이가 $c$이고 두 예각이 $\alpha$, $\beta$인 쌍곡 직각삼각형에서 $\tau(\alpha)\tau(\beta) = \dfrac{1}{\cosh c}$임을 보여라.
3. 양의 실수 $c$를 정하고 빗변의 길이가 $c$인 쌍곡 직각삼각형을 모두 생각하자. 각의 결손이 가장 큰 것이 있고, 그것은 정확히 두 예각이 같은 것임을 보여라. 그때 $(\cos\alpha)^2$을 $c$로 나타내라.
:::

:::solution
**(1)** $\sin\alpha = \tfrac{5}{13}$, $\sin\beta = \tfrac{3}{5}$이다. $\sin\alpha < \tfrac{4}{5} = \cos\beta = \sin\bigl(\tfrac{\pi}{2} - \beta\bigr)$이므로 $\alpha < \tfrac{\pi}{2} - \beta$이고, [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 (5)에 의해 그런 직각삼각형이 있다. 같은 항목의 (3)에 의해
$$
\begin{aligned}
\cosh a &= \frac{12}{13} \cdot \frac{5}{3} = \frac{20}{13}, \\
\cosh b &= \frac{4}{5} \cdot \frac{13}{5} = \frac{52}{25}, \\
\cosh c &= \frac{12}{5} \cdot \frac{4}{3} = \frac{16}{5}
\end{aligned}
$$
이다. $\tfrac{20}{13} \cdot \tfrac{52}{25} = \tfrac{16}{5}$이므로 (1)의 쌍곡 피타고라스 정리와 맞는다.

**(2)** 쌍곡 직각삼각형의 (3)의 셋째 식을 뒤집은 것이다.

**(3)** 직각이 $\tfrac{\pi}{2}$이므로 각의 결손은 $\tfrac{\pi}{2} - (\alpha + \beta)$이다. 결손이 크다는 것은 $\alpha + \beta$가 작다는 것이다. 쌍곡 직각삼각형의 (4)에 의해 $0 < \alpha + \beta < \tfrac{\pi}{2}$이다. $k = \tfrac{1}{\cosh c}$로 두면 $0 < k < 1$이고, 삼각함수의 덧셈정리의 (1)에서 분자와 분모를 $\cos\alpha\cos\beta$로 나누고 (2)를 쓰면
$$
\begin{aligned}
\tau(\alpha + \beta) &= \frac{\tau(\alpha) + \tau(\beta)}{1 - \tau(\alpha)\tau(\beta)} \\
&= \frac{\tau(\alpha) + \tau(\beta)}{1 - k} \\
&\ge \frac{2\sqrt{k}}{1 - k}
\end{aligned}
$$
이다. 부등호는 $\bigl(\sqrt{\tau(\alpha)} - \sqrt{\tau(\beta)}\bigr)^2 \ge 0$에서 나오고, 등호인 것은 정확히 $\tau(\alpha) = \tau(\beta)$, 곧 $\alpha = \beta$일 때이다. $\tau$가 순증가이므로 두 예각이 같은 직각삼각형이 있다면 그것이, 그리고 그것만이 $\alpha + \beta$를 가장 작게 한다.

그런 직각삼각형이 있음을 보이자. $\alpha = \arccos\sqrt{\tfrac{\cosh c}{\cosh c + 1}}$로 두면 $0 < \alpha < \tfrac{\pi}{2}$이고
$$
\begin{aligned}
\tau(\alpha)^2 &= \frac{1 - (\cos\alpha)^2}{(\cos\alpha)^2} \\
&= \frac{1}{\cosh c} < 1
\end{aligned}
$$
이므로 $\alpha < \tfrac{\pi}{4}$이다. 쌍곡 직각삼각형의 (5)에 의해 두 예각이 모두 $\alpha$인 직각삼각형이 있고, (2)에 의해 그 빗변의 길이는 $c$이다. 이때 $(\cos\alpha)^2 = \dfrac{\cosh c}{\cosh c + 1}$이다.
:::

:::exercise[두 변의 중점을 이은 선분]
$PQR$가 쌍곡 삼각형이고 $M$은 $P$와 $Q$의, $N$은 $P$와 $R$의 쌍곡 중점이다. $m = d_{\mathfrak{H}}(M, N)$이라 하고 $a$, $b$, $c$, $\alpha$는 늘 쓰던 뜻으로 쓴다.

1. $PMN$도 쌍곡 삼각형임을 보여라.
2. $D$가 [[hyperbolic-law-of-sines|쌍곡 사인 법칙과 각의 코사인 법칙]]의 것일 때 다음을 보여라.
   $$
   \begin{aligned}
   &\cosh a - \cosh(2m) \\
   &\quad = 2D\Bigl(m, \frac{b}{2}, \frac{c}{2}\Bigr)
   \end{aligned}
   $$
3. $m < \dfrac{a}{2}$임을 보여라. 유클리드 평면의 삼각형에서는 어떠한가?
:::

:::solution
**(1)** $M$은 $P$와 $Q$를 지나는 쌍곡 직선에, $N$은 $P$와 $R$를 지나는 쌍곡 직선에 들고, $M \ne P$, $N \ne P$이다. $P$, $M$, $N$을 모두 원소로 갖는 쌍곡 직선이 있으면 [[hyperbolic-line|쌍곡 직선]]의 (3)에 의해 그것은 앞의 두 직선과 모두 같고, $P$, $Q$, $R$가 한 쌍곡 직선에 들게 되어 모순이다.

**(2)** $B = \cosh\tfrac{b}{2}$, $C = \cosh\tfrac{c}{2}$, $\mu = \cosh m$으로 쓰자. $P$에서 $M$, $N$을 향한 쌍곡 반직선은 $Q$, $R$를 향한 것과 같으므로 [[hyperbolic-angle|쌍곡 각]]의 (1)에 의해 $\angle_P(M, N) = \alpha$이다. [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (1)을 $PMN$에 쓰면
$$
\begin{aligned}
&\sinh\frac{b}{2}\sinh\frac{c}{2}\cos\alpha \\
&\quad = BC - \mu
\end{aligned}
$$
이다. [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)에 의해 $\cosh b = 2B^2 - 1$, $\cosh c = 2C^2 - 1$이고 $\sinh b\sinh c = 4BC\sinh\tfrac{b}{2}\sinh\tfrac{c}{2}$이다. 이것을 $PQR$의 코사인 법칙에 넣으면
$$
\begin{aligned}
\cosh a &= (2B^2 - 1)(2C^2 - 1) \\
&\quad - 4BC(BC - \mu) \\
&= 1 - 2B^2 - 2C^2 + 4BC\mu
\end{aligned}
$$
이다. $\cosh(2m) = 2\mu^2 - 1$을 빼면
$$
2\bigl(1 - \mu^2 - B^2 - C^2 + 2\mu BC\bigr)
$$
이고, 괄호 안은 $D\bigl(m, \tfrac{b}{2}, \tfrac{c}{2}\bigr)$이다.

**(3)** (1)과 쌍곡 사인 법칙과 각의 코사인 법칙의 (1)의 (ii)에 의해 $D\bigl(m, \tfrac{b}{2}, \tfrac{c}{2}\bigr) > 0$이다. (2)에 의해 $\cosh(2m) < \cosh a$이고, 쌍곡탄젠트와 역쌍곡함수의 (1)에 의해 $2m < a$이다. 유클리드 평면에서는 $p$, $q$, $r \in \mathbb{C}$일 때 $\tfrac{p + q}{2} - \tfrac{p + r}{2} = \tfrac{q - r}{2}$이므로 중점을 이은 선분의 길이가 꼭 절반이다.
:::

:::exercise[작은 각과 긴 변]
$0 < \varepsilon < \dfrac{\pi}{3}$인 실수 $\varepsilon$에 대하여
$$
\begin{aligned}
m(\varepsilon) &= \operatorname{arcosh}\frac{\cos\varepsilon}{1 - \cos\varepsilon}
\end{aligned}
$$
로 둔다.

1. 쌍곡 삼각형의 세 각이 모두 $\varepsilon$ 이하이면 세 변의 길이가 모두 $m(\varepsilon)$ 이상임을 보여라. 등호인 변이 있는 것은 세 각이 모두 $\varepsilon$일 때뿐임을 보여라.
2. 쌍곡 삼각형의 각의 결손이 $\pi - \varepsilon$보다 크면 세 변의 길이가 모두 $m(\varepsilon)$보다 큼을 보여라.
3. 거꾸로 세 변이 모두 길다고 해서 각의 결손이 $\pi$에 가까운 것은 아님을, 모든 실수 $\rho$에 대하여 세 변의 길이가 모두 $\rho$보다 크고 각의 결손이 $\dfrac{\pi}{3}$보다 작은 쌍곡 삼각형을 찾아 보여라.
:::

:::solution
**(1)** $\cos\varepsilon > \tfrac{1}{2}$이므로 $\tfrac{\cos\varepsilon}{1 - \cos\varepsilon} > 1$이고 $m(\varepsilon)$이 정해진다. 세 각이 모두 $\varepsilon$ 이하이면 $\cos\alpha$, $\cos\beta$, $\cos\gamma$는 모두 $\cos\varepsilon$ 이상인 양수이고 $\sin\beta$, $\sin\gamma$는 $\sin\varepsilon$ 이하인 양수이다. [[hyperbolic-law-of-sines|쌍곡 사인 법칙과 각의 코사인 법칙]]의 (3)에 의해
$$
\begin{aligned}
\cosh a &= \frac{\cos\alpha + \cos\beta\cos\gamma}{\sin\beta\sin\gamma} \\
&\ge \frac{\cos\varepsilon + (\cos\varepsilon)^2}{(\sin\varepsilon)^2} \\
&= \frac{\cos\varepsilon}{1 - \cos\varepsilon}
\end{aligned}
$$
이다. 마지막 등호는 $(\sin\varepsilon)^2 = (1 - \cos\varepsilon)(1 + \cos\varepsilon)$에서 나온다. $\cosh$는 $0$ 이상에서 순증가이므로 $a \ge m(\varepsilon)$이다. 등호이면 분자와 분모가 모두 등호이므로 $\alpha = \beta = \gamma = \varepsilon$이다. $b$와 $c$도 같다.

**(2)** 결손이 $\pi - \varepsilon$보다 크면 $\alpha + \beta + \gamma < \varepsilon$이므로 세 각은 모두 $\varepsilon$보다 작다. (1)에 의해 세 변의 길이는 모두 $m(\varepsilon)$ 이상이고, 각이 $\varepsilon$이 아니므로 등호는 없다.

**(3)** $t$를 $\rho$보다 큰 양의 실수라 하자. [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 (4)의 (i)에 의해 $b = c = t$이고 $\alpha = \tfrac{2\pi}{3}$인 쌍곡 삼각형이 있다. [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (1)에 의해
$$
\begin{aligned}
\cosh a &= (\cosh t)^2 + \frac{1}{2}(\sinh t)^2 \\
&> \cosh t
\end{aligned}
$$
이므로 $a > t > \rho$이다. 그러나 $\beta + \gamma > 0$이므로 각의 결손은 $\pi - \tfrac{2\pi}{3} = \tfrac{\pi}{3}$보다 작다.
:::

:::exercise[꼭짓점을 함께 갖는 안쪽 삼각형]
$PQR$가 쌍곡 삼각형이고 $Q' \in [P, Q]_{\mathfrak{H}}$, $R' \in [P, R]_{\mathfrak{H}}$이며 둘 다 $P$가 아니라 하자.

1. $PQ'R'$의 각의 결손은 $PQR$의 각의 결손 이하이고, 등호인 것은 정확히 $Q' = Q$이고 $R' = R$일 때임을 보여라.
2. $(Q', R') \ne (Q, R)$이면 다음을 보여라.
   $$
   \begin{aligned}
   &\angle_{Q'}(P, R') + \angle_{R'}(P, Q') \\
   &\quad > \angle_Q(P, R) + \angle_R(P, Q)
   \end{aligned}
   $$
3. (2)에서 $\angle_{Q'}(P, R') > \angle_Q(P, R)$라고 말할 수는 없음을 보여라.
4. $n$이 양의 정수이면, $PQR$의 변 $[Q, R]_{\mathfrak{H}}$의 점 $Q = S_0$, $S_1, \dots, S_n = R$를 어떻게 잡아 $n$개의 쌍곡 삼각형 $PS_{k-1}S_k$로 나누어도 그 가운데 각의 결손이 $\dfrac{\pi}{n}$보다 작은 것이 있음을 보여라. 점 $S_k$는 $Q$에서의 거리가 $k$와 함께 순증가하도록 잡는다.
:::

:::solution
$\delta(XYZ)$를 쌍곡 삼각형 $XYZ$의 각의 결손이라 하자. 결손은 꼭짓점의 순서와 관계없다.

**(1)** $R' \ne R$이면 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]의 (2)를 꼭짓점 $Q$와 변 $[P, R]_{\mathfrak{H}}$에 써서 $\delta(PQR) = \delta(QPR') + \delta(QR'R)$이고, (1)에 의해 결손은 양수이므로 $\delta(PQR') < \delta(PQR)$이다. $R' = R$이면 둘은 같다. 같은 방법을 쌍곡 삼각형 $PQR'$의 꼭짓점 $R'$과 변 $[P, Q]_{\mathfrak{H}}$에 쓰면 $\delta(PQ'R') \le \delta(PQR')$이고 등호는 $Q' = Q$일 때뿐이다. 둘을 이으면 된다.

**(2)** $P$에서 $Q'$, $R'$을 향한 쌍곡 반직선은 $Q$, $R$를 향한 것과 같으므로 $P$에서의 각은 두 삼각형에서 같다. (1)에 의해 $PQ'R'$의 결손이 더 작으므로 나머지 두 각의 합은 더 크다.

**(3)** $Q' = Q$로 두고 $R'$을 $[P, R]_{\mathfrak{H}}$의 양 끝이 아닌 점으로 잡자. [[hyperbolic-angle|쌍곡 각]]의 (7)에 의해
$$
\begin{aligned}
&\angle_Q(P, R') + \angle_Q(R', R) \\
&\quad = \angle_Q(P, R)
\end{aligned}
$$
이다. $Q$, $R'$, $R$는 한 쌍곡 직선에 들지 않으므로 둘째 각은 양수이고, $\angle_Q(P, R') < \angle_Q(P, R)$이다. 이 경우에는 $R'$에서의 각이 그보다 더 많이 커진다.

**(4)** 쌍곡 삼각형의 각의 합의 (2)를 $S_{n-1}$, $S_{n-2}$, …의 차례로 되풀이해 쓰면
$$
\sum_{k=1}^{n} \delta(PS_{k-1}S_k) = \delta(PQR) < \pi
$$
이다. $n$개의 결손이 모두 $\tfrac{\pi}{n}$ 이상이면 합이 $\pi$ 이상이 되어 모순이다.
:::

:::exercise[밑변에 수직으로 세운 길이가 같은 두 변]
$p$, $q$가 양의 실수이고 $\lambda = \exp(p)$라 하자. $w = \tanh q + \dfrac{i}{\cosh q}$로 두고
$$
\begin{gathered}
P_1 = i, \quad P_2 = \lambda i, \\
P_3 = \lambda w, \quad P_4 = w
\end{gathered}
$$
라 하자.

1. $d_{\mathfrak{H}}(P_1, P_2) = p$, $d_{\mathfrak{H}}(P_1, P_4) = d_{\mathfrak{H}}(P_2, P_3) = q$이고 $\angle_{P_1}(P_2, P_4) = \angle_{P_2}(P_1, P_3) = \dfrac{\pi}{2}$임을 보여라.
2. $x = d_{\mathfrak{H}}(P_3, P_4)$라 하면 $\sinh\dfrac{x}{2} = \cosh q\,\sinh\dfrac{p}{2}$이고, 따라서 $x > p$임을 보여라.
3. $\angle_{P_4}(P_1, P_3) = \angle_{P_3}(P_2, P_4)$이고 이 각이 $\dfrac{\pi}{2}$보다 작음을 보여라.
:::

:::solution
**(1)** $|w|^2 = (\tanh q)^2 + \tfrac{1}{(\cosh q)^2} = 1$이다. $d_{\mathfrak{H}}(i, \lambda i) = \ln\lambda = p$이고, [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
\cosh d_{\mathfrak{H}}(i, w) = \frac{|w|^2 + 1}{2\operatorname{Im} w} = \cosh q
$$
이므로 $d_{\mathfrak{H}}(P_1, P_4) = q$이다. $k(z) = \lambda z$는 쌍곡 등거리사상이고 $k(P_1) = P_2$, $k(P_4) = P_3$이므로 $d_{\mathfrak{H}}(P_2, P_3) = q$이다.

$P_1$에서 $P_2$를 향한 쌍곡 반직선은 $[1 : 0]$으로 간다. $P_4$는 쌍곡 직선 $|z| = 1$의 점이고 $\operatorname{Re} w > 0$이므로 $P_1$에서 $P_4$를 향한 쌍곡 반직선은 $\jmath(1)$로 간다. [[hyperbolic-angle|쌍곡 각]]의 (1)에 의해 두 방향은 $1$과
$$
\frac{1 - i}{1 + i} = -i
$$
이므로 두 반직선 사이의 각은 $\arccos 0 = \tfrac{\pi}{2}$이다. $k$로 옮기면 $P_2$에서 $[1 : 0]$을 향한 반직선과 $P_3$을 향한 반직선 사이의 각도 $\tfrac{\pi}{2}$이다. $P_2$에서 $P_1$을 향한 반직선은 허수축의 다른 반직선이므로 쌍곡 각의 (8)에 의해 $\angle_{P_2}(P_1, P_3) = \tfrac{\pi}{2}$이다.

**(2)** 상반평면의 쌍곡 거리의 (2)에 의해
$$
\begin{aligned}
\sinh\frac{x}{2} &= \frac{(\lambda - 1)|w|}{2\sqrt{\lambda}\operatorname{Im} w} \\
&= \cosh q\,\sinh\frac{p}{2}
\end{aligned}
$$
이다. $\cosh q > 1$이고 $\sinh\tfrac{p}{2} > 0$이므로 $\sinh\tfrac{x}{2} > \sinh\tfrac{p}{2}$이고 $x > p$이다.

**(3)** $f(z) = \lambda/\overline{z}$는 $|z| = \sqrt{\lambda}$에 대한 쌍곡 반사이다([[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (1)). $|w| = 1$이므로 $f(P_4) = \lambda w = P_3$이고 $f(P_1) = P_2$이다. 두 번 하면 항등함수이므로 $f(P_3) = P_4$이다. [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (2)에 의해 등거리사상은 각을 보존하므로 두 각은 같다. 이 각을 $\theta$, $e = d_{\mathfrak{H}}(P_1, P_3)$이라 하자.

$P_1$, $P_2$, $P_3$은 $P_2$에서 직각인 쌍곡 직각삼각형을 이루므로 [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 (1)에 의해 $\cosh e = \cosh p\cosh q$이다. $P_4$를 꼭짓점으로 하여 쌍곡 코사인 법칙의 (1)을 쓰면
$$
\begin{aligned}
&\sinh q\sinh x\cos\theta \\
&\quad = \cosh q\cosh x - \cosh e \\
&\quad = \cosh q\,(\cosh x - \cosh p)
\end{aligned}
$$
이다. (2)에 의해 오른쪽은 양수이므로 $\cos\theta > 0$이고 $\theta < \tfrac{\pi}{2}$이다. 유클리드 평면에서 같은 방법으로 네 점을 잡으면 직사각형이 되어 $x = p$이고 $\theta = \tfrac{\pi}{2}$이다.
:::
