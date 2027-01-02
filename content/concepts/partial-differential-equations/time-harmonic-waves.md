---
title: 한 진동수로 진동하는 파
title_en: Time-Harmonic Waves
aliases: [시간에 대하여 고르게 진동하는 파, 복소 진폭, 파수, 평면파, 소멸파, 부드러운 벽, 단단한 벽, 임피던스 조건, time-harmonic wave, complex amplitude, wavenumber, evanescent wave, sound-soft, sound-hard, impedance boundary condition]
kind: definition
field: partial-differential-equations
msc: ["35J05", "35L05", "76Q05"]
level: grad
summary: 모든 점이 같은 진동수로 진동하는 파동을 복소수값 진폭 하나로 적고, 파동방정식이 진폭의 헬름홀츠 방정식과 같다는 것을 보인다. 평면파와 소멸파, 소리에서 세 가지 벽의 조건을 정하고, 이 강의의 부호 약속을 모두 여기서 고정한다.
requires: [open-set-in-metric-space, wave-equation-in-several-dimensions, complex-number, complex-valued-integrals-over-open-sets, complex-exponential-function, radial-waves, models-of-the-wave-equation, wave-from-a-periodic-source, travel-time-coordinates, derivative-of-complex-valued-function]
proof: full
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "2절 p.2 끝의 문단, 식 (11)–(14) p.3, 6절 Example 1 p.8, 7절 p.15"
    checked: original
    note: "출처는 진동수가 하나인 전자기장의 시간 인수를 exp(−iωt) 로 적고 k₀ = ω/c 로 두어 맥스웰 방정식에서 헬름홀츠 방정식을 얻는다. 이 항목은 같은 시간 인수를 쓰고 파동방정식 하나에서 시작한다. 평면파가 나아가는 것과 소멸하는 것으로 나뉜다는 말은 p.15 와 6절의 Example 1(p.8)에 있다."
  - ref: moiola-spence-acoustic-transmission
    loc: "2.2절 Remark 2.1, 식 (2.3) pp.4–5"
    checked: original
    note: "소리의 투과 문제를 밀도 ρ 의 역수를 곱한 발산 꼴로 적는다. (4)에서 압력의 기울기를 밀도로 나눈 것이 속도의 진폭이 되는 것과 맞는다. (4)의 계산은 선형 음향계에서 이 사이트에서 했다."
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 식 (2.1)–(2.3) p.2"
    checked: original
    note: "평면의 산란파에 부드러운 물체에는 값의 조건, 단단한 물체에는 법선도함수의 조건을 준다. 출처의 ν 는 물체 D 의 바깥쪽 법선이므로 파동이 있는 쪽을 향한다. 이 항목의 벽의 조건에서는 ν 가 파동이 있는 영역의 바깥쪽을 향한다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.1절 식 (590)–(593) pp.185–186"
    checked: original
    note: "원천이 있는 한 차원 파동방정식에 exp(−iωt)y(x) 를 넣어 k = ω/c 인 방정식을 얻고, exp(ikx) 를 오른쪽으로, exp(−ikx) 를 왼쪽으로 나아가는 파동이라 부른다. n = 1 에서 (1)의 (ii)와 (2)의 (i)이 말하는 것과 같다."
  - ref: johnson-perfectly-matched-layers
    loc: "6절 p.13"
    checked: original
    note: "두 차원에서 한 방향의 파수가 ω/c 보다 크면 다른 방향의 파수가 순허수가 되어 지수함수로 줄어드는 파동이 생긴다고 적는다. (2)의 (ii)의 소멸파와 같은 대상이다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2절 Definition 2.1 식 (2.1b) p.2"
    checked: original
    note: "바깥쪽 법선도함수에서 iku 를 뺀 것을 주는 경계 조건이다. 그것이 0 이면 이 항목의 임피던스 조건에서 β = 1 인 경우이고, 예시 '줄의 끝에서 임피던스 조건의 부호'의 앞의 조건과 부호가 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]], $c$와 $\sigma$는 양수이다. [[wave-equation-in-several-dimensions|파동방정식]]의 전파 속도가 $c$이고, $\operatorname{lap}$과 $\operatorname{grad}$는 공간의 좌표만으로 미분한 것이다. [[complex-number|복소수]]값 함수의 편도함수와 연속미분가능성은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이고, $\operatorname{grad}$는 성분마다 정한다. 복소수에서의 $\exp$는 [[complex-exponential-function|복소 지수함수]]이다.

**한 진동수로 진동하는 파.** $u : \Omega \to \mathbb{C}$가 두 번 연속미분가능할 때
$$
w(x, t) = \operatorname{Re}\bigl(u(x)\exp(-i\sigma t)\bigr)
$$
로 정한 $w : \Omega \times \mathbb{R} \to \mathbb{R}$를 **한 진동수로 진동하는 파**(time-harmonic wave)라 하고, $u$를 $w$의 **복소 진폭**(complex amplitude), $\sigma$를 **진동수**,
$$
k = \frac{\sigma}{c}
$$
를 **파수**(wavenumber), $\frac{2\pi}{k}$를 **파장**(wavelength)이라 한다. 이 강의에서 $k$는 따로 말하지 않으면 양수이다.

**세 가지 벽.** $\Omega$의 경계의 점 $p$에서 $u$와 $\operatorname{grad} u$가 연속으로 넓혀지고, $\nu$가 $p$에서 $\Omega$의 바깥쪽을 향하는 단위법벡터라 하자. $\partial_\nu u = \langle \operatorname{grad} u, \nu \rangle$로 쓴다($\nu$는 실수 벡터이고, 성분의 곱의 합이다).

- **부드러운 벽**(sound-soft): $u(p) = 0$
- **단단한 벽**(sound-hard): $\partial_\nu u(p) = 0$
- **임피던스 조건**(impedance condition): $\operatorname{Re}\beta \ge 0$인 복소수 $\beta$에 대하여 $\partial_\nu u(p) = ik\beta\,u(p)$

$\beta$는 $p$에 따라 달라도 된다. $\beta = 0$이면 단단한 벽이다. $\nu$가 물체의 바깥쪽, 곧 파동이 있는 $\Omega$의 안쪽을 향하게 잡으면 셋째 조건은 $\partial_\nu u = -ik\beta u$가 된다.

다음이 성립한다.

1. (**진폭의 방정식**)
   - (i) $w$가 $\Omega \times \mathbb{R}$에서 파동방정식 $\partial_t\partial_tw = c^2\operatorname{lap} w$의 해인 것은 정확히 $\Omega$에서
     $$
     \operatorname{lap} u + k^2u = 0
     $$
     일 때이다.
   - (ii) $f : \Omega \to \mathbb{C}$가 함수일 때, $w$가 외력이 $\operatorname{Re}\bigl(c^2f(x)\exp(-i\sigma t)\bigr)$인 비동차 파동방정식의 해인 것은 정확히 $\Omega$에서
     $$
     -\operatorname{lap} u - k^2u = f
     $$
     일 때이다.
   - (iii) $w$는 $u$를 정한다. 곧
     $$
     \begin{aligned}
     u(x) &= w(x, 0) \\
     &\quad + i\,w\Bigl(x, \frac{\pi}{2\sigma}\Bigr)
     \end{aligned}
     $$
     이다.
2. (**지수함수인 해**) $\zeta = (\zeta_1, \dots, \zeta_n) \in \mathbb{C}^n$이면 $\exp(\zeta_1x_1 + \cdots + \zeta_nx_n)$이 $\operatorname{lap} u + k^2u = 0$의 해인 것은 정확히 $\zeta_1^2 + \cdots + \zeta_n^2 = -k^2$일 때이다. 특히 다음이 성립한다.
   - (i) $\xi \in \mathbb{R}^n$이면 $\exp(ik\langle x, \xi \rangle)$이 해인 것은 정확히 $\lVert \xi \rVert = 1$일 때이다. 이때 이 함수를 방향이 $\xi$인 **평면파**(plane wave)라 한다. 파동으로는 $\cos(k\langle x, \xi \rangle - \sigma t)$이고 $\xi$ 쪽으로 속력 $c$로 나아간다.
   - (ii) $n \ge 2$이고 $s > 1$이면
     $$
     \exp\bigl(iksx_1 - k\sqrt{s^2 - 1}\,x_2\bigr)
     $$
     은 해이다. 이것을 $x_2$가 커지는 쪽으로 줄어드는 **소멸파**(evanescent wave)라 한다.
3. (**켤레와 시간의 방향**) $u$가 $\operatorname{lap} u + k^2u = 0$의 해이면 $\overline{u}$도 해이고, 복소 진폭이 $\overline{u}$인 파동은 $w(x, -t)$이다. $n = 3$이고 $x \ne 0$일 때 진폭 $\dfrac{\exp(ik\lVert x \rVert)}{\lVert x \rVert}$는 [[radial-waves|나가는 구면파]], 그 켤레는 들어오는 구면파를 준다. 시간 인수를 $\exp(i\sigma t)$로 적는 책에서는 두 식의 역할이 서로 바뀐다.
4. (**소리**) $\rho_0 > 0$이라 하고, $P : \Omega \to \mathbb{C}$가 두 번, $V : \Omega \to \mathbb{C}^n$이 한 번 연속미분가능하며
   $$
   \begin{aligned}
   p(x, t) &= \operatorname{Re}\bigl(P(x)\exp(-i\sigma t)\bigr), \\
   v(x, t) &= \operatorname{Re}\bigl(V(x)\exp(-i\sigma t)\bigr)
   \end{aligned}
   $$
   라 하자.
   - (i) $(p, v)$가 [[models-of-the-wave-equation|선형 음향계]]의 해인 것은 정확히
     $$
     \begin{aligned}
     \operatorname{lap} P + k^2P &= 0, \\
     V &= \frac{1}{i\sigma\rho_0}\operatorname{grad} P
     \end{aligned}
     $$
     일 때이다.
   - (ii) (i)이 성립할 때 벽의 점에서 부드러운 벽은 $P = 0$, 단단한 벽은 $\langle V, \nu \rangle = 0$, 임피던스 조건은
     $$
     \langle V, \nu \rangle = \frac{\beta}{\rho_0c}\,P
     $$
     라는 말이다.
:::

:::english
Let $n$ be a natural number, $\Omega$ a nonempty open subset of $\mathbb{R}^n$, and $c, \sigma > 0$. The wave equation has propagation speed $c$, and $\operatorname{lap}$, $\operatorname{grad}$ act on the space variables only.

**Time-harmonic waves.** For twice continuously differentiable $u : \Omega \to \mathbb{C}$, the function $w : \Omega \times \mathbb{R} \to \mathbb{R}$,
$$
w(x, t) = \operatorname{Re}\bigl(u(x)\exp(-i\sigma t)\bigr),
$$
is called a **time-harmonic wave**, $u$ its **complex amplitude**, $\sigma$ the **frequency**, $k = \frac{\sigma}{c}$ the **wavenumber** and $\frac{2\pi}{k}$ the **wavelength**. In this course $k$ is positive unless said otherwise.

**Three kinds of wall.** Let $u$ and $\operatorname{grad} u$ extend continuously to a boundary point $p$ of $\Omega$, and let $\nu$ be the unit normal at $p$ pointing out of $\Omega$. Write $\partial_\nu u = \langle \operatorname{grad} u, \nu \rangle$ (the sum of products of components; $\nu$ is real).

- **Sound-soft**: $u(p) = 0$.
- **Sound-hard**: $\partial_\nu u(p) = 0$.
- **Impedance condition**: $\partial_\nu u(p) = ik\beta\,u(p)$ for a complex number $\beta$ with $\operatorname{Re}\beta \ge 0$.

Here $\beta$ may depend on $p$; $\beta = 0$ is the sound-hard wall. If $\nu$ is taken to point out of the obstacle, that is, into $\Omega$ where the wave lives, the third condition reads $\partial_\nu u = -ik\beta u$.

The following hold.

1. (**Equation for the amplitude**)
   - (i) $w$ solves $\partial_t\partial_tw = c^2\operatorname{lap} w$ in $\Omega \times \mathbb{R}$ exactly when $\operatorname{lap} u + k^2u = 0$ in $\Omega$.
   - (ii) For a function $f : \Omega \to \mathbb{C}$, $w$ solves the nonhomogeneous wave equation with forcing term $\operatorname{Re}\bigl(c^2f(x)\exp(-i\sigma t)\bigr)$ exactly when $-\operatorname{lap} u - k^2u = f$ in $\Omega$.
   - (iii) $w$ determines $u$:
     $$
     \begin{aligned}
     u(x) &= w(x, 0) \\
     &\quad + i\,w\Bigl(x, \frac{\pi}{2\sigma}\Bigr).
     \end{aligned}
     $$
2. (**Exponential solutions**) For $\zeta \in \mathbb{C}^n$, $\exp(\zeta_1x_1 + \cdots + \zeta_nx_n)$ solves $\operatorname{lap} u + k^2u = 0$ exactly when $\zeta_1^2 + \cdots + \zeta_n^2 = -k^2$. In particular:
   - (i) For $\xi \in \mathbb{R}^n$, $\exp(ik\langle x, \xi \rangle)$ is a solution exactly when $\lVert \xi \rVert = 1$. It is then called the **plane wave** of direction $\xi$; as a wave it is $\cos(k\langle x, \xi \rangle - \sigma t)$ and travels in the direction $\xi$ with speed $c$.
   - (ii) If $n \ge 2$ and $s > 1$, then
     $$
     \exp\bigl(iksx_1 - k\sqrt{s^2 - 1}\,x_2\bigr)
     $$
     is a solution, called an **evanescent wave** decaying as $x_2$ increases.
3. (**Conjugation and the direction of time**) If $u$ solves $\operatorname{lap} u + k^2u = 0$, so does $\overline{u}$, and the wave with amplitude $\overline{u}$ is $w(x, -t)$. For $n = 3$ and $x \ne 0$ the amplitude $\dfrac{\exp(ik\lVert x \rVert)}{\lVert x \rVert}$ gives an outgoing spherical wave and its conjugate an incoming one. In books that write the time factor as $\exp(i\sigma t)$ the two formulas change roles.
4. (**Sound**) Let $\rho_0 > 0$, let $P : \Omega \to \mathbb{C}$ be twice and $V : \Omega \to \mathbb{C}^n$ once continuously differentiable, and put
   $$
   \begin{aligned}
   p(x, t) &= \operatorname{Re}\bigl(P(x)\exp(-i\sigma t)\bigr), \\
   v(x, t) &= \operatorname{Re}\bigl(V(x)\exp(-i\sigma t)\bigr).
   \end{aligned}
   $$
   - (i) $(p, v)$ solves the linear acoustic system exactly when
     $$
     \begin{aligned}
     \operatorname{lap} P + k^2P &= 0, \\
     V &= \frac{1}{i\sigma\rho_0}\operatorname{grad} P.
     \end{aligned}
     $$
   - (ii) When (i) holds, at a wall point sound-soft means $P = 0$, sound-hard means $\langle V, \nu \rangle = 0$, and the impedance condition means
     $$
     \langle V, \nu \rangle = \frac{\beta}{\rho_0c}\,P .
     $$
:::

## 직관

소리굽쇠를 울려 놓고 한참 기다리면 방 안의 모든 점에서 공기의 압력이 같은 진동수로 오르내립니다. 점마다 다른 것은 얼마나 크게 떨리는지와 얼마나 늦게 떨리는지 둘뿐입니다. 이 두 수를 복소수 하나 $u(x)$의 절댓값과 편각에 담으면 시간이 사라지고, 파동방정식은 공간만의 방정식 $\operatorname{lap} u + k^2u = 0$이 됩니다. [[wave-from-a-periodic-source|주기적으로 떨리는 원천]]의 (2)에서 얻은 헬름홀츠 방정식을 이제 처음부터 다루는 것입니다.

$k$는 길이마다 위상이 얼마나 도는지를 나타냅니다. $\frac{2\pi}{k}$만큼 가면 한 바퀴를 돕니다. 물체의 크기 $a$가 파장에 견주어 큰지 작은지는 $ka$ 하나로 말할 수 있습니다.

복소수를 쓰면 부호의 약속이 필요합니다. 이 강의는 시간 인수를 $\exp(-i\sigma t)$로 적습니다. 그러면 $\exp(ikr)$은 $\cos(kr - \sigma t)$가 되어 바깥으로 나가고, $\exp(-ikr)$은 안으로 들어옵니다. 벽이 에너지를 빨아들이는지 내보내는지도 이 약속에 따라 정해지므로, 임피던스 조건의 $i$의 부호는 혼자서는 뜻이 없고 시간 인수와 $\nu$의 방향을 함께 보아야 합니다.

세 가지 벽은 소리로 읽으면 쉽습니다. 단단한 벽에서는 공기가 벽을 뚫고 움직이지 못하므로 속도의 법선 성분이 $0$입니다. 물속의 소리가 수면을 만날 때처럼 바깥의 매질이 거의 저항하지 않으면 압력이 $0$인 부드러운 벽이 됩니다. 임피던스 조건은 벽이 압력에 비례하여 밀리는 경우입니다. 여기의 $\beta$는 [[travel-time-coordinates|파동 임피던스]]와 다른 수이고, $\beta = 1$이면 벽이 같은 매질의 연장처럼 행동합니다.

## 증명

:::idea
$\exp(-i\sigma t)$는 $t$로 두 번 미분하면 $-\sigma^2$이 곱해진다. 모든 시각에서 $\operatorname{Re}(z\exp(-i\sigma t)) = 0$이면 $z = 0$이다.
:::

:::hint
$t = 0$과 $t = \frac{\pi}{2\sigma}$를 넣으면 $\operatorname{Re} z$와 $\operatorname{Im} z$를 얻는다.
:::

:::proof
$z$가 복소수이면 $\exp\bigl(-\frac{i\pi}{2}\bigr) = -i$이므로 $\operatorname{Re}(z\exp(-i\sigma t))$는 $t = 0$에서 $\operatorname{Re} z$, $t = \frac{\pi}{2\sigma}$에서 $\operatorname{Re}(-iz) = \operatorname{Im} z$이다. 이것에서 (1)의 (iii)이 나오고, 모든 실수 $t$에서 $\operatorname{Re}(z\exp(-i\sigma t)) = 0$이면 $z = 0$이다. 이 마지막 말을 ($\ast$)라 부른다.

**(1).** $w$는 $\Omega \times \mathbb{R}$에서 두 번 연속미분가능하고([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)) $\sigma^2 = c^2k^2$이므로
$$
\begin{aligned}
&\partial_t\partial_tw - c^2\operatorname{lap} w \\
&\quad - \operatorname{Re}\bigl(c^2f\exp(-i\sigma t)\bigr) \\
&\ = -c^2\operatorname{Re}\bigl((\operatorname{lap} u + k^2u + f) \\
&\qquad\qquad \cdot \exp(-i\sigma t)\bigr)
\end{aligned}
$$
이다. ($\ast$)에 의해 왼쪽이 모든 $(x, t)$에서 $0$인 것은 정확히 $\Omega$에서 $\operatorname{lap} u + k^2u + f = 0$일 때이다. 이것이 (ii)이고 $f = 0$으로 두면 (i)이다.

**(2).** $E(x) = \exp(\zeta_1x_1 + \cdots + \zeta_nx_n)$이면 $\partial_j\partial_jE = \zeta_j^2E$이고 $E$는 $0$이 되지 않으므로 첫 말이 나온다. $\zeta = ik\xi$이면 $\sum\zeta_j^2 = -k^2\lVert \xi \rVert^2$이므로 (i)의 조건은 $\lVert \xi \rVert = 1$이다. $\operatorname{Re}\bigl(\exp(ik\langle x, \xi \rangle - i\sigma t)\bigr) = \cos(k(\langle x, \xi \rangle - ct))$이고 이 값은 $\langle x, \xi \rangle - ct$만으로 정해진다. (ii)에서는 $\zeta_1^2 + \zeta_2^2 = -k^2s^2 + k^2(s^2 - 1) = -k^2$이다.

**(3).** $k$가 실수이므로 방정식에 켤레를 취하면 $\overline{u}$의 방정식이다. $\operatorname{Re}(\overline{u}\exp(-i\sigma t)) = \operatorname{Re}(u\exp(i\sigma t)) = w(x, -t)$이다. $r = \lVert x \rVert$로 쓰면 진폭 $\frac{\exp(ikr)}{r}$의 파동은 $\frac{\cos(k(r - ct))}{r}$이므로 [[radial-waves|3차원의 구면파]]의 (1)의 (ii)에서 말한 $\frac{H(r - ct)}{r}$ 꼴이고, 켤레의 파동은 $\frac{\cos(k(r + ct))}{r}$이므로 $\frac{F(r + ct)}{r}$ 꼴이다.

**(4)의 (i).** 선형 음향계의 두 식에 $p$와 $v$를 넣고 ($\ast$)를 성분마다 쓰면, $(p, v)$가 해인 것은 정확히
$$
\begin{aligned}
i\sigma P &= \rho_0c^2\operatorname{div} V, \\
i\sigma\rho_0V &= \operatorname{grad} P
\end{aligned}
$$
일 때이다. 둘째 식은 $V = \frac{1}{i\sigma\rho_0}\operatorname{grad} P$이다. 이것을 첫째 식에 넣으면 $i\sigma P = \frac{c^2}{i\sigma}\operatorname{lap} P$이고, $i\sigma$를 곱하면 $-\sigma^2P = c^2\operatorname{lap} P$, 곧 $\operatorname{lap} P + k^2P = 0$이다. 각 단계는 거꾸로도 간다.

**(4)의 (ii).** $\langle V, \nu \rangle = \frac{1}{i\sigma\rho_0}\partial_\nu P$이므로 단단한 벽은 $\langle V, \nu \rangle = 0$이다. $\partial_\nu P = ik\beta P$인 것은 $\langle V, \nu \rangle = \frac{k\beta}{\sigma\rho_0}P = \frac{\beta}{\rho_0c}P$인 것과 같다.
:::

## 예시와 반례

:::example[소리의 파장과 파수]
공기 속에서 소리의 속력을 $c = 340$ m/s로 잡고 진동수가 매초 $440$번인 소리를 봅시다. $\sigma = 2\pi \cdot 440 \approx 2765$이고
$$
\begin{aligned}
k &= \frac{\sigma}{c} \approx 8.13\ \text{(1/m)}, \\
\frac{2\pi}{k} &= \frac{340}{440} \approx 0.773\ \text{(m)}
\end{aligned}
$$
입니다. 지름이 $2$ cm인 공의 반지름 $a = 0.01$ m에서는 $ka \approx 0.08$이므로 이 소리에게 공은 아주 작은 물체이고, 한 변이 $5$ m인 방은 파장의 여섯 배가 넘는 큰 공간입니다.
:::

:::example[두 평면파를 겹친 정상파]
$n = 1$에서 $\exp(ikx) - \exp(-ikx) = 2i\sin(kx)$의 파동은 $\operatorname{Re}(2i\sin(kx)\exp(-i\sigma t)) = 2\sin(kx)\sin(\sigma t)$입니다. 서로 반대쪽으로 가는 두 파동이 합쳐져 제자리에서 오르내리기만 합니다. 이 진폭은 실수값 함수의 상수배이고, $x = 0$에서 값이 $0$이므로 부드러운 벽의 조건을 만족합니다.
:::

:::example[줄의 끝에서 임피던스 조건의 부호]
$n = 1$이고 매질이 $x < 0$에 있으면 벽 $x = 0$에서 $\nu$는 오른쪽을 향하고 $\partial_\nu u = u'(0)$입니다. $\beta = 1$인 조건 $u'(0) = iku(0)$은 벽으로 들어가는 파동 $\exp(ikx)$가 그대로 만족하고, 벽에서 나오는 파동 $\exp(-ikx)$는 만족하지 않습니다. 벽이 다가온 파동을 되돌려 보내지 않는다는 뜻입니다. 부호를 바꾸어 $u'(0) = -iku(0)$으로 두면 벽에서 나오는 파동만 남습니다.
:::

:::counterexample[진동수가 둘인 파동]
$c = 1$, $n = 1$에서 $w(x, t) = \cos(x - t) + \cos(2x - 2t)$는 파동방정식의 해이지만 한 진동수로 진동하는 파가 아닙니다. 한 진동수로 진동한다면 $\partial_t\partial_tw = -\sigma^2w$이어야 하는데, $x = 0$, $t = 0$에서 $w = 2$, $\partial_t\partial_tw = -5$이고 $x = 0$, $t = \pi$에서는 $w = 0$, $\partial_t\partial_tw = -3$이어서 그런 $\sigma$가 없습니다.
:::

:::counterexample[파수가 맞지 않는 지수함수]
$\exp(ik\langle x, \xi \rangle)$에서 $\lVert \xi \rVert = 2$이면 $\operatorname{lap} u + k^2u = -3k^2u$이므로 해가 아닙니다. 진동수를 정하면 나아가는 평면파의 파장은 하나로 정해집니다. 한 방향의 파장이 그보다 짧은 무늬는, (2)의 (ii)처럼 다른 방향으로 지수함수의 꼴로 변하면 해가 됩니다.
:::

## 확인 질문

:::check[$\sigma = 0$이면 (1)의 방정식은 무엇이 되나요?]
$k = 0$이므로 $\operatorname{lap} u = 0$, 곧 라플라스 방정식이 됩니다. 시간에 따라 변하지 않는 상태입니다. 이때 $w$는 $\operatorname{Re} u$만 보여 주므로 (1)의 (iii)처럼 $w$에서 $u$를 되찾을 수는 없습니다.
:::

:::check[시간 인수를 $\exp(i\sigma t)$로 바꾸면 임피던스 조건은 어떻게 적어야 하나요?]
진폭이 켤레로 바뀌므로 조건에도 켤레를 취해 $\partial_\nu u = -ik\overline{\beta}u$로 적어야 합니다. 벽은 그대로인데 적는 방법이 달라진 것입니다.
:::
