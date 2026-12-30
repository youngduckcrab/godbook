---
title: 잠자는 팽이
title_en: The Sleeping Top
aliases: [잠자는 팽이의 안정, 선 팽이, 빠른 팽이, 매달린 팽이, sleeping top, fast top, gyroscopic stabilization]
kind: theorem
field: mechanics
msc: ["70E50", "70E05", "34D20"]
level: undergrad
summary: 축을 수직으로 세우고 도는 팽이는 충분히 빠르면 안정이고 느리면 불안정이다. 경계가 되는 빠르기를 정하고, 안정은 보존량으로 만든 랴푸노프 함수로, 불안정은 축이 정해진 각도만큼 넘어지는 실제 운동을 찾아 증명한다. 거꾸로 매달린 팽이도 다룬다.
requires: [standard-inner-product, norm-in-inner-product-space, standard-basis, heavy-symmetric-top, equilibrium-and-stability, angular-velocity, derivative-along-solutions, lyapunov-stability-theorem, positively-oriented-orthonormal-basis, intermediate-value-theorem, extreme-value-theorem, mean-value-theorem]
proof: full
sources:
  - ref: rosu-classical-mechanics
    loc: "3장 The Rigid Body, 고정점이 있는 대칭 팽이의 보존량과 유효 퍼텐셜, 식 (84)–(90), pp.50–51"
    checked: original
    note: "출처의 이 대목은 보존량과 기울기의 방정식까지 적고 안정성은 논하지 않는다. (2)의 랴푸노프 함수는 출처의 보존량 (84), (85)와 에너지에 해당하는 양을 섞어 만든 것이고, (3)은 기울기의 방정식 (90)에 해당하는 식을 써서 넘어지는 운동을 찾은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 두 주관성모멘트가 같은 경우와 질점이 하나인 경우에 거짓이던 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$I_1$, $I_3$은 양수이고 $\mathsf{I} = \operatorname{diag}(I_1, I_1, I_3)$이며 $\kappa$, $a_0$은 실수이다. $\mathbb{R}^3$, $\mathbb{R}^6$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 주고, $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]]이다. 팽이의 방정식
$$
\begin{aligned}
M' &= M \times \mathsf{I}^{-1}M + \kappa\,\Gamma \times e_3, \\
\Gamma' &= \Gamma \times \mathsf{I}^{-1}M
\end{aligned}
$$
과 팽이의 운동 $R$, $M = \mathsf{I}\,\Omega$, $\Gamma = R^Te_3$, $\mathbb{R}^6$의 점 $M \frown \Gamma$는 [[heavy-symmetric-top|무거운 대칭 팽이]]의 것이다. 이 항목의 (3)과 (4)에서는 관성행렬이 $\mathsf{I}$이고 $mgl = \kappa$인 무거운 대칭 팽이가 주어져 있다고 한다. 안정과 불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이고, $\mathbb{R}^6$ 위의 팽이의 방정식의 평형점에 대하여 말한다. 다음이 성립한다.

1. (평형점) $p = a_0e_3 \frown e_3$은 팽이의 방정식의 평형점이다. $R(t) = \operatorname{Rot}(e_3, \frac{a_0}{I_3}t)$는 $M \frown \Gamma$가 상수 $p$인 운동이다. 이 운동을 **잠자는 팽이**(sleeping top)라 한다.
2. (안정) $a_0^2 > 4I_1\kappa$이면 $p$는 안정이다. 특히 $\kappa < 0$이면 모든 $a_0$에서 안정이다.
3. (불안정) $a_0^2 < 4I_1\kappa$이면 $p$는 불안정이다. 더 자세히, 이때 $\kappa > 0$이고
   $$
   u_* = \frac{a_0^2}{2I_1\kappa} - 1
   $$
   이라 하면 $-1 \le u_* < 1$이다. $u_* < r < 1$인 모든 실수 $r$과 모든 양수 $\delta$에 대하여, $\lVert M(0) - a_0e_3 \rVert < \delta$이고 $\lVert \Gamma(0) - e_3 \rVert < \delta$인 팽이의 운동 $R : \mathbb{R} \to M_{3 \times 3}$과 양수 $t$가 있어 $\langle R(t)e_3, e_3 \rangle = r$이다.
4. (축의 방향) $a_0^2 > 4I_1\kappa$라 하자. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\lVert \Omega(0) - \frac{a_0}{I_3}e_3 \rVert < \delta$이고 $\lVert R(0)e_3 - e_3 \rVert < \delta$인 팽이의 모든 운동 $R : \mathbb{R} \to M_{3 \times 3}$과 모든 $t \ge 0$에서 $\lVert R(t)e_3 - e_3 \rVert < \varepsilon$이다.
5. (거꾸로 선 자세) $p^- = a_0e_3 \frown (-e_3)$도 팽이의 방정식의 평형점이다. $a_0^2 > -4I_1\kappa$이면 $p^-$는 안정이고, $a_0^2 < -4I_1\kappa$이면 불안정이다. 특히 $\kappa > 0$이면 $p^-$는 모든 $a_0$에서 안정이다.
:::

:::english
Let $I_1, I_3 > 0$, $\mathsf{I} = \operatorname{diag}(I_1, I_1, I_3)$, and let $\kappa, a_0$ be real. Consider the equations of the top $M' = M \times \mathsf{I}^{-1}M + \kappa\,\Gamma \times e_3$, $\Gamma' = \Gamma \times \mathsf{I}^{-1}M$ on $\mathbb{R}^6$, with points written $M \frown \Gamma$; for a motion $R$ of the top, $M = \mathsf{I}\,\Omega$ and $\Gamma = R^Te_3$. In (3) and (4) a heavy symmetric top with inertia matrix $\mathsf{I}$ and $mgl = \kappa$ is given. Stability refers to equilibrium points of the equations of the top on $\mathbb{R}^6$. (1) $p = a_0e_3 \frown e_3$ is an equilibrium point. The motion $R(t) = \operatorname{Rot}(e_3, \frac{a_0}{I_3}t)$, for which $M \frown \Gamma$ is the constant $p$, is called a **sleeping top**. (2) If $a_0^2 > 4I_1\kappa$, then $p$ is stable. In particular it is stable for every $a_0$ if $\kappa < 0$. (3) If $a_0^2 < 4I_1\kappa$, then $p$ is unstable. More precisely, then $\kappa > 0$, and $u_* = \frac{a_0^2}{2I_1\kappa} - 1$ satisfies $-1 \le u_* < 1$. For every real $r$ with $u_* < r < 1$ and every $\delta > 0$ there are a motion $R : \mathbb{R} \to M_{3 \times 3}$ of the top with $\lVert M(0) - a_0e_3\rVert < \delta$ and $\lVert \Gamma(0) - e_3\rVert < \delta$ and a positive $t$ with $\langle R(t)e_3, e_3\rangle = r$. (4) Let $a_0^2 > 4I_1\kappa$. For every $\varepsilon > 0$ there is $\delta > 0$ such that $\lVert R(t)e_3 - e_3\rVert < \varepsilon$ for every motion $R : \mathbb{R} \to M_{3 \times 3}$ of the top with $\lVert \Omega(0) - \frac{a_0}{I_3}e_3\rVert < \delta$ and $\lVert R(0)e_3 - e_3\rVert < \delta$ and every $t \ge 0$. (5) $p^- = a_0e_3 \frown (-e_3)$ is also an equilibrium point of the equations of the top. It is stable if $a_0^2 > -4I_1\kappa$ and unstable if $a_0^2 < -4I_1\kappa$. In particular, if $\kappa > 0$, then $p^-$ is stable for every $a_0$.
:::

## 직관

잘 돌린 팽이는 축을 똑바로 세운 채 멈춘 듯이 돕니다. 이것을 팽이가 잠잔다고 합니다. 돌지 않는 팽이를 똑바로 세우면 조금만 건드려도 넘어집니다. 그 사이 어딘가에 경계가 있고, (2)와 (3)은 그 경계가 $a_0^2 = 4I_1\kappa$라고 말합니다. $\kappa = mgl$이 클수록, 곧 무겁고 질량중심이 높을수록 더 빨리 돌아야 합니다.

경계가 이렇게 나오는 까닭은 기울기의 방정식에서 보입니다. 잠자는 팽이와 에너지, $a$, $b$가 모두 같은 운동에서 기울기의 코사인 $u$는
$$
\begin{aligned}
&I_1^2(u')^2 = (1 - u)^2 \\
&\quad \cdot \bigl(2I_1\kappa(1 + u) - a_0^2\bigr)
\end{aligned}
$$
을 만족합니다. $u$가 $1$에 가까울 때 괄호 안은 $4I_1\kappa - a_0^2$에 가깝습니다. 이것이 음수이면 축은 수직에서 벗어날 수 없습니다. 양수이면 벗어날 길이 열려 있고, 축은 $u_*$ 쪽으로 넘어집니다.

이 관찰만으로는 (2)가 증명되지 않습니다. 팽이를 건드리면 에너지와 $a$, $b$도 조금씩 바뀌기 때문입니다. 그래서 (2)는 처음 값이 $p$에 가까운 모든 해를 한꺼번에 가두는 함수를 만들어 증명합니다.

## 증명

:::idea
보존량 $E$, $M_3$, $b$, $\lVert \Gamma \rVert^2$을 섞어 $p$에서 가장 작은 함수를 만든다. $\lambda = a_0/(2I_1)$로 $b$를 섞으면 $M$과 $\Gamma$의 앞의 두 성분에 대한 이차식이 완전제곱과 나머지로 나뉘고, 나머지의 계수가 양수인 조건이 $a_0^2 > 4I_1\kappa$이다.
:::

:::hint
불안정은 $E$, $a$, $b$가 $p$에서의 값과 같으면서 $u' < 0$인 처음 값을 찾으면 된다.
:::

:::hint
$(M, \Gamma)$를 $(M, -\Gamma)$로 바꾸면 $\kappa$가 $-\kappa$인 방정식이 된다.
:::

:::proof
"팽이 (n)"은 [[heavy-symmetric-top|무거운 대칭 팽이]]의 번호이다. 팽이 (2)의 제일적분 $E$, $M_3$, $b = \langle M, \Gamma \rangle$, $n = \lVert \Gamma \rVert^2$을 쓴다.

**(1)** $M = a_0e_3$이면 $\mathsf{I}^{-1}M = \frac{a_0}{I_3}e_3$이고, $e_3 \times e_3 = 0$이므로 $p$에서 방정식의 오른쪽은 $0$이다. $R(t) = \operatorname{Rot}(e_3, \frac{a_0}{I_3}t)$이면 [[angular-velocity|각속도]]의 (5)의 (i)에 의해 $\Omega = \frac{a_0}{I_3}e_3$이고 $M = a_0e_3$, $\Gamma = R^Te_3 = e_3$이다. $M' = 0 = M \times \Omega + \kappa\,\Gamma \times e_3$이므로 팽이 (1)에 의해 $R$는 팽이의 운동이다.

**(2)** $\lambda = a_0/(2I_1)$이라 하고, $\mathbb{R}^6$의 점 $x = M \frown \Gamma$에서 $\eta = \lambda M_3 - \kappa$라 하자.
$$
\begin{aligned}
V(x) &= \frac{M_1^2 + M_2^2}{2I_1} \\
&\quad - \lambda(M_1\Gamma_1 + M_2\Gamma_2) \\
&\quad + \frac{\eta}{2}\bigl(\Gamma_1^2 + \Gamma_2^2 + (\Gamma_3 - 1)^2\bigr) \\
&\quad + (M_3 - a_0)^2
\end{aligned}
$$
이라 하자.

$V$는 제일적분이다. $M_1\Gamma_1 + M_2\Gamma_2 = b - M_3\Gamma_3$이고 $\Gamma_1^2 + \Gamma_2^2 + (\Gamma_3 - 1)^2 = n - 2\Gamma_3 + 1$이며
$$
\frac{M_1^2 + M_2^2}{2I_1} = E - \frac{M_3^2}{2I_3} - \kappa\Gamma_3
$$
이므로, 앞의 세 항의 합에서 $\Gamma_3$의 계수는 $-\kappa + \lambda M_3 - \eta = 0$이다. 따라서
$$
\begin{aligned}
V &= E - \frac{M_3^2}{2I_3} - \lambda b \\
&\quad + \tfrac{1}{2}(\lambda M_3 - \kappa)(n + 1) \\
&\quad + (M_3 - a_0)^2
\end{aligned}
$$
이다. 이것은 제일적분 넷의 다항식이므로 해를 따라 상수이고, [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 제일적분이다.

$V$는 $p$ 가까이에서 양수이다. 제곱을 완성하면
$$
\begin{aligned}
V(x) &= \frac{1}{2I_1}\sum_{j=1}^{2}(M_j - \lambda I_1\Gamma_j)^2 \\
&\quad + \tfrac{1}{2}(\eta - \lambda^2I_1)(\Gamma_1^2 + \Gamma_2^2) \\
&\quad + \tfrac{1}{2}\eta(\Gamma_3 - 1)^2 \\
&\quad + (M_3 - a_0)^2
\end{aligned}
$$
이다. $M_3 = a_0$일 때 $\eta - \lambda^2I_1 = \frac{a_0^2}{2I_1} - \kappa - \frac{a_0^2}{4I_1} = \frac{a_0^2 - 4I_1\kappa}{4I_1} > 0$이다. $O = \{x \in \mathbb{R}^6 : \lambda M_3 - \kappa > \lambda^2I_1\}$은 $p$를 품는 열린집합이고, $O$에서 $\eta > \lambda^2I_1 \ge 0$이므로 $V \ge 0$이다. $x \in O$이고 $V(x) = 0$이면 모든 항이 $0$이므로 $M_3 = a_0$, $\Gamma_1 = \Gamma_2 = 0$, $\Gamma_3 = 1$, $M_1 = M_2 = 0$이고 $x = p$이다. $V(p) = 0$이다. 그러므로 $V$는 $O$에서 $p$의 랴푸노프 함수이고 [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (1)에 의해 $p$는 안정이다. $\kappa < 0$이면 $a_0^2 \ge 0 > 4I_1\kappa$이다.

**(3)** $0 \le a_0^2 < 4I_1\kappa$이므로 $\kappa > 0$이고 $-1 \le u_* < 1$이다.
$$
\begin{aligned}
f(z) &= (1 - z)^2\bigl(2I_1\kappa(1 + z) - a_0^2\bigr) \\
&= 2I_1\kappa(1 - z)^2(z - u_*)
\end{aligned}
$$
라 하면 $u_* < z < 1$에서 $f(z) > 0$이다. $u_* < r < 1$이고 $\delta > 0$이라 하자. $r < z_0 < 1$이고 $2I_1\kappa(1 - z_0) < \delta^2$, $2(1 - z_0) < \delta^2$인 $z_0$을 잡고 $\rho = \sqrt{1 - z_0^2}$이라 하자. $R_0^Te_3 = (\rho, 0, z_0)$인 $R_0 \in \operatorname{SO}(3)$이 있으므로([[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (3), (7)) 팽이 (2)에 의해 $\Gamma(0) = (\rho, 0, z_0)$이고
$$
\begin{aligned}
M(0) = \Bigl(&\frac{a_0(1 - z_0)}{\rho}, \\
&-\frac{\sqrt{f(z_0)}}{\rho},\ a_0\Bigr)
\end{aligned}
$$
인 팽이의 운동 $R : \mathbb{R} \to M_{3 \times 3}$이 있다. $\rho^2 = (1 - z_0)(1 + z_0)$이므로
$$
\begin{aligned}
&\lVert M(0) - a_0e_3 \rVert^2 \\
&= \frac{a_0^2(1 - z_0)^2 + f(z_0)}{\rho^2} \\
&= 2I_1\kappa(1 - z_0) < \delta^2
\end{aligned}
$$
이고 $\lVert \Gamma(0) - e_3 \rVert^2 = 2 - 2z_0 < \delta^2$이다.

이 운동에서 팽이 (3)의 상수는 $a = a_0$, $b = a_0(1 - z_0) + a_0z_0 = a_0$이고, $\beta = M_1(0)^2 + M_2(0)^2 + 2I_1\kappa z_0 = 2I_1\kappa$이다. 따라서 팽이 (3)의 다항식은 $(1 - z^2) \cdot 2I_1\kappa(1 - z) - a_0^2(1 - z)^2$, 곧 위의 $f$이고, $u = \Gamma_3 = \langle Re_3, e_3 \rangle$은 $I_1^2(u')^2 = f(u)$를 만족한다. 또 $I_1u'(0) = (\Gamma_1M_2 - \Gamma_2M_1)(0) = -\sqrt{f(z_0)} < 0$이다.

모든 $t > 0$에서 $u(t) \ne r$이라 가정하자. $u(0) = z_0 > r$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 모든 $t \ge 0$에서 $u(t) > r$이다. $t \ge 0$에서 언제나 $u'(t) < 0$임을 보인다. 아니라면 $u'(t) = 0$인 $t > 0$이 있고, $u'$이 연속이므로 그 가운데 가장 작은 것 $t_1$이 있다. $[0, t_1)$에서 $u' < 0$이므로 $r < u(t_1) \le z_0$이고 $f(u(t_1)) > 0$인데, $I_1^2u'(t_1)^2 = 0$이므로 모순이다. 그러므로 모든 $t \ge 0$에서 $r < u(t) \le z_0$이다. $[r, z_0]$에서 $f$의 최솟값을 $\mu$라 하면 $\mu > 0$이고([[extreme-value-theorem|최대·최소 정리]]) $u'(t) \le -\sqrt{\mu}/I_1$이다. [[mean-value-theorem|평균값 정리]]에 의해 $u(t) \le z_0 - \sqrt{\mu}\,t/I_1$이고, $t$가 크면 오른쪽이 $r$보다 작아져 모순이다. 따라서 $u(t) = r$인 $t > 0$이 있다.

이때 $\lVert \Gamma(t) - e_3 \rVert \ge 1 - r$이므로 $M(t) \frown \Gamma(t)$와 $p$의 거리는 $1 - r$ 이상이다. $r$을 하나 정해 두면 $\delta$를 아무리 작게 잡아도 이런 운동이 있으므로 $p$는 불안정이다. 여기까지에서 무거운 대칭 팽이가 있다는 것은 $R$를 말하는 데에만 썼다. 물체가 주어지지 않은 때에는 $M(0) \frown \Gamma(0)$에서 출발한 팽이의 방정식의 해를 쓴다. 팽이 (3)의 식은 팽이의 방정식과 $\lVert \Gamma \rVert = 1$만으로 증명되었으므로 같은 논증이 성립한다.

**(4)** $\lVert R(t)e_3 - e_3 \rVert^2 = 2 - 2\langle R(t)e_3, e_3 \rangle$이고 $\langle R(t)e_3, e_3 \rangle = \langle e_3, \Gamma(t) \rangle$이므로 $\lVert R(t)e_3 - e_3 \rVert = \lVert \Gamma(t) - e_3 \rVert$이다. (2)에 의해, $M(0) \frown \Gamma(0)$과 $p$의 거리가 $\delta'$보다 작으면 모든 $t \ge 0$에서 $\lVert \Gamma(t) - e_3 \rVert < \varepsilon$인 양수 $\delta'$이 있다. $\lVert M(0) - a_0e_3 \rVert \le \max(I_1, I_3)\lVert \Omega(0) - \frac{a_0}{I_3}e_3 \rVert$이므로 $\delta = \delta'/\bigl(2 + 2\max(I_1, I_3)\bigr)$로 두면 된다.

**(5)** $\kappa$ 자리에 $-\kappa$를 넣은 팽이의 방정식을 (나)라 하자. $M \frown \Gamma$가 팽이의 방정식의 해이면 $\kappa\,\Gamma \times e_3 = (-\kappa)(-\Gamma) \times e_3$이고 둘째 식은 $\Gamma$에 대하여 선형이므로 $M \frown (-\Gamma)$는 (나)의 해이다. 거꾸로도 그렇다. $M \frown \Gamma$를 $M \frown (-\Gamma)$로 보내는 사상은 거리를 보존하고 $p^-$를 $p$로 보내므로, $p^-$가 팽이의 방정식의 평형점으로서 안정인 것은 정확히 $p$가 (나)의 평형점으로서 안정일 때이다. (나)에 (1), (2), (3)을 쓰면 결론을 얻는다. $\kappa > 0$이면 $a_0^2 \ge 0 > -4I_1\kappa$이다.
:::

## 예시와 반례

:::example[필요한 빠르기]
잠자는 팽이의 각속도를 $\omega = a_0/I_3$이라 하면 안정의 조건은 $\omega^2 > 4I_1\kappa/I_3^2$입니다. $I_1 = 2$, $I_3 = 1$, $\kappa = 1$이면 $\omega^2 > 8$이고, $I_1 = 1$, $I_3 = 2$, $\kappa = 1$이면 $\omega^2 > 1$입니다. 납작한 팽이가 길쭉한 팽이보다 느린 빠르기에서도 서 있습니다.
:::

:::example[돌지 않는 팽이]
$a_0 = 0$이고 $\kappa > 0$이면 $u_* = -1$입니다. (3)에 의해 $-1 < r < 1$인 어떤 $r$을 잡아도, 똑바로 세운 자세에 아무리 가까운 처음 상태에서 출발해 $u = r$까지 넘어지는 운동이 있습니다. (5)에 의해 바로 아래로 매달린 자세는 안정입니다. 진자를 거꾸로 세운 자세와 늘어뜨린 자세의 차이와 같습니다.
:::

:::counterexample[경계에 있는 경우 하나]
$\kappa = 0$이고 $a_0 = 0$이면 $a_0^2 = 4I_1\kappa$이므로 (2)도 (3)도 쓸 수 없습니다. 이때 $s \ne 0$이면
$$
\begin{aligned}
M(t) &= se_1, \\
\Gamma(t) &= \bigl(0, \sin(st/I_1), \cos(st/I_1)\bigr)
\end{aligned}
$$
은 팽이의 방정식의 해이고, $t = 0$에서 $p = 0 \frown e_3$과의 거리는 $|s|$입니다. $t = \pi I_1/|s|$에서 $\Gamma = -e_3$이므로 $p$는 불안정입니다. (2)의 부등식을 등호까지 넓힐 수 없습니다.
:::

## 확인 질문

:::check[팽이의 도는 방향을 거꾸로 하면 안정의 조건이 달라지는가?]
달라지지 않습니다. 도는 방향을 바꾸면 $a_0$의 부호가 바뀌는데, 조건에는 $a_0^2$만 나옵니다.
:::

:::check[$\kappa > 0$이고 $a_0^2 < 4I_1\kappa$일 때 (3)의 증명에서 고른 운동의 축은 바로 아래까지 넘어질 수 있는가?]
$a_0 \ne 0$이면 넘어질 수 없습니다. 그 운동에서 $f(u) \ge 0$이어야 하고 $f(z) = 2I_1\kappa(1 - z)^2(z - u_*)$이므로 $u \ge u_*$입니다. $a_0 \ne 0$이면 $u_* > -1$이므로 축은 바로 아래를 향하지 못합니다.
:::
