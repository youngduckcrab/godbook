---
title: 물질 미분
title_en: The Material Derivative
aliases: [상태의 물질 미분, 당긴 해의 도함수, material derivative, Lagrangian derivative of the state]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "49Q10", "35B30"]
level: undergrad
summary: 움직이는 영역에서 푼 푸아송 방정식의 해를 처음의 영역으로 당긴 것은 섭동의 크기에 대하여 미분가능하다. 그 도함수인 물질 미분은 처음의 영역에서 오른쪽만 바꾼 푸아송 문제의 약한 해이고, 변형장에 대하여 선형이며, 영역 안쪽에서 변형장이 갖는 값에도 의존한다.
requires: [pulled-back-poisson-problem, derivatives-of-the-perturbation-coefficients, differentiable-family-of-weak-problems, vector-fields-and-forms, multiplication-operators-on-l2-of-an-open-set, poincare-friedrichs-inequality, cauchy-schwarz-inequality, heine-borel-in-rn, derivative-of-a-domain-integral, square-integrable-functions-on-an-open-set, classical-and-weak-solutions, l2-space-of-an-open-set]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, 식 (3.19), Lemma 3.8 (p.11), 식 (3.20) 뒤의 A′(0) (p.12), §2 의 첫 문단 (p.4)"
    checked: original
    note: "Lemma 3.8 은 당긴 해와 처음 해의 차가 t 의 상수배 이하라는 것을 표준적인 결과라고만 적는다. 출처의 방법은 물질 미분을 셈하지 않고 모양 미분을 얻는 것이다(p.4). 이 항목은 차의 크기만이 아니라 도함수가 있다는 것을 증명하고, 그것이 만족하는 방정식을 적는다. 방정식에 나오는 A′(0) 은 출처 p.12 의 것과 같고, 경계값은 0 으로 둔다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $V$, $T_t$, $d$, $u_t$, $u = u_0$, 당긴 해 $\hat{u}_t = T_t^*u_t$, 형식 $a_t$와 범함수 $\ell_t$, $\mathbf{H}^1_0(\Omega)$의 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$는 [[pulled-back-poisson-problem|고정한 영역으로 당긴 푸아송 문제]]의 것이다. 여기서는 $f : \mathbb{R}^n \to \mathbb{R}$가 연속미분가능하다고 한다. $A'(0) = \operatorname{div} V\,I_n - [DV] - [DV]^T$는 [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 것이고, "$0$에서 고르게 미분가능"은 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]]의 것이다. $\operatorname{div}$와 $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다. $v, w \in \mathbf{H}^1_0(\Omega)$에 대하여
$$
\begin{aligned}
a'(v, w) &= \langle \mathsf{M}_{A'(0)}\mathsf{D}v, \mathsf{D}w \rangle, \\
\ell'(w) &= \langle J_\Omega \operatorname{div}(fV), w \rangle
\end{aligned}
$$
로 둔다. $\operatorname{div}(fV) = f\operatorname{div} V + \langle \operatorname{grad} f, V \rangle$이다.

1. (형식과 하중의 미분) 모임 $(a_t)$와 $(\ell_t)$는 $0$에서 고르게 미분가능하고 도함수는 각각 $a'$과 $\ell'$이다.
2. (물질 미분) 모든 $w \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \begin{aligned}
   \langle \mathsf{D}\dot{u}, \mathsf{D}w \rangle &= \langle J_\Omega \operatorname{div}(fV), w \rangle \\
   &\quad - \langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}w \rangle
   \end{aligned}
   $$
   인 $\dot{u} \in \mathbf{H}^1_0(\Omega)$가 정확히 하나 있다. 모든 양수 $\varepsilon$에 대하여 양수 $\tau$가 있어, $|t| < \tau$이면 $|t|\,M_V < 1$이고
   $$
   \lVert \mathsf{D}(\hat{u}_t - u - t\dot{u}) \rVert \le \varepsilon|t|
   $$
   이다. $\dot{u}$를 $V$ 방향의 **물질 미분**(material derivative)이라 한다. 어느 변형장의 것인지 밝힐 때는 $\dot{u}[V]$로 쓴다.
3. ($V$에 대한 의존) $V$, $W$가 변형장이고 $c$가 실수이면 $\dot{u}[cV + W] = c\,\dot{u}[V] + \dot{u}[W]$이다. $\Omega$의 모든 점에서 $V(x) = W(x)$이면 $\dot{u}[V] = \dot{u}[W]$이고, 특히 $\Omega$에서 $V$가 영벡터이면 $\dot{u}[V] = 0$이다.
4. (경계의 값만으로는 정해지지 않는다) $\partial\Omega$의 모든 점에서 $V$가 영벡터이지만 $\dot{u}[V] \ne 0$인 $\Omega$, $f$, $V$가 있다.
:::

:::english
Let $\Omega$, $V$, $T_t$, $d$, $u_t$, $u = u_0$, the pulled-back solution $\hat{u}_t = T_t^*u_t$, the forms $a_t$, the functionals $\ell_t$ and the inner product $\langle \mathsf{D}v, \mathsf{D}w \rangle$ on $\mathbf{H}^1_0(\Omega)$ be those of the entry on the pulled-back Poisson problem. Here $f : \mathbb{R}^n \to \mathbb{R}$ is assumed continuously differentiable. The matrix $A'(0) = \operatorname{div} V\,I_n - [DV] - [DV]^T$ is that of the entry on the coefficients of a perturbation, and "uniformly differentiable at $0$" is that of the entry on differentiable families of weak problems. For $v, w \in \mathbf{H}^1_0(\Omega)$ put
$$
\begin{aligned}
a'(v, w) &= \langle \mathsf{M}_{A'(0)}\mathsf{D}v, \mathsf{D}w \rangle, \\
\ell'(w) &= \langle J_\Omega \operatorname{div}(fV), w \rangle .
\end{aligned}
$$
Here $\operatorname{div}(fV) = f\operatorname{div} V + \langle \operatorname{grad} f, V \rangle$.

1. (Derivatives of the forms and of the loads) The families $(a_t)$ and $(\ell_t)$ are uniformly differentiable at $0$, with derivatives $a'$ and $\ell'$.
2. (Material derivative) There is exactly one $\dot{u} \in \mathbf{H}^1_0(\Omega)$ such that, for every $w \in \mathbf{H}^1_0(\Omega)$,
   $$
   \begin{aligned}
   \langle \mathsf{D}\dot{u}, \mathsf{D}w \rangle &= \langle J_\Omega \operatorname{div}(fV), w \rangle \\
   &\quad - \langle \mathsf{M}_{A'(0)}\mathsf{D}u, \mathsf{D}w \rangle .
   \end{aligned}
   $$
   For every $\varepsilon > 0$ there is $\tau > 0$ such that, if $|t| < \tau$, then $|t|\,M_V < 1$ and
   $$
   \lVert \mathsf{D}(\hat{u}_t - u - t\dot{u}) \rVert \le \varepsilon|t| .
   $$
   We call $\dot{u}$ the **material derivative** in the direction $V$, written $\dot{u}[V]$ when the deformation field is to be shown.
3. (Dependence on $V$) If $V$, $W$ are deformation fields and $c$ is real, then $\dot{u}[cV + W] = c\,\dot{u}[V] + \dot{u}[W]$. If $V(x) = W(x)$ at every point of $\Omega$, then $\dot{u}[V] = \dot{u}[W]$; in particular $\dot{u}[V] = 0$ if $V$ is the zero vector on $\Omega$.
4. (The boundary values do not determine it) There are $\Omega$, $f$ and $V$ such that $V$ is the zero vector at every point of $\partial\Omega$ but $\dot{u}[V] \ne 0$.
:::

## 직관

강물의 온도를 재는 방법은 둘입니다. 강가의 한 자리에 온도계를 꽂아 둘 수도 있고, 온도계를 배에 싣고 물과 함께 떠내려가며 잴 수도 있습니다. 물질 미분은 뒤의 방법입니다. 점 $x$가 $T_t(x)$로 옮겨 갈 때 그 점을 따라가며 읽은 해의 값이 $\hat{u}_t$이고, 그 값이 변하는 빠르기가 $\dot{u}$입니다.

앞의 방법에는 경계 근처에서 곤란한 점이 있습니다. 영역이 움직이면 어떤 점은 $u$의 영역에는 들지만 $u_t$의 영역에는 들지 않아 값을 견줄 수 없습니다. 따라가며 재면 $t$가 작을 때 그런 일이 없습니다. 그 대신 점을 어떻게 밀었는지가 결과에 섞입니다. (4)가 말하는 것이 이것입니다. 영역이 전혀 바뀌지 않아도 안쪽의 점을 밀면 물질 미분은 $0$이 아닐 수 있습니다.

## 증명

:::idea
움직이는 영역의 문제를 이미 고정된 공간의 문제로 바꾸어 놓았으므로, 형식과 하중이 고르게 미분가능하다는 것만 확인하면 상태를 미분하는 정리가 나머지를 해 준다.
:::

:::hint
형식의 차 $a_t - a_0 - ta'$은 행렬 $A(t) - I_n - tA'(0)$을 곱한 형식입니다. 하중의 차에는 점마다의 어림을 폐포 $\overline{\Omega}$에서 쓰십시오.
:::

:::hint
(4)에서는 해가 다항식인 원판을 잡고, 가장자리에서 $0$이 되는 변형장을 고르십시오. $\hat{u}_t$를 바로 적을 수 있습니다.
:::

:::proof
"당김 ($k$)"는 고정한 영역으로 당긴 푸아송 문제의, "모임 ($k$)"는 매개변수를 갖는 약한 문제의 미분의, "곱 ($k$)"는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 번호이다. 푸앵카레–프리드릭스 부등식은 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)을 뜻한다. $\Omega$를 포함하는 닫힌 상자 $Q$를 하나 정한다.

**1의 증명.** 모임은 $0$에 가까운 $t$에서만 보면 되므로 $|t|\,M_V < 1$인 $t$에서 생각한다. 곱 (1), (5)에 의해 행렬을 곱하는 작용소는 행렬에 대하여 선형이므로
$$
\begin{aligned}
&a_t(v, w) - a_0(v, w) - t\,a'(v, w) \\
&\quad = \langle \mathsf{M}_{R(t)}\mathsf{D}v, \mathsf{D}w \rangle
\end{aligned}
$$
이다. 여기서 $R(t) = A(t) - I_n - tA'(0)$이다. 섭동의 행렬식과 계수행렬의 (3)의 $C$와 $t_0$에 대하여 $|t| \le t_0$이면 모든 점에서 $\lVert R(t)(x) \rVert_{\mathrm{op}} \le Ct^2$이므로, 곱 (5)의 (ii)와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 위의 값의 절댓값은 $C|t| \cdot |t|\,\lVert \mathsf{D}v \rVert\,\lVert \mathsf{D}w \rVert$ 이하이다. 양수 $\varepsilon$에 대하여 $C|t| \le \varepsilon$인 $t$에서 고르게 미분가능하다는 부등식이 성립한다. $a'$은 성분이 연속이고 $\Omega$에서 유계인 행렬로 정한 것이므로 유계인 쌍선형 형식이다.

$h_t = (f \circ T_t)\,\delta(t) - f - t\operatorname{div}(fV)$로 쓰면 $\ell_t(w) - \ell_0(w) - t\,\ell'(w) = \langle J_\Omega h_t, w \rangle$이다. 양수 $\varepsilon'$에 대하여, $\overline{\Omega}$는 콤팩트이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (1)에 의해 양수 $\tau$가 있어 $|t| < \tau$이면 $\overline{\Omega}$에서 $|h_t| \le \varepsilon'|t|$이다. [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (i)과 푸앵카레–프리드릭스 부등식에 의해
$$
\begin{aligned}
|\langle J_\Omega h_t, w \rangle| &\le \varepsilon'|t|\operatorname{vol}(Q)^{1/2}\lVert w \rVert \\
&\le \varepsilon'|t|\operatorname{vol}(Q)^{1/2}\frac{d}{\pi}\lVert \mathsf{D}w \rVert
\end{aligned}
$$
이다. 주어진 $\varepsilon$에 대하여 $\varepsilon'\operatorname{vol}(Q)^{1/2}\frac{d}{\pi} \le \varepsilon$인 $\varepsilon'$을 잡으면 된다. $\operatorname{div}(fV)$는 연속이므로 $\ell'$은 유계 범함수이다.

**2의 증명.** $a_0$은 $\mathbf{H}^1_0(\Omega)$의 내적이므로 상수 $1$로 강압적이다. (1)에 의해 모임 (4)를 쓸 수 있다. 그 (ii)의 등식은 $a_0(\dot{u}, w) = \ell'(w) - a'(u, w)$이고 이것이 진술의 등식이다. 당김 (2)에 의해 $\hat{u}_t$는 모든 $w$에서 $a_t(\hat{u}_t, w) = \ell_t(w)$를 만족하므로 모임 (4)의 상태이고, 그 (iii)이 어림이다.

**3의 증명.** $A'(0)$과 $\operatorname{div}(fV)$는 $V$에 대하여 선형이다. 그래서 $c\,\dot{u}[V] + \dot{u}[W]$는 변형장 $cV + W$에 대한 (2)의 등식을 만족하고, 그런 원소는 하나뿐이다. $\Omega$의 모든 점에서 $V = W$이면 $\Omega$는 열린집합이므로 $\Omega$에서 $DV = DW$이다. 그래서 (2)의 오른쪽이 같다. $W = 0$이면 오른쪽은 $0$이고 $\dot{u} = 0$이다.

**4의 증명.** $n = 2$, $\Omega = B(0, 1)$, $f = 1$이라 하고
$$
V(x) = (1 - \lVert x \rVert^2)^2x
$$
를 $\lVert x \rVert \le 1$에서의 값으로, 영벡터를 그 밖에서의 값으로 둔다. $s \ge 1$에서 $0$이고 $s \le 1$에서 $(1 - s)^2$인 함수는 연속미분가능하므로 $V$는 변형장이다. 원 $\partial\Omega$에서 $V$는 영벡터이므로 영역의 섭동의 (3)에 의해 $\Omega_t = \Omega$이고 $u_t = u$이다. $u_*(x) = \frac14(1 - \lVert x \rVert^2)$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며 $-\operatorname{lap} u_* = 1$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega u_*$이다. 따라서
$$
\begin{aligned}
\hat{u}_t &= J_\Omega(u_* \circ T_t) \\
&= u - \tfrac{t}{2}J_\Omega\langle x, V \rangle - \tfrac{t^2}{4}J_\Omega\lVert V \rVert^2
\end{aligned}
$$
이다. $\mathbf{L}^2(\Omega)$에서 $t^{-1}(\hat{u}_t - u)$는 $-\frac12J_\Omega\langle x, V \rangle$로 수렴하고, (2)와 푸앵카레–프리드릭스 부등식에 의해 $\dot{u}$로도 수렴한다. 그러므로
$$
\dot{u} = J_\Omega\bigl(-\tfrac12\lVert x \rVert^2(1 - \lVert x \rVert^2)^2\bigr)
$$
이다. 괄호 안은 $0 < \lVert x \rVert < 1$에서 $0$이 아닌 연속함수이므로 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)에 의해 $\dot{u} \ne 0$이다.
:::

## 예시와 반례

:::example[원판을 늘릴 때]
$n = 2$, $\Omega = B(0, R)$, $f = 1$이고 $\Omega$에서 $V(x) = x$라 합시다. $\Omega_t = B(0, (1 + t)R)$이고 $u_t$는 $\frac14((1 + t)^2R^2 - \lVert x \rVert^2)$이 주는 원소입니다. $x$ 자리에 $(1 + t)x$를 넣으면 $\hat{u}_t = (1 + t)^2u$이므로 $\dot{u} = 2u$입니다.

(2)의 방정식으로도 같은 값이 나옵니다. $\Omega$에서 $\operatorname{div} V = 2$이고 $A'(0) = 2I_2 - I_2 - I_2 = 0$이며 $\operatorname{div}(fV) = 2$이므로, $\dot{u}$는 하중이 $2$인 푸아송 문제의 약한 해입니다.
:::

:::counterexample[물질 미분은 자리에서 본 변화율이 아니다]
앞의 예에서 한 점 $x$를 정해 두고 $\frac14((1 + t)^2R^2 - \lVert x \rVert^2)$을 $t$로 미분하면 $0$에서의 값은 $\frac12R^2$입니다. 물질 미분을 주는 함수의 값 $\frac12(R^2 - \lVert x \rVert^2)$과는 원점에서만 같습니다. 두 값의 차 $-\frac12\lVert x \rVert^2$은 점이 $V(x) = x$를 따라 움직이면서 $u$의 값이 다른 자리로 간 몫, 곧 $u$의 그래디언트 $-\frac12x$와 $V(x)$의 내적입니다.
:::

## 확인 질문

:::check[하중 f 가 0 이면 물질 미분은 무엇인가?]
$0$입니다. $f = 0$이면 $u = 0$이고 $\operatorname{div}(fV) = 0$이므로 (2)의 오른쪽이 모두 $0$입니다. 실제로 모든 $t$에서 $u_t = 0$입니다.
:::

:::check[Ω 에서 V 가 상수벡터 b 이고 f 가 상수함수이면 물질 미분은 무엇인가? 이때 해는 움직이지 않는가?]
물질 미분은 $0$입니다. $\Omega$에서 $A'(0) = 0$이고 $\operatorname{div}(fV) = \langle \operatorname{grad} f, b \rangle = 0$이기 때문입니다. 해가 움직이지 않는 것은 아닙니다. $b \ne 0$이고 $\Omega$가 공집합이 아니면 영역과 해가 통째로 $tb$만큼 옮겨 갑니다. 점을 따라가며 읽으면 값이 그대로일 뿐입니다.
:::
