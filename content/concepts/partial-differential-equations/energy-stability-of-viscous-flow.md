---
title: 에너지로 재는 안정성
title_en: Energy Stability of Viscous Flow
aliases: [에너지 방법, 레이놀즈–오르 방정식, 에너지 안정 한계, 흔들림의 에너지, energy method for hydrodynamic stability, Reynolds–Orr energy equation]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76E05", "76D05"]
level: grad
summary: "시각에 따르지 않는 흐름에 더한 흔들림의 에너지가 언제 줄어드는지를 수 하나로 판정한다. 점성이 그 수보다 크면 아무리 큰 흔들림도 지수적으로 사라진다는 것을 증명하고, 작으면 처음에 에너지가 커지는 흔들림이 있다는 것을 증명한다. 그 수를 콤팩트 작용소의 고윳값으로 나타내고 전단의 세기와 벽 사이의 거리로 어림한다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - leray-hopf-weak-solution
  - existence-of-leray-hopf-solutions
  - weakly-continuous-functions-with-finite-dissipation
  - energy-identity-for-coefficient-systems
  - incompressible-navier-stokes-equations
  - newtonian-fluid-model
  - poincare-friedrichs-inequality
  - riesz-representation-in-hilbert-space
  - compact-operator
  - eigenvalue-of-a-compact-self-adjoint-operator
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 레이놀즈 수의 설명 (pp.49–50)"
    checked: original
    note: "출처는 레이놀즈 수를 비선형 효과와 점성 효과의 비로 설명하고, 이 수가 클 때 난류의 효과가 흐름을 지배할 수 있다고 적는다. 이 항목은 점성이 클 때의 안정성을 에너지로 다룬다. 진술과 증명은 이 사이트에서 썼다."
  - ref: maeda-soga-chorin-projection
    loc: "4.3절, 정리 4.4 (p.30), 정리 4.6 (p.33)"
    checked: original
    note: "출처는 유계 영역의 점착 조건에서, 크기가 모든 점에서 작은 해가 있으면 처음 속도가 다른 해와의 차가 지수적으로 줄어든다는 것을 코린의 투영법의 이산 해에서 증명하고, 극한으로 얻은 르레–호프 약한 해로 옮긴다. 흔들림의 크기에 조건을 두지 않고 지수적으로 사라진다고 말하는 점이 (3)과 같다. 출처는 바탕 해의 크기가 작다고 가정하고, 이 항목은 에너지 한계 점성과 점성을 견준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$, $\lambda_1$은 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $U$는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (7)의 벡터장이며 $S$, $L$과 $b(U, w, v)$, $b(w, U, v)$도 그 항목의 것이다. 곧 $U$는 연속미분가능하고 $\operatorname{div} U = 0$이며 $U$와 그 기울기가 유계이다. $U$는 시각에 따르지 않고, 경계에서 $0$이 아니어도 된다. $e(U) = \frac12(DU + (DU)^T)$는 [[newtonian-fluid-model|뉴턴 유체의 모형]]의 것이다.

**흔들림의 생산.** $h \in V$에 대하여
$$
\mathcal{Q}(h) = -b(h, U, h)
$$
로 둔다. $h$가 연속인 벡터장이 주는 원소이면 이 값은 $-\int_\Omega\langle e(U)h, h \rangle$이다. 모든 $x \in \Omega$와 $\xi \in \mathbb{R}^n$에서 $-\langle e(U)(x)\xi, \xi \rangle \le \Lambda|\xi|^2$인 가장 작은 수를 $\Lambda$로 쓴다. 또
$$
\nu_E(U) = \sup_{h \in V,\ h \ne 0}\frac{\mathcal{Q}(h)}{\lVert \mathsf{D}h \rVert^2}
$$
로 두고, 이 수를 이 항목에서 $U$의 **에너지 한계 점성**이라 부른다.

**흔들림.** $w \in \mathcal{W}_T$가 $w(0) = w_0$이고, 모든 $\varphi \in \mathcal{V}$와 $t \in [0, T]$에서, $v = J_\Omega\varphi$로 두면
$$
\begin{aligned}
&\langle w(t), v \rangle - \langle w_0, v \rangle \\
&\ = \int_0^t\bigl(-\nu\langle \mathsf{D}w, \mathsf{D}v \rangle - b(w, w, v) \\
&\qquad\quad - b(U, w, v) - b(w, U, v)\bigr)\,ds
\end{aligned}
$$
일 때, $w$를 $U$ 둘레의 $[0, T]$에서의 **흔들림**이라 부른다. 모든 $t$에서
$$
\begin{aligned}
&\tfrac12\lVert w(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}w \rVert^2\,ds \\
&\quad \le \tfrac12\lVert w_0 \rVert^2 + \int_0^t\mathcal{Q}(w)\,ds
\end{aligned}
$$
이기도 하면 **에너지 부등식을 만족하는 흔들림**이라 한다. $\mathcal{W}_T$는 [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 것이고, $[0, \infty)$에서는 모든 $T$에서 그럴 때 그렇게 부른다. 다음이 성립한다.

1. (**정상 흐름과의 관계**) $U$가 $\Omega$에서 두 번 연속미분가능하고, 연속미분가능한 $P$와 성분이 연속이고 유계인 $F$가 있어 $\Omega$에서
   $$
   \begin{aligned}
   &-\nu\operatorname{lap} U + (U \cdot \nabla)U \\
   &\quad + \operatorname{grad} P = F
   \end{aligned}
   $$
   라 하자. 곧 $(U, P)$는 힘이 $F$인 [[incompressible-navier-stokes-equations|나비에–스토크스 방정식]]의 정상해이다. (P)에서는 세 함수가 모든 좌표에 대하여 주기가 $2\pi$라 하자. $w$가 흔들림이면 $u(t) = J_\Omega U + w(t)$는 모든 $\varphi \in \mathcal{V}$와 $t$에서
   $$
   \begin{aligned}
   &\langle u(t) - u(0), J_\Omega\varphi \rangle \\
   &\ = \int_0^t\bigl(-\nu\langle \mathsf{D}u, \mathsf{D}J_\Omega\varphi \rangle \\
   &\qquad\quad - B_\varphi(u, u) \\
   &\qquad\quad + \langle J_\Omega F, J_\Omega\varphi \rangle\bigr)\,ds
   \end{aligned}
   $$
   를 만족한다. $B_\varphi$는 삼중선형 형식의 (6)의 것이고, $\mathsf{D}u$의 $U$에서 오는 부분은 보통의 편도함수가 주는 원소이다.
2. (**$\nu_E(U)$의 크기와 방정식**)
   - (i) $0 \le \nu_E(U) \le \dfrac{\Lambda}{\lambda_1}$이고 $\Lambda \le L$이다. (D)에서 $\Omega$가 어떤 좌표축에 수직인 너비 $d$의 띠에 들면 $\nu_E(U) \le \dfrac{\Lambda d^2}{\pi^2}$이다.
   - (ii) $\nu_E(U) > 0$이면 상한은 어떤 $h \ne 0$에서 이르는 최댓값이다. 이때 $\nu_E(U)$는, 모든 $z \in V$에서
     $$
     \begin{aligned}
     &\mu\langle \mathsf{D}h, \mathsf{D}z \rangle \\
     &\ = -\tfrac12b(h, U, z) \\
     &\quad - \tfrac12b(z, U, h)
     \end{aligned}
     $$
     인 $h \in V$, $h \ne 0$이 있는 실수 $\mu$ 가운데 가장 큰 것이다.
3. (**점성이 크면 모든 흔들림이 사라진다**) $\nu > \nu_E(U)$라 하자. $w_0$이 작다는 가정은 없다.
   - (i) 모든 $w_0 \in H$마다, 에너지 부등식을 만족하고 $w(0) = w_0$이며 모든 $t \ge 0$에서
     $$
     \begin{aligned}
     &\lVert w(t) \rVert \\
     &\ \le e^{-(\nu - \nu_E(U))\lambda_1t}\lVert w_0 \rVert
     \end{aligned}
     $$
     인 $[0, \infty)$에서의 흔들림 $w$가 있다.
   - (ii) $n = 2$이면 모든 흔들림이 이 부등식을 만족한다.
4. (**점성이 작으면 처음에 자라는 흔들림이 있다**) $\nu < \nu_E(U)$이면 다음을 만족하는 $\varphi \in \mathcal{V}$가 있다. $w_0 = J_\Omega\varphi$이고 $w$가 에너지 부등식을 만족하는 $w(0) = w_0$인 아무 흔들림이면, $t_0 > 0$이 있어 $0 < t < t_0$에서 $\lVert w(t) \rVert > \lVert w_0 \rVert$이다. 그런 흔들림 $w$는 있다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$, with the frames (D) and (P) as before. Let $U$ be the vector field of (7) of the item on the trilinear form: continuously differentiable, $\operatorname{div} U = 0$, $U$ and its gradient bounded (by $S$, $L$), independent of time and not necessarily zero on the boundary.

**Production.** For $h \in V$ put $\mathcal{Q}(h) = -b(h, U, h)$, which is $-\int_\Omega\langle e(U)h, h \rangle$ for continuous $h$. Let $\Lambda$ be the least number with $-\langle e(U)(x)\xi, \xi \rangle \le \Lambda|\xi|^2$ for all $x$, $\xi$, and $\nu_E(U) = \sup\{\mathcal{Q}(h)/\lVert \mathsf{D}h \rVert^2 : h \in V, h \ne 0\}$, called the energy threshold viscosity of $U$ in this item.

**Perturbation.** $w \in \mathcal{W}_T$ with $w(0) = w_0$ is a perturbation of $U$ on $[0, T]$ if $\langle w(t), v \rangle - \langle w_0, v \rangle = \int_0^t(-\nu\langle \mathsf{D}w, \mathsf{D}v \rangle - b(w, w, v) - b(U, w, v) - b(w, U, v))$ for all $v = J_\Omega\varphi$, $\varphi \in \mathcal{V}$, and all $t$. It satisfies the energy inequality if $\frac12\lVert w(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}w \rVert^2 \le \frac12\lVert w_0 \rVert^2 + \int_0^t\mathcal{Q}(w)$ for all $t$.

1. (Relation to steady flows) Let $U$ be twice continuously differentiable with $-\nu\operatorname{lap} U + (U \cdot \nabla)U + \operatorname{grad} P = F$ in $\Omega$, $P$ continuously differentiable, $F$ continuous and bounded (all periodic in (P)). If $w$ is a perturbation, then $u = J_\Omega U + w$ satisfies $\langle u(t) - u(0), J_\Omega\varphi \rangle = \int_0^t(-\nu\langle \mathsf{D}u, \mathsf{D}J_\Omega\varphi \rangle - B_\varphi(u, u) + \langle J_\Omega F, J_\Omega\varphi \rangle)$ for all $\varphi \in \mathcal{V}$.
2. (Size of $\nu_E(U)$ and its equation) (i) $0 \le \nu_E(U) \le \Lambda/\lambda_1$ and $\Lambda \le L$; in (D), if $\Omega$ lies in a slab of width $d$ orthogonal to a coordinate axis, $\nu_E(U) \le \Lambda d^2/\pi^2$. (ii) If $\nu_E(U) > 0$, the supremum is attained, and $\nu_E(U)$ is the largest real $\mu$ for which there is $h \in V$, $h \ne 0$, with $\mu\langle \mathsf{D}h, \mathsf{D}z \rangle = -\frac12(b(h, U, z) + b(z, U, h))$ for all $z \in V$.
3. (Large viscosity: every perturbation dies out) Let $\nu > \nu_E(U)$. (i) For every $w_0 \in H$ there is a perturbation on $[0, \infty)$ with $w(0) = w_0$ satisfying the energy inequality and $\lVert w(t) \rVert \le e^{-(\nu - \nu_E(U))\lambda_1t}\lVert w_0 \rVert$. (ii) If $n = 2$, every perturbation satisfies this bound. No smallness of $w_0$ is assumed.
4. (Small viscosity: some perturbation grows at first) If $\nu < \nu_E(U)$, there is $\varphi \in \mathcal{V}$ such that every perturbation $w$ with $w(0) = J_\Omega\varphi$ satisfying the energy inequality has $\lVert w(t) \rVert > \lVert w(0) \rVert$ for all sufficiently small $t > 0$; such perturbations exist.
:::

## 직관

정상 흐름 $U$가 방정식의 해라는 것과 그 흐름을 실제로 볼 수 있다는 것은 다른 말입니다. 현실의 흐름은 늘 조금씩 흔들리므로, 흔들림이 사라져야 $U$가 보입니다.

흔들림 $w$의 에너지를 계산하면 놀랄 만큼 간단한 식이 나옵니다.
$$
\frac{d}{dt}\,\frac12\lVert w \rVert^2 = \mathcal{Q}(w) - \nu\lVert \mathsf{D}w \rVert^2
$$
흔들림끼리의 비선형항은 에너지를 만들지 않으므로 빠졌습니다. 첫째 항은 흔들림이 바탕 흐름 $U$의 속도 차이에서 에너지를 꺼내 오는 빠르기이고, 둘째 항은 점성이 없애는 빠르기입니다. $U$가 실어 나르기만 하는 항 $b(U, w, w)$도 $0$입니다. 바탕 흐름이 빠르다는 것이 아니라 자리에 따라 다르다는 것이 흔들림을 키웁니다.

두 항은 모두 $w$에 대하여 2차식이므로 그 비의 최댓값 $\nu_E(U)$는 흔들림의 크기와 관계가 없습니다. 그래서 (3)은 작은 흔들림만이 아니라 모든 흔들림을 다룹니다. 이것이 에너지 방법의 강한 점입니다.

약한 점도 같은 곳에 있습니다. $\nu < \nu_E(U)$이면 처음에 자라는 흔들림이 있다는 것만 알 수 있습니다. 한동안 자라다가 다시 사라질 수도 있습니다. $\nu_E(U)$를 주는 모양 $h$를 흐름이 계속 지키고 있을 까닭이 없기 때문입니다. 그러므로 $\nu < \nu_E(U)$를 불안정하다는 말로 읽으면 안 됩니다.

## 증명

:::idea
흔들림의 방정식은 나비에–스토크스 방정식에 선형항 $q(h, k) = b(U, h, k) + b(h, U, k)$를 더한 것이므로 존재 항목의 (6)을 그대로 쓴다. $\nu_E(U)$는 $V$의 콤팩트 자기수반작용소의 가장 큰 고윳값이다. (4)에서는 처음 속도 자신을 시험장으로 써서 아래에서 누른다.
:::

:::hint
$q(h, k) + q(k, h)$에서 $U$가 실어 나르는 항이 지워지는 것을 확인하세요.
:::

:::hint
(4)에서 $\lVert w(t) \rVert\lVert w_0 \rVert \ge \langle w(t), w_0 \rangle$을 쓰고, 오른쪽의 $t = 0$에서의 미분계수를 구하세요.
:::

:::proof
$h, k \in V$에 대하여
$$
q(h, k) = b(U, h, k) + b(h, U, k)
$$
로 둔다. 삼중선형 형식의 (7)의 (ii), (iii)에 의해 $|b(U, h, k)| = |b(U, k, h)| \le S\lVert h \rVert\lVert \mathsf{D}k \rVert$이고 $|b(h, U, k)| \le S\lVert h \rVert\lVert \mathsf{D}k \rVert$이다. 또 $b(U, h, k) + b(U, k, h) = 0$이므로
$$
\begin{aligned}
&|q(h, k) + q(k, h)| \\
&\ = |b(h, U, k) + b(k, U, h)| \\
&\ \le 2L\lVert h \rVert\lVert k \rVert
\end{aligned}
$$
이다. 그러므로 $q$는 $A = \max(2S, L)$로 [[existence-of-leray-hopf-solutions|르레–호프 약한 해의 존재]]의 (6)의 가정을 만족하고, $q(h, h) = b(h, U, h) = -\mathcal{Q}(h)$이다. 흔들림의 방정식은 그 (6)의 방정식에서 $f = 0$인 경우이고 에너지 부등식도 같다. 그래서 모든 $w_0 \in H$마다 에너지 부등식을 만족하는 $[0, \infty)$에서의 흔들림이 있다 $(*)$.

**1의 증명.** $v = J_\Omega\varphi$라 하자. 삼중선형 형식의 (7)의 (ii)에 의해 $b(U, w, v) = -b(U, v, w) = B_\varphi(J_\Omega U, w)$이고 $b(w, U, v) = B_\varphi(w, J_\Omega U)$이다. 또 부분적분에서 $B_\varphi(J_\Omega U, J_\Omega U) = \int_\Omega\langle (U \cdot \nabla)U, \varphi \rangle$이다. $U$의 방정식에 $\varphi$를 곱해 적분하면 $\operatorname{div}\varphi = 0$이므로 압력의 항이 사라지고
$$
\begin{aligned}
&-\nu\sum_{i,j=1}^{n}\int_\Omega\partial_jU_i\,\partial_j\varphi_i \\
&\ - B_\varphi(J_\Omega U, J_\Omega U) + \int_\Omega\langle F, \varphi \rangle = 0
\end{aligned}
$$
이다. 흔들림의 등식의 피적분함수에 이 $0$을 더하고 $b(w, w, v) = B_\varphi(w, w)$를 쓰면 쌍선형성에서 적힌 식을 얻는다.

**2의 증명.** (i) $\varphi \in \mathcal{V}$이고 $h = J_\Omega\varphi$이면
$$
\begin{aligned}
\mathcal{Q}(h) &= -\sum_{i,j=1}^{n}\int_\Omega\partial_jU_i\,\varphi_j\varphi_i \\
&= -\int_\Omega\langle e(U)\varphi, \varphi \rangle \le \Lambda\lVert h \rVert^2
\end{aligned}
$$
이다. $|\mathcal{Q}(h) - \mathcal{Q}(k)| \le L\lVert h - k \rVert(\lVert h \rVert + \lVert k \rVert)$이므로 $\mathcal{Q}$는 $H$의 노름으로 연속이고, 조밀성에 의해 모든 $h \in V$에서 $\mathcal{Q}(h) \le \Lambda\lVert h \rVert^2$이다. $\lambda_1\lVert h \rVert^2 \le \lVert \mathsf{D}h \rVert^2$을 쓰면 $\mathcal{Q}(h) \le \frac{\Lambda}{\lambda_1}\lVert \mathsf{D}h \rVert^2$이다. 여기서 $\Lambda \ge 0$이다. $e(U)(x)$의 대각성분의 합은 $\operatorname{div} U(x) = 0$이므로 어떤 표준기저벡터 $\xi$에서 $-\langle e(U)(x)\xi, \xi \rangle \ge 0$이기 때문이다. $\Lambda \le L$은 $L$의 정의이다. $\nu_E(U) \ge 0$은
$$
\frac{\mathcal{Q}(e_k)}{\lVert \mathsf{D}e_k \rVert^2} \ge -\frac{L}{\lambda_k} \to 0
$$
에서 나온다. 띠에 들면 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)을 $h$의 성분마다 써서 $\lVert h \rVert \le \frac{d}{\pi}\lVert \mathsf{D}h \rVert$이다.

(ii) $h \in H$, $z \in V$에 대하여
$$
\begin{aligned}
&\mathcal{B}(h, z) \\
&\ = -\tfrac12\sum_{i,j=1}^{n}\langle \mathsf{M}_{\partial_jU_i + \partial_iU_j}h_j, z_i \rangle
\end{aligned}
$$
로 둔다. $h \in V$이면 이것은 (ii)의 등식의 오른쪽이다. $|\mathcal{B}(h, z)| \le L\lVert h \rVert\lVert z \rVert \le L\lambda_1^{-1/2}\lVert h \rVert\lVert \mathsf{D}z \rVert$이므로, [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해 모든 $z \in V$에서 $\langle \mathsf{D}Rh, \mathsf{D}z \rangle = \mathcal{B}(h, z)$인 $Rh \in V$가 정확히 하나 있고 $R : H \to V$는 유계인 선형사상이다. $\mathcal{T} : V \to V$를 포함사상 $V \to H$와 $R$의 합성이라 하자. 포함사상이 콤팩트 작용소이므로([[solenoidal-spaces|공간 H 와 V]]의 (1)) $\mathcal{T}$도 그렇고([[compact-operator|콤팩트 작용소]]의 (3)), $\mathcal{B}$가 $V$에서 대칭이므로 $\mathcal{T}$는 $V$의 내적 $\langle \mathsf{D} \cdot, \mathsf{D} \cdot \rangle$으로 자기수반이다. $\langle \mathsf{D}\mathcal{T}h, \mathsf{D}h \rangle = \mathcal{Q}(h)$이므로 $\nu_E(U)$는 이 이차식의 단위구면에서의 상한이다. [[eigenvalue-of-a-compact-self-adjoint-operator|콤팩트 자기수반작용소의 고윳값]]의 (4)에 의해 $\nu_E(U) > 0$이면 $\nu_E(U)$는 $\mathcal{T}$의 가장 큰 고윳값이고, $\mathcal{T}h = \mu h$는 적힌 등식이다. 고유벡터에서 상한에 이른다.

**3의 증명.** $\mu = \nu_E(U)$로 두면 모든 $h \in V$에서 $-q(h, h) = \mathcal{Q}(h) \le \mu\lVert \mathsf{D}h \rVert^2$이다. 존재 항목의 (6)의 뒷부분이 (i)이다.

(ii) $n = 2$이고 $w$가 $[0, T]$에서의 흔들림이며 $\lVert w \rVert \le R$라 하자. [[leray-hopf-weak-solution|르레–호프 약한 해]]의 (1)과 같은 논법으로 등식은 모든 $v \in V$에서 성립하고, $w$는 $g_k = -b(w, w, e_k) - q(w, e_k)$로 $-\nu\lambda_kc_k(w) + g_k$인 변화율의 계수를 갖는다. $y = \sum_{k \le K}y_ke_k$이면 삼중선형 형식의 (1)에 의해
$$
\begin{aligned}
&\Bigl(\sum_{k=1}^{K}g_ky_k\Bigr)^2 \\
&\ \le 2(c_2^2R^2\lVert \mathsf{D}w \rVert^2 + A^2R^2)\lVert \mathsf{D}y \rVert^2
\end{aligned}
$$
이므로 [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (3)을 쓸 수 있다. $G_w = -b(w, w, w) - q(w, w) = \mathcal{Q}(w)$이므로 $0 \le a \le t \le T$에서
$$
\begin{aligned}
&\lVert w(t) \rVert^2 + 2\nu\int_a^t\lVert \mathsf{D}w \rVert^2 \\
&\ = \lVert w(a) \rVert^2 + 2\int_a^t\mathcal{Q}(w) \\
&\ \le \lVert w(a) \rVert^2 + 2\mu\int_a^t\lVert \mathsf{D}w \rVert^2
\end{aligned}
$$
이다. $\lVert \mathsf{D}w \rVert^2 \ge \lambda_1\lVert w \rVert^2$을 쓰고 같은 항목의 (5)의 (ii)를 쓴다.

**4의 증명.** $\nu < \nu_E(U)$이면 $\mathcal{Q}(h) > \nu\lVert \mathsf{D}h \rVert^2$인 $h \in V$가 있다. 두 쪽은 $V$에서 연속이고 $J_\Omega\varphi$($\varphi \in \mathcal{V}$) 전체는 $V$에서 조밀하므로, $w_0 = J_\Omega\varphi$가
$$
\delta = \mathcal{Q}(w_0) - \nu\lVert \mathsf{D}w_0 \rVert^2 > 0
$$
인 $\varphi \in \mathcal{V}$가 있다. $w$를 에너지 부등식을 만족하고 $w(0) = w_0$인 흔들림이라 하자. $\mathcal{Q}(w) \le L\lVert w \rVert^2$은 유계이므로 에너지 부등식에서 $\limsup_{t \to 0}\lVert w(t) \rVert \le \lVert w_0 \rVert$이고, 약하게 연속이고 소산이 유한한 함수의 (6)에 의해 $H$에서 $w(t) \to w_0$이다. 흔들림의 등식을 $v = w_0 = J_\Omega\varphi$에 쓰자. 거의 모든 시각에서 부분적분에 의해 $\langle \mathsf{D}w, \mathsf{D}w_0 \rangle = -\langle w, J_\Omega\operatorname{lap}\varphi \rangle$이므로 피적분함수는
$$
\begin{aligned}
&\nu\langle w, J_\Omega\operatorname{lap}\varphi \rangle - B_\varphi(w, w) \\
&\quad - q(w, w_0)
\end{aligned}
$$
이다. 세 항은 모두 $w$의 $H$의 노름에 대하여 연속이므로 $s \to 0$일 때 이 값은 $w = w_0$일 때의 값
$$
\begin{aligned}
&-\nu\lVert \mathsf{D}w_0 \rVert^2 - b(w_0, w_0, w_0) \\
&\quad - q(w_0, w_0) = \delta
\end{aligned}
$$
로 수렴한다. 그러므로 $\langle w(t), w_0 \rangle = \lVert w_0 \rVert^2 + \delta t + o(t)$이다. $w_0 \ne 0$이고 작은 $t > 0$에서
$$
\lVert w(t) \rVert \ge \frac{\langle w(t), w_0 \rangle}{\lVert w_0 \rVert} > \lVert w_0 \rVert
$$
이다. 그런 $w$가 있다는 것은 $(*)$이다.
:::

## 예시와 반례

:::example[벽 사이의 층밀림]
두 벽 $x_2 = 0$과 $x_2 = d$ 사이에 드는 유계 영역에서 바탕 흐름이 $U = (\gamma x_2, 0)$($n = 3$이면 $(\gamma x_2, 0, 0)$), $\gamma > 0$이라 합니다. $e(U)$의 $0$이 아닌 성분은 $\frac{\gamma}{2}$ 둘뿐이므로 $-\langle e(U)\xi, \xi \rangle = -\gamma\xi_1\xi_2 \le \frac{\gamma}{2}|\xi|^2$이고 $\Lambda = \frac{\gamma}{2}$입니다. (2)의 (i)에서 $\nu_E(U) \le \frac{\gamma d^2}{2\pi^2}$이므로
$$
\frac{\gamma d^2}{\nu} < 2\pi^2 \approx 19.7
$$
이면 영역의 경계에서 $0$인 흔들림은 크기에 상관없이 사라집니다. 왼쪽은 벽의 속도 차 $\gamma d$와 너비 $d$로 만든 레이놀즈 수입니다. 거친 어림 두 개를 이어 쓴 것이므로 이 수는 충분조건일 뿐이고, 실제의 한계는 더 클 수 있습니다.
:::

:::example[주기 상자에서 위와 아래로 누르기]
$n = 2$인 주기 상자에서 $U = (\sin x_2, 0)$입니다. 이것은 힘 $(\nu\sin x_2, 0)$을 받는 정상 흐름입니다. $\Lambda = \frac12$이고 $\lambda_1 = 1$이므로 $\nu_E(U) \le \frac12$입니다. 한편 흐름 함수가
$$
\psi = \sin x_1 + \frac{1}{\sqrt2}\cos x_1\sin x_2
$$
인 $h = (\partial_2\psi, -\partial_1\psi)$에서
$$
\begin{gathered}
\mathcal{Q}(h) = -\int_Q\cos x_2\,h_1h_2 = \frac{\pi^2}{\sqrt2}, \\
\lVert \mathsf{D}h \rVert^2 = 4\pi^2
\end{gathered}
$$
이므로 $\nu_E(U) \ge \frac{\sqrt2}{8} \approx 0.177$입니다. 파동의 수를 늘려 컴퓨터로 계산하면 $\nu_E(U)$는 약 $0.192$입니다. 그래서 $\nu > \frac12$이면 모든 흔들림이 사라지고, $\nu < 0.176$이면 이 $h$ 자신이 처음에 에너지가 커지는 흔들림의 처음 속도입니다. $h$의 성분은 주기 다항식이므로 (4)의 증명을 그대로 쓸 수 있습니다.
:::

:::counterexample[처음에 자란다고 해서 불안정한 것은 아니다]
미지수가 둘인 방정식 $x' = -x + 10y$, $y' = -2y$를 봅시다. $(1, 1)$에서 시작하면 처음에
$$
\begin{aligned}
&\frac{d}{dt}\,\frac12(x^2 + y^2) \\
&\ = -x^2 + 10xy - 2y^2 = 7 > 0
\end{aligned}
$$
이어서 크기가 커집니다. 그러나 해는 $y = e^{-2t}$, $x = 11e^{-t} - 10e^{-2t}$이고 결국 $0$으로 갑니다. 에너지가 커지는 방향이 있다는 것과 흔들림이 끝내 커진다는 것은 다릅니다. (4)도 짧은 시간의 말입니다.
:::

:::remark[3차원에서 조심할 것]
$n = 3$일 때 (3)은 지수적으로 사라지는 흔들림이 있다고 말하고, 모든 흔들림이 그렇다고 말하지 않습니다. 시각 $0$에서 시작하는 에너지 부등식만으로는 도중의 시각에서 시작하는 부등식을 얻지 못하기 때문입니다.
:::

## 확인 질문

:::check[U 에 일정한 속도를 더하면 ν_E(U) 는 어떻게 되는가?]
변하지 않습니다. $\mathcal{Q}$는 $U$의 기울기만으로 정해집니다. 흐름 전체가 빨라지는 것은 흔들림에 에너지를 주지 않습니다.
:::

:::check[흔들림끼리의 비선형항이 판정에 나타나지 않는데도 모든 크기의 흔들림을 다룰 수 있는 까닭은 무엇인가?]
$b(w, w, w) = 0$이므로 그 항은 흔들림의 크기와 상관없이 에너지를 바꾸지 않기 때문입니다. 작아서 버린 것이 아니라 정확히 $0$입니다. 남은 두 항은 모두 2차식이어서 비교의 결과가 크기에 따르지 않습니다.
:::

:::check[U 의 대칭인 부분 e(U) 만 중요하고 회전하는 부분은 중요하지 않은 까닭은 무엇인가?]
$\sum_{i,j}\partial_jU_i\,h_jh_i$에서 반대칭인 부분은 지워지기 때문입니다. 통째로 도는 흐름은 $e(U) = 0$이므로 $\nu_E(U) = 0$이고, 점성이 아무리 작아도 (3)의 흔들림은 사라집니다.
:::
