---
title: 시각에 따르는 섭동
title_en: Time-Dependent Perturbation
aliases: [시간 의존 섭동론, 전이 확률, 일차 전이 진폭, 라비 진동, 공명, 페르미의 황금률, time-dependent perturbation theory, transition probability, Rabi oscillation, resonance, Fermi golden rule]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "81Q15", "81V80"]
level: grad
summary: 한 고유상태에서 출발한 입자가 시각에 따르는 작은 섭동을 받아 다른 고유상태에서 보일 확률을 일차까지 계산하고, 버린 나머지를 섭동의 적분으로 어림한다. 일정한 섭동과 진동하는 섭동에서 공명을 찾고, 정확히 풀리는 두 준위의 문제와 견주어 일차의 식이 언제까지 맞는지를 본다.
requires: [dyson-series-for-time-dependent-potentials, unitary-groups-and-their-generators, fourier-transform-on-l2-of-rn]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[18.1]–[18.5], pp. 95–99; [36.1], 식 (36.4)–(36.10), pp. 179–180"
    checked: original
    note: "일차의 전이 진폭, 일정한 섭동과 진동하는 섭동, 촘촘한 준위로의 전이율의 식을 견주었다. [36.1]은 시각에 따르지 않는 2 × 2 해밀토니언에서 라비의 공식 (36.10)을 얻고, (4)는 섭동이 진동하는 경우에 같은 꼴의 식을 적은 것이다. 나머지의 한계와 (5)의 극한을 적분의 보조정리로 나누어 적은 것은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$, $U_0$, $A$, $T$, $B$, $b$와 $\mathfrak{b}(t) = \int_0^tb$는 [[dyson-series-for-time-dependent-potentials|시각에 따르는 퍼텐셜과 다이슨 급수]]의 것이다. 처음 상태 $e_i$와 끝 상태 $e_f$는 $H$의 단위벡터이고 $Ae_i = E_ie_i$, $Ae_f = E_fe_f$이며, $e_f = e_i$이거나 $\langle e_i, e_f \rangle = 0$이다. $\omega = E_f - E_i$로 쓴다. $u$는 $iu' = Au + B(t)u$, $u(0) = e_i$의 해이다.

**진폭과 확률.** $\mathsf{a}(t) = e^{iE_ft}\langle u(t), e_f \rangle$를 $e_i$에서 $e_f$로의 **전이 진폭**(transition amplitude), $|\mathsf{a}(t)|^2$을 **전이 확률**(transition probability)이라 한다. 일차의 진폭을
$$
\mathsf{a}_1(t) = -i\int_0^te^{i\omega s}\langle B(s)e_i, e_f \rangle\,ds
$$
로 둔다. 실수 $y$와 $t \ge 0$에 대하여
$$
I_t(y) = \int_0^te^{iys}\,ds
$$
로 쓴다. $y \ne 0$이면 $|I_t(y)| = \Bigl|\dfrac{\sin(yt/2)}{y/2}\Bigr|$이고 $I_t(0) = t$이다.

**쓸 수 있는 때.** $A$의 고유벡터를 알고, 더해진 $B(t)$가 유계이며, $\mathfrak{b}(t)$가 $1$보다 훨씬 작은 시각까지만 볼 때.

**절차.** 첫째, $B(t)$에서 $t$만의 함수에 항등함수를 곱한 것을 빼서 $b$를 작게 한다. 이것은 확률을 바꾸지 않는다. 둘째, $\langle B(s)e_i, e_f \rangle$를 계산한다. $0$이면 일차에서는 전이하지 않는다. 셋째, $e^{i\omega s}$를 곱해 적분하여 $\mathsf{a}_1$을 구한다. 넷째, (1)로 오차를 적는다.

**안 되는 때.** $\mathfrak{b}(t)$가 $1$ 정도가 되면 (1)의 한계는 쓸모가 없고, 공명에서는 일차의 확률이 $1$을 넘을 수 있다. 이때는 강하게 이어진 몇 준위만 남겨 정확히 풀거나 시간을 나눈다. 섭동이 천천히 바뀌고 오래 계속되면 이 전개 대신 시각마다의 고유공간을 따라가는 방법을 쓴다.

다음이 성립한다.

1. (**일차의 진폭과 오차**) 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &|\mathsf{a}(t) - \langle e_i, e_f \rangle - \mathsf{a}_1(t)| \\
   &\quad \le \tfrac{1}{2}\mathfrak{b}(t)^2
   \end{aligned}
   $$
   이다. $\langle e_i, e_f \rangle = 0$이면
   $$
   \bigl||\mathsf{a}(t)|^2 - |\mathsf{a}_1(t)|^2\bigr| \le \mathfrak{b}(t)^3
   $$
   이다. 또 $|\langle u(t), e_i \rangle|^2 \ge 1 - \mathfrak{b}(t)^2$이다.
2. (**일정한 섭동**) $B(t) = B_0$이 $t$에 상관없고 $b_0 = \langle B_0e_i, e_f \rangle$이면 $|\mathsf{a}_1(t)|^2 = |b_0|^2|I_t(\omega)|^2$이다. 이것은 $\omega \ne 0$이면 $4|b_0|^2/\omega^2$을 넘지 않고, $\omega = 0$이면 $|b_0|^2t^2$이다.
3. (**진동하는 섭동과 공명**) $B(t) = 2\cos(\nu t)B_0$이고 $\nu > 0$이면 $\mathsf{a}_1(t) = -ib_0\bigl(I_t(\omega + \nu) + I_t(\omega - \nu)\bigr)$이다.
   - (i) $\nu \ne |\omega|$이면 $|\mathsf{a}_1(t)| \le 2|b_0|\Bigl(\dfrac{1}{|\omega - \nu|} + \dfrac{1}{|\omega + \nu|}\Bigr)$이다.
   - (ii) $\nu = |\omega|$이면 $\bigl||\mathsf{a}_1(t)| - |b_0|t\bigr| \le \dfrac{|b_0|}{|\omega|}$이다.
4. (**라비의 공식**, 정확한 해) $H = \mathbb{C}^2$이고 $g$, $\nu$가 실수이며
   $$
   \begin{aligned}
   A &= \begin{pmatrix}0 & 0 \\ 0 & \omega\end{pmatrix}, \\
   B(t) &= g\begin{pmatrix}0 & e^{i\nu t} \\ e^{-i\nu t} & 0\end{pmatrix}
   \end{aligned}
   $$
   라 하자. $e_i = (1, 0)$, $e_f = (0, 1)$이고 $\Delta = \omega - \nu$, $\Omega = \sqrt{4g^2 + \Delta^2}$이면, $\Omega > 0$일 때
   $$
   |\mathsf{a}(t)|^2 = \frac{4g^2}{\Omega^2}\sin^2\frac{\Omega t}{2}
   $$
   이고 일차의 확률은 $|\mathsf{a}_1(t)|^2 = g^2|I_t(\Delta)|^2$이다.
5. (**전이율의 적분**) $G : \mathbb{R} \to \mathbb{R}$가 연속이고 유계이면
   $$
   \begin{aligned}
   &\lim_{t \to \infty}\frac{1}{t}\int_{\mathbb{R}}G(y)\,|I_t(y)|^2\,dy \\
   &\quad = 2\pi G(0)
   \end{aligned}
   $$
   이다.
6. (**천천히 켜고 끄기**) $\omega \ne 0$이고 $\eta : [0, 1] \to \mathbb{R}$가 두 번 연속미분가능하며 $\eta(0) = \eta(1) = 0$이라 하자. $B(t) = \eta(t/T)B_0$이면
   $$
   \begin{aligned}
   |\mathsf{a}_1(T)| &\le \frac{|b_0|}{\omega^2T}\Bigl(|\eta'(0)| + |\eta'(1)| \\
   &\qquad + \int_0^1|\eta''|\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$H$, $U_0$, $A$, $T$, $B$, $b$ and $\mathfrak{b}(t) = \int_0^tb$ are as in the entry on time-dependent potentials and the Dyson series. The initial state $e_i$ and the final state $e_f$ are unit vectors of $H$ with $Ae_i = E_ie_i$, $Ae_f = E_fe_f$, and either $e_f = e_i$ or $\langle e_i, e_f \rangle = 0$. Write $\omega = E_f - E_i$. $u$ is the solution of $iu' = Au + B(t)u$, $u(0) = e_i$.

**Amplitude and probability.** $\mathsf{a}(t) = e^{iE_ft}\langle u(t), e_f \rangle$ is the **transition amplitude** from $e_i$ to $e_f$, and $|\mathsf{a}(t)|^2$ the **transition probability**. The first-order amplitude is
$$
\mathsf{a}_1(t) = -i\int_0^te^{i\omega s}\langle B(s)e_i, e_f \rangle\,ds .
$$
For real $y$ and $t \ge 0$ write
$$
I_t(y) = \int_0^te^{iys}\,ds .
$$
For $y \ne 0$ we have $|I_t(y)| = \Bigl|\dfrac{\sin(yt/2)}{y/2}\Bigr|$, and $I_t(0) = t$.

**When to use it.** The eigenvectors of $A$ are known, the added $B(t)$ is bounded, and one only looks up to times at which $\mathfrak{b}(t)$ is much smaller than $1$.

**Procedure.** First, subtract from $B(t)$ a function of $t$ times the identity so as to make $b$ small; this does not change probabilities. Second, compute $\langle B(s)e_i, e_f \rangle$. If it is $0$ there is no transition at first order. Third, multiply by $e^{i\omega s}$ and integrate to get $\mathsf{a}_1$. Fourth, state the error by (1).

**When it fails.** When $\mathfrak{b}(t)$ is about $1$ the bound in (1) is useless, and at resonance the first-order probability can exceed $1$. Then one keeps only the few strongly coupled levels and solves exactly, or divides the time. If the perturbation changes slowly and lasts long, one follows the eigenspace of each instant instead of using this expansion.

The following hold.

1. (**First-order amplitude and error**) For all $t \in [0, T]$
   $$
   \begin{aligned}
   &|\mathsf{a}(t) - \langle e_i, e_f \rangle - \mathsf{a}_1(t)| \\
   &\quad \le \tfrac{1}{2}\mathfrak{b}(t)^2 .
   \end{aligned}
   $$
   If $\langle e_i, e_f \rangle = 0$, then
   $$
   \bigl||\mathsf{a}(t)|^2 - |\mathsf{a}_1(t)|^2\bigr| \le \mathfrak{b}(t)^3 .
   $$
   Moreover $|\langle u(t), e_i \rangle|^2 \ge 1 - \mathfrak{b}(t)^2$.
2. (**Constant perturbation**) If $B(t) = B_0$ does not depend on $t$ and $b_0 = \langle B_0e_i, e_f \rangle$, then $|\mathsf{a}_1(t)|^2 = |b_0|^2|I_t(\omega)|^2$. For $\omega \ne 0$ this does not exceed $4|b_0|^2/\omega^2$, and for $\omega = 0$ it is $|b_0|^2t^2$.
3. (**Oscillating perturbation and resonance**) If $B(t) = 2\cos(\nu t)B_0$ and $\nu > 0$, then $\mathsf{a}_1(t) = -ib_0\bigl(I_t(\omega + \nu) + I_t(\omega - \nu)\bigr)$.
   - (i) If $\nu \ne |\omega|$, then $|\mathsf{a}_1(t)| \le 2|b_0|\Bigl(\dfrac{1}{|\omega - \nu|} + \dfrac{1}{|\omega + \nu|}\Bigr)$.
   - (ii) If $\nu = |\omega|$, then $\bigl||\mathsf{a}_1(t)| - |b_0|t\bigr| \le \dfrac{|b_0|}{|\omega|}$.
4. (**Rabi's formula**, an exact solution) Let $H = \mathbb{C}^2$, $g$ and $\nu$ real and
   $$
   \begin{aligned}
   A &= \begin{pmatrix}0 & 0 \\ 0 & \omega\end{pmatrix}, \\
   B(t) &= g\begin{pmatrix}0 & e^{i\nu t} \\ e^{-i\nu t} & 0\end{pmatrix} .
   \end{aligned}
   $$
   With $e_i = (1, 0)$, $e_f = (0, 1)$, $\Delta = \omega - \nu$ and $\Omega = \sqrt{4g^2 + \Delta^2}$, if $\Omega > 0$ then
   $$
   |\mathsf{a}(t)|^2 = \frac{4g^2}{\Omega^2}\sin^2\frac{\Omega t}{2} ,
   $$
   and the first-order probability is $|\mathsf{a}_1(t)|^2 = g^2|I_t(\Delta)|^2$.
5. (**The integral behind transition rates**) If $G : \mathbb{R} \to \mathbb{R}$ is continuous and bounded, then
   $$
   \begin{aligned}
   &\lim_{t \to \infty}\frac{1}{t}\int_{\mathbb{R}}G(y)\,|I_t(y)|^2\,dy \\
   &\quad = 2\pi G(0)
   \end{aligned} .
   $$
6. (**Switching on and off slowly**) Let $\omega \ne 0$ and let $\eta : [0, 1] \to \mathbb{R}$ be twice continuously differentiable with $\eta(0) = \eta(1) = 0$. If $B(t) = \eta(t/T)B_0$, then
   $$
   \begin{aligned}
   |\mathsf{a}_1(T)| &\le \frac{|b_0|}{\omega^2T}\Bigl(|\eta'(0)| + |\eta'(1)| \\
   &\qquad + \int_0^1|\eta''|\Bigr) .
   \end{aligned}
   $$
:::

## 직관

정상상태는 위상만 돌고 아무 일도 일어나지 않습니다. 빛을 쬐거나 전기장을 켜면 다른 정상상태가 섞여 들어옵니다. 일차의 진폭은 섭동이 시각 $s$에 한 번 상태를 옮겨 놓는 양을 모두 더한 것입니다. 옮겨진 시각마다 위상 $e^{i\omega s}$가 다르므로, 더한 결과는 섭동의 시간 변화 가운데 진동수 $\omega$인 성분의 크기입니다.

섭동이 일정하면 위상이 계속 돌아 서로 지워지고, 확률은 커졌다가 작아지기를 되풀이합니다. 섭동이 바로 $\omega$의 진동수로 흔들리면 위상이 맞아 떨어져 진폭이 시간에 비례해 자랍니다. 그네를 때맞추어 미는 것과 같습니다. 원자가 정해진 색의 빛만 잘 흡수하는 까닭이 여기에 있습니다.

일차의 식은 이미 옮겨 간 몫이 되돌아오는 것을 셈에 넣지 않습니다. 공명에서 확률이 $g^2t^2$으로 끝없이 자라는 것은 그래서입니다. 정확한 답 $\sin^2gt$는 $1$에 이른 뒤 되돌아옵니다.

끝 상태가 하나가 아니라 촘촘히 늘어서 있으면, 가운데의 봉우리는 높이가 $t^2$이고 너비가 $\frac{1}{t}$이므로 모두 더한 확률이 $t$에 비례합니다. 물리학에서는 이것을 황금률이라 합니다. (5)는 그 계산에 들어가는 극한만을 말합니다. 실제의 전이 확률이 그렇게 된다고 말하려면, 준위의 간격보다 짧고 봉우리가 좁아질 만큼은 긴 시간이라는 것과 일차의 오차가 작다는 것을 따로 확인해야 합니다. 이 항목은 그것을 정리로 주장하지 않습니다.

:::figure{name="time-dependent-perturbation" alt="위 그림은 시각에 따른 두 확률이다. 정확한 확률은 0과 약 0.5 사이를 오가고 일차의 확률은 1까지 올라간다. 아래 그림은 시각 10에서 어긋남에 따른 두 확률로, 둘 다 어긋남이 0인 곳에서 가장 크다."}
(4)의 두 준위입니다. 위는 시각에 따른 확률이고, 아래는 정한 시각 $t$에서 $\Delta = \omega - \nu$에 따른 확률입니다. $t$나 $g$가 작으면 두 곡선이 거의 겹칩니다. $\Delta = 0$으로 두고 $t$를 키우면 일차의 확률은 $1$을 넘어 계속 자라지만 정확한 확률은 $1$에서 되돌아옵니다.
:::

## 증명

:::idea
다이슨 급수를 둘째 항에서 자르고 $e_f$와의 내적을 잡는다. 나머지의 한계는 급수의 나머지 어림이 준다.
:::

:::hint
라비의 공식은 둘째 성분에 $e^{i\nu t}$를 곱해 계수가 상수인 방정식으로 바꾸어 푼다.
:::

:::proof
[[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (2)의 (iii)에 의해 $U_0(t)e_i = e^{-iE_it}e_i$이고, $y \in H$에서 $\langle U_0(t)y, e_f \rangle = \langle y, U_0(-t)e_f \rangle = e^{-iE_ft}\langle y, e_f \rangle$이다.

**(1).** 다이슨 급수의 $D_0$, $D_1$에서 $e^{iE_ft}\langle D_0(t), e_f \rangle = e^{i\omega t}\langle e_i, e_f \rangle$이다. $e_f = e_i$이면 $\omega = 0$이므로 이 값은 어느 경우에나 $\langle e_i, e_f \rangle$이다. 또
$$
\begin{aligned}
&e^{iE_ft}\langle D_1(t), e_f \rangle \\
&\quad = -i\int_0^te^{i(E_f - E_i)s}\langle B(s)e_i, e_f \rangle\,ds \\
&\quad = \mathsf{a}_1(t)
\end{aligned}
$$
이다. 첫 부등식은 다이슨 급수의 (2)를 $N = 1$에 쓴 것이다. $\langle e_i, e_f \rangle = 0$이면 $N = 0$인 한계에서 $|\mathsf{a}(t)| = |\langle u(t) - D_0(t), e_f \rangle| \le \mathfrak{b}(t)$이고 $|\mathsf{a}_1(t)| \le \mathfrak{b}(t)$이므로
$$
\begin{aligned}
&\bigl||\mathsf{a}|^2 - |\mathsf{a}_1|^2\bigr| \\
&\quad \le |\mathsf{a} - \mathsf{a}_1|(|\mathsf{a}| + |\mathsf{a}_1|) \le \mathfrak{b}^3
\end{aligned}
$$
이다. 마지막으로 $\lVert u(t) \rVert = 1$이므로 $1 - |\langle u, e_i \rangle|^2 = \lVert u - \langle u, e_i \rangle e_i \rVert^2$이고, 이것은 $e_i$의 상수배 가운데 가장 가까운 것까지의 거리의 제곱이므로 $\lVert u - D_0 \rVert^2 \le \mathfrak{b}^2$ 이하이다.

**(2), (3).** $\mathsf{a}_1$의 정의에 넣고 $2\cos\nu s = e^{i\nu s} + e^{-i\nu s}$를 쓴다. $y \ne 0$이면 $|I_t(y)| \le 2/|y|$이므로 (2)와 (3)의 (i)이 나온다. $\nu = |\omega|$이면 $\omega + \nu$와 $\omega - \nu$ 가운데 하나는 $0$이고 다른 하나의 절댓값은 $2|\omega|$이므로, 한 항의 크기는 $|b_0|t$이고 다른 항의 크기는 $|b_0|/|\omega|$ 이하이다.

**(4).** $u = (p, q)$라 하고 $\tilde{q} = e^{i\nu t}q$로 두면
$$
\begin{aligned}
ip' &= g\tilde{q}, \\
i\tilde{q}' &= gp + \Delta\tilde{q}
\end{aligned}
$$
이다. $h(t) = e^{i\Delta t/2}\tilde{q}(t)$로 두고 두 번 미분하면 $h'' = -\frac{\Omega^2}{4}h$이고, $h(0) = 0$, $h'(0) = -ig$이다. 따라서 $h(t) = -\frac{2ig}{\Omega}\sin\frac{\Omega t}{2}$이고 $|\mathsf{a}| = |q| = |h|$이다. $\langle B(s)e_i, e_f \rangle = ge^{-i\nu s}$이므로 $\mathsf{a}_1(t) = -igI_t(\Delta)$이다.

**(5).** $[-\frac{1}{2}, \frac{1}{2}]$에서 $1$, 그 밖에서 $0$인 함수의 푸리에 변환은 $\xi \ne 0$에서 $\frac{\sin\pi\xi}{\pi\xi}$이므로, [[fourier-transform-on-l2-of-rn|𝐋² 의 푸리에 변환]]의 (1)과 (2)의 (i)에 의해 $\int_{\mathbb{R}}\bigl(\frac{\sin\pi\xi}{\pi\xi}\bigr)^2d\xi = 1$이다. $y = 2\pi\xi/t$로 바꾸면
$$
\int_{\mathbb{R}}|I_t(y)|^2\,dy = 2\pi t
$$
이다. $|G| \le K$라 하고 $\epsilon > 0$에 대하여 $|y| \le \delta$이면 $|G(y) - G(0)| \le \epsilon$인 $\delta > 0$을 잡으면
$$
\begin{aligned}
&\Bigl|\frac{1}{t}\int_{\mathbb{R}}G|I_t|^2 - 2\pi G(0)\Bigr| \\
&\quad \le \frac{1}{t}\int_{\mathbb{R}}|G - G(0)||I_t|^2 \\
&\quad \le 2\pi\epsilon + \frac{2K}{t}\int_{|y| > \delta}\frac{4}{y^2}\,dy \\
&\quad = 2\pi\epsilon + \frac{16K}{\delta t}
\end{aligned}
$$
이다.

**(6).** $\eta(0) = \eta(1) = 0$이므로 두 번 부분적분하면
$$
\begin{aligned}
&\int_0^Te^{i\omega s}\eta(s/T)\,ds \\
&\quad = -\frac{1}{i\omega T}\int_0^Te^{i\omega s}\eta'(s/T)\,ds \\
&\quad = \frac{1}{\omega^2T}\Bigl(e^{i\omega T}\eta'(1) - \eta'(0) \\
&\qquad - \frac{1}{T}\int_0^Te^{i\omega s}\eta''(s/T)\,ds\Bigr)
\end{aligned}
$$
이다. 마지막 적분에서 $s = T\sigma$로 바꾸고 $|b_0|$을 곱한다.
:::

## 예시와 반례

:::example[상자에 갇힌 입자에 전기장을 켜기]
$(0, 1)$의 디리클레 상자에서 바닥상태 $e_i = \sqrt{2}\sin\pi x$로 있던 입자에 시각 $0$부터 퍼텐셜 $gx$를 더합니다. $g = 0.1$이라 합시다. $\frac{g}{2}$를 빼도 확률은 그대로이므로 $B_0$을 $g(x - \frac{1}{2})$을 곱하는 작용소로 잡으면 $b = 0.05$입니다.

끝 상태가 $e_f = \sqrt{2}\sin2\pi x$이면 $\omega = \frac{3\pi^2}{2} \approx 14.80$이고 $b_0 = -\frac{16g}{9\pi^2} \approx -0.0180$입니다. 일차의 확률은
$$
\begin{aligned}
\frac{4b_0^2}{\omega^2}\sin^2\frac{\omega t}{2} &\le 5.9 \times 10^{-6}
\end{aligned}
$$
입니다. 이 값에 처음 이르는 시각 $t = \frac{\pi}{\omega} \approx 0.212$에서 (1)의 오차의 한계는 $(0.0106)^3 \approx 1.2 \times 10^{-6}$입니다.

끝 상태가 $\sqrt{2}\sin3\pi x$이면 $b_0 = 0$입니다. $x - \frac{1}{2}$은 가운데에 대하여 반대칭이고 두 상태는 대칭이기 때문입니다. 일차에서는 전이하지 않습니다.
:::

:::example[공명과 어긋난 진동수]
(4)에서 $g = 0.1$이라 합시다.

| $\Delta$ | $t$ | 정확한 확률 | 일차의 확률 |
|---|---|---|---|
| $0$ | $2$ | $0.039$ | $0.040$ |
| $0$ | $15$ | $0.995$ | $2.25$ |
| $0.2$ | $10$ | $0.488$ | $0.708$ |

$\mathfrak{b}(t) = gt$이므로 첫 줄에서만 (1)의 한계 $(gt)^3 = 0.008$이 쓸모 있습니다. 진동수가 맞으면 $g > 0$이 아무리 작아도 시각 $\frac{\pi}{2g}$에 입자를 완전히 옮겨 놓고, 어긋나면 확률이 $\frac{4g^2}{4g^2 + \Delta^2}$을 넘지 못합니다.
:::

:::counterexample[천천히 켜도 나머지가 작지 않을 때]
(6)에서 $T$를 키우면 일차의 진폭은 $\frac{1}{T}$로 작아집니다. 그러나 $\mathfrak{b}(T)$는 $T$에 비례해 커지므로 (1)의 오차의 한계 $\frac{1}{2}\mathfrak{b}(T)^2$도 커집니다. 그러므로 (6)만으로는 실제의 전이 확률이 작다고 결론지을 수 없습니다. 오래 계속되는 섭동에서 그런 결론을 얻으려면 시각마다의 고유공간을 따라가는 다른 논법이 필요합니다.
:::

## 확인 질문

:::check[모든 $s$에서 $\langle B(s)e_i, e_f \rangle = 0$이면 전이 확률은 $0$인가?]
반드시 그렇지는 않습니다. (1)은 확률이 $\frac{1}{4}\mathfrak{b}(t)^4$ 이하라는 것만 말합니다. $B$가 $e_i$를 다른 상태 $e$로, $e$를 $e_f$로 옮기면 다이슨 급수의 셋째 항 $D_2$에서 전이가 나타날 수 있습니다.
:::

:::check[$E_f < E_i$일 때에도 진동수가 $\nu > 0$인 섭동으로 공명이 일어나는가?]
일어납니다. 이때 $\omega < 0$이지만 (3)의 (ii)는 $\nu = |\omega|$만 요구합니다. $\omega < 0$이면 $I_t(\omega + \nu)$가 $t$가 됩니다. 밖에서 쬐는 빛이 원자를 높은 준위로 올리는 것과 같은 크기로 낮은 준위로 내리기도 한다는 뜻입니다.
:::
