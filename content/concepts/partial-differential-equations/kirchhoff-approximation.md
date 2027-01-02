---
title: 키르히호프 근사
title_en: The Kirchhoff Approximation
aliases: [물리광학 근사, 키르히호프의 경계값, 그림자와 전방 진폭, physical optics approximation, Kirchhoff boundary conditions, tangent plane approximation]
kind: method
field: partial-differential-equations
msc: ["35J05", "35P25", "78A45"]
level: grad
summary: 파장이 물체보다 훨씬 짧을 때, 물체의 표면에서 파동의 값을 그 자리의 접평면에 부딪힌 것처럼 짐작하여 산란된 파동을 계산하는 방법이다. 오차의 어림을 증명하지 않는 짐작이다. 공에서의 값을 계산하고, 평면에서는 정확하다는 것과 구멍 난 가리개에서 두 짐작이 함께 참일 수 없다는 것, 에너지의 등식을 어길 수 있다는 것을 증명한다.
requires: [bounded-domain-with-smooth-boundary, radiation-condition, boundary-integral-equation-method, rayleigh-sommerfeld-diffraction-formula, surface-integral-on-a-smooth-boundary, spherical-mean-and-rotations, analyticity-of-helmholtz-solutions, energy-flux-of-time-harmonic-waves, far-field-pattern]
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "4절 p.5, 5절 p.6, 8절 식 (93) pp.21–22"
    checked: original
    note: "가리개의 불투명한 곳에서 값과 수직 미분이 모두 0 이고 뚫린 곳에서는 가리개가 없을 때와 같다는 키르히호프의 짐작을 p.5 에 적고, p.6 에서 해석함수가 평면의 한 조각에서 두 값이 모두 0 이면 어디서나 0 이므로 이 짐작이 모순이라고 설명한다. (2)가 그것을 진술로 적은 것이다. 예시 '구멍 난 가리개의 세 가지 답'은 세 식 (23)–(25)의 결과가 거의 같다는 p.6 의 말과 같은 대상이다. (4)의 등식은 8절의 광학 정리에서 흡수가 없는 경우에 해당하며, 출처는 전자기장에서 적는다. 물체의 표면에 쓰는 꼴과 (1), (3), (4)의 진술의 꼴과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 3$, $k > 0$이다. $D \subset \mathbb{R}^3$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $E = \mathbb{R}^3 - \overline{D}$는 연결이며 $\nu$는 $D$의 바깥쪽 단위법벡터이다. $\lVert d \rVert = 1$이고 $u^i(x) = e^{ik\langle x, d \rangle}$은 $d$ 방향으로 나아가는 평면파이다. $u = u^i + u^s$는 부드러운 물체 $D$가 있을 때의 파동이다. 곧 $u^s$는 $\overline{E}$에서 연속이고 $\partial D$에서 $u^s = -u^i$인 [[radiation-condition|방사하는 해]]이고, $\psi = \partial_\nu u$와 먼 곳에서의 진폭 $A$는 [[boundary-integral-equation-method|경계적분방정식의 방법]]의 (1)의 것이다.

**키르히호프 근사**(Kirchhoff approximation) 또는 **물리광학 근사**(physical optics approximation)는 $\psi$를 풀지 않고 짐작하여 $A$를 어림하는 다음 절차이다.

- **쓸 수 있는 때.** 물체가 볼록하고 매끄러우며 그 크기와 표면의 굽은 반지름이 파장보다 훨씬 길 때, 멀리에서의 진폭을 어림하는 데 쓴다. 이것은 쓰이는 범위에 대한 경험이고, 이 항목은 오차의 어림을 증명하지 않는다.
- **첫째 단계.** 표면을 빛이 닿는 쪽 $\langle \nu, d \rangle < 0$과 그림자 쪽으로 나눈다.
- **둘째 단계.** $\partial D$에서
  $$
  \begin{aligned}
  \psi_{\mathrm{K}} &= 2\partial_\nu u^i & &(\langle \nu, d \rangle < 0), \\
  \psi_{\mathrm{K}} &= 0 & &(\langle \nu, d \rangle \ge 0)
  \end{aligned}
  $$
  으로 둔다. 빛이 닿는 점마다 표면을 그 점의 접평면으로 보고 (3)을 쓴 것이다.
- **셋째 단계.** 경계적분방정식의 방법의 (1)의 (iii)의 식에 $\psi$ 대신 $\psi_{\mathrm{K}}$를 넣는다. $\lVert \xi \rVert = 1$일 때
  $$
  \begin{aligned}
  &A_{\mathrm{K}}(\xi) \\
  &\ = -\frac{1}{4\pi}\int_{\partial D}e^{-ik\langle \xi, y \rangle} \\
  &\qquad\qquad \cdot \psi_{\mathrm{K}}(y)\,d\sigma(y)
  \end{aligned}
  $$
  이다.
- **넷째 단계.** 믿을 만한지는 정확한 답을 아는 물체나 (4)의 등식으로 시험한다.
- **안 되는 때.** 파장이 물체보다 짧지 않을 때, 파동이 표면을 스치는 곳, 깊은 그림자, 물체의 한 곳에서 튄 파동이 다른 곳에 다시 부딪힐 때, 모서리.

다음이 성립한다.

1. (**어림한 진폭**) $\mathcal{P} = \int_{\partial D}\max\{-\langle \nu, d \rangle, 0\}\,d\sigma$라 하자. 그러면
   $$
   \begin{aligned}
   &A_{\mathrm{K}}(\xi) = -\frac{ik}{2\pi} \\
   &\ \cdot \int_{\partial D}\min\{\langle \nu, d \rangle, 0\} \\
   &\qquad \cdot e^{ik\langle y, d - \xi \rangle}\,d\sigma(y)
   \end{aligned}
   $$
   이고 모든 $\xi$에서 $|A_{\mathrm{K}}(\xi)| \le \dfrac{k\mathcal{P}}{2\pi}$, 앞쪽 방향에서 $A_{\mathrm{K}}(d) = \dfrac{ik\mathcal{P}}{2\pi}$이다. $D = B(0, a)$이면 $\mathcal{P} = \pi a^2$이고
   $$
   \begin{aligned}
   A_{\mathrm{K}}(d) &= \frac{ika^2}{2}, \\
   A_{\mathrm{K}}(-d) &= -\frac a2e^{-2ika} \\
   &\quad - \frac{i}{4k}\bigl(1 - e^{-2ika}\bigr)
   \end{aligned}
   $$
   이다.
2. (**가리개에 대한 두 짐작은 함께 참일 수 없다**) $H = \{x \in \mathbb{R}^3 : x_3 > 0\}$이고 $\Gamma$는 평면 $x_3 = 0$ 위의 반지름이 양수인 열린 원판이라 하자. $u$가 $H$에서 $\operatorname{lap} u + k^2u = 0$의 해이고, $u$와 그 일계 편도함수가 $H \cup \Gamma$의 연속함수로 넓혀지며, $\Gamma$에서 $u = 0$이고 $\partial_3u = 0$이면 $H$에서 $u = 0$이다.
3. (**평면에서는 정확하다**) $d_3 < 0$이고 $d^\vee = (d_1, d_2, -d_3)$이라 하자. $u(x) = e^{ik\langle x, d \rangle} - e^{ik\langle x, d^\vee \rangle}$은 $\mathbb{R}^3$에서 $\operatorname{lap} u + k^2u = 0$의 해이고, $x_3 = 0$에서 $u = 0$, $\partial_3u = 2\partial_3u^i$이다.
4. (**에너지의 등식**) 정확한 진폭 $A$는
   $$
   \int_{\mathbb{S}^2}|A|^2\,d\sigma = \frac{4\pi}{k}\operatorname{Im}A(d)
   $$
   를 만족한다. $A_{\mathrm{K}}$에서는 오른쪽이 $2\mathcal{P}$이고 왼쪽이 $\dfrac{k^2\mathcal{P}^2}{\pi}$ 이하이다. 따라서 $\mathcal{P} > 0$이고 $k^2\mathcal{P} < 2\pi$이면 $A_{\mathrm{K}}$는 이 등식을 만족하지 않는다.
:::

:::english
Let $n = 3$, $k > 0$. Let $D \subset \mathbb{R}^3$ be a bounded open set with smooth boundary whose exterior $E = \mathbb{R}^3 - \overline{D}$ is connected, and let $\nu$ be the outward unit normal of $D$. Let $\lVert d \rVert = 1$ and let $u^i(x) = e^{ik\langle x, d \rangle}$ be the plane wave travelling in the direction $d$. Let $u = u^i + u^s$ be the wave in the presence of the sound-soft body $D$: $u^s$ is the outgoing solution that is continuous on $\overline{E}$ with $u^s = -u^i$ on $\partial D$, and $\psi = \partial_\nu u$ and the far field amplitude $A$ are those of (1) of the item on the method of boundary integral equations.

The **Kirchhoff approximation** or **physical optics approximation** is the following procedure, which estimates $A$ by guessing $\psi$ instead of solving for it.

- **When it applies.** When the body is convex and smooth, its size and the radii of curvature of its surface are much longer than the wavelength, and the amplitude far away is wanted. This is experience about the range of use; no bound for the error is proved in this item.
- **First step.** Divide the surface into the lit side $\langle \nu, d \rangle < 0$ and the shadow side.
- **Second step.** On $\partial D$ put
  $$
  \begin{aligned}
  \psi_{\mathrm{K}} &= 2\partial_\nu u^i & &(\langle \nu, d \rangle < 0), \\
  \psi_{\mathrm{K}} &= 0 & &(\langle \nu, d \rangle \ge 0) .
  \end{aligned}
  $$
  At each lit point the surface is regarded as its tangent plane there, and (3) is used.
- **Third step.** Insert $\psi_{\mathrm{K}}$ for $\psi$ in the formula in (1)(iii) of the item on the method of boundary integral equations. For $\lVert \xi \rVert = 1$
  $$
  \begin{aligned}
  &A_{\mathrm{K}}(\xi) \\
  &\ = -\frac{1}{4\pi}\int_{\partial D}e^{-ik\langle \xi, y \rangle} \\
  &\qquad\qquad \cdot \psi_{\mathrm{K}}(y)\,d\sigma(y) .
  \end{aligned}
  $$
- **Fourth step.** Test whether it can be trusted on a body with a known exact answer, or with the identity in (4).
- **When it fails.** When the wavelength is not short compared with the body, where the wave grazes the surface, in deep shadow, when a wave reflected from one part of the body hits another part, and at edges.

The following hold.

1. (**The estimated amplitude**) Let $\mathcal{P} = \int_{\partial D}\max\{-\langle \nu, d \rangle, 0\}\,d\sigma$. Then
   $$
   \begin{aligned}
   &A_{\mathrm{K}}(\xi) = -\frac{ik}{2\pi} \\
   &\ \cdot \int_{\partial D}\min\{\langle \nu, d \rangle, 0\} \\
   &\qquad \cdot e^{ik\langle y, d - \xi \rangle}\,d\sigma(y) ,
   \end{aligned}
   $$
   $|A_{\mathrm{K}}(\xi)| \le \dfrac{k\mathcal{P}}{2\pi}$ for all $\xi$, and in the forward direction $A_{\mathrm{K}}(d) = \dfrac{ik\mathcal{P}}{2\pi}$. For $D = B(0, a)$ we have $\mathcal{P} = \pi a^2$ and
   $$
   \begin{aligned}
   A_{\mathrm{K}}(d) &= \frac{ika^2}{2}, \\
   A_{\mathrm{K}}(-d) &= -\frac a2e^{-2ika} \\
   &\quad - \frac{i}{4k}\bigl(1 - e^{-2ika}\bigr) .
   \end{aligned}
   $$
2. (**The two guesses for a screen cannot both be true**) Let $H = \{x \in \mathbb{R}^3 : x_3 > 0\}$ and let $\Gamma$ be an open disc of positive radius in the plane $x_3 = 0$. If $u$ solves $\operatorname{lap} u + k^2u = 0$ in $H$, $u$ and its first partial derivatives extend to continuous functions on $H \cup \Gamma$, and $u = 0$ and $\partial_3u = 0$ on $\Gamma$, then $u = 0$ in $H$.
3. (**Exact for a plane**) Let $d_3 < 0$ and $d^\vee = (d_1, d_2, -d_3)$. Then $u(x) = e^{ik\langle x, d \rangle} - e^{ik\langle x, d^\vee \rangle}$ solves $\operatorname{lap} u + k^2u = 0$ in $\mathbb{R}^3$, and for $x_3 = 0$ we have $u = 0$ and $\partial_3u = 2\partial_3u^i$.
4. (**The energy identity**) The exact amplitude $A$ satisfies
   $$
   \int_{\mathbb{S}^2}|A|^2\,d\sigma = \frac{4\pi}{k}\operatorname{Im}A(d) .
   $$
   For $A_{\mathrm{K}}$ the right-hand side is $2\mathcal{P}$ and the left-hand side is at most $\dfrac{k^2\mathcal{P}^2}{\pi}$. Hence, if $\mathcal{P} > 0$ and $k^2\mathcal{P} < 2\pi$, then $A_{\mathrm{K}}$ does not satisfy this identity.
:::

## 직관

커다란 공에 짧은 파장의 소리가 부딪힙니다. 공의 표면에 바짝 다가가서 보면 표면은 평평한 벽처럼 보이고, 파동은 그 벽에서 거울처럼 반사됩니다. 평평한 벽에서는 표면의 물리량을 정확히 압니다. 들어오는 파동과 반사된 파동이 값은 서로 지우고 기울기는 두 배로 만듭니다. 그림자 쪽에는 파동이 거의 없을 것입니다. 이 두 짐작을 표면 전체에 이어 붙인 것이 키르히호프 근사입니다.

정확한 방법에서는 표면의 기울기를 적분방정식으로 풉니다. 파장이 짧을수록 미지수가 많아집니다. 키르히호프 근사는 그 일을 적분 하나로 바꾸므로 파장이 짧을 때 특히 값이 쌉니다. 대신 그 짐작이 얼마나 틀렸는지는 따로 알아야 합니다.

구멍 난 가리개에도 같은 생각을 씁니다. 구멍에서는 가리개가 없을 때의 파동이 그대로 있고, 가리개의 뒷면에서는 값도 기울기도 $0$이라고 짐작합니다. 그럴듯하지만 헬름홀츠 방정식의 해는 이 짐작을 받아들이지 않습니다. 뒷면의 작은 조각에서 값과 기울기가 모두 $0$이면 해는 어디서나 $0$이기 때문입니다((2)). [[rayleigh-sommerfeld-diffraction-formula|레일리–조머펠트 회절 공식]]은 둘 가운데 하나만 짐작하므로 이 모순은 없습니다. 그래도 짐작은 남습니다.

어림한 진폭 $A_{\mathrm{K}}$는 앞쪽 방향에서 순허수입니다. 산란된 파동이 앞쪽에서 들어오는 파동과 겹쳐 그것을 지우고 그림자를 만드는 모습입니다. (4)의 등식은 흩어진 에너지의 전부가 앞쪽에서 지워진 몫과 같다고 말합니다.

## 왜 올바른가

여기서 증명하는 것은 (1)–(4)의 네 가지 사실이고, $A_{\mathrm{K}}$가 $A$에 가깝다는 것은 증명하지 않습니다.

**(1) 어림한 진폭.** $\partial_\nu u^i = ik\langle \nu, d \rangle u^i$이므로 $\psi_{\mathrm{K}} = 2ik\min\{\langle \nu, d \rangle, 0\}u^i$이고, 이것은 $\partial D$에서 연속입니다. 셋째 단계의 식에 넣으면 첫 식이 나옵니다. 지수함수의 크기가 $1$이므로 크기의 어림이 나오고, $\xi = d$이면 지수함수가 $1$입니다.

$D = B(0, a)$이면 $\nu(y) = a^{-1}y$입니다. 구면 위의 적분에서 적분되는 함수가 $c = \langle \nu, d \rangle$만의 연속함수 $\varphi(c)$이면 값은 $2\pi a^2\int_{-1}^1\varphi(c)\,dc$입니다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)와 [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6)). $\mathcal{P} = 2\pi a^2\int_{-1}^0(-c)\,dc = \pi a^2$입니다. $\xi = -d$이면 $\langle y, d - \xi \rangle = 2ac$이므로 $b = 2ka$로 쓰면
$$
\begin{aligned}
&A_{\mathrm{K}}(-d) = -ika^2\int_{-1}^0c\,e^{ibc}\,dc \\
&\quad = -ika^2\Bigl(\frac{e^{-ib}}{ib} + \frac{1 - e^{-ib}}{b^2}\Bigr)
\end{aligned}
$$
이고, 정리하면 진술의 식입니다.

**(2) 두 짐작.** $\Gamma$의 중심을 $q$, 반지름을 $\delta$라 하면 $H \cap B(q, \delta) = \{x \in B(q, \delta) : x_3 > 0\}$입니다. $H$는 연결이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (4)의 (ii)를 $\theta = e_3$으로 쓰면 됩니다.

**(3) 평면.** 두 항은 저마다 평면파이므로 해입니다. $x_3 = 0$이면 $\langle x, d \rangle = \langle x, d^\vee \rangle$이므로 $u = 0$이고
$$
\begin{aligned}
\partial_3u &= ikd_3u^i - ik(-d_3)u^i \\
&= 2ikd_3u^i
\end{aligned}
$$
입니다.

**(4) 에너지의 등식.** $v = u^s$라 합시다. $v$와 그 일계 편도함수는 $\partial D$까지 연속입니다. $\overline{D} \subset B(0, r)$인 $r$를 잡고 $B(0, r) - \overline{D}$에서 매끄러운 경계 위의 적분의 (3)의 (iii)과 [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 (2)의 (ii)를 쓰면 $\operatorname{Im}(\overline v\,\partial_\nu v)$의 $\partial D$ 위의 적분과 $\operatorname{Im}(\overline v\,\partial_rv)$의 구면 위의 적분이 같습니다. 뒤의 것은 [[far-field-pattern|먼 곳에서의 모양]]의 (2)에 의해 $k\int_{\mathbb{S}^2}|A|^2\,d\sigma$입니다. $\partial D$에서 $v = -u^i$이고 $\partial_\nu v = \psi - \partial_\nu u^i$이므로
$$
\begin{aligned}
&k\int_{\mathbb{S}^2}|A|^2\,d\sigma \\
&= -\int_{\partial D}\operatorname{Im}(\overline{u^i}\,\psi)\,d\sigma \\
&\quad + \int_{\partial D}\operatorname{Im}(\overline{u^i}\,\partial_\nu u^i)\,d\sigma
\end{aligned}
$$
입니다. $u^i$는 $D$에서 매끄러운 해이므로 둘째 적분은 $0$입니다. $e^{-ik\langle d, y \rangle} = \overline{u^i(y)}$이므로 $A(d) = -\frac{1}{4\pi}\int_{\partial D}\overline{u^i}\,\psi\,d\sigma$이고 첫째 항은 $4\pi\operatorname{Im}A(d)$입니다.

$A_{\mathrm{K}}$에서는 (1)에 의해 $\frac{4\pi}{k}\operatorname{Im}A_{\mathrm{K}}(d) = 2\mathcal{P}$이고, 단위구면의 넓이가 $4\pi$이므로 왼쪽은 $4\pi\bigl(\frac{k\mathcal{P}}{2\pi}\bigr)^2 = \frac{k^2\mathcal{P}^2}{\pi}$ 이하입니다. $k^2\mathcal{P} < 2\pi$이면 이 값은 $2\mathcal{P}$보다 작습니다.

## 예시와 반례

:::example[공에서 정확한 값과 비교]
반지름이 $1$인 부드러운 공에서, 정확한 진폭을 구면 위의 함수의 급수로 계산하고 $A_{\mathrm{K}}$를 수치로 적분하여 $\int_{\mathbb{S}^2}|\cdot|^2\,d\sigma$를 $2\pi$로 나눈 값은 다음과 같습니다.

| $k$ | 정확한 $A$ | $A_{\mathrm{K}}$ |
|---|---|---|
| $1$ | $1.691$ | $0.394$ |
| $5$ | $1.301$ | $0.870$ |
| $10$ | $1.199$ | $0.913$ |
| $40$ | $1.083$ | $0.965$ |

정확한 값은 위에서, 어림한 값은 아래에서 $1$에 다가가는 것처럼 보입니다. 이 표는 계산의 결과이고 극한에 대한 증명이 아닙니다. 값 $1$은 $2\pi$, 곧 그림자의 넓이 $\pi$의 두 배에 해당합니다. $A_{\mathrm{K}}$가 에너지의 등식을 만족한다면 값이 $1$이어야 하므로, 표의 네 경우에서 모두 등식을 어깁니다.
:::

:::example[공에서 되돌아오는 세기]
(1)에서 $k \to \infty$이면 $|A_{\mathrm{K}}(-d)| \to \frac a2$입니다. $4\pi|A_{\mathrm{K}}(-d)|^2$은 $\pi a^2$으로 갑니다. 그림자의 넓이와 같은 값입니다. 반지름이 $1$이고 $k = 10$이면 어림한 값의 크기는 약 $0.477$이고 정확한 값은 약 $0.503$입니다.
:::

:::example[구멍 난 가리개의 세 가지 답]
수직으로 들어오는 평면파가 반지름이 $a$인 둥근 구멍을 지나 축 위의 거리 $t$인 점에 이르렀다고 합시다. $s_0 = \sqrt{t^2 + a^2}$으로 씁니다. 평면 위의 값만 짐작하면 $e^{ikt} - \frac{t}{s_0}e^{iks_0}$이고, 수직 미분만 짐작하면 $e^{ikt} - e^{iks_0}$입니다. 둘을 함께 짐작하여 표면 적분에 넣는 키르히호프의 식은 두 답의 평균
$$
e^{ikt} - \frac12\Bigl(1 + \frac{t}{s_0}\Bigr)e^{iks_0}
$$
을 줍니다. 이 값의 크기는 $\frac12(1 - \frac{t}{s_0})$ 이상이므로 $0$이 아닙니다. 따라서 (2)에 의해, 이 식이 주는 해는 가리개 위에서 값과 기울기가 짐작한 대로 모두 $0$이 되지는 않습니다. $t$가 $a$와 파장보다 훨씬 크면 세 답은 거의 같습니다.
:::

:::counterexample[파장보다 작은 물체]
반지름이 $1$인 공에서 $k = 0.01$이면 (1)에 의해 $|A_{\mathrm{K}}(\xi)| \le \frac{k}{2} = 0.005$입니다. 정확한 진폭은 모든 방향에서 $-1$에 가깝습니다. 긴 파장의 파동은 그림자를 만들지 않고 공의 둘레 전체에서 $0$으로 눌리며, 표면의 기울기는 그림자 쪽에서도 빛이 닿는 쪽과 거의 같습니다. 그림자 쪽을 $0$으로 둔 짐작도, 빛이 닿는 쪽을 접평면으로 본 짐작도 맞지 않습니다.
:::

:::counterexample[오목한 물체]
안쪽이 깊게 파인 그릇에 파동이 들어가면 한쪽 벽에서 튄 파동이 다른 벽에 다시 부딪힙니다. $\psi_{\mathrm{K}}$는 표면의 점마다 처음 들어온 $u^i$만 보고 정하므로 두 번째로 부딪히는 파동이 들어 있지 않습니다. 또 $\langle \nu, d \rangle < 0$인 점이라도 물체의 다른 부분에 가려 있을 수 있는데, 둘째 단계는 그것을 가리지 않습니다.
:::

## 확인 질문

:::check[$D$가 공이 아니라도 $\mathcal{P}$를 $\frac12\int_{\partial D}|\langle \nu, d \rangle|\,d\sigma$로 적을 수 있는 까닭은 무엇인가요?]
상수 벡터장 $d$의 발산이 $0$이므로 $\int_{\partial D}\langle \nu, d \rangle\,d\sigma = 0$입니다. 양수인 부분과 음수인 부분의 크기가 같습니다.
:::

:::check[(3)에서 벽이 단단하면 둘째 단계의 짐작은 어떻게 바뀌어야 하나요?]
단단한 벽에서는 수직 미분이 $0$이고 반사된 파동의 부호가 같으므로 벽에서의 값이 $2u^i$입니다. 빛이 닿는 쪽에서 $u = 2u^i$, 그림자 쪽에서 $u = 0$이라고 짐작합니다.
:::
