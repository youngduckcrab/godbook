---
title: 소리가 지나가는 공에 의한 산란
title_en: Scattering by a Penetrable Sphere
aliases: [투과하는 공의 산란, 유체 공의 산란, 공기 방울의 공명, scattering by a fluid sphere, transmission problem for a ball, bubble resonance]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "35J05", "76Q05"]
level: grad
summary: 안과 밖의 밀도와 음속이 다른 공에 평면파가 부딪힐 때 안팎의 파동을 급수로 적는다. 나누는 수가 0 이 되지 않음을 보이고, 안쪽의 밀도를 아주 작게나 크게 하면 부드러운 공과 단단한 공의 계수가 나오며, 밀도가 아주 작은 공기 방울은 파장이 공보다 훨씬 긴 소리에도 크게 반응한다는 것을 계산한다.
requires: [exterior-helmholtz-problem-for-a-ball, scattering-by-a-soft-sphere, scattering-by-a-hard-sphere, spherical-hankel-functions, plane-wave-expansion, separation-for-the-helmholtz-equation, analyticity-of-helmholtz-solutions, rellich-lemma-for-the-helmholtz-equation, energy-flux-of-time-harmonic-waves, radiation-condition, reflection-of-plane-waves, completeness-of-spherical-harmonics, far-field-pattern, addition-theorem-for-spherical-harmonics]
proof: full
sources:
  - ref: moiola-spence-acoustic-transmission
    loc: "2.2절 Definition 2.3 p.4, Remark 2.1 식 (2.3) pp.4–5, Definition 2.4 식 (2.5)–(2.6) p.5"
    checked: original
    note: "안과 밖의 계수가 다른 물체의 투과 문제를 정의하고, 밀도가 다른 두 매질의 소리에서는 해와 밀도로 나눈 법선도함수가 이어진다는 것을 적는다. Definition 2.4 는 들어오는 파동이 있는 산란 문제이고 평면파를 그 예로 든다. 공에서 푼 급수와 (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[32.1] 식 (32.2), (32.5)–(32.6) p.160; [33.6] 식 (33.34)–(33.38) pp.173–174"
    checked: original
    note: "양자역학의 공 모양 우물에서 안쪽 해의 로그도함수를 표면에서 맞추어 위상 이동을 얻는다. 밀도가 같은 경우의 (1)의 계수와 같은 방법이고, (4)의 P 는 ρ₁ = ρ₀ 이면 식 (32.5)의 cot(k_E R + δ₀) 이다. 출처의 경계 조건은 밀도가 같은 경우의 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $k$, $a$, $E$, $r$, $\hat{x}$, $d$, $s = \langle \hat{x}, d \rangle$, $u^i(x) = e^{ik\langle x, d \rangle}$, $b_n$, $\mathsf{h}_n$, $\operatorname{Leg}_n$은 [[scattering-by-a-soft-sphere|부드러운 공에 의한 산란]]의 것이다. 공 $B = B(0, a)$의 안은 밀도가 $\rho_1 > 0$이고 파수가 $k_1 > 0$인 매질, 밖은 밀도가 $\rho_0 > 0$이고 파수가 $k$인 매질이다.
$$
\begin{gathered}
t = ka, \qquad y = k_1a, \\
\tau = \frac{\rho_0k_1}{\rho_1k}
\end{gathered}
$$
로 쓰고, $0$ 이상인 정수 $n$마다
$$
D_n = \tau\,b_n'(y)\mathsf{h}_n(t) - b_n(y)\mathsf{h}_n'(t)
$$
라 하자.

**투과 문제.** $u^s$는 $E$에서 [[radiation-condition|방사하는 해]]이고 $v$는 $B$에서 $\operatorname{lap} v + k_1^2v = 0$의 해이며, 두 함수와 그 일계 편도함수는 $\overline{E}$와 $\overline{B}$의 연속함수로 넓혀지고, $r = a$에서
$$
\begin{aligned}
u^i + u^s &= v, \\
\frac{1}{\rho_0}\partial_r(u^i + u^s) &= \frac{1}{\rho_1}\partial_rv
\end{aligned}
$$
이다. [[reflection-of-plane-waves|평면파의 반사와 굴절]]에서와 같은 조건이다. 다음이 성립한다.

1. (**해**) 모든 $n$에서 $D_n \ne 0$이고, 투과 문제의 해 $(u^s, v)$는 정확히 하나이며
   $$
   \begin{aligned}
   u^s &= \sum_{n=0}^{\infty}(2n + 1)\,i^n\,c_n \\
   &\qquad \cdot \mathsf{h}_n(kr)\operatorname{Leg}_n(s), \\
   v &= -\frac{i}{t^2}\sum_{n=0}^{\infty}\frac{(2n + 1)\,i^n}{D_n} \\
   &\qquad \cdot b_n(k_1r)\operatorname{Leg}_n(s), \\
   c_n &= -\frac{\operatorname{Re}D_n}{D_n}
   \end{aligned}
   $$
   이다. 여기서 $\operatorname{Re}D_n = \tau\,b_n'(y)b_n(t) - b_n(y)b_n'(t)$이다.
2. (**밀도의 극한**) $k$, $k_1$, $a$, $\rho_0$과 $n$을 고정하자. $b_n'(y) \ne 0$이면 $\rho_1 \to 0+$일 때 $c_n \to -\dfrac{b_n(t)}{\mathsf{h}_n(t)}$이고, $b_n(y) \ne 0$이면 $\rho_1 \to \infty$일 때 $c_n \to -\dfrac{b_n'(t)}{\mathsf{h}_n'(t)}$이다. 차례로 부드러운 공과 단단한 공의 계수이다.
3. (**밀도가 같은 때**) $\rho_1 = \rho_0$이면, $E$에서 $u^i + u^s$이고 $\overline{B}$에서 $v$인 함수는 $\mathbb{R}^3$에서 연속미분가능하다.
4. (**방울의 공명**) $\sin y \ne 0$이고
   $$
   P = \tau\Bigl(\cot y - \frac1y\Bigr) + \frac1t
   $$
   이면
   $$
   |c_0|^2 = \frac{(P\sin t - \cos t)^2}{1 + P^2}
   $$
   이다. $0 < y < \pi$에서 $P = 0$인 것은 정확히 $y = y_0$일 때이고, $y_0$은 $(0, \pi)$에서 $1 - y_0\cot y_0 = \dfrac{\rho_1}{\rho_0}$인 단 하나의 수이다. 이때 $|c_0| = |\cos t|$이다. $\dfrac{\rho_1}{\rho_0} \to 0$이면 $\dfrac{\rho_0}{3\rho_1}\,y_0^2 \to 1$이다.
5. (**모양과 산란 단면적**) $u^s$의 [[far-field-pattern|먼 곳에서의 모양]] $A$와 $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma$는
   $$
   \begin{aligned}
   &A = -\frac ik\sum_{n=0}^{\infty}(2n + 1)\,c_n\operatorname{Leg}_n(s), \\
   &\Sigma_{\mathrm{sc}} \\
   &\quad = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)|c_n|^2
   \end{aligned}
   $$
   이다. 첫 급수는 고르게 절대수렴한다.
:::

:::english
The space dimension is $3$. The symbols $k$, $a$, $E$, $r$, $\hat{x}$, $d$, $s = \langle \hat{x}, d \rangle$, $u^i(x) = e^{ik\langle x, d \rangle}$, $b_n$, $\mathsf{h}_n$, $\operatorname{Leg}_n$ are those of scattering by a sound-soft sphere. Inside the ball $B = B(0, a)$ the medium has density $\rho_1 > 0$ and wavenumber $k_1 > 0$, outside it has density $\rho_0 > 0$ and wavenumber $k$. Put
$$
\begin{gathered}
t = ka, \qquad y = k_1a, \\
\tau = \frac{\rho_0k_1}{\rho_1k} ,
\end{gathered}
$$
and for each integer $n \ge 0$
$$
D_n = \tau\,b_n'(y)\mathsf{h}_n(t) - b_n(y)\mathsf{h}_n'(t) .
$$

**Transmission problem.** $u^s$ is an outgoing solution in $E$, $v$ is a solution of $\operatorname{lap} v + k_1^2v = 0$ in $B$, both functions and their first partial derivatives extend continuously to $\overline{E}$ and $\overline{B}$, and for $r = a$
$$
\begin{aligned}
u^i + u^s &= v, \\
\frac{1}{\rho_0}\partial_r(u^i + u^s) &= \frac{1}{\rho_1}\partial_rv .
\end{aligned}
$$
These are the conditions used for the reflection and refraction of plane waves. The following hold.

1. (**Solution**) $D_n \ne 0$ for all $n$, and the transmission problem has exactly one solution $(u^s, v)$, namely
   $$
   \begin{aligned}
   u^s &= \sum_{n=0}^{\infty}(2n + 1)\,i^n\,c_n \\
   &\qquad \cdot \mathsf{h}_n(kr)\operatorname{Leg}_n(s), \\
   v &= -\frac{i}{t^2}\sum_{n=0}^{\infty}\frac{(2n + 1)\,i^n}{D_n} \\
   &\qquad \cdot b_n(k_1r)\operatorname{Leg}_n(s), \\
   c_n &= -\frac{\operatorname{Re}D_n}{D_n} ,
   \end{aligned}
   $$
   where $\operatorname{Re}D_n = \tau\,b_n'(y)b_n(t) - b_n(y)b_n'(t)$.
2. (**Limits of the density**) Fix $k$, $k_1$, $a$, $\rho_0$ and $n$. If $b_n'(y) \ne 0$, then $c_n \to -\dfrac{b_n(t)}{\mathsf{h}_n(t)}$ as $\rho_1 \to 0+$. If $b_n(y) \ne 0$, then $c_n \to -\dfrac{b_n'(t)}{\mathsf{h}_n'(t)}$ as $\rho_1 \to \infty$. These are the coefficients of the soft and of the hard ball.
3. (**Equal densities**) If $\rho_1 = \rho_0$, the function equal to $u^i + u^s$ in $E$ and to $v$ on $\overline{B}$ is continuously differentiable on $\mathbb{R}^3$.
4. (**Resonance of a bubble**) If $\sin y \ne 0$ and
   $$
   P = \tau\Bigl(\cot y - \frac1y\Bigr) + \frac1t ,
   $$
   then
   $$
   |c_0|^2 = \frac{(P\sin t - \cos t)^2}{1 + P^2} .
   $$
   For $0 < y < \pi$ we have $P = 0$ exactly when $y = y_0$, where $y_0$ is the only number in $(0, \pi)$ with $1 - y_0\cot y_0 = \dfrac{\rho_1}{\rho_0}$. Then $|c_0| = |\cos t|$. As $\dfrac{\rho_1}{\rho_0} \to 0$, $\dfrac{\rho_0}{3\rho_1}\,y_0^2 \to 1$.
5. (**Pattern and cross section**) The far field pattern $A$ of $u^s$ and $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma$ are
   $$
   \begin{aligned}
   &A = -\frac ik\sum_{n=0}^{\infty}(2n + 1)\,c_n\operatorname{Leg}_n(s), \\
   &\Sigma_{\mathrm{sc}} \\
   &\quad = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)|c_n|^2 .
   \end{aligned}
   $$
   The first series converges absolutely and uniformly.
:::

## 직관

공 안으로 소리가 들어갈 수 있으면 표면에서는 두 가지가 이어집니다. 양쪽의 압력이 같고, 표면을 가로지르는 움직임의 속도가 같습니다. 압력의 기울기를 밀도로 나눈 것이 가속도이므로 둘째 조건에 밀도가 들어갑니다. 차수마다 모르는 수가 둘(밖으로 나가는 파동과 안에 생긴 파동), 조건이 둘이어서 계수가 정해집니다.

안쪽이 아주 가벼우면 압력에 버티지 못해 부드러운 공에 가까워지고, 아주 무거우면 움직이지 않아 단단한 공에 가까워집니다.

물속의 공기 방울은 이 둘 가운데 어느 쪽도 아닌 모습을 보입니다. 방울은 용수철 같고 둘레의 물은 그 용수철에 매달린 무게 같습니다. 이 진동계에는 고유한 진동수가 있어서, 그 진동수의 소리가 오면 방울이 크게 부풀었다 줄었다 합니다. 그때의 파장은 방울보다 수백 배 깁니다. 물이 졸졸 흐르는 소리가 방울의 이 울림입니다.

## 증명

:::idea
표면의 두 조건을 차수마다 적으면 미지수가 둘인 연립일차방정식이고 그 행렬식이 $D_n$이다. $D_n = 0$이면 $\mathfrak{z}_n(t)$가 실수여야 하는데 그 허수부는 양수이다. 급수의 수렴은 $n$이 클 때 $b_n(y)$와 $b_n'(y)$의 부호가 같다는 것에서 나온다.
:::

:::hint[1]
$n$이 크면 $(0, y]$에서 $b_n > 0$이다. $(z^2b_n'(z))'$의 부호는 무엇인가?
:::

:::hint[2]
(4)에서 $D_0$을 $b_0(y)\mathsf{h}_0(t)$로 나누면 $P - i$이다.
:::

:::proof
$b_n$과 $\mathsf{y}_n = \operatorname{Im}\mathsf{h}_n$의 론스키안에서([[spherical-hankel-functions|구면 한켈 함수]]의 (2)) $b_n(y)$와 $b_n'(y)$는 함께 $0$일 수 없다. 또
$$
\begin{aligned}
&b_n(t)\mathsf{h}_n'(t) - b_n'(t)\mathsf{h}_n(t) \\
&\quad = \frac{i}{t^2} \quad (\mathrm{W})
\end{aligned}
$$
이다. $\mathfrak{z}_n(t) = t\mathsf{h}_n'(t)/\mathsf{h}_n(t)$로 쓴다.

**$D_n \ne 0$.** $b_n(y) = 0$이면 $b_n'(y) \ne 0$이고 $D_n = \tau b_n'(y)\mathsf{h}_n(t) \ne 0$이다. $b_n(y) \ne 0$이면
$$
\frac{D_n}{b_n(y)\mathsf{h}_n(t)} = \tau\,\frac{b_n'(y)}{b_n(y)} - \frac{\mathfrak{z}_n(t)}{t}
$$
의 허수부가 $-\frac{1}{t}\operatorname{Im}\mathfrak{z}_n(t) < 0$이다(구면 한켈 함수의 (5)).

**계수.** $d_n = -\frac{i}{t^2D_n}$으로 두자. $D_n$의 실수부와 (W)를 써서 계산하면
$$
\begin{aligned}
b_n(t) + c_n\mathsf{h}_n(t) &= d_nb_n(y), \\
b_n'(t) + c_n\mathsf{h}_n'(t) &= \tau d_nb_n'(y)
\end{aligned}
$$
이다. 예를 들어 첫 식의 왼쪽에 $D_n$을 곱하면 $\tau b_n'(y)b_n(t)\mathsf{h}_n(t)$가 지워지고 $b_n(y)(b_n'(t)\mathsf{h}_n(t) - b_n(t)\mathsf{h}_n'(t)) = -\frac{i}{t^2}b_n(y)$가 남는다.

**$n$이 클 때의 어림.** $n + \frac32 \ge y^2$이고 $n(n + 1) \ge y^2$이라 하자. [[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 (5)를 $y$ 이하의 모든 양수에 쓰면 $(0, y]$에서 $b_n > 0$이고, $n + 1$에 쓰면 $b_{n+1}(y) > 0$이다. 구면 한켈 함수의 (1)의 (ii)의 실수부에서 $(z^2b_n'(z))' = (n(n + 1) - z^2)b_n(z) \ge 0$이고 $z \to 0$일 때 $z^2b_n'(z) \to 0$이므로 $b_n'(y) \ge 0$이다. 그러므로 위의 몫의 실수부는 음이 아닌 수 $\tau\frac{b_n'(y)}{b_n(y)}$와 $\frac1t$ 이상인 수 $-\frac{1}{t}\operatorname{Re}\mathfrak{z}_n(t)$의 합이고
$$
\begin{aligned}
|D_n| &\ge \tau b_n'(y)|\mathsf{h}_n(t)|, \\
|D_n| &\ge \frac1t b_n(y)|\mathsf{h}_n(t)|
\end{aligned}
$$
이다. 따라서
$$
|c_n\mathsf{h}_n(t)| \le |b_n(t)| + t|b_n'(t)|
$$
이다. 또 $b_n'(y) = \frac nyb_n(y) - b_{n+1}(y) \le \frac nyb_n(y)$이고 [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 (8)의 (ii)에 의해 $|\mathsf{h}_n'(y)| \le \frac{n+1+y}{y}|\mathsf{h}_n(y)|$이므로 $t$를 $y$로 바꾼 (W)에서
$$
\begin{aligned}
&\frac{1}{y^2} \le \frac{2n + 1 + y}{y} \\
&\qquad \cdot b_n(y)|\mathsf{h}_n(y)|
\end{aligned}
$$
이다. 그래서 $|d_n| \le \frac{1}{t\,b_n(y)|\mathsf{h}_n(t)|}$은 $\frac{y(2n+1+y)}{t}\bigl|\frac{\mathsf{h}_n(y)}{\mathsf{h}_n(t)}\bigr|$ 이하이고, 같은 (8)의 (i)에 의해 $n$이 더 크면 $\sqrt2\,\frac{y(2n+1+y)}{t}\bigl(\frac ty\bigr)^{n+1}$ 이하이다.

**1의 증명.** [[plane-wave-expansion|평면파의 르장드르 전개]]의 (2)에서 $|b_n(t)| \le \frac{t^n}{n!}$이고 $b_n'(t) = \frac nt b_n(t) - b_{n+1}(t)$이므로, 모든 $\rho > 1$에서 $\sum_n\rho^n(2n + 1)|c_n\mathsf{h}_n(t)| < \infty$이다. 공의 바깥 문제의 (1)의 (ii)에 의해 $u^s$의 급수는 $\mathbb{R}^3 - \{0\}$에서 해이고 $E$에서 방사한다. $|b_n(k_1r)| \le \frac{(k_1r)^n}{n!}$과 $d_n$의 어림에서 $v$의 급수는 $\mathbb{R}^3$의 콤팩트 집합마다 고르게 수렴하므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 해이다. 둘 다 항마다 미분할 수 있고 $u^i$의 급수도 그러므로, 계수의 두 식에서 표면의 두 조건이 나온다. 둘째 식에는 $\frac{k}{\rho_0}$을 곱하고 $\frac{k\tau}{\rho_0} = \frac{k_1}{\rho_1}$을 쓴다.

두 해의 차를 $(w, v)$라 하면 표면에서 $w = v$, $\frac{1}{\rho_0}\partial_rw = \frac{1}{\rho_1}\partial_rv$이다. 그러므로
$$
\begin{aligned}
&\int_{r=a}\operatorname{Im}(\overline{w}\,\partial_rw)\,d\sigma \\
&\ = \frac{\rho_0}{\rho_1}\int_{r=a}\operatorname{Im}(\overline{v}\,\partial_rv)\,d\sigma = 0
\end{aligned}
$$
이다. 마지막 등식은 [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (2)의 (ii)를 $B$에서 $v$에 쓴 것이다. $r > a$인 구면의 유량은 $r$와 상관없고 $r \to a$의 극한이 이 값이므로 $0$이고, [[rellich-lemma-for-the-helmholtz-equation|헬름홀츠 방정식의 렐리히 보조정리]]의 (2)에 의해 $w = 0$이다. 그러면 표면에서 $v$와 $\partial_rv$가 $0$이다. $Y$가 $n$차 구면조화함수이면 변수분리의 (4)의 (iii)에 의해 $\mathsf{m}_\omega(v(r\omega)Y(\omega)) = c\,b_n(k_1r)$이고, $r \to a$에서 $c\,b_n(y) = c\,b_n'(y) = 0$이므로 $c = 0$이다. [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (5)에 의해 $v = 0$이다.

**2의 증명.** $\rho_1 \to 0+$이면 $\tau \to \infty$이고 $\rho_1 \to \infty$이면 $\tau \to 0$이다. $c_n = -\frac{\operatorname{Re}D_n}{D_n}$의 분자와 분모를 첫 경우에는 $\tau$로 나누어 극한을 잡고, 둘째 경우에는 그대로 극한을 잡는다.

**3의 증명.** 표면에서 두 함수의 값이 같으므로 접하는 방향의 미분이 같고, $\rho_1 = \rho_0$이면 $r$ 방향의 미분도 같다. 따라서 두 쪽의 일계 편도함수가 표면에서 이어진다.

**4의 증명.** $b_0(y) = \frac{\sin y}{y}$에서 $\frac{b_0'(y)}{b_0(y)} = \cot y - \frac1y$이고 $\frac{\mathfrak{z}_0(t)}{t} = -\frac1t + i$이므로 $D_0 = b_0(y)\mathsf{h}_0(t)(P - i)$이다. $t\mathsf{h}_0(t) = \sin t - i\cos t$이므로 $t\operatorname{Re}D_0 = b_0(y)(P\sin t - \cos t)$이고 $t|D_0| = |b_0(y)|\sqrt{1 + P^2}$이다. $|c_0|$의 식이 나온다.

$\tau t = \frac{\rho_0}{\rho_1}y$이므로 $tP = 1 - \frac{\rho_0}{\rho_1}(1 - y\cot y)$이다. $f(y) = 1 - y\cot y$의 도함수는 $\frac{y - \sin y\cos y}{\sin^2y}$이고 $0 < y < \pi$에서 양수이다. $f(y) \to 0$($y \to 0$), $f(y) \to \infty$($y \to \pi$)이므로 $f(y_0) = \frac{\rho_1}{\rho_0}$인 $y_0$이 하나 있다. $P = 0$이면 $|c_0| = |\cos t|$이다. $f(y) = \frac{y^2}{3} + O(y^4)$이고 $\frac{\rho_1}{\rho_0} \to 0$이면 $y_0 \to 0$이므로 마지막 주장이 나온다.

**5의 증명.** 공의 바깥 문제의 (3)을 $g_n = (2n + 1)\,i^n\,c_n\mathsf{h}_n(t)\operatorname{Leg}_n(s)$에 쓴다. 1의 증명에서 $\sum_n\max|g_n| < \infty$이고 $(-i)^{n+1}i^n = -i$이다. [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (2)에 의해 $\operatorname{Leg}_n(\langle \hat{x}, d \rangle)$들은 직교하고 제곱의 평균이 $\frac{1}{2n+1}$이므로, 고르게 수렴하는 급수의 $|A|^2$을 항마다 적분하면 둘째 식이다.
:::

## 예시와 반례

:::example[물속의 공기 방울]
$\rho_0 = 1000\,\mathrm{kg/m^3}$, $\rho_1 = 1.2\,\mathrm{kg/m^3}$이고 음속이 물에서 $1480\,\mathrm{m/s}$, 공기에서 $340\,\mathrm{m/s}$라 합시다. (4)에서 $y_0 \approx 0.05999$이고 $t = \frac{340}{1480}y_0 \approx 0.01378$입니다. 반지름이 $1\,\mathrm{mm}$이면 진동수는 약 $3250\,\mathrm{Hz}$이고 물속의 파장은 약 $46\,\mathrm{cm}$로 반지름의 $456$배입니다. 이때 $|c_0| \approx 0.9999$이고 (5)의 산란 단면적은 약 $\frac{4\pi}{k^2}$입니다. 이것은 낮은 진동수의 부드러운 공의 값 $4\pi a^2$의 약 $5260$배입니다. 진동수가 이것의 절반이면 $0.11$배, 다섯 배이면 $1.08$배입니다. 실제 방울에서는 열과 점성으로 잃는 에너지가 있어 봉우리가 이보다 낮습니다.
:::

:::example[매질이 같으면 아무 일도 없다]
$\rho_1 = \rho_0$이고 $k_1 = k$이면 $\tau = 1$, $t = y$이므로 $\operatorname{Re}D_n = 0$이고 모든 $c_n = 0$입니다. $D_n = b_n'(t)\mathsf{h}_n(t) - b_n(t)\mathsf{h}_n'(t) = -\frac{i}{t^2}$이므로 $v$의 급수는 평면파의 전개입니다.
:::

:::counterexample[극한의 순서를 조심해야 한다]
(2)는 차수 하나를 고정하고 다른 값을 모두 멈춘 채 $\rho_1$만 줄인 것입니다. 음속의 비를 그대로 두고, $\rho_1$을 줄이면서 $k$를 공명에 맞추어 함께 줄이면 $|c_0| = |\cos t| \to 1$인데, 부드러운 공의 계수의 크기는 $|\sin t| \to 0$입니다. 그러므로 가벼운 공을 부드러운 공으로 바꾸어 계산해도 되는지는 진동수를 보고 정해야 합니다.
:::

## 확인 질문

:::check[b_n(k₁a) = 0 이면 그 차수의 산란은 밀도에 따라 어떻게 바뀌나요?]
바뀌지 않습니다. $D_n = \tau b_n'(y)\mathsf{h}_n(t)$이므로 $c_n = -\frac{b_n(t)}{\mathsf{h}_n(t)}$이고 $\rho_1$이 무엇이든 부드러운 공의 계수입니다.
:::
