---
title: 모저의 정리
title_en: "Moser's Theorem"
aliases: ["부피형식에 관한 모저의 정리", "모저의 방법", "부피형식의 분류", "Moser's theorem on volume forms", "Moser's trick", "Moser stability"]
kind: theorem
field: differential-geometry
msc: ["58A10", "53D35", "57R50"]
level: grad
summary: "콤팩트한 연결 다양체에서 전체 부피가 같은 두 부피형식은 항등사상에서 출발하는 등위이동으로 서로 옮겨짐을 증명한다. 두 형식을 잇는 선분을 따라가며 형식을 그대로 두는 시간에 따르는 벡터장을 찾는 방법을 쓰고, 같은 방법으로 심플렉틱 형식의 경우를 얻는다."
requires: [abstract-smooth-manifold, abstract-oriented-manifold, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, interior-product-and-lie-derivative-of-forms, cartan-formula, isotopy-and-time-dependent-fields, integral-of-a-form-on-a-manifold, de-rham-cohomology, top-cohomology-and-degree, determinant-of-transpose, extreme-value-theorem-for-compact-spaces, connected-space, de-rham-cohomology-of-spheres]
proof: full
sources:
  - ref: cannas-symplectic-geometry
    loc: "1.4 Moser's Trick, Definition 1.6과 Theorem 1.7, p.10–12"
    checked: original
    note: "출처의 Theorem 1.7은 코호몰로지류가 일정한 심플렉틱 형식의 매끄러운 족에 관한 것이고, (3)은 그 가운데 두 형식을 잇는 선분의 경우이다. 등위이동의 벡터장에 대한 방정식을 세워 푸는 길이 같고, 이 항목의 (1)은 그 방법에 최고 차수의 코호몰로지 계산을 더한다. p.12의 예는 콤팩트하고 방향이 있는 2차원 다양체에서 전체 넓이가 같은 두 형식을 다루며, (1)의 2차원인 경우이고 예시 '곡면의 넓이 형식'과 같은 대상이다. 콤팩트하지 않으면 등위이동이 있는지를 따로 확인해야 한다는 p.12의 말은 반례 '콤팩트가 아닐 때'와 이어진다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
부피형식 $\mu$와 그것이 정하는 방향 $o^\mu$는 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]], 적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]], 등위이동은 [[isotopy-and-time-dependent-fields|시간에 따르는 벡터장과 등위이동]], 코호몰로지류는 [[de-rham-cohomology|드람 코호몰로지]]의 것이다. $M$은 공집합이 아니고 경계가 없는 콤팩트 $m$차원 [[abstract-smooth-manifold|매끄러운 다양체]]이다.

**전체 부피.** $\mu$가 $M$의 부피형식일 때 방향 $o^\mu$에 대한 적분 $\int_M \mu$를 $\mu$의 **전체 부피**라 하고 $\operatorname{vol}(\mu)$로 쓴다. 이것은 양수이고 $\operatorname{vol}(-\mu) = \operatorname{vol}(\mu)$이다.

**심플렉틱 형식.** $\omega \in \Omega^2(M)$이 $p$에서 **비퇴화**라는 것은 모든 $w \in T_pM$에서 $\omega_p(v, w) = 0$인 $v \in T_pM$이 $0$뿐이라는 뜻이다. 모든 점에서 비퇴화인 닫힌 $2$-형식을 $M$ 위의 **심플렉틱 형식**이라 한다.

다음이 성립한다.

1. (**모저의 정리**) $M$이 [[connected-space|연결]]이고 $\omega_0$, $\omega_1$이 $M$의 부피형식이며 방향 $o^{\omega_0}$에 대하여 $\int_M \omega_0 = \int_M \omega_1$이라 하자. 그러면 $[0, 1]$을 포함하는 열린구간 $I$와 $M$의 등위이동 $(\varphi_t)_{t \in I}$가 있어 모든 $t \in I$에서
   $$
   \varphi_t^*\bigl((1 - t)\omega_0 + t\omega_1\bigr) = \omega_0
   $$
   이다. 특히 $\varphi_1^*\omega_1 = \omega_0$이고 $\varphi_1$은 항등사상에서 출발하는 등위이동의 끝이다.
2. (부피형식의 분류) $M$이 연결이고 $\omega_0$, $\omega_1$이 $M$의 부피형식이라 하자.
   - (i) $\varphi^*\omega_1$이 $\omega_0$이거나 $-\omega_0$인 미분동형 $\varphi : M \to M$이 있는 것은 정확히 $\operatorname{vol}(\omega_0) = \operatorname{vol}(\omega_1)$일 때이다.
   - (ii) $\omega_0$과 $\omega_1$이 같은 방향을 정하면 $\varphi^*\omega_1 = \omega_0$인 미분동형이 있는 것은 정확히 $\operatorname{vol}(\omega_0) = \operatorname{vol}(\omega_1)$일 때이다.
   - (iii) 둘이 반대 방향을 정하면 $\varphi^*\omega_1 = \omega_0$인 미분동형이 있는 것은 정확히, $\operatorname{vol}(\omega_0) = \operatorname{vol}(\omega_1)$이고 방향을 뒤집는 미분동형 $M \to M$이 있을 때이다.
3. (심플렉틱 형식) $\omega_0$, $\omega_1$이 $M$ 위의 심플렉틱 형식이고 $[\omega_0] = [\omega_1]$이며 $0 \le t \le 1$인 모든 $t$에서 $(1 - t)\omega_0 + t\omega_1$이 모든 점에서 비퇴화라 하자. 그러면 (1)과 같은 $I$와 등위이동이 있다. $M$이 연결일 필요는 없다.
:::

:::english
Let $M$ be a nonempty compact $m$-manifold without boundary. For a volume form $\mu$ let $\operatorname{vol}(\mu) > 0$ be its integral for the orientation it defines.

1. (**Moser's theorem**) Let $M$ be connected and let $\omega_0$, $\omega_1$ be volume forms with $\int_M \omega_0 = \int_M \omega_1$ for the orientation of $\omega_0$. Then there are an open interval $I \supseteq [0, 1]$ and an isotopy $(\varphi_t)_{t \in I}$ of $M$ with $\varphi_t^*((1 - t)\omega_0 + t\omega_1) = \omega_0$. In particular $\varphi_1^*\omega_1 = \omega_0$.
2. (Classification) For connected $M$ there is a diffeomorphism with $\varphi^*\omega_1 = \pm\omega_0$ if and only if $\operatorname{vol}(\omega_0) = \operatorname{vol}(\omega_1)$. The sign can be taken to be $+$ when the two forms define the same orientation. When they define opposite orientations, $\varphi^*\omega_1 = \omega_0$ is possible exactly when the volumes agree and $M$ has an orientation-reversing diffeomorphism.
3. (Symplectic forms) The conclusion of (1) holds for symplectic forms $\omega_0$, $\omega_1$ with $[\omega_0] = [\omega_1]$ if $(1 - t)\omega_0 + t\omega_1$ is nondegenerate for all $0 \le t \le 1$.
:::

## 직관

부피형식은 다양체에 뿌린 밀도입니다. 두 밀도의 총량이 같다면 다양체를 천천히 주물러 한 밀도를 다른 밀도로 바꿀 수 있을 것 같습니다. 모저의 정리는 그것이 정말 된다고 말합니다. 그래서 콤팩트한 연결 다양체의 부피형식에는 총량 말고는 미분동형으로 가릴 수 있는 성질이 없습니다. 길이나 각을 재는 계량에는 곡률처럼 좌표를 바꾸어도 남는 양이 있는 것과 다릅니다.

주무르는 방법은 흐름의 말로 찾습니다. 밀도를 $\omega_0$에서 $\omega_1$로 시간에 비례해 바꾸면서 점들을 벡터장 $X_t$를 따라 움직입니다. 점을 따라가며 본 형식이 변하지 않으려면, 밀도가 바뀌는 속도 $\omega_1 - \omega_0$을 흐름이 실어 나르는 양이 꼭 상쇄해야 합니다. 카르탕의 공식으로 쓰면 이 조건은 $d(X_t \lrcorner \omega_t) = -(\omega_1 - \omega_0)$입니다. 총량이 같다는 가정이 오른쪽을 완전 형식으로 만들어 주고, $\omega_t$가 부피형식이므로 $X_t$를 대수적으로 풀 수 있습니다. 미분방정식을 푸는 일은 흐름을 만드는 데에만 남습니다.

## 증명

:::idea
$\omega_1 - \omega_0 = d\eta$로 쓰고 $X_t \lrcorner \omega_t = -\eta$인 시간에 따르는 벡터장 $X_t$를 찾는다. 그 등위이동으로 $\omega_t$를 당긴 것은 $t$에 따르지 않는다.
:::

:::hint
$m$차원 벡터공간에서 $0$이 아닌 $m$-교대형식 $\alpha$에 $v$를 끼워 넣는 사상 $v \to v \lrcorner \alpha$는 어떤 두 공간 사이의 사상이고 두 공간의 차원은 얼마인가?
:::

:::hint
시간에 따르는 형식을 당긴 $\varphi_t^*\omega_t$의 미분계수를 카르탕의 공식의 (3)으로 계산하라.
:::

:::proof
**(공통 부분).** $\omega_0, \omega_1 \in \Omega^l(M)$이 닫힌 형식이고 $\omega_1 - \omega_0 = d\eta$, $\eta \in \Omega^{l-1}(M)$이며 $l \ge 1$이라 하자. $\omega_t = (1 - t)\omega_0 + t\omega_1$로 쓴다. $I$가 $[0, 1]$을 포함하는 열린구간이고
$$
X_t \lrcorner \omega_t = -\eta \quad (t \in I) \qquad (\ast)
$$
인 시간에 따르는 벡터장 $(X_t)_{t \in I}$가 있으면 결론이 성립함을 보인다. $M$이 콤팩트하므로 시간에 따르는 벡터장과 등위이동의 (3)과 (4)에 의해 $\varphi_0$이 항등사상이고 $\frac{d}{dt}\varphi_t(p) = X_t(\varphi_t(p))$인 등위이동 $(\varphi_t)_{t \in I}$가 있다. [[cartan-formula|카르탕의 공식]]의 (3)의 (ii)와 (1)에 의해, $d\omega_t = 0$이므로
$$
\begin{aligned}
&\frac{d}{dt}\varphi_t^*\omega_t \\
&\ = \varphi_t^*\bigl(L_{X_t}\omega_t + \partial_t\omega_t\bigr) \\
&\ = \varphi_t^*\bigl(d(X_t \lrcorner \omega_t) + \omega_1 - \omega_0\bigr) \\
&\ = \varphi_t^*(-d\eta + d\eta) = 0
\end{aligned}
$$
이다. 그러므로 점마다 $(\varphi_t^*\omega_t)_p$는 $t$에 따르지 않고 $t = 0$에서의 값 $(\omega_0)_p$와 같다.

**(1).** $m = 0$이면 연결인 $M$은 한 점이고 가정에서 $\omega_0 = \omega_1$이므로 항등사상들로 이루어진 등위이동이면 된다. $m \ge 1$이라 하고 $M$에 방향 $o^{\omega_0}$을 준다. 추상 다양체의 방향과 부피형식의 (2)의 (i)에 의해 $\omega_1 = h\omega_0$인 $h \in C^\infty(M)$이 있고 $h$는 $0$이 되지 않는다. $M$이 연결이므로 $h$의 부호는 일정하고, $\int_M h\omega_0 = \int_M \omega_0 > 0$이므로 $h > 0$이다. $M$이 콤팩트하므로 $h$는 [[extreme-value-theorem-for-compact-spaces|최솟값과 최댓값]] $0 < a \le b$를 갖는다.
$$
\begin{aligned}
&\omega_t = h_t\omega_0, \\
&h_t = 1 + t(h - 1)
\end{aligned}
$$
이고, $I$를 $1 + t(a - 1) > 0$이고 $1 + t(b - 1) > 0$인 실수 $t$ 전체의 집합이라 하자. 이것은 열린구간이고, $0 \le t \le 1$이면 $1 + t(a - 1) = (1 - t) + ta > 0$이고 $b$에서도 그러하므로 $[0, 1]$을 포함한다. $t \in I$이면 $1 + t(s - 1)$은 $s$의 일차함수이므로 $a \le h \le b$인 모든 값에서 양수이고, $\omega_t$는 부피형식이다.

$\int_M (\omega_1 - \omega_0) = 0$이므로 [[top-cohomology-and-degree|최고 차수의 코호몰로지와 사상의 차수]]의 (1)에 의해 $\omega_1 - \omega_0 = d\eta$인 $\eta \in \Omega^{m-1}(M)$이 있다. 부피형식은 최고 차수이므로 닫힌 형식이다.

$(\ast)$를 풀자. 차트 $(U, x)$에서
$$
\begin{aligned}
\omega_t &= f_t\,dx_1 \wedge \dots \wedge dx_m, \\
\eta &= \sum_{i=1}^{m} \eta_i\,dx_1 \wedge \dots \\
&\qquad \wedge \widehat{dx_i} \wedge \dots \wedge dx_m
\end{aligned}
$$
로 쓰면 $t \in I$에서 $f_t$는 $0$이 되지 않는다. $X_t$의 성분을 $X_t^i$라 하면 [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기]]의 (1)의 (iii)에 의해 $X_t \lrcorner \omega_t$의 $\widehat{dx_i}$ 항의 계수는 $(-1)^{i-1}f_tX_t^i$이다. 그러므로 $(\ast)$의 해는
$$
X_t^i = \frac{(-1)^i\,\eta_i}{f_t}
$$
하나뿐이고 $(t, p)$의 매끄러운 함수이다. 해가 하나뿐이므로 서로 다른 차트의 해는 겹치는 곳에서 같고, 이들이 시간에 따르는 벡터장 $(X_t)_{t \in I}$를 이룬다.

**(2).** $\varphi$가 미분동형이고 $\varepsilon \in \{1, -1\}$이며 $\varphi^*\omega_1 = \varepsilon\omega_0$이라 하자. 방향 $o^{\varepsilon\omega_0}$을 준 $M$에서 방향 $o^{\omega_1}$을 준 $M$으로 가는 $\varphi$는 방향을 지키므로 다양체 위의 적분의 (2)의 (ii)에 의해 $\operatorname{vol}(\omega_0) = \operatorname{vol}(\varepsilon\omega_0) = \operatorname{vol}(\omega_1)$이다. 이것이 세 명제에서 부피가 같아야 한다는 쪽이다.

거꾸로 전체 부피가 같다고 하자. 같은 방향을 정하면 (1)에 의해 $\varphi_1^*\omega_1 = \omega_0$이다. 이것이 (ii)이다. 반대 방향을 정하면 $-\omega_1$이 $\omega_0$과 같은 방향을 정하고 전체 부피가 같으므로 (1)에 의해 $\varphi^*(-\omega_1) = \omega_0$인 $\varphi$가 있다. $M$이 연결이므로 두 부피형식은 같은 방향이나 반대 방향을 정하고, (i)이 나온다.

(iii) 반대 방향을 정하고 $\varphi^*\omega_1 = \omega_0$이면 $\omega_1$은 $o^{\omega_0}$에 대해 음의 부피형식이므로 $\varphi$는 방향 $o^{\omega_0}$을 뒤집는다. 거꾸로 전체 부피가 같고 $\psi : M \to M$이 방향을 뒤집는 미분동형이면, $\psi^*\omega_1$은 $\omega_0$과 같은 방향을 정하고 전체 부피가 $\operatorname{vol}(\omega_1) = \operatorname{vol}(\omega_0)$이다. (ii)에 의해 $\varphi^*\psi^*\omega_1 = \omega_0$인 $\varphi$가 있고 $\psi \circ \varphi$가 구하는 것이다.

**(3).** $[\omega_0] = [\omega_1]$이므로 $\omega_1 - \omega_0 = d\eta$인 $\eta \in \Omega^1(M)$이 있다. $m = 0$이면 $\omega_0 = \omega_1 = 0$이므로 항등사상들이면 된다. $m \ge 1$이라 하자. 차트에서 $\omega_t$의 성분 $(\omega_t)_p\bigl(\frac{\partial}{\partial x_i}, \frac{\partial}{\partial x_j}\bigr)$을 $(i, j)$ 성분으로 하는 반대칭행렬을 $A_t(p)$라 하면, $\omega_t$가 $p$에서 비퇴화인 것은 정확히 $\det A_t(p) \ne 0$일 때이다. 그래서
$$
\begin{aligned}
&Q = \{(t, p) \in [-1, 2] \times M : \\
&\quad \omega_t \text{가 } p \text{에서 비퇴화가 아니다}\}
\end{aligned}
$$
는 콤팩트 공간 $[-1, 2] \times M$의 닫힌집합이고, 그것을 $[-1, 2]$로 사영한 것은 콤팩트 집합이며 가정에 의해 $[0, 1]$과 만나지 않는다. 그러므로 $[0, 1]$을 포함하고 이 집합과 만나지 않는 열린구간 $I \subseteq (-1, 2)$가 있다. $t \in I$이면 $\omega_t$는 모든 점에서 비퇴화이다. $(\ast)$는 차트에서 $X_t$의 성분의 열 $v$에 대한 방정식 $v^TA_t = -(\eta_1, \dots, \eta_m)$이고, $A_t(p)$의 역행렬의 성분은 $(t, p)$의 매끄러운 함수이므로 매끄러운 해가 꼭 하나 있다. (1)에서처럼 이들이 시간에 따르는 벡터장을 이루고, 공통 부분을 쓴다.
:::

## 예시와 반례

:::example[원]
$\mathbb{S}^1$에서 $\omega_0 = \lambda$가 [[de-rham-cohomology-of-spheres|각 형식]]이고 $\omega_1 = h\lambda$, $h > 0$, $\int \omega_1 = 2\pi$라 합시다. 각이 $\theta$인 점을 각이 $\int_0^\theta h$인 점으로 보내는 $\Phi$는 전체 각이 $2\pi$이므로 잘 정해지고 $\Phi^*\lambda = h\lambda$입니다. 그러므로 $\varphi = \Phi^{-1}$이면 $\varphi^*\omega_1 = \omega_0$입니다. $1$차원에서는 적분 한 번으로 답이 나오고, 높은 차원에서는 흐름이 이 적분을 대신합니다.
:::

:::example[곡면의 넓이 형식]
$M$이 콤팩트한 연결 곡면이면 $2$-형식이 비퇴화라는 것과 부피형식이라는 것은 같은 말입니다. 같은 방향을 정하는 두 넓이 형식에서는 선분 $(1 - t)\omega_0 + t\omega_1$이 늘 비퇴화이므로 (3)의 둘째 가정은 저절로 성립하고, 류가 같다는 것은 전체 넓이가 같다는 것입니다. 구면을 찌그러뜨린 달걀 모양의 곡면도, 전체 넓이를 맞추어 늘이거나 줄이면, 넓이만 보아서는 둥근 구면과 구별되지 않습니다.
:::

:::example[심플렉틱 형식이 있는 차원]
크기가 홀수인 반대칭행렬 $A$는 [[determinant-of-transpose|전치행렬의 행렬식]]이 같다는 것에서 $\det A = -\det A$이므로 가역이 아닙니다. 그래서 (3)은 $m$이 짝수일 때만 내용이 있습니다. $m \ge 4$이면 심플렉틱 형식은 차수가 $2$이므로 $M$ 위에서 적분할 수 없습니다. 그래서 (3)의 가정은 적분 하나가 아니라 류의 등식입니다.
:::

:::counterexample[콤팩트가 아닐 때]
$\mathbb{R}$에서 $\omega_0 = dx$, $\omega_1 = e^{-x^2}dx$라 하면 차이는 완전 형식이고 선분 위의 형식은 모두 부피형식입니다. 그러나 $\varphi^*\omega_1 = \omega_0$인 미분동형은 없습니다. 있다면 길이가 $n$인 구간의 상의 $\omega_1$에 대한 길이가 $n$이어야 하는데 $\omega_1$의 전체 길이는 유한합니다. $0 \le t \le 1$에서 $(\ast)$를 만족하는 벡터장은 여기서도 있지만, 그것을 따라가면 $t$가 $1$에 이르기 전이나 이를 때 끝없이 멀어지는 점이 있습니다.
:::

## 확인 질문

:::check[(1)에서 $M$이 연결이 아니고 전체 적분만 같으면 결론이 성립하는가?]
성립하지 않을 수 있습니다. 등위이동은 연결 성분을 자기 자신으로 보내므로 성분마다 적분이 같아야 합니다. 원 둘의 서로소 합집합에서 적분이 $(1, 3)$인 부피형식과 $(2, 2)$인 부피형식은 합이 같지만 옮길 수 없습니다.
:::

:::check[증명에서 $\eta$를 $\eta + d\zeta$로 바꾸면 무엇이 달라지는가?]
$d\eta$는 그대로이므로 결론은 같고 벡터장과 등위이동이 달라집니다. 정리의 $\varphi_1$은 하나로 정해지지 않습니다.
:::
