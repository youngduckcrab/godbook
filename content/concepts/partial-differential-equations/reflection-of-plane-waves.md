---
title: 평면파의 반사와 굴절
title_en: Reflection and Refraction of Plane Waves
aliases: [스넬의 법칙, 굴절의 법칙, 전반사, 비스듬한 입사, 임피던스 벽의 반사, "Snell's law", law of refraction, total reflection, oblique incidence]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "76Q05"]
level: grad
summary: 평평한 경계에 비스듬히 부딪힌 평면파의 반사와 굴절을 복소 진폭으로 계산한다. 스넬의 법칙과 반사 계수, 에너지의 나뉨, 전반사와 소멸파, 임피던스 벽의 반사 계수를 구하고, 수직으로 부딪힐 때를 줄의 반사 계수와 견준다.
requires: [time-harmonic-waves, reflection-and-transmission-of-waves]
proof: full
sources:
  - ref: moiola-spence-acoustic-transmission
    loc: "2.2절 Definition 2.3 p.4, Remark 2.1 식 (2.3) pp.4–5"
    checked: original
    note: "두 매질의 경계에서 압력 u 와, 밀도의 역수를 곱한 법선도함수가 이어진다는 조건을 준다. 이 항목은 경계가 평면이고 들어오는 파동이 평면파인 경우를 식으로 푼 것이다. 계산은 이 사이트에서 했다."
  - ref: johnson-perfectly-matched-layers
    loc: "6절 p.13"
    checked: original
    note: "한 방향의 파수가 크면 나머지 방향의 파수가 순허수가 되어 지수함수로 줄어드는 파동이 생긴다는 것과, 무한대에서의 조건이 줄어드는 쪽을 고르게 한다는 것을 적는다. (3)의 투과파가 그런 파동이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
평면 $\mathbb{R}^2$의 $x_2 < 0$에 밀도 $\rho_1$, 소리의 속력 $c_1$인 매질 1이, $x_2 > 0$에 밀도 $\rho_2$, 속력 $c_2$인 매질 2가 있다. 네 수는 양수이고 $\sigma > 0$은 진동수이며, $j = 1, 2$에서
$$
k_j = \frac{\sigma}{c_j}, \qquad Z_j = \rho_jc_j
$$
로 쓴다. 압력의 복소 진폭은 [[time-harmonic-waves|한 진동수로 진동하는 파]]의 것이고 시간 인수는 $\exp(-i\sigma t)$이다. $0 \le \theta_1 < \frac{\pi}{2}$이고 $s = \frac{c_2}{c_1}\sin\theta_1$이라 하자. $x_2 \le 0$에서
$$
\begin{aligned}
&u(x) = \\
&\quad \exp\bigl(ik_1(x_1\sin\theta_1 + x_2\cos\theta_1)\bigr) \\
&\quad + R\exp\bigl(ik_1(x_1\sin\theta_1 - x_2\cos\theta_1)\bigr)
\end{aligned}
$$
로 둔다($R$은 복소수). 첫 항은 위로 올라가 경계에 부딪히는 **들어오는 평면파**, 둘째 항은 **반사파**이다. $x_2 \ge 0$에서는 매질 2의 방정식 $\operatorname{lap} v + k_2^2v = 0$의 해 $v$를 쓰고, $x_2 = 0$의 모든 점에서
$$
u = v, \qquad \frac{1}{\rho_1}\partial_2u = \frac{1}{\rho_2}\partial_2v
$$
일 때 $u$와 $v$가 **경계의 조건을 만족한다**고 한다. 압력과 속도의 법선 성분이 이어진다는 뜻이다. 편도함수는 각 매질 쪽에서 잰 것이다. 다음이 성립한다.

1. (**반사와 굴절**) $-\frac{\pi}{2} \le \theta_2 \le \frac{\pi}{2}$인 실수 $\theta_2$와 복소수 $T$에 대하여
   $$
   \begin{aligned}
   v(x) &= T\exp\bigl(ik_2(x_1\sin\theta_2 \\
   &\qquad\qquad + x_2\cos\theta_2)\bigr)
   \end{aligned}
   $$
   라 하자. $u$와 $v$가 경계의 조건을 만족하는 것은 정확히 $\sin\theta_2 = s$이고
   $$
   \begin{aligned}
   R &= \frac{Z_2\cos\theta_1 - Z_1\cos\theta_2}{Z_2\cos\theta_1 + Z_1\cos\theta_2}, \\
   T &= 1 + R
   \end{aligned}
   $$
   일 때이다. 따라서 이런 $v$는 $s \le 1$일 때에만 있다. $\dfrac{\sin\theta_1}{c_1} = \dfrac{\sin\theta_2}{c_2}$를 **스넬의 법칙**(Snell's law)이라 한다.
2. (**에너지의 나뉨**) (1)의 $R$, $T$는 실수이고
   $$
   R^2 + \frac{Z_1\cos\theta_2}{Z_2\cos\theta_1}\,T^2 = 1
   $$
   이다.
3. (**전반사**) $s > 1$이고 $\tau = \sqrt{s^2 - 1}$이라 하자. 복소수 $T$에 대하여 $v(x) = T\exp(ik_2sx_1 - k_2\tau x_2)$는 매질 2의 방정식의 해이고, $u$와 $v$가 경계의 조건을 만족하는 것은 정확히
   $$
   \begin{aligned}
   R &= \frac{Z_2\cos\theta_1 - iZ_1\tau}{Z_2\cos\theta_1 + iZ_1\tau}, \\
   T &= 1 + R
   \end{aligned}
   $$
   일 때이다. 이때 $|R| = 1$이다.
4. (**벽에서의 반사**) $x_2 > 0$이 매질이 아니고 $x_2 = 0$이 벽이라 하자. $\nu = (0, 1)$은 매질 1의 바깥쪽을 향한다.
   - (i) $\operatorname{Re}\beta \ge 0$일 때 $u$가 임피던스 조건 $\partial_\nu u = ik_1\beta u$를 벽의 모든 점에서 만족하는 것은 정확히
     $$
     R = \frac{\cos\theta_1 - \beta}{\cos\theta_1 + \beta}
     $$
     일 때이고, 이때
     $$
     \begin{aligned}
     1 - |R|^2 &= \frac{4\cos\theta_1\operatorname{Re}\beta}{|\cos\theta_1 + \beta|^2} \\
     &\ge 0
     \end{aligned}
     $$
     이다. 단단한 벽($\beta = 0$)에서는 $R = 1$이다. $0 < \beta \le 1$이면 $\cos\theta_1 = \beta$인 각에서 반사파가 없다.
   - (ii) 부드러운 벽의 조건 $u = 0$을 만족하는 것은 정확히 $R = -1$일 때이다.
5. (**수직으로 부딪힐 때**) $\theta_1 = 0$이면 (1)의 값은
   $$
   R = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad T = \frac{2Z_2}{Z_2 + Z_1}
   $$
   이다. 이 $R$은 임피던스가 $Z_1$, $Z_2$인 두 줄의 [[reflection-and-transmission-of-waves|반사 계수]] $\mathsf{r} = \frac{Z_1 - Z_2}{Z_1 + Z_2}$의 $-1$배이다. 속도의 둘째 성분의 복소 진폭에서는 반사파의 계수가 들어오는 파동의 계수의 $-R = \mathsf{r}$배이다.
:::

:::english
In the plane $\mathbb{R}^2$ let medium 1 with density $\rho_1$ and sound speed $c_1$ fill $x_2 < 0$ and medium 2 with $\rho_2$, $c_2$ fill $x_2 > 0$; the four numbers are positive, $\sigma > 0$ is the frequency, and $k_j = \frac{\sigma}{c_j}$, $Z_j = \rho_jc_j$. Complex pressure amplitudes use the time factor $\exp(-i\sigma t)$. Let $0 \le \theta_1 < \frac{\pi}{2}$ and $s = \frac{c_2}{c_1}\sin\theta_1$. For $x_2 \le 0$ put, with a complex number $R$,
$$
\begin{aligned}
&u(x) = \\
&\quad \exp\bigl(ik_1(x_1\sin\theta_1 + x_2\cos\theta_1)\bigr) \\
&\quad + R\exp\bigl(ik_1(x_1\sin\theta_1 - x_2\cos\theta_1)\bigr) .
\end{aligned}
$$
The first term is the **incident plane wave**, moving up towards the interface, and the second is the **reflected wave**. For $x_2 \ge 0$ take a solution $v$ of $\operatorname{lap} v + k_2^2v = 0$. We say that $u$ and $v$ **satisfy the interface conditions** if at every point of $x_2 = 0$
$$
u = v, \qquad \frac{1}{\rho_1}\partial_2u = \frac{1}{\rho_2}\partial_2v ,
$$
that is, pressure and normal velocity are continuous; derivatives are taken from each side.

1. (**Reflection and refraction**) For real $\theta_2$ with $-\frac{\pi}{2} \le \theta_2 \le \frac{\pi}{2}$ and complex $T$ let
   $$
   \begin{aligned}
   v(x) &= T\exp\bigl(ik_2(x_1\sin\theta_2 \\
   &\qquad\qquad + x_2\cos\theta_2)\bigr).
   \end{aligned}
   $$
   Then $u$ and $v$ satisfy the interface conditions exactly when $\sin\theta_2 = s$ and
   $$
   \begin{aligned}
   R &= \frac{Z_2\cos\theta_1 - Z_1\cos\theta_2}{Z_2\cos\theta_1 + Z_1\cos\theta_2}, \\
   T &= 1 + R .
   \end{aligned}
   $$
   So such a $v$ exists only when $s \le 1$. The relation $\dfrac{\sin\theta_1}{c_1} = \dfrac{\sin\theta_2}{c_2}$ is **Snell's law**.
2. (**Splitting of energy**) The $R$, $T$ of (1) are real and
   $$
   R^2 + \frac{Z_1\cos\theta_2}{Z_2\cos\theta_1}\,T^2 = 1 .
   $$
3. (**Total reflection**) Let $s > 1$ and $\tau = \sqrt{s^2 - 1}$. For complex $T$ the function $v(x) = T\exp(ik_2sx_1 - k_2\tau x_2)$ solves the equation of medium 2, and $u$, $v$ satisfy the interface conditions exactly when
   $$
   \begin{aligned}
   R &= \frac{Z_2\cos\theta_1 - iZ_1\tau}{Z_2\cos\theta_1 + iZ_1\tau}, \\
   T &= 1 + R .
   \end{aligned}
   $$
   In that case $|R| = 1$.
4. (**Reflection at a wall**) Now let $x_2 = 0$ be a wall with no medium above it; $\nu = (0, 1)$ points out of medium 1.
   - (i) If $\operatorname{Re}\beta \ge 0$, then $u$ satisfies the impedance condition $\partial_\nu u = ik_1\beta u$ at all points of the wall exactly when
     $$
     R = \frac{\cos\theta_1 - \beta}{\cos\theta_1 + \beta},
     $$
     and then
     $$
     \begin{aligned}
     1 - |R|^2 &= \frac{4\cos\theta_1\operatorname{Re}\beta}{|\cos\theta_1 + \beta|^2} \\
     &\ge 0 .
     \end{aligned}
     $$
     For a sound-hard wall ($\beta = 0$), $R = 1$. If $0 < \beta \le 1$ there is no reflected wave at the angle with $\cos\theta_1 = \beta$.
   - (ii) The sound-soft condition $u = 0$ holds exactly when $R = -1$.
5. (**Normal incidence**) For $\theta_1 = 0$ the values in (1) are
   $$
   R = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \qquad T = \frac{2Z_2}{Z_2 + Z_1} .
   $$
   This $R$ is $-1$ times the reflection coefficient $\mathsf{r} = \frac{Z_1 - Z_2}{Z_1 + Z_2}$ of two joined strings with impedances $Z_1$, $Z_2$. In the complex amplitude of the second velocity component, the reflected coefficient is $-R = \mathsf{r}$ times the incident one.
:::

## 직관

경계를 따라 걸어가며 압력을 재는 사람을 생각해 봅시다. 들어오는 파동의 마루가 $x_1$ 방향으로 지나가는 간격은 파장을 $\sin\theta_1$로 나눈 것입니다. 경계의 모든 점에서 양쪽의 압력이 같으려면 투과파의 마루도 같은 간격으로 지나가야 합니다. 이 간격을 맞추는 것이 스넬의 법칙이고, 경계의 조건은 그다음에 크기 $R$과 $T$만 정합니다.

매질 2에서 파장이 더 길면($c_2 > c_1$) 간격을 맞추려고 투과파가 경계 쪽으로 더 눕습니다. 들어오는 각이 커져 $s = 1$이 되면 투과파는 경계를 따라 눕고, 그보다 더 비스듬하면 어떤 방향으로 눕혀도 간격이 맞지 않습니다. 이때 간격이 맞으면서 깊이에 따라 커지지 않는 것은 경계를 따라 움직이는 소멸파입니다. 소멸파는 깊이 방향으로 에너지를 나르지 않으므로 들어온 에너지는 모두 반사됩니다.

(5)의 부호는 헷갈리기 쉽습니다. 압력을 재면 단단한 쪽($Z_2$가 큰 쪽)에서 반사파가 같은 부호로 돌아오고, 속도를 재면 반대 부호로 돌아옵니다. 줄의 높이를 재는 앞의 항목은 속도를 재는 쪽과 같은 모양의 조건을 씁니다. 같은 반사를 두 양으로 적은 것입니다.

:::figure{name="reflection-of-plane-waves" alt="가로로 놓인 경계의 아래에서 비스듬히 올라온 파동이 경계에서 둘로 나뉘어, 하나는 아래로 반사되고 하나는 법선에서 더 벌어진 방향으로 위로 나아간다. 들어오는 파동과 투과파의 마루를 나타내는 가는 선들이 경계에서 만난다. 아래의 곡선은 각에 따른 반사 계수의 크기로, 약 41.8도에서 1에 이르고 그 뒤로 계속 1이다."}
$\frac{c_2}{c_1} = 1.5$, $\frac{Z_2}{Z_1} = 2$일 때에서 시작합니다. 가는 선은 들어오는 파동과 투과파의 마루이고, 반사파의 마루는 그리지 않았습니다. 마루가 경계에서 서로 만나도록 투과파의 방향이 정해집니다. $c_2 > c_1$일 때 $\theta_1$을 키우면 투과파가 경계 쪽으로 눕다가 $s > 1$에서 전반사가 되고, 위쪽에는 깊이에 따라 줄어드는 소멸파만 남습니다. 소멸파의 굵은 세로선은 크기가 $\frac1e$배가 되는 깊이까지 그렸습니다(그림을 벗어나면 잘랐습니다).
:::

## 증명

:::idea
$x_2 = 0$에서 모든 항은 $x_1$의 지수함수이다. 두 지수함수의 상수배가 모든 $x_1$에서 같으려면 지수가 같거나 두 상수가 모두 $0$이다.
:::

:::hint
$\frac{k_j}{\rho_j} = \frac{\sigma}{Z_j}$이므로 둘째 조건에는 $Z_1$, $Z_2$만 남는다.
:::

:::proof
먼저, $a$, $b$가 실수이고 $A$, $B$가 복소수이며 모든 실수 $t$에서 $A\exp(iat) = B\exp(ibt)$이면 $A = B$이고, $A \ne 0$이면 $a = b$이다. $t = 0$을 넣으면 $A = B$이고, $t = 0$에서 미분하면 $iaA = ibB$이기 때문이다. 이것을 ($\ast$)라 부른다.

**(1).** $\frac{k_j}{\rho_j} = \frac{\sigma}{\rho_jc_j} = \frac{\sigma}{Z_j}$이므로 경계의 조건은 모든 실수 $x_1$에서
$$
\begin{aligned}
&(1 + R)\exp(ik_1x_1\sin\theta_1) \\
&\ = T\exp(ik_2x_1\sin\theta_2), \\
&\frac{\cos\theta_1}{Z_1}(1 - R)\exp(ik_1x_1\sin\theta_1) \\
&\ = \frac{\cos\theta_2}{Z_2}T\exp(ik_2x_1\sin\theta_2)
\end{aligned}
$$
라는 것이다. 이것이 성립한다고 하자. $1 + R$과 $1 - R$ 가운데 하나는 $0$이 아니고 $\cos\theta_1 > 0$이므로, ($\ast$)에 의해 $k_1\sin\theta_1 = k_2\sin\theta_2$, 곧 $\sin\theta_2 = s$이고
$$
\begin{aligned}
1 + R &= T, \\
\frac{\cos\theta_1}{Z_1}(1 - R) &= \frac{\cos\theta_2}{Z_2}T
\end{aligned}
$$
이다. $T$를 없애면 $Z_2\cos\theta_1(1 - R) = Z_1\cos\theta_2(1 + R)$이고, $\cos\theta_2 \ge 0$이므로 $Z_2\cos\theta_1 + Z_1\cos\theta_2 > 0$이어서 $R$은 진술의 값이다. 거꾸로 $\sin\theta_2 = s$이고 $R$, $T$가 진술의 값이면 두 식이 모두 성립한다.

**(2).** $A = Z_2\cos\theta_1$, $B = Z_1\cos\theta_2$로 쓰면 $R = \frac{A - B}{A + B}$, $T = \frac{2A}{A + B}$이고
$$
\begin{aligned}
R^2 + \frac{B}{A}T^2 &= \frac{(A - B)^2 + 4AB}{(A + B)^2} \\
&= 1
\end{aligned}
$$
이다.

**(3).** $v$가 해라는 것은 한 진동수로 진동하는 파의 (2)의 (ii)이다. $x_2 = 0$에서 $\frac{1}{\rho_2}\partial_2v = -\frac{k_2\tau}{\rho_2}v = \frac{i\sigma}{Z_2}(i\tau)v$이고 $k_2s = k_1\sin\theta_1$이므로, (1)의 계산에서 $\cos\theta_2$를 $i\tau$로 바꾼 것이 성립한다. 나누는 수 $Z_2\cos\theta_1 + iZ_1\tau$는 실수부가 양수이므로 $0$이 아니다. $R$의 분자는 분모의 켤레이므로 $|R| = 1$이다.

**(4).** $x_2 = 0$에서 $\partial_\nu u = ik_1\cos\theta_1(1 - R)\exp(ik_1x_1\sin\theta_1)$이고 $u = (1 + R)\exp(ik_1x_1\sin\theta_1)$이므로 임피던스 조건은 $\cos\theta_1(1 - R) = \beta(1 + R)$이라는 것이다. $\operatorname{Re}(\cos\theta_1 + \beta) > 0$이므로 $R$은 진술의 값이다. $\gamma = \cos\theta_1$로 쓰면 $|\gamma + \beta|^2 - |\gamma - \beta|^2 = 4\gamma\operatorname{Re}\beta$이므로 (i)의 둘째 식이 나온다. 나머지는 값을 넣은 것이다. 부드러운 벽의 조건은 $1 + R = 0$이다.

**(5).** $\theta_1 = 0$이면 $s = 0$이고 $\theta_2 = 0$이므로 두 값이 나온다. 속도의 둘째 성분의 복소 진폭은 $\frac{1}{i\sigma\rho_1}\partial_2u = \frac{1}{Z_1}\bigl(\exp(ik_1x_2) - R\exp(-ik_1x_2)\bigr)$이다.
:::

## 예시와 반례

:::example[공기와 물]
공기를 $\rho_1 = 1.2$, $c_1 = 340$, 물을 $\rho_2 = 1000$, $c_2 = 1480$으로 잡으면 $Z_1 = 408$, $Z_2 = 1.48 \cdot 10^6$입니다. 공기에서 수면으로 곧게 내려오는 소리에는 $R \approx 0.99945$이므로 나르는 에너지의 $1 - R^2 \approx 0.0011$, 곧 약 $0.11\%$만 물로 들어갑니다. 수영장 물속에서 바깥의 말소리가 잘 들리지 않는 까닭입니다. 또 $\sin\theta_1 = \frac{340}{1480}$, 곧 $\theta_1 \approx 13.3^\circ$보다 비스듬하면 전반사가 일어납니다.

물에서 공기로 나가는 소리에는 첨자를 바꾸어 $R \approx -0.99945$입니다. 물속의 소리에게 수면은 부드러운 벽과 거의 같습니다.
:::

:::example[반사를 없애는 벽]
$\beta = \frac{1}{2}$인 벽에서 $\theta_1 = 0$이면 $R = \frac{1}{3}$이고 에너지의 $\frac{1}{9}$이 되돌아옵니다. $\theta_1 = 60^\circ$이면 $\cos\theta_1 = \frac{1}{2}$이므로 반사파가 없습니다. 더 비스듬한 $\cos\theta_1 = \frac{1}{10}$에서는 $R = -\frac{2}{3}$입니다. $\beta = 1$인 벽은 수직으로 오는 파동을 모두 삼키지만 비스듬한 파동은 일부를 되돌립니다. $\theta_1 = 60^\circ$에서 $R = -\frac{1}{3}$입니다.
:::

:::counterexample[투과 계수가 1보다 크면 에너지가 늘어난다는 생각]
공기에서 물로 수직으로 들어갈 때 $T = 1 + R \approx 1.99945$입니다. 압력의 진폭은 거의 두 배가 되지만, 같은 압력이 물에서 나르는 에너지는 $\frac{|T|^2}{2Z_2}$이므로 매우 작습니다. (2)의 식에서 $T^2$에 $\frac{Z_1}{Z_2}$가 곱해진 것이 이 때문입니다.
:::

:::counterexample[Re β 가 음수인 벽]
$\beta = -\frac{1}{2}$이면 $\theta_1 = 0$에서 (4)의 식은 $R = 3$을 줍니다. 벽이 받은 것의 아홉 배의 에너지를 내보내는 셈입니다. $\cos\theta_1 = \frac{1}{2}$인 각에서는 $\cos\theta_1(1 - R) = \beta(1 + R)$을 만족하는 $R$이 아예 없습니다. $\operatorname{Re}\beta \ge 0$을 가정하면 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[$s = 1$일 때 투과파는 어떤 모양이고 $R$은 얼마인가요?]
$\theta_2 = \frac{\pi}{2}$이므로 $\cos\theta_2 = 0$이고 $R = 1$, $T = 2$입니다. 투과파는 $2\exp(ik_2x_1)$로 경계와 나란히 나아가고 깊이에 따라 달라지지 않습니다. (3)의 식에서 $\tau = 0$으로 둔 것과도 맞습니다.
:::

:::check[두 매질의 $Z_1$과 $Z_2$가 같으면 반사가 없나요?]
수직으로 부딪힐 때에는 없습니다. 비스듬하고 $s < 1$이면 $R = \frac{\cos\theta_1 - \cos\theta_2}{\cos\theta_1 + \cos\theta_2}$이므로 $c_1 \ne c_2$일 때 반사가 생깁니다.
:::
