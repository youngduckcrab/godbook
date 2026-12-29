---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[정십각형과 수직인 거울 한 장]
$\mathbb{R}^3$에 표준내적을 주고 $u(\omega) = (\cos\omega, \sin\omega)$로 쓰자. $\Phi \subseteq \mathbb{R}^3$를 다음 벡터 전체의 집합이라 하자.

- $\beta_k = \bigl(\cos(k\pi/5), \sin(k\pi/5), 0\bigr)$, $0 \le k \le 9$
- $2e_3$과 $-2e_3$

1. $\Phi$가 $\mathbb{R}^3$ 안의 계수가 $3$인 반사 근계임을 보여라. 근계이기도 한가?
2. $t = \bigl(\cos(\pi/5), \sin(\pi/5), -1\bigr)$가 $\Phi$-정칙임을 확인하고, $\Phi^+(t)$와, 양근 전체가 $\Phi^+(t)$인 단순계 $\Delta$를 구하라.
3. $\beta_1$을 $\Delta$의 원소의 일차결합으로 써라.
:::

:::solution
**1.** $\Phi_1 = \{\beta_0, \dots, \beta_9\}$, $\Phi_2 = \{2e_3, -2e_3\}$이라 하자. $(x, y)$를 $(x, y, 0)$으로 보내는 사상 $T : \mathbb{R}^2 \to \mathbb{R}^3$은 직교사상이고 $\Phi_1 = T(\Phi(\mathrm{I}_2(5)))$이다. [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (1)과 [[reflection-root-system|반사 근계]]의 (4)의 (iii)에 의해 $\Phi_1$은 $\mathbb{R}^3$ 안의 반사 근계이고, 반사 근계의 (5)에 의해 $\Phi_2$도 그러하다. $\Phi_1$의 원소와 $\Phi_2$의 원소는 직교하므로 반사 근계의 (4)의 (ii)에 의해 $\Phi = \Phi_1 \cup \Phi_2$도 반사 근계이다. $\sin(\pi/5) \ne 0$이므로 $\beta_0$, $\beta_1$, $2e_3$은 일차독립이고, 계수는 $3$이다.

근계는 아니다. $n(\beta_1, \beta_0) = 2\cos(\pi/5)$이다. $\cos(\pi/3) < \cos(\pi/5) < 1$이므로([[inverse-cosine|아크코사인]]의 (1)의 (i)) 이 수는 $1$보다 크고 $2$보다 작아 정수가 아니다.

**2.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해
$$
\begin{aligned}
\langle t, \beta_k \rangle &= \cos\frac{(k - 1)\pi}{5}, \\
\langle t, 2e_3 \rangle &= -2
\end{aligned}
$$
이다. 첫 값이 $0$이려면 $\frac{k - 1}{5} - \frac{1}{2}$이 정수여야 하는데([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)), $2(k - 1) - 5$는 홀수여서 $10$의 배수가 아니다. 그러므로 $t$는 $\Phi$-정칙이다. $0 \le k \le 9$에서 $\cos\frac{(k-1)\pi}{5} > 0$인 것은 $k = 9, 0, 1, 2, 3$이다. $k = 9$에서는 값이 $\cos(8\pi/5) = \cos(2\pi/5)$이다. 따라서
$$
\begin{aligned}
\Phi^+(t) = \{&\beta_9, \beta_0, \beta_1, \beta_2, \beta_3, \\
&-2e_3\}
\end{aligned}
$$
이다.

단순계는 $\Delta = \{\beta_9, \beta_3, -2e_3\}$이다. 이것을 확인하자. 계수가 2 인 반사 근계의 (2)에 의해 $\{u(0), u(4\pi/5)\}$는 $\Phi(\mathrm{I}_2(5))$의 단순계이고 양근은 $u(k\pi/5)$($0 \le k \le 4$)이다. 각 $-\pi/5$만큼 돌리는 사상은 직교사상이고 $\Phi(\mathrm{I}_2(5))$를 자기 자신으로 보내므로, [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (5)에 의해 $\{u(-\pi/5), u(3\pi/5)\}$도 단순계이고 그 양근은 $u((k - 1)\pi/5)$($0 \le k \le 4$)이다. $u(-\pi/5) = u(9\pi/5)$이므로 이 사실을 $T$로 옮기면, $\{\beta_9, \beta_3\}$은 $\Phi_1$의 단순계이고 양근은 $\beta_9, \beta_0, \beta_1, \beta_2, \beta_3$이다.

$\Delta$는 일차독립이다. $\Phi_1$의 근은 $\beta_9$와 $\beta_3$의 계수의 부호가 섞이지 않고 $-2e_3$의 계수가 $0$이며, $\Phi_2$의 근은 $-2e_3$의 $1$배나 $-1$배이다. 그러므로 $\Delta$는 $\Phi$의 단순계이고 그 양근 전체는 $\Phi^+(t)$이다. 단순계와 양근의 (2)에 의해 이런 단순계는 하나뿐이다.

**3.** 삼각함수의 덧셈정리의 (1)과 (2)에 의해, 모든 실수 $\omega$, $\theta$에서 $u(\omega - \theta) + u(\omega + \theta) = 2\cos\theta \cdot u(\omega)$이다. $\omega = \pi/5$, $\theta = 2\pi/5$로 두면 $\beta_9 + \beta_3 = 2\cos(2\pi/5)\,\beta_1$이다. $\cos(2\pi/5) > 0$이므로
$$
\beta_1 = \frac{1}{2\cos(2\pi/5)}\,(\beta_9 + \beta_3)
$$
이다. 두 계수는 양수이고 $-2e_3$의 계수는 $0$이다.
:::

:::exercise[반 바퀴 회전이 든 유한 반사군]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계라 하자. $-i_E$는 $v$를 $-v$로 보내는 사상이다. $m \ge 2$는 정수이고 $W_m = W(\Phi(\mathrm{I}_2(m)))$으로 쓴다.

1. $-i_E \in W(\Phi)$이면 $\operatorname{span} \Phi = E$임을 보여라.
2. $-i_{\mathbb{R}^2} \in W_m$인 것은 정확히 $m$이 짝수일 때임을 보여라. 따라서 1의 역은 거짓이다.
3. $m$이 홀수이면 $W_m \cup \{-w : w \in W_m\} = W_{2m}$임을 보여라.
:::

:::solution
**1.** $v \in E$가 $\operatorname{span} \Phi$와 직교한다고 하자. [[finite-reflection-group|유한 반사군]]의 (1)에 의해 $W(\Phi)$의 모든 원소는 $v$를 고정한다. $-i_E \in W(\Phi)$이므로 $-v = v$이고 $v = 0_E$이다. 곧 $\operatorname{span} \Phi$의 직교 여공간은 $\{0_E\}$이고, [[orthogonal-complement|직교 여공간]]의 (3)에 의해 $\operatorname{span} \Phi = E$이다.

**2.** $-i_{\mathbb{R}^2}$의 행렬은 $\operatorname{Rt}(\pi)$이고 행렬식은 $1$이다. [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (1)에 의해 $W_m$의 원소의 행렬은 $\operatorname{Rt}(2\pi k/m)$이거나 $\operatorname{Rf}(\pi + 2\pi k/m)$이고 뒤의 것은 행렬식이 $-1$이다. 그러므로 $-i_{\mathbb{R}^2} \in W_m$인 것은 정확히 $\operatorname{Rt}(2\pi k/m) = \operatorname{Rt}(\pi)$인 정수 $k$가 있을 때이다. [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (1)에 의해 이것은 $2\pi k/m - \pi = 2\pi l$, 곧 $2k = m(2l + 1)$인 정수 $k$, $l$이 있다는 뜻이다. $m$이 홀수이면 오른쪽이 홀수이므로 그런 $k$, $l$이 없다. $m$이 짝수이면 $k = m/2$, $l = 0$이 있다.

$m = 3$이면 $\Phi(\mathrm{I}_2(3))$의 계수는 $2$여서 $\mathbb{R}^2$를 생성하지만 $-i_{\mathbb{R}^2} \notin W_3$이다. 그래서 1의 역은 거짓이다.

**3.** $-A = \operatorname{Rt}(\pi)A$이다. 행렬로 적은 평면의 강체 운동의 (2)에 의해
$$
\begin{aligned}
&-\operatorname{Rt}\Bigl(\frac{2\pi k}{m}\Bigr) \\
&\quad = \operatorname{Rt}\Bigl(\frac{\pi(2k + m)}{m}\Bigr), \\
&-\operatorname{Rf}\Bigl(\pi + \frac{2\pi k}{m}\Bigr) \\
&\quad = \operatorname{Rf}\Bigl(\pi + \frac{\pi(2k + m)}{m}\Bigr)
\end{aligned}
$$
이다. $m$이 홀수이므로 $k$가 정수 전체를 움직일 때 $2k + m$은 홀수 전체를 움직인다. 한편 $W_m$의 원소는 $\operatorname{Rt}(\pi j/m)$과 $\operatorname{Rf}(\pi + \pi j/m)$에서 $j = 2k$가 짝수인 것이다. 둘을 합하면 $j$가 정수 전체를 움직이는 $\operatorname{Rt}(\pi j/m)$과 $\operatorname{Rf}(\pi + \pi j/m)$ 전체이고, $\pi j/m = 2\pi j/(2m)$이므로 이것은 $W_{2m}$의 원소의 행렬 전체이다.
:::

:::exercise[아무 두 근이 이루는 각]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계이고 $\alpha, \beta \in \Phi$, $\beta \ne \alpha$, $\beta \ne -\alpha$라 하자. 두 근이 한 단순계에 들어 있다고는 가정하지 않는다. $m$은 $W(\Phi)$에서 $s_\alpha s_\beta$의 위수이다.

1. $m \ge 2$이고, $1 \le k \le m - 1$이고 $\gcd(k, m) = 1$이며
   $$
   \langle \hat{\alpha}, \hat{\beta} \rangle = \cos\frac{k\pi}{m}
   $$
   인 정수 $k$가 있음을 보여라.
2. $m = 6$이면 $\langle \hat{\alpha}, \hat{\beta} \rangle$로 나올 수 있는 값은 무엇인가? $m = 5$이면 몇 가지인가?
:::

:::solution
**1.** [[finite-reflection-group|유한 반사군]]의 (3)에 의해 $W(\Phi)$는 유한군이므로 $m$은 자연수이다. [[reflection-root-system|반사 근계]]의 (ii)에 의해 $\beta \notin \mathbb{R}\alpha$이므로 $D = \operatorname{span}\{\alpha, \beta\}$의 차원은 $2$이다. [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (2)를 내적공간 $D$에 써서 $\hat{\alpha}, y$가 $D$의 정규직교 기저가 되게 하자. $\hat{\beta} = a\hat{\alpha} + by$로 쓰면 $a^2 + b^2 = 1$이고 $\beta \notin \mathbb{R}\alpha$이므로 $b \ne 0$이다. $b < 0$이면 $y$를 $-y$로 바꾸어 $b > 0$이라 해도 된다. [[inverse-cosine|아크코사인]]의 (4)의 (ii)와 $b \ne 0$에 의해 $a = \cos\theta$, $b = \sin\theta$인 $0 < \theta < \pi$가 있다.

$(x_1, x_2)$를 $x_1\hat{\alpha} + x_2y$로 보내는 사상 $T : \mathbb{R}^2 \to E$는 상이 $D$인 직교사상이고 $T(u(0)) = \hat{\alpha}$, $T(u(\theta)) = \hat{\beta}$이다. 반사 근계의 (3)과 (4)의 (iii)의 식(이 식은 [[root-system|근계]]의 (1)의 (iv)에 의해 영이 아닌 모든 벡터에서 성립한다), 그리고 [[angles-between-simple-roots|두 단순근 사이의 각]]의 (1)에 의해 모든 $x \in \mathbb{R}^2$에서
$$
\begin{aligned}
s_\alpha s_\beta(Tx) &= T\bigl(s_{u(0)}(s_{u(\theta)}(x))\bigr) \\
&= T(\operatorname{Rt}(-2\theta)x)
\end{aligned}
$$
이다. 또 $D$와 직교하는 벡터는 $s_\alpha$와 $s_\beta$가 모두 고정한다. [[orthogonal-complement|직교 여공간]]의 (3)에 의해 $E$의 벡터는 $D$의 벡터와 $D$와 직교하는 벡터의 합이고 $T$는 단사이므로, 자연수 $q$에 대하여 $(s_\alpha s_\beta)^q = i_E$인 것은 정확히 $\operatorname{Rt}(-2q\theta) = I$일 때, 곧 $q\theta \in \pi\mathbb{Z}$일 때이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (1), (2)).

따라서 $m$은 $m\theta \in \pi\mathbb{Z}$인 가장 작은 자연수이다. $m\theta = k\pi$라 하면 $0 < \theta < \pi$에서 $0 < k < m$이고, 특히 $m \ge 2$이다. $d = \gcd(k, m)$이면 $\frac{m}{d}\theta = \frac{k}{d}\pi \in \pi\mathbb{Z}$이므로 $m$이 가장 작다는 것에서 $d = 1$이다. 그리고 $\langle \hat{\alpha}, \hat{\beta} \rangle = a = \cos\theta = \cos(k\pi/m)$이다.

**2.** $m = 6$이면 $k$는 $1$이나 $5$이다. $\cos(\pi/6) = \sqrt{3}/2$이고 $\cos(5\pi/6) = -\sqrt{3}/2$이므로 값은 $\sqrt{3}/2$이거나 $-\sqrt{3}/2$이다. 둘 다 나온다. $\Phi(\mathrm{I}_2(6))$의 $u(0)$과 $u(\pi/6)$, $u(0)$과 $u(5\pi/6)$을 고르면 위의 계산에 의해 두 반사의 곱의 위수가 $6$이다.

$m = 5$이면 $k$는 $1, 2, 3, 4$이고, $\cos$는 $[0, \pi]$에서 순감소이므로(아크코사인의 (1)의 (i)) 네 값 $\cos(k\pi/5)$는 서로 다르다. $\Phi(\mathrm{I}_2(5))$의 $u(0)$과 $u(k\pi/5)$에서 모두 나온다. 값은 네 가지이다. 두 근이 한 단순계에 들면 두 단순근 사이의 각의 (2)에 의해 $k = m - 1$인 것 하나만 남는다.
:::

:::exercise[각이 위수에 맞아도 단순계가 아닌 예]
[[angles-between-simple-roots|두 단순근 사이의 각]]의 (2)는 두 단순근 $\alpha$, $\beta$에서 $\langle \hat{\alpha}, \hat{\beta} \rangle = -\cos(\pi/m)$이고 $m$이 $s_\alpha s_\beta$의 위수라고 말한다.

1. $\mathbb{R}^2$의 반사 근계 $\Phi = \{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$에서 $e_1$과 $e_2$는 이 등식을 만족하지만 $\{e_1, e_2\}$는 $\Phi$의 단순계가 아님을 보여라. $\Phi$가 반사 근계라는 것은 인정한다.
2. $\Phi$가 계수가 $2$인 반사 근계이고 $\alpha, \beta \in \Phi$라 하자. $m = |\Phi|/2$로 두었을 때 $\langle \hat{\alpha}, \hat{\beta} \rangle = -\cos(\pi/m)$이면 $\{\alpha, \beta\}$는 $\Phi$의 단순계임을 보여라.
:::

:::solution
**1.** $s_{e_1}(x_1, x_2) = (-x_1, x_2)$이고 $s_{e_2}(x_1, x_2) = (x_1, -x_2)$이므로 $s_{e_1}s_{e_2}$는 $x$를 $-x$로 보내고 위수는 $2$이다. $\langle e_1, e_2 \rangle = 0 = -\cos(\pi/2)$이므로 등식이 성립한다. 그러나 $e_1 - e_2 \in \Phi$의 계수는 $1$과 $-1$이어서 부호가 섞인다. $\{e_1, e_2\}$는 단순계의 조건 (ii)를 만족하지 않는다. 직각을 이루는 두 거울 사이에 다른 거울이 끼어 있는 것이다. $|\Phi|/2 = 4$이므로 2의 가정은 성립하지 않는다.

**2.** [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (3)에 의해 $m \ge 2$이고 $T(\Phi(\mathrm{I}_2(m))) = \hat{\Phi}$인 직교사상 $T$가 있다. $\hat{\alpha} = T(u(\omega))$, $\hat{\beta} = T(u(\psi))$라 하자. $\omega$와 $\psi$는 $\pi/m$의 정수배이다. $\theta = \pi - \pi/m$으로 두면 $T$가 내적을 지키므로
$$
\cos(\psi - \omega) = \langle \hat{\alpha}, \hat{\beta} \rangle = \cos\theta
$$
이다([[inverse-cosine|아크코사인]]의 (1)의 (iii)). 따라서 $\sin(\psi - \omega)$는 $\sin\theta$이거나 $-\sin\theta$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\psi - \omega$는 $\theta$나 $-\theta$와 $2\pi$의 정수배만큼 다르다. 그러므로 $u(\psi) = u(\omega + \theta)$이거나 $u(\psi) = u(\omega - \theta)$이다.

앞의 경우 $A = \operatorname{Rt}(\omega)$, 뒤의 경우 $A = \operatorname{Rf}(\omega)$로 두자. 모든 실수 $\eta$에서 $\operatorname{Rt}(\omega)u(\eta) = u(\omega + \eta)$이고 $\operatorname{Rf}(\omega)u(\eta) = u(\omega - \eta)$이다(뒤의 것은 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)). 그러므로 $x$를 $Ax$로 보내는 사상 $R$는 직교사상이고 $\Phi(\mathrm{I}_2(m))$을 자기 자신으로 보내며 $R(u(0)) = u(\omega)$, $R(u(\theta)) = u(\psi)$이다. 계수가 2 인 반사 근계의 (2)에 의해 $\{u(0), u(\theta)\}$는 $\Phi(\mathrm{I}_2(m))$의 단순계이다. [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (5)를 직교사상 $T \circ R$에 쓰면 $\{\hat{\alpha}, \hat{\beta}\}$는 $\hat{\Phi}$의 단순계이다.

이제 $\gamma \in \Phi$이면 $\hat{\gamma} = p\hat{\alpha} + q\hat{\beta}$이고 $p$, $q$는 모두 $0$ 이상이거나 모두 $0$ 이하이다. 그러면
$$
\gamma = \frac{p\lVert \gamma \rVert}{\lVert \alpha \rVert}\,\alpha + \frac{q\lVert \gamma \rVert}{\lVert \beta \rVert}\,\beta
$$
의 계수도 그러하다. $\alpha$, $\beta$는 일차독립이므로 $\{\alpha, \beta\}$는 $\Phi$의 단순계이다.
:::

:::exercise[길이를 맞춘 양근의 합]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계, $\Delta = \{\alpha_1, \dots, \alpha_n\}$이 그 단순계이고 $\alpha_i$는 서로 다르다고 하자. 양근은 $\Delta$에 관한 것이고
$$
\kappa = \sum_{\beta \in \Phi^+} \hat{\beta}
$$
로 둔다.

1. 모든 $i$에서 $s_{\alpha_i}(\kappa) = \kappa - 2\hat{\alpha}_i$이고 $\langle \kappa, \hat{\alpha}_i \rangle = 1$임을 보여라.
2. $\kappa$는 $\Phi$-정칙이고 $\Phi^+(\kappa) = \Phi^+$임을 보여라.
3. $m \ge 2$가 정수이고 $\Phi = \Phi(\mathrm{I}_2(m))$, $\Delta = \{u(0), u(\pi - \pi/m)\}$일 때 $\kappa$를 구하고, 이로부터
   $$
   \sum_{k=0}^{m-1} \sin\frac{k\pi}{m} = \frac{\cos(\pi/(2m))}{\sin(\pi/(2m))}
   $$
   을 끌어내라. $\lVert \kappa \rVert$는 얼마인가?
:::

:::solution
**1.** [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (1)에 의해 $s_{\alpha_i}$는 $\Phi^+ - \{\alpha_i\}$를 자기 자신으로 보내고, 단사이므로 그 원소들을 서로 자리만 바꾼다. [[reflection-root-system|반사 근계]]의 (3)에 의해 $s_{\alpha_i}(\hat{\beta})$는 $s_{\alpha_i}(\beta)$를 길이 $1$로 고친 것이고, $\beta$를 $\hat{\beta}$로 보내는 함수는 단사이다. 그러므로 $s_{\alpha_i}$는 $\beta \in \Phi^+ - \{\alpha_i\}$에 대한 $\hat{\beta}$의 합을 바꾸지 않고 $\hat{\alpha}_i$는 $-\hat{\alpha}_i$로 보낸다. 따라서 $s_{\alpha_i}(\kappa) = \kappa - 2\hat{\alpha}_i$이다.

한편 $s_{\alpha_i} = s_{\hat{\alpha}_i}$이고 $\hat{\alpha}_i$는 단위벡터이므로 $s_{\alpha_i}(\kappa) = \kappa - 2\langle \kappa, \hat{\alpha}_i \rangle\hat{\alpha}_i$이다. 두 식을 견주면 $\langle \kappa, \hat{\alpha}_i \rangle = 1$이다.

**2.** 1에 의해 모든 $i$에서 $\langle \kappa, \alpha_i \rangle = \lVert \alpha_i \rVert > 0$이다. [[simple-system-of-a-reflection-root-system|단순계와 양근]]의 (3)에 의해 $\kappa$는 $\Phi$-정칙이고 $\Phi^+ = \Phi^+(\kappa)$이다. $n = 0$이면 $\kappa = 0_E$이고 $\Phi = \emptyset$이므로 이때도 맞다.

**3.** $\kappa = (a, b)$라 하고 $\varphi = \pi/(2m)$으로 쓰자. 1에 의해 $\langle \kappa, u(0) \rangle = a = 1$이다. $u(\pi - 2\varphi) = (-\cos 2\varphi, \sin 2\varphi)$이므로([[inverse-cosine|아크코사인]]의 (1)의 (iii)) 1에 의해 $-\cos 2\varphi + b\sin 2\varphi = 1$이다. $0 < 2\varphi < \pi$에서 $\sin 2\varphi > 0$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\begin{aligned}
b &= \frac{1 + \cos 2\varphi}{\sin 2\varphi} \\
&= \frac{2(\cos\varphi)^2}{2\sin\varphi\cos\varphi} = \frac{\cos\varphi}{\sin\varphi}
\end{aligned}
$$
이다. 곧 $\kappa = \bigl(1, \frac{\cos\varphi}{\sin\varphi}\bigr)$이다.

[[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (2)에 의해 양근은 $u(k\pi/m)$($0 \le k \le m - 1$)이고 모두 단위벡터이므로, $\kappa$의 둘째 좌표는 $\sum_{k=0}^{m-1} \sin(k\pi/m)$이다. 이것이 $b$와 같다는 것이 구하는 등식이다. 또
$$
\lVert \kappa \rVert^2 = 1 + \frac{(\cos\varphi)^2}{(\sin\varphi)^2} = \frac{1}{(\sin\varphi)^2}
$$
이고 $\sin\varphi > 0$이므로 $\lVert \kappa \rVert = \dfrac{1}{\sin(\pi/(2m))}$이다. $m = 2$이면 $\kappa = (1, 1)$이고 길이는 $\sqrt{2}$이다.
:::

:::exercise[한 근을 지나는 평면으로 근 세기]
$\Phi$가 유한차원 실내적공간 $E$ 안의 반사 근계이고 $\alpha \in \Phi$라 하자. $\mathcal{D}$를, $\beta \in \Phi$이고 $\beta \ne \alpha$, $\beta \ne -\alpha$인 $\beta$에 대한 부분공간 $\operatorname{span}\{\alpha, \beta\}$ 전체의 집합이라 하자.

1. $D \in \mathcal{D}$이면 $\Phi \cap D$는 계수가 $2$인 반사 근계임을 보여라. $m_D = |\Phi \cap D|/2$로 쓸 때
   $$
   |\Phi| = 2 + \sum_{D \in \mathcal{D}} (2m_D - 2)
   $$
   임을 보여라.
2. $n \ge 2$이고 $\Phi$가 $\mathbb{R}^n$의 벡터 $e_i - e_j$($i \ne j$) 전체의 집합이라 하자. 이것이 반사 근계라는 것은 인정한다. $\alpha = e_1 - e_2$에 대한 $\mathcal{D}$와 $m_D$를 모두 구하고 1의 등식을 확인하라.
:::

:::solution
**1.** [[reflection-root-system|반사 근계]]의 (4)의 (i)에 의해 $\Phi \cap D$는 반사 근계이다. $D = \operatorname{span}\{\alpha, \beta\}$이면 $\alpha, \beta \in \Phi \cap D$이고, 반사 근계의 조건 (ii)에 의해 $\beta \notin \mathbb{R}\alpha$이므로 $\operatorname{span}(\Phi \cap D) = D$의 차원은 $2$이다. [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (3)에 의해 $m_D$는 $2$ 이상인 정수이다.

$\beta \in \Phi$가 $\alpha$도 $-\alpha$도 아니라 하자. $\beta$를 원소로 갖는 $D \in \mathcal{D}$는 정확히 하나이다. $\operatorname{span}\{\alpha, \beta\}$가 그런 것이고, $D' \in \mathcal{D}$가 $\beta$를 원소로 가지면 $D'$은 차원이 $2$이고 $\operatorname{span}\{\alpha, \beta\}$를 포함하므로 그것과 같다. 그러므로 $\Phi - \{\alpha, -\alpha\}$는 집합 $(\Phi \cap D) - \{\alpha, -\alpha\}$($D \in \mathcal{D}$)들로 겹치지 않게 나뉜다. $\alpha$와 $-\alpha$는 모든 $D$에 속하고 서로 다르므로 이 집합의 원소는 $2m_D - 2$개이다. 더하면 구하는 등식이다. $\Phi$의 계수가 $1$이면 $\mathcal{D} = \emptyset$이고 $|\Phi| = 2$이다.

**2.** $\alpha$, $-\alpha$가 아닌 근을 두 종류로 나누자.

*첨자 $1$, $2$ 가운데 하나를 쓰는 근.* $3 \le k \le n$인 $k$에 대한 $\pm(e_1 - e_k)$와 $\pm(e_2 - e_k)$이다. $e_1 - e_k = \alpha + (e_2 - e_k)$이므로 이 넷은 $\alpha$와 함께 한 평면 $D_k$를 생성한다. $D_k$의 벡터는 $1$, $2$, $k$번째 말고는 좌표가 $0$이므로 $\Phi \cap D_k$는 $\pm(e_1 - e_2)$, $\pm(e_1 - e_k)$, $\pm(e_2 - e_k)$의 여섯이고 $m_{D_k} = 3$이다. $k$가 다르면 평면도 다르다. 이런 평면은 $n - 2$개이다.

*첨자 $1$, $2$를 쓰지 않는 근.* $3 \le k < l \le n$인 $k$, $l$에 대한 $\pm(e_k - e_l)$이다. 평면 $D_{k,l} = \operatorname{span}\{\alpha, e_k - e_l\}$의 벡터는 $(x, -x)$를 첫 두 좌표로, $(y, -y)$를 $k$, $l$번째 좌표로 갖고 나머지는 $0$이다. 좌표 가운데 $0$이 아닌 것이 정확히 둘인 근이 되려면 $x = 0$이거나 $y = 0$이어야 하므로 $\Phi \cap D_{k,l} = \{\pm\alpha, \pm(e_k - e_l)\}$이고 $m_{D_{k,l}} = 2$이다. 이런 평면은 $\frac{(n - 2)(n - 3)}{2}$개이다.

따라서 1의 오른쪽은
$$
\begin{aligned}
&2 + 4(n - 2) + 2 \cdot \frac{(n - 2)(n - 3)}{2} \\
&\quad = 2 + (n - 2)(n + 1) \\
&\quad = n^2 - n = n(n - 1)
\end{aligned}
$$
이다. $e_i - e_j$($i \ne j$)는 $n(n - 1)$개이므로 왼쪽과 같다. $n = 2$이면 $\mathcal{D} = \emptyset$이고 양쪽이 $2$이다.
:::
