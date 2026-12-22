---
written_by: Claude
status: reviewed
sources:
  - ref: hall-groups-and-representations
    loc: "2장 5절의 단순연결 여부를 적은 표 (p.19) — 문제 'U(2)의 기본군'과 관련된 대목(출처는 증명 없이 U(n) 이 단순연결이 아니라고 적는다)"
added: 2026-12-22
---

:::exercise[같은 자세로 가는 여러 바퀴의 회전]
$u$가 $\mathbb{R}^3$의 단위벡터이고 $\theta$가 실수라 하자. 정수 $m$에 대하여 $t \in [0, 1]$에서의 값이
$$
\gamma_m(t) = \operatorname{Rot}(u, (\theta + 2\pi m)t)
$$
인 함수 $\gamma_m : [0, 1] \to \operatorname{SO}(3)$을 둔다.

1. $\gamma_m$은 모두 $I_3$에서 $\operatorname{Rot}(u, \theta)$로 가는 연속 경로임을 보여라.
2. $\gamma_m$과 $\gamma_n$이 경로 호모토픽인 것은 정확히 $m - n$이 짝수일 때임을 보여라.
3. $u = \tfrac{1}{\sqrt{3}}(1, 1, 1)$일 때 각이 $0$에서 $\tfrac{2\pi}{3}$까지, $0$에서 $-\tfrac{4\pi}{3}$까지, $0$에서 $\tfrac{8\pi}{3}$까지 고르게 변하는 세 회전 경로 가운데 서로 경로 호모토픽인 것을 찾아라.
:::

:::solution
"피복의 ($n$)"은 [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 번호이다.

**1.** $t \in [0, 1]$에서의 값이

$$
\begin{aligned}
\lambda_m(t) &= \cos\tfrac{(\theta + 2\pi m)t}{2}\,\mathbf{1} \\
&\quad + \sin\tfrac{(\theta + 2\pi m)t}{2}\,\widehat{u}
\end{aligned}
$$

인 함수 $\lambda_m : [0, 1] \to \operatorname{SU}(2)$는 [[unit-quaternions|단위 사원수와 SU(2)]]의 (5)에 의해 연속이고, [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (1)에 의해 $\Phi_{\mathrm{rot}} \circ \lambda_m = \gamma_m$이다. $\Phi_{\mathrm{rot}}$가 연속이므로 $\gamma_m$은 연속 경로이다. $\gamma_m(0) = I_3$이고, [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (5)의 (iii)에 의해 $\gamma_m(1) = \operatorname{Rot}(u, \theta + 2\pi m) = \operatorname{Rot}(u, \theta)$이다.

**2.** $\lambda_m$은 $\lambda_m(0) = \mathbf{1}$에서 시작하는 $\gamma_m$의 들어올림이고, 그 끝점은

$$
\begin{aligned}
\lambda_m(1) &= \cos\bigl(\tfrac{\theta}{2} + \pi m\bigr)\mathbf{1} \\
&\quad + \sin\bigl(\tfrac{\theta}{2} + \pi m\bigr)\widehat{u} \\
&= (-1)^m \lambda_0(1)
\end{aligned}
$$

이다.

$\gamma_m$과 $\gamma_n$이 경로 호모토픽이면 [[homotopy-lifting|호모토피 들어올림]]의 (3)의 (iii)에 의해 $\lambda_m(1) = \lambda_n(1)$이다. $\lambda_0(1)$은 영행렬이 아니므로 $(-1)^m = (-1)^n$, 곧 $m - n$은 짝수이다. 거꾸로 $m - n$이 짝수이면 $\lambda_m$과 $\lambda_n$은 시작점과 끝점이 각각 같다. 피복의 (4)에 의해 $\operatorname{SU}(2)$는 단일연결이므로 [[simply-connected-space|단일연결 공간]]의 (2)의 (b)에 의해 $\lambda_m$과 $\lambda_n$은 경로 호모토픽이고, [[path-homotopy|경로 호모토피와 경로류]]의 (3)에 의해 $\Phi_{\mathrm{rot}}$와 합성한 $\gamma_m$과 $\gamma_n$도 경로 호모토픽이다.

**3.** $\theta = \tfrac{2\pi}{3}$로 두면 세 경로는 차례로 $\gamma_0$, $\gamma_{-1}$, $\gamma_1$이다($-\tfrac{4\pi}{3} = \tfrac{2\pi}{3} - 2\pi$, $\tfrac{8\pi}{3} = \tfrac{2\pi}{3} + 2\pi$). 2에 의해 $\gamma_{-1}$과 $\gamma_1$은 경로 호모토픽이고, $\gamma_0$은 둘 가운데 어느 것과도 경로 호모토픽이 아니다. 반대로 도는 경로와 한 바퀴를 더 도는 경로가 같은 경로류에 들고, 가장 짧게 도는 경로만 다른 경로류에 든다.

(수치 확인: $\mathbf{1}$에서 시작하는 들어올림의 끝점은 차례로 $\tfrac{1}{2}(\mathbf{1} + \mathbf{i} + \mathbf{j} + \mathbf{k})$, 그 부호를 바꾼 것, 다시 부호를 바꾼 것이다.)
:::

:::exercise[시각마다 곱한 두 닫힌 연속 경로]
$\gamma$, $\delta$가 $I_3$에서의 $\operatorname{SO}(3)$의 닫힌 연속 경로일 때, $t \in [0, 1]$에서의 값이 행렬의 곱 $\gamma(t)\delta(t)$인 함수를 $\gamma\delta$로 쓰자.

1. $\gamma\delta$는 $I_3$에서의 닫힌 연속 경로이고, 이은 연속 경로 $\gamma \ast \delta$와 경로 호모토픽임을 보여라.
2. 다음 두 닫힌 연속 경로가 상수 연속 경로와 경로 호모토픽인지 판정하여라.
   - (가) $\alpha(t) = \operatorname{Rot}(e_1, 2\pi t)\operatorname{Rot}(e_3, 2\pi t)$
   - (나) $\beta(t) = \operatorname{Rot}(e_1, 2\pi t)\operatorname{Rot}(e_2, 4\pi t)$
:::

:::solution
"회전군의 기본군의 ($n$)"은 [[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 번호이고, $\phi_{\mathbf{1}}$과 $\varrho_{u,n}$은 그 항목의 것이다.

**1.** [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 $\gamma\delta$는 연속이고, $\operatorname{SO}(3)$이 군이므로 값이 $\operatorname{SO}(3)$에 든다. $t = 0, 1$에서 값은 $I_3 I_3 = I_3$이다.

$\tilde\gamma$, $\tilde\delta$를 $\mathbf{1}$에서 시작하는 $\gamma$, $\delta$의 들어올림이라 하자. $t$에서의 값이 $\tilde\gamma(t)\tilde\delta(t)$인 함수는 같은 까닭으로 $\operatorname{SU}(2)$의 연속 경로이고 $\mathbf{1}$에서 시작한다. $\Phi_{\mathrm{rot}}$가 준동형이므로 $\Phi_{\mathrm{rot}}(\tilde\gamma(t)\tilde\delta(t)) = \gamma(t)\delta(t)$이고, 따라서 이것은 $\mathbf{1}$에서 시작하는 $\gamma\delta$의 들어올림이다. 그 끝점을 보면

$$
\begin{aligned}
\phi_{\mathbf{1}}([\gamma\delta]) &= \tilde\gamma(1)\tilde\delta(1) \\
&= \phi_{\mathbf{1}}([\gamma])\,\phi_{\mathbf{1}}([\delta]) \\
&= \phi_{\mathbf{1}}([\gamma][\delta]) \\
&= \phi_{\mathbf{1}}([\gamma \ast \delta])
\end{aligned}
$$

이다. 셋째 등호는 회전군의 기본군의 (2)이다. $\phi_{\mathbf{1}}$은 회전군의 기본군의 (1)에 의해 단사이므로 $[\gamma\delta] = [\gamma \ast \delta]$이고, 두 연속 경로는 경로 호모토픽이다.

**2.** (가) $\alpha$는 $\varrho_{e_1, 1}$과 $\varrho_{e_3, 1}$을 시각마다 곱한 것이다. 회전군의 기본군의 (3)에 의해 $\phi_{\mathbf{1}}([\varrho_{e_1, 1}]) = \phi_{\mathbf{1}}([\varrho_{e_3, 1}]) = -\mathbf{1}$이므로 $\phi_{\mathbf{1}}([\alpha]) = (-\mathbf{1})(-\mathbf{1}) = \mathbf{1}$이다. 따라서 $\alpha$는 상수 연속 경로와 경로 호모토픽이다.

(나) $\beta$는 $\varrho_{e_1, 1}$과 $\varrho_{e_2, 2}$를 시각마다 곱한 것이므로 $\phi_{\mathbf{1}}([\beta]) = (-\mathbf{1})\mathbf{1} = -\mathbf{1}$이다. 따라서 $\beta$는 상수 연속 경로와 경로 호모토픽이 아니다.

(수치 확인: 두 경로를 $4000$등분해 가까운 사원수를 차례로 이어 가면 끝점은 $\mathbf{1}$과 $-\mathbf{1}$이다.)
:::

:::exercise[도는 동안 축이 함께 움직이는 회전]
$u : [0, 1] \to \mathbb{S}^2$와 $\theta : [0, 1] \to \mathbb{R}$가 연속이고, $\theta(0) = 0$이며 $\theta(1) = 2\pi n$인 정수 $n$이 있다고 하자. $\gamma(t) = \operatorname{Rot}(u(t), \theta(t))$로 둔다.

1. $\gamma$는 $I_3$에서의 $\operatorname{SO}(3)$의 닫힌 연속 경로이고, 상수 연속 경로와 경로 호모토픽인 것은 정확히 $n$이 짝수일 때임을 보여라.
2. $\gamma(t) = \operatorname{Rot}\bigl((\cos \pi t, \sin \pi t, 0),\ 2\pi t\bigr)$에 대하여 $\gamma(\tfrac{1}{2})$을 구하고, $\gamma$가 상수 연속 경로와 경로 호모토픽인지 판정하여라. 축은 시작할 때 $e_1$이고 끝날 때 $-e_1$이다.
:::

:::solution
**1.** $t \in [0, 1]$에서의 값이

$$
\lambda(t) = \cos\tfrac{\theta(t)}{2}\,\mathbf{1} + \sin\tfrac{\theta(t)}{2}\,\widehat{u(t)}
$$

인 함수를 둔다. [[unit-quaternions|단위 사원수와 SU(2)]]의 (4)에 의해 $\lambda(t) \in \operatorname{SU}(2)$이다. $u$의 세 성분 함수와 $\theta$가 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)) $\cos\tfrac{\theta(t)}{2}$, $\sin\tfrac{\theta(t)}{2}$, $u(t)_k$를 값으로 하는 함수는 연속이고, $\lambda$는 이들을 계수로 하여 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$를 더한 것이므로 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 연속이다. [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (1)에 의해 $\Phi_{\mathrm{rot}} \circ \lambda = \gamma$이므로 $\gamma$는 연속이다. $\theta(0) = 0$이고 $\theta(1) = 2\pi n$이므로 $\gamma(0) = \gamma(1) = I_3$이다([[rotation-about-an-axis|축과 각으로 정한 회전]]의 (5)의 (iii)).

$\lambda(0) = \mathbf{1}$이므로 $\lambda$는 $\mathbf{1}$에서 시작하는 $\gamma$의 들어올림이고, 그 끝점은

$$
\begin{aligned}
\lambda(1) &= \cos(\pi n)\,\mathbf{1} + \sin(\pi n)\,\widehat{u(1)} \\
&= (-1)^n\,\mathbf{1}
\end{aligned}
$$

이다. [[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 (1)에 의해 $\gamma$가 상수 연속 경로와 경로 호모토픽인 것은 정확히 $\lambda(1) = \mathbf{1}$일 때, 곧 $n$이 짝수일 때이다.

**2.** $t = \tfrac{1}{2}$이면 축은 $e_2$, 각은 $\pi$이므로 $\gamma(\tfrac{1}{2}) = \operatorname{Rot}(e_2, \pi) = \operatorname{diag}(-1, 1, -1)$이다. $\theta(t) = 2\pi t$에서 $n = 1$은 홀수이므로 1에 의해 $\gamma$는 상수 연속 경로와 경로 호모토픽이 아니다. 축이 도중에 반대 방향으로 뒤집혀도 결과는 $\theta(1)$만으로 정해진다.
:::

:::exercise[반 바퀴 회전을 피하는 닫힌 연속 경로]
$\gamma$가 $I_3$에서의 $\operatorname{SO}(3)$의 닫힌 연속 경로라 하자.

1. 모든 $t \in [0, 1]$에서 $\operatorname{tr} \gamma(t) > -1$이면 $\gamma$는 상수 연속 경로와 경로 호모토픽임을 보여라.
2. $\gamma$가 상수 연속 경로와 경로 호모토픽이 아니면, $\gamma(t_0) = \operatorname{Rot}(v, \pi)$인 $t_0 \in [0, 1]$과 단위벡터 $v$가 있음을 보여라.
3. 2의 역은 성립하는가?
:::

:::solution
"기본군의 ($n$)"은 [[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 번호이다.

**1.** [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (6)의 $\mathcal{U} = \{Q \in \operatorname{SO}(3) : \operatorname{tr} Q > -1\}$과 $\sigma_{\mathrm{rot}} : \mathcal{U} \to \mathcal{W}_+$를 쓴다. 가정에 의해 $\gamma$의 값은 모두 $\mathcal{U}$에 들고, $\sigma_{\mathrm{rot}}$는 (6)의 (iii)에 의해 연속이므로 $\lambda = \sigma_{\mathrm{rot}} \circ \gamma$는 $\operatorname{SU}(2)$의 연속 경로이다. (6)의 (ii)에 의해 모든 $t$에서 $\Phi_{\mathrm{rot}}(\lambda(t)) = \gamma(t)$이고 $\lambda(0) = \lambda(1) = \sigma_{\mathrm{rot}}(I_3) = \mathbf{1}$이다. 곧 $\lambda$는 $\mathbf{1}$에서 시작하여 $\mathbf{1}$에서 끝나는 $\gamma$의 들어올림이고, 기본군의 (1)에 의해 $\gamma$는 상수 연속 경로와 경로 호모토픽이다.

**2.** 1에 의해 $\operatorname{tr} \gamma(t_0) \le -1$인 $t_0$이 있다. [[euler-rotation-theorem|오일러의 회전축 정리]]의 (5)에 의해 $-1 \le \operatorname{tr} \gamma(t_0)$이므로 $\operatorname{tr} \gamma(t_0) = -1$이고, 같은 (5)에 의해 각이 $\arccos(-1) = \pi$인 단위벡터 $v$가 있어 $\gamma(t_0) = \operatorname{Rot}(v, \pi)$이다.

**3.** 성립하지 않는다. $\varrho_{e_3, 2}(t) = \operatorname{Rot}(e_3, 4\pi t)$는 기본군의 (3)에 의해 상수 연속 경로와 경로 호모토픽이지만, $t = \tfrac{1}{4}$에서의 값은 $\operatorname{Rot}(e_3, \pi)$이다.
:::

:::exercise[SO(3)에서 원으로 가는 연속함수]
$f : \operatorname{SO}(3) \to \mathbb{T}$가 연속이라 하자.

1. 유도 준동형 $f_* : \pi_1(\operatorname{SO}(3), I_3) \to \pi_1(\mathbb{T}, f(I_3))$은 자명한 준동형임을 보여라.
2. $k$가 정수이고 모든 실수 $\theta$에서 $f(\operatorname{Rot}(e_3, \theta)) = \exp(ik\theta)$이면 $k = 0$임을 보여라.
3. $\operatorname{SO}(3)$ 대신 부분군 $\mathcal{A} = \{\operatorname{Rot}(e_3, \theta) : \theta \in \mathbb{R}\}$에서는, 모든 실수 $\theta$에서 $g(\operatorname{Rot}(e_3, \theta)) = \exp(i\theta)$인 연속함수 $g : \mathcal{A} \to \mathbb{T}$가 있음을 보여라.
:::

:::solution
"원의 기본군의 ($n$)"은 [[fundamental-group-of-circle|원의 기본군]]의 번호이고, "회전군의 기본군의 ($n$)"은 [[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 번호이다.

**1.** $a \in \pi_1(\operatorname{SO}(3), I_3)$이고 $b = f_*(a)$라 하자. 회전군의 기본군의 (2)에 의해 $a^2$은 항등원이므로 $b^2 = f_*(a^2)$도 항등원이다. 원의 기본군의 (6)에 의해 동형사상 $\psi : \pi_1(\mathbb{T}, f(I_3)) \to \mathbb{Z}$가 있고, $2\psi(b) = \psi(b^2) = 0$이므로 $\psi(b) = 0$이다. $\psi$가 단사이므로 $b$는 항등원이다.

**2.** $\theta = 0$에서 $f(I_3) = 1$이다. $t \in [0, 1]$에서

$$
\begin{aligned}
f(\varrho_{e_3, 1}(t)) &= f(\operatorname{Rot}(e_3, 2\pi t)) \\
&= \exp(2\pi i k t) = \eta_k(t)
\end{aligned}
$$

이므로 $f_*([\varrho_{e_3, 1}]) = [\eta_k]$이다. 1에 의해 이것은 $\pi_1(\mathbb{T}, 1)$의 항등원 $[\eta_0]$이고, 원의 기본군의 (4)에 의해 $n$을 $[\eta_n]$으로 보내는 함수는 단사이므로 $k = 0$이다.

**3.** [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (7)에 의해 $\operatorname{Rot}(e_3, \theta)$의 $(1, 1)$ 성분은 $\cos\theta$, $(2, 1)$ 성분은 $\sin\theta$이다. $Q \in \mathcal{A}$에서의 값을 $g(Q) = Q_{1,1} + Q_{2,1} i$로 정하면 $g(\operatorname{Rot}(e_3, \theta)) = \cos\theta + i \sin\theta = \exp(i\theta) \in \mathbb{T}$이다. $g$의 실수부와 허수부는 성분 함수이므로 연속이고([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)), [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)에 의해 $g$는 연속이다. 2를 $k = 1$에 쓰면, $\mathcal{A}$ 위의 이 함수를 $\operatorname{SO}(3)$ 전체의 연속함수 $\operatorname{SO}(3) \to \mathbb{T}$로 넓힐 수는 없다.
:::

:::exercise[두 회전을 함께 하는 공간의 기본군]
$X = \operatorname{SO}(3) \times \operatorname{SO}(3)$에 곱위상을 준다. 정수 $m$, $n$에 대하여
$$
\begin{aligned}
\omega_{m,n}(t) = \bigl(&\operatorname{Rot}(e_1, 2\pi m t), \\
&\operatorname{Rot}(e_2, 2\pi n t)\bigr)
\end{aligned}
$$
로 둔다.

1. $\pi_1(X, (I_3, I_3))$의 원소는 몇 개인가? 이 군은 순환군인가?
2. $\omega_{m,n}$이 상수 연속 경로와 경로 호모토픽인 정수 $m$, $n$을 모두 구하여라. $\pi_1(X, (I_3, I_3))$의 모든 원소가 $[\omega_{m,n}]$ 꼴임을 보여라.
3. 세 공간 $X$, $\operatorname{SO}(3)$, $\operatorname{SO}(3) \times \operatorname{SU}(2)$ 가운데 $X$는 나머지 둘의 어느 것과도 위상동형이 아님을 보여라.
:::

:::solution
"회전군의 기본군의 ($n$)"은 [[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 번호이고, "곱공간의 ($n$)"은 [[fundamental-group-of-a-product|곱공간의 기본군]]의 번호이다.

**1.** 곱공간의 (3)과 회전군의 기본군의 (2)에 의해

$$
\pi_1(X, (I_3, I_3)) \cong \mathbb{Z}_2 \times \mathbb{Z}_2
$$

이다. 따라서 원소는 $4$개이다([[external-direct-product|두 군의 직곱]]의 (3)). $\mathbb{Z}_2 \times \mathbb{Z}_2$의 모든 원소 $x$는 $x + x = 0$을 만족하므로 위수가 $4$인 원소가 없고, 원소가 $4$개인 이 군은 순환군이 아니다.

**2.** $\omega_{m,n}$은 $\varrho_{e_1, m}$과 $\varrho_{e_2, n}$을 짝지은 연속 경로이다. 곱공간의 (2)에 의해 $\omega_{m,n}$이 상수 연속 경로와 경로 호모토픽인 것은 정확히 $\varrho_{e_1, m}$과 $\varrho_{e_2, n}$이 각각 상수 연속 경로와 경로 호모토픽일 때이고, 회전군의 기본군의 (3)에 의해 이것은 $m$과 $n$이 모두 짝수일 때이다.

곱공간의 (3)의 동형사상은 $[\omega_{m,n}]$을 $([\varrho_{e_1, m}], [\varrho_{e_2, n}])$으로 보낸다. 회전군의 기본군의 (4)에 의해 $m$과 $n$이 $0$이나 $1$일 때 이 네 순서쌍은 $\pi_1(\operatorname{SO}(3), I_3) \times \pi_1(\operatorname{SO}(3), I_3)$의 네 원소이므로, $[\omega_{0,0}]$, $[\omega_{1,0}]$, $[\omega_{0,1}]$, $[\omega_{1,1}]$이 모든 원소이다.

**3.** $h : X \to Y$가 위상동형사상이면 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 (4)에 의해 $\pi_1(Y, h(I_3, I_3))$의 원소도 $4$개이다. 그런데 $Y = \operatorname{SO}(3)$이면 어느 점을 밑점으로 해도 기본군의 원소는 $2$개이다(회전군의 기본군의 (5)). $Y = \operatorname{SO}(3) \times \operatorname{SU}(2)$이고 밑점이 $(Q, q)$이면, $\operatorname{SU}(2)$가 단일연결이므로([[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (4)) 곱공간의 (3)에 의해 원소는 $2 \cdot 1 = 2$개이다. 따라서 $X$는 둘 가운데 어느 것과도 위상동형이 아니다.
:::

:::exercise[U(2)의 기본군]
$Q \in \operatorname{U}(2)$에 대하여
$$
\begin{aligned}
h(Q) = \bigl(&\det Q, \\
&\operatorname{diag}((\det Q)^{-1}, 1)\,Q\bigr)
\end{aligned}
$$
로 둔다.

1. $h$는 $\operatorname{U}(2)$에서 곱공간 $\mathbb{T} \times \operatorname{SU}(2)$로 가는 위상동형사상임을 보여라.
2. $\det : \operatorname{U}(2) \to \mathbb{T}$가 유도하는 준동형 $\det_* : \pi_1(\operatorname{U}(2), I_2) \to \pi_1(\mathbb{T}, 1)$은 동형사상이고, $\pi_1(\operatorname{U}(2), I_2) \cong \mathbb{Z}$임을 보여라.
3. $t \in [0, 1]$에서의 값이 각각 $\operatorname{diag}(\exp(2\pi i t), 1)$, $\exp(2\pi i t) I_2$인 닫힌 연속 경로 $\alpha$, $\beta$에 대하여, $[\alpha]$는 $\pi_1(\operatorname{U}(2), I_2)$를 생성하고 $[\beta] = [\alpha]^2$임을 보여라.
4. $\operatorname{U}(2)$는 $\mathbb{T} \times \operatorname{SO}(3)$과 위상동형이 아님을 보여라.
:::

:::solution
"유니터리 군의 ($n$)"은 [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 번호이고, "원의 기본군의 ($n$)"은 [[fundamental-group-of-circle|원의 기본군]]의 번호, "곱공간의 ($n$)"은 [[fundamental-group-of-a-product|곱공간의 기본군]]의 번호이다.

**1.** $z \in \mathbb{T}$이면 $\operatorname{diag}(z, 1)$은 유니터리이고 행렬식이 $z$이다. $Q \in \operatorname{U}(2)$이면 $\det Q \in \mathbb{T}$이고(유니터리 군의 (1)), $\operatorname{diag}((\det Q)^{-1}, 1)\,Q$는 $\operatorname{U}(2)$의 원소이며 행렬식이 $(\det Q)^{-1} \det Q = 1$이므로 $\operatorname{SU}(2)$에 든다. 따라서 $h$의 값은 $\mathbb{T} \times \operatorname{SU}(2)$에 든다. $(z, S) \in \mathbb{T} \times \operatorname{SU}(2)$에 대하여 $g(z, S) = \operatorname{diag}(z, 1)S \in \operatorname{U}(2)$로 두면 $\det g(z, S) = z$이고

$$
\begin{aligned}
&h(g(z, S)) \\
&\quad = \bigl(z, \\
&\qquad \operatorname{diag}(z^{-1}, 1)\operatorname{diag}(z, 1)S\bigr) \\
&\quad = (z, S), \\
&g(h(Q)) \\
&\quad = \operatorname{diag}(\det Q, 1) \\
&\qquad \cdot \operatorname{diag}((\det Q)^{-1}, 1)\,Q \\
&\quad = Q
\end{aligned}
$$

이다. $h$의 두 성분과 $g$는 행렬식, 역수, 행렬의 곱으로 된 함수이므로 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii), (4)의 (i)과 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (4)에 의해 연속이다($h$는 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (2)를 함께 쓴다). [[homeomorphism|위상동형사상]]의 (5)에 의해 $h$는 위상동형사상이다.

**2.** 곱공간에서처럼 $p_{\mathbb{T}} : \mathbb{T} \times \operatorname{SU}(2) \to \mathbb{T}$를 사영이라 하면 $\det = p_{\mathbb{T}} \circ h$이고 $h(I_2) = (1, I_2)$이므로, [[induced-homomorphism|연속사상이 유도하는 준동형]]의 (3)에 의해 $\det_* = (p_{\mathbb{T}})_* \circ h_*$이다. $h_*$는 그 항목의 (4)에 의해 동형사상이다. $\operatorname{SU}(2)$는 단일연결이므로([[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (4)) $\pi_1(\operatorname{SU}(2), I_2)$의 원소는 하나뿐이고, 곱공간의 (3)의 동형사상의 첫째 성분인 $(p_{\mathbb{T}})_*$는 전단사인 준동형, 곧 동형사상이다. 따라서 $\det_*$는 동형사상이고, 원의 기본군의 (4)에 의해 $\pi_1(\operatorname{U}(2), I_2) \cong \mathbb{Z}$이다.

**3.** $\det \alpha(t) = \exp(2\pi i t) = \eta_1(t)$이고 $\det \beta(t) = \exp(2\pi i t)^2 = \eta_2(t)$이다. 원의 기본군의 (4)에 의해 $[\eta_1]$은 $\pi_1(\mathbb{T}, 1)$을 생성하고 $[\eta_2] = [\eta_1]^2$이다. $\det_*$가 동형사상이므로 $[\alpha]$는 $\pi_1(\operatorname{U}(2), I_2)$를 생성하고, $\det_*([\beta]) = \det_*([\alpha]^2)$에서 $[\beta] = [\alpha]^2$이다. 특히 $[\beta]$는 생성원이 아니다.

**4.** $\operatorname{U}(2)$가 $\mathbb{T} \times \operatorname{SO}(3)$과 위상동형이라면, 2와 연속사상이 유도하는 준동형의 (4)에 의해 어떤 점 $(z, Q)$에서 $\pi_1(\mathbb{T} \times \operatorname{SO}(3), (z, Q)) \cong \mathbb{Z}$이다. 그런데 곱공간의 (3), 원의 기본군의 (6), [[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 (5)에 의해 이 군은 $\mathbb{Z} \times \mathbb{Z}_2$와 동형이다. $\mathbb{Z} \times \mathbb{Z}_2$에는 두 번 더하면 항등원이 되는, 항등원이 아닌 원소 $(0, [1])$이 있지만 $\mathbb{Z}$에는 그런 원소가 없으므로 모순이다.
:::
