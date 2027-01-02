---
title: 고른 힘을 받는 입자
title_en: A Particle in a Uniform Field
aliases: [고른 장 속의 입자, 일정한 힘의 슈뢰딩거 방정식, 일차 퍼텐셜, 슈타르크 해밀토니언, particle in a uniform field, linear potential, constant force, Stark Hamiltonian, Airy states]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "81Q05", "33C10"]
level: grad
summary: 힘이 어디서나 같은 퍼텐셜의 슈뢰딩거 방정식을 가속하는 좌표계로 옮겨 자유 입자의 문제로 바꾸어 푼다. 해는 유니터리 군이고 평균 위치는 고전 입자처럼 떨어지며 흩어짐은 자유 입자와 같다. 한 변수의 정상상태는 에어리 함수이고, 제곱적분가능한 정상상태는 없다.
requires: [schrodinger-equation-and-probability-current, symmetries-of-the-schrodinger-equation, unitary-groups-and-their-generators, free-schrodinger-equation, uncertainty-principle-in-l2, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, change-of-variables-in-l2, rapidly-decreasing-functions-on-rn, airy-function, airy-function-asymptotics]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "문제 4.2, pp. 87–88"
    checked: original
    note: "출처는 y″ + xy = 0 의 준고전 어림을 다루면서 이 방정식이 고른 중력장과 전기장의 연구에 중요하다고 적는다. (3)의 방정식은 눈금을 바꾸고 옮기면 이것이 된다. 가속하는 좌표계로 푸는 방법과 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[10.2] 절, 식 (10.9)–(10.15), p. 52"
    checked: original
    note: "위치와 속도의 기댓값의 변화율을 구하고, 장이 상수이면 기댓값이 고전 운동방정식을 정확히 따른다고 적는다. (2)의 평균에 해당한다."
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "3절, Example 3.3 (pp.20–21)"
    checked: original
    note: "고른 전기장 속의 수소 원자를 다루며, 전기장이 0 이 아니면 원자핵의 전하가 0 인 경우를 포함해 스펙트럼이 실직선 전체이고 절대연속이라고 적는다. 전하가 0 인 경우가 n = 3 인 이 항목의 문제이고, (4)는 그때 고윳값이 없다는 것에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $F \in \mathbb{R}^n$이다. 슈뢰딩거 방정식은 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]], 유니터리 군과 생성작용소는 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]], $U_0$과 $J$는 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]], 평균과 분산과 $P_j$는 [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]], $\mathcal{S}(\mathbb{R}^n)$은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]], $\operatorname{Ai}$는 [[airy-function|에어리 함수]]의 것이다. $a \in \mathbb{R}^n$에 대하여 $\tau_a$는 $Jf$를 $Jf(\cdot - a)$로 보내는 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$의 평행이동이다.

퍼텐셜이 $V(x) = -\langle F, x \rangle$인 방정식
$$
i\partial_tu = -\frac12\operatorname{lap} u - \langle F, x \rangle u \quad (\ast)
$$
를 생각한다. $t \in \mathbb{R}$에 대하여
$$
\begin{aligned}
\theta_t(x) &= t\langle F, x \rangle - \frac{\lVert F \rVert^2t^3}{6}, \\
U_F(t) &= \mathsf{M}_{\exp(i\theta_t)}\,\tau_{Ft^2/2}\,U_0(t)
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (**해의 공식**)
   - (i) $U_F$는 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$의 유니터리 군이다.
   - (ii) $v$가 $\mathbb{R}^{n+1}$에서 $V = 0$인 슈뢰딩거 방정식의 해이면
     $$
     \begin{aligned}
     &u(x, t) \\
     &\ = e^{i\theta_t(x)}\,v\Bigl(x - \frac12Ft^2, t\Bigr)
     \end{aligned}
     $$
     는 $\mathbb{R}^{n+1}$에서 $(\ast)$의 해이고 $u(x, 0) = v(x, 0)$이다. $f \in \mathcal{S}(\mathbb{R}^n)$이고 $v$가 $f$에서 출발한 자유 슈뢰딩거 방정식의 해 $Jv(\cdot, t) = U_0(t)Jf$이면 $U_F(t)Jf = Ju(\cdot, t)$이다.
   - (iii) $w \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$이고 $\langle F, x \rangle w$가 $\mathbf{L}^2$에 있으면 $w$는 $U_F$의 생성작용소의 정의역에 들고 그 값은 $-\frac12\sum_j\mathsf{D}_j\mathsf{D}_jw - \langle F, x \rangle w$이다. 따라서 $u_0 \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$가 무엇이든 $u(t) = U_F(t)u_0$은 모든 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에서
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
     &\ = \Bigl\langle u(t), J\Bigl(-\frac12\operatorname{lap}\varphi \\
     &\qquad - \langle F, x \rangle\varphi\Bigr)\Bigr\rangle
     \end{aligned}
     $$
     를 만족한다.
2. (**평균과 분산**) $\lVert u \rVert = 1$이고 $x_ju$가 $\mathbf{L}^2$에 있으며 $\mathsf{D}_ju$가 있다고 하자. $u$의 $x_j$의 평균이 $\overline{x}_j$, $P_j$의 평균이 $\overline{p}_j$이면 $U_F(t)u$에서 $x_j$의 평균은
   $$
   \overline{x}_j + \overline{p}_jt + \frac12F_jt^2
   $$
   이고 $P_j$의 평균은 $\overline{p}_j + F_jt$이다. $x_j$의 분산과 $P_j$의 분산은 $U_0(t)u$에서의 것과 같다.
3. (**정상상태**) $n = 1$이고 $F > 0$이라 하자. $E \in \mathbb{R}$이면
   $$
   \begin{aligned}
   &\psi_E(x) \\
   &\ = \operatorname{Ai}\Bigl(-(2F)^{1/3}\Bigl(x + \frac EF\Bigr)\Bigr)
   \end{aligned}
   $$
   는 $\mathbb{R}$에서 $-\frac12\psi'' - Fx\psi = E\psi$를 만족하고, 따라서 $e^{-iEt}\psi_E(x)$는 $(\ast)$의 해이다. $\psi_E$는 $(-\infty, -E/F]$에서 양수이고 $x$가 작아질수록 $0$으로 줄며, $(-E/F, \infty)$에는 끝없이 많은 영점을 갖는다. $\int_{\mathbb{R}}|\psi_E|^2$은 유한하지 않다.
4. (**제곱적분가능한 정상상태가 없다**) $F \ne 0$이라 하자. $E \in \mathbb{R}$이고 $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$가 모든 $t$에서 $U_F(t)u = e^{-iEt}u$를 만족하면 $u = 0$이다.
:::

:::english
Let $n$ be a natural number and $F \in \mathbb{R}^n$. The Schrödinger equation, unitary groups and generators, $U_0$ and $J$, means, variances and $P_j$, $\mathcal{S}(\mathbb{R}^n)$ and $\operatorname{Ai}$ are those of their entries. For $a \in \mathbb{R}^n$, $\tau_a$ is the translation of $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ sending $Jf$ to $Jf(\cdot - a)$.

Consider the equation with potential $V(x) = -\langle F, x \rangle$,
$$
i\partial_tu = -\frac12\operatorname{lap} u - \langle F, x \rangle u . \quad (\ast)
$$
For $t \in \mathbb{R}$ put
$$
\begin{aligned}
\theta_t(x) &= t\langle F, x \rangle - \frac{\lVert F \rVert^2t^3}{6}, \\
U_F(t) &= \mathsf{M}_{\exp(i\theta_t)}\,\tau_{Ft^2/2}\,U_0(t) .
\end{aligned}
$$
The following hold.

1. (Solution formula)
   - (i) $U_F$ is a unitary group on $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$.
   - (ii) If $v$ is a solution on $\mathbb{R}^{n+1}$ of the Schrödinger equation with $V = 0$, then
     $$
     \begin{aligned}
     &u(x, t) \\
     &\ = e^{i\theta_t(x)}\,v\Bigl(x - \frac12Ft^2, t\Bigr)
     \end{aligned}
     $$
     is a solution of $(\ast)$ on $\mathbb{R}^{n+1}$ with $u(x, 0) = v(x, 0)$. If $f \in \mathcal{S}(\mathbb{R}^n)$ and $v$ is the free solution starting from $f$, $Jv(\cdot, t) = U_0(t)Jf$, then $U_F(t)Jf = Ju(\cdot, t)$.
   - (iii) If $w \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$ and $\langle F, x \rangle w$ is in $\mathbf{L}^2$, then $w$ lies in the domain of the generator of $U_F$, whose value at $w$ is $-\frac12\sum_j\mathsf{D}_j\mathsf{D}_jw - \langle F, x \rangle w$. Hence for every $u_0 \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ the function $u(t) = U_F(t)u_0$ satisfies, for all $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$,
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
     &\ = \Bigl\langle u(t), J\Bigl(-\frac12\operatorname{lap}\varphi \\
     &\qquad - \langle F, x \rangle\varphi\Bigr)\Bigr\rangle .
     \end{aligned}
     $$
2. (Means and variances) Let $\lVert u \rVert = 1$, let $x_ju$ be in $\mathbf{L}^2$ and let $\mathsf{D}_ju$ exist. If $x_j$ has mean $\overline{x}_j$ and $P_j$ has mean $\overline{p}_j$ in $u$, then in $U_F(t)u$ the mean of $x_j$ is
   $$
   \overline{x}_j + \overline{p}_jt + \frac12F_jt^2
   $$
   and the mean of $P_j$ is $\overline{p}_j + F_jt$. The variances of $x_j$ and of $P_j$ are the same as in $U_0(t)u$.
3. (Stationary states) Let $n = 1$ and $F > 0$. For $E \in \mathbb{R}$ the function
   $$
   \begin{aligned}
   &\psi_E(x) \\
   &\ = \operatorname{Ai}\Bigl(-(2F)^{1/3}\Bigl(x + \frac EF\Bigr)\Bigr)
   \end{aligned}
   $$
   satisfies $-\frac12\psi'' - Fx\psi = E\psi$ on $\mathbb{R}$, so $e^{-iEt}\psi_E(x)$ is a solution of $(\ast)$. On $(-\infty, -E/F]$ the function $\psi_E$ is positive and decreases to $0$ as $x$ decreases, and on $(-E/F, \infty)$ it has infinitely many zeros. The integral $\int_{\mathbb{R}}|\psi_E|^2$ is not finite.
4. (No square-integrable stationary states) Let $F \ne 0$. If $E \in \mathbb{R}$ and $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ satisfies $U_F(t)u = e^{-iEt}u$ for all $t$, then $u = 0$.
:::

## 직관

푸는 방법은 좌표계를 바꾸는 것입니다. 가속도 $F$로 떨어지는 좌표계에서는 힘이 보이지 않으므로 자유 입자의 해 $v$를 쓰고, 다시 바깥 좌표계로 돌아옵니다. 자리를 $\frac12Ft^2$만큼 밀고, 늘어난 운동량 $Ft$만큼 위상 $e^{it\langle F, x \rangle}$를 곱하고, 늘어난 에너지의 몫을 $x$에 상관없는 위상으로 뺍니다.

이 방법은 퍼텐셜이 자리에 대하여 일차식일 때 씁니다. 힘 $F$가 시각에 따라 변해도 [[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]의 (6)에서 $q'' = F(t)$를 풀면 되므로 그대로 통합니다. 막히는 것은 힘이 자리에 따라 다를 때입니다. 그때는 어느 좌표계로 옮겨도 모든 곳의 힘을 한꺼번에 없앨 수 없습니다.

(3)의 에어리 함수는 에너지가 $E$인 고전 입자의 움직임을 닮았습니다. $x > -E/F$는 운동에너지 $E + Fx$가 양수인 곳이고 함수가 진동합니다. $x < -E/F$는 고전 입자가 갈 수 없는 곳이고 함수가 빠르게 작아집니다. 퍼텐셜은 아래로 유계가 아니지만 확률은 보존됩니다. 입자가 아래로 끝없이 가속되어도 유한한 시간에 무한히 먼 곳으로 달아나지는 않기 때문입니다.

## 증명

:::idea
위상을 곱하는 것과 평행이동과 $U_0$은 순서를 바꿀 때마다 위상 하나가 생긴다. 그 위상들을 모으면 군의 성질이 나온다. (4)는 상태를 밀면 에너지가 달라지고, 에너지가 다른 정상상태는 직교한다는 것을 아주 조금 민 상태에 쓴다.
:::

:::hint
(4)에서 $\langle \tau_au, u \rangle$는 $a$가 $0$으로 갈 때 어디로 가는가? $\langle F, a \rangle \ne 0$이면 이 수는 얼마인가?
:::

:::proof
$b \in \mathbb{R}^n$에 대하여 $E_b = \mathsf{M}_{\exp(i\langle b, x \rangle)}$로 쓴다. $E_b$, $\tau_a$, $U_0(t)$는 전사인 유니터리 사상이고
$$
\begin{aligned}
\tau_aE_b &= e^{-i\langle b, a \rangle}E_b\tau_a, \\
\tau_aU_0(t) &= U_0(t)\tau_a, \\
U_0(t)E_b &= e^{-i\lVert b \rVert^2t/2} \\
&\quad \cdot E_b\,\tau_{tb}\,U_0(t)
\end{aligned} \quad (\ast\ast)
$$
이다. 첫째는 함수에서 분명하다. 둘째는 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (4)에 의해 $\tau_a$가 변환 쪽에서 함수를 곱하는 것이기 때문이다. 셋째는 [[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]의 (2)이지만 모든 원소에서 쓰기 위해 변환 쪽에서 확인하자. 같은 (4)에 의해 $E_b$는 변환 쪽에서 $\frac{b}{2\pi}$만큼 미는 것이므로, $U_0(t)E_b$는 변환 쪽에서 $E_b$를 먼저 적용하고 $e^{-2\pi^2it\lVert \xi \rVert^2}$을 곱한 것이고, 이것은 $e^{-2\pi^2it\lVert \xi + b/(2\pi) \rVert^2}$을 먼저 곱하고 미는 것과 같다.
$$
\begin{aligned}
&2\pi^2t\,\Bigl\lVert \xi + \frac{b}{2\pi} \Bigr\rVert^2 \\
&\ = 2\pi^2t\lVert \xi \rVert^2 + 2\pi\langle tb, \xi \rangle + \frac{t\lVert b \rVert^2}{2}
\end{aligned}
$$
이므로 $U_0(t)E_b = E_b\,e^{-it\lVert b \rVert^2/2}\,\tau_{tb}\,U_0(t)$이다.

**1의 (i)의 증명.** $c(t) = e^{-i\lVert F \rVert^2t^3/6}$으로 쓰면 $U_F(t) = c(t)E_{tF}\tau_{Ft^2/2}U_0(t)$이다. $(\ast\ast)$를 차례로 쓰면 $U_F(t)U_F(s)$는
$$
\begin{aligned}
&c(t)c(s)\,E_{tF}\tau_{Ft^2/2}U_0(t) \\
&\qquad \cdot E_{sF}\tau_{Fs^2/2}U_0(s) \\
&\ = c(t)c(s)\,e^{-i\lVert F \rVert^2s^2t/2} \\
&\qquad \cdot e^{-i\lVert F \rVert^2st^2/2} \\
&\quad \cdot E_{(t+s)F}\,\tau_{F(t^2/2 + st + s^2/2)} \\
&\quad \cdot U_0(t + s)
\end{aligned}
$$
이고, 위상을 모으면 지수는 $-\frac{i}{6}\lVert F \rVert^2(t^3 + 3st^2 + 3s^2t + s^3)$이므로 $c(t + s)$이다. 따라서 $U_F(t)U_F(s) = U_F(t + s)$이고 $U_F(0)$은 항등함수이다. $t$에 대한 연속성은 $w$를 고정할 때 $U_0(t)w$, 평행이동, $\mathsf{M}_{\exp(i\theta_t)}$이 저마다 연속이고([[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (4), [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (5)) 모두 노름을 지키는 데서 나온다.

**1의 (ii)의 증명.** [[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]의 (6)에서 $V = 0$, $q(t) = \frac12Ft^2$으로 두고 그 항목의 $\theta$를 $\frac16\lVert F \rVert^2t^3$으로 둔다. $\theta' = \frac12\lVert q' \rVert^2$이고 $q'' = F$이다. 둘째 문장은 $U_F$의 정의이다.

**1의 (iii)의 증명.** $h \ne 0$이 $0$으로 간다고 하자. $G_h = \mathsf{M}_{\exp(i\theta_h)}$, $\tau = \tau_{Fh^2/2}$로 쓰면
$$
\begin{aligned}
&\frac{U_F(h)w - w}{h} = G_h\tau\,\frac{U_0(h)w - w}{h} \\
&\quad + G_h\frac{\tau w - w}{h} + \frac{G_hw - w}{h}
\end{aligned}
$$
이다. 첫 항은 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (1)에 의해 $-iA_0w$로 간다. 둘째 항을 보자. 변환 쪽에서 $|e^{-2\pi i\langle a, \xi \rangle} - 1| \le 2\pi\lVert a \rVert\,\lVert \xi \rVert$이므로 $\lVert \tau_aw - w \rVert \le \lVert a \rVert\,\lVert \mathsf{D}w \rVert$이고, $a = Fh^2/2$이면 $h$로 나눈 것이 $0$으로 간다. 셋째 항에서는
$$
\begin{aligned}
&\Bigl|\frac{e^{i\theta_h(x)} - 1}{h}\Bigr| \le |\langle F, x \rangle| + \frac{\lVert F \rVert^2h^2}{6}
\end{aligned}
$$
이고 유계집합에서 고르게 $i\langle F, x \rangle$로 수렴하므로, [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (5)에 의해 $i\langle F, x \rangle w$로 간다. $i$를 곱하면 생성작용소의 값은 $A_0w - \langle F, x \rangle w$이다. $w = J\varphi$는 가정을 만족하므로 마지막 말은 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (4)의 뒷부분을 $f = 0$으로 쓴 것이다.

**2의 증명.** $y = U_0(t)u$라 하자. [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]의 (3)에 의해 $y$에서 $x_j$의 평균은 $\overline{x}_j + \overline{p}_jt$이다. $x_j$를 곱하는 것은 $\mathsf{M}_{\exp(i\theta_t)}$와 순서를 바꿀 수 있고 $x_j\tau_ay = \tau_a(x_jy + a_jy)$이므로, $a = \frac12Ft^2$일 때
$$
\begin{aligned}
&x_jU_F(t)u \\
&\ = \mathsf{M}_{\exp(i\theta_t)}\tau_a\Bigl(x_jy + \frac12F_jt^2y\Bigr)
\end{aligned}
$$
이다. 유니터리 사상은 내적과 노름을 지키므로 평균은 $\frac12F_jt^2$만큼 늘고 분산은 그대로이다. 또 $\mathsf{D}_j$는 $\tau_a$와 순서를 바꿀 수 있고, $\mathsf{D}_j\mathsf{M}_{\exp(i\theta_t)}z = \mathsf{M}_{\exp(i\theta_t)}(\mathsf{D}_jz + itF_jz)$이므로([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (7)의 (iv)) $P_jU_F(t)u = \mathsf{M}_{\exp(i\theta_t)}\tau_a(P_jy + tF_jy)$이다. $P_j$의 평균은 $tF_j$만큼 늘고 분산은 그대로이다.

**3의 증명.** $\kappa = (2F)^{1/3}$, $y = -\kappa(x + E/F)$라 하자. [[airy-function|에어리 함수]]의 (1)에 의해 $\psi_E'' = \kappa^2y\operatorname{Ai}(y) = -\kappa^3(x + E/F)\psi_E = -2(Fx + E)\psi_E$이므로 방정식이 성립한다. $x \le -E/F$이면 $y \ge 0$이고 $x$가 작아지면 $y$가 커지므로, [[airy-function-asymptotics|에어리 함수의 점근 전개]]의 (3)과 (1)에서 부호와 감소가 나온다. 영점에 대한 말은 그 항목의 (4)의 (i)과 (ii)이다.

적분을 보자. 그 항목의 (2)에 의해 $y \ge 2$이면 $\operatorname{Ai}(-y)^2 \ge \frac{1}{\pi\sqrt y}\bigl(\frac12\sin^2(\zeta + \frac\pi4) - C^2y^{-3}\bigr)$이고 $\zeta = \frac23y^{3/2}$이다. 여기서 $\alpha^2 \ge \frac12\beta^2 - (\alpha - \beta)^2$을 썼다. $\sin^2(\zeta + \frac\pi4) = \frac12(1 + \sin 2\zeta)$이고, $\frac{d}{dy}\cos 2\zeta = -2\sqrt y\sin 2\zeta$이므로 부분적분하면
$$
\begin{aligned}
&\int_2^Y\frac{\sin 2\zeta}{\sqrt y}\,dy \\
&\ = -\Bigl[\frac{\cos 2\zeta}{2y}\Bigr]_2^Y - \int_2^Y\frac{\cos 2\zeta}{2y^2}\,dy
\end{aligned}
$$
는 $Y$에 대하여 유계이다. $\int_2^Yy^{-1/2}dy$는 끝없이 커지고 $y^{-7/2}$의 적분은 유계이므로 $\int_2^Y\operatorname{Ai}(-y)^2dy$는 끝없이 커진다.

**4의 증명.** $a \in \mathbb{R}^n$이면 $(\ast\ast)$에서 $U_F(t)\tau_a = e^{it\langle F, a \rangle}\tau_aU_F(t)$이다. 따라서
$$
U_F(t)\tau_au = e^{-i(E - \langle F, a \rangle)t}\,\tau_au
$$
가 모든 $t$에서 성립한다. $a = sF$이고 $s \ne 0$이면 $\langle F, a \rangle = s\lVert F \rVert^2 \ne 0$이므로 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (2)의 (iii)에 의해 $\langle \tau_{sF}u, u \rangle = 0$이다. $s$가 $0$으로 가면 $\tau_{sF}u$는 $u$로 수렴하므로([[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (4)) $\lVert u \rVert^2 = 0$이다.
:::

## 예시와 반례

:::example[떨어지는 가우스 함수]
$n = 1$이고 $f(x) = (\pi s^2)^{-1/4}e^{-x^2/(2s^2)}$에서 출발합시다. 자유 입자의 분산은 [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]의 (3)에서 $\frac{s^2}{2} + \frac{t^2}{2s^2}$입니다. $\mathsf{V}_x = \frac{s^2}{2}$, $\mathsf{V}_p = \frac{1}{2s^2}$, $\mathsf{C} = 0$이기 때문입니다. (2)에 의해 고른 힘 $F$가 있으면 평균이 $\frac12Ft^2$으로 움직이고 분산은 이것과 같습니다.

$F = 1$, $s = 1$이면 시각 $4$에 평균은 $8$이고 표준편차는 $\sqrt{8.5} \approx 2.92$입니다. 낙하 거리는 시간의 제곱에 비례하고 흩어짐은 시간에 거의 비례하므로, 오래 지날수록 고전 입자의 낙하에 견준 상대적인 흩어짐은 작아집니다.
:::

:::example[바닥 위에서 튀는 중성자]
아래에 벽이 있어 $x > 0$에서만 움직이고 힘이 아래로 $g > 0$인 경우를 봅시다. 정상상태는 $-\frac12\psi'' + gx\psi = E\psi$, $\psi(0) = 0$을 만족해야 합니다. $-\alpha$가 $\operatorname{Ai}$의 영점이면
$$
\begin{gathered}
\psi(x) = \operatorname{Ai}\bigl((2g)^{1/3}x - \alpha\bigr), \\
E = \alpha\Bigl(\frac{g^2}{2}\Bigr)^{1/3}
\end{gathered}
$$
이 그런 함수이고, $x$가 커지면 빠르게 작아지므로 제곱적분가능합니다. 가장 큰 영점은 $-\alpha \approx -2.338$입니다.

[[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]의 (1)로 물리 상수를 되돌리면 중성자($m = 1.675 \times 10^{-27}$ kg)가 중력을 받을 때 높이의 척도는 $(\hbar^2/(2m^2g))^{1/3} \approx 5.87 \times 10^{-6}$ m이고, 가장 낮은 상태의 에너지로 고전 입자가 오를 수 있는 높이는 그 $2.338$배인 약 $13.7$ μm입니다. 에너지는 약 $1.4 \times 10^{-12}$ eV입니다.
:::

:::counterexample[벽이 있으면 정상상태가 있다]
바로 위의 예에는 제곱적분가능한 정상상태가 있습니다. (4)의 증명은 상태를 아무 방향으로나 밀 수 있다는 것을 썼는데, 벽이 있으면 밀어 놓은 함수가 경계조건을 만족하지 않습니다. (4)는 공간 전체에서 힘이 고를 때의 말입니다.
:::

:::counterexample[정상상태의 식만 보고 상태라고 할 수 없다]
$\psi_E$는 미분방정식의 해이지만 제곱적분가능하지 않으므로 그 자체로 한 입자의 상태가 아닙니다. 점근 전개에서 $x$가 크면 $|\psi_E|^2$의 평균은 $x^{-1/2}$에 비례해 줄어듭니다. 속도가 $\sqrt{2(E + Fx)}$인 고전 입자가 그 자리에 머무는 시간에 비례하는 양입니다. 줄어들기는 하지만 적분이 유한할 만큼 빠르지 않습니다.
:::

## 확인 질문

:::check[$F$를 켜면 입자가 운동에너지를 얻는데 (1)의 (i)에서 노름이 보존되는 것은 모순이 아닌가?]
모순이 아닙니다. 노름은 전체 확률이고 에너지가 아닙니다. $P_j$의 평균이 $F_jt$만큼 늘어 운동에너지는 늘지만, 퍼텐셜에너지 $-\langle F, x \rangle$의 평균이 그만큼 줄어듭니다.
:::

:::check[에너지가 $E$인 $\psi_E$와 에너지가 $E + c$인 $\psi_{E + c}$의 그래프는 어떤 관계인가?]
$\psi_{E + c}(x) = \psi_E(x + c/F)$이므로 왼쪽으로 $c/F$만큼 민 것입니다. 고른 힘에서는 어디서나 사정이 같아서, 에너지를 바꾸는 것과 자리를 옮기는 것이 같은 일입니다. 그래서 모든 실수 $E$에 해가 있습니다.
:::
