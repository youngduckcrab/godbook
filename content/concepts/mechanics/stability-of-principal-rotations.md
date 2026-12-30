---
title: 주축 회전의 안정
title_en: Stability of Rotations about Principal Axes
aliases: [가운데 축 정리, 중간 축 정리, 테니스 라켓 정리, 자니베코프 효과, intermediate axis theorem, tennis racket theorem, Dzhanibekov effect]
kind: theorem
field: mechanics
msc: ["70E50", "34D20"]
level: undergrad
summary: 물체가 주축 둘레로 일정하게 도는 회전을 조금 흔들었을 때 몸에서 본 각속도가 그 가까이에 머무는지를 모든 경우에 정한다. 주관성모멘트가 가장 크거나 가장 작은 축은 안정이고 가운데 축은 불안정이다. 두 주관성모멘트가 같은 경우와 안정이 회전 자체에 대하여 뜻하는 것도 밝힌다.
requires: [standard-inner-product, norm-in-inner-product-space, standard-basis, euler-rigid-body-equations, equilibrium-and-stability, angular-velocity, derivative-along-solutions, lyapunov-stability-theorem, instability-by-linearization]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "7.3.3 소절 Stability of a Free Asymmetric Top, 식 (7.43)–(7.48), pp.136–138"
    checked: original
    note: "출처는 세 주관성모멘트가 모두 다르다고 하고 선형화한 방정식 (7.45), (7.46)의 해가 진동하는지 커지는지로 안정과 불안정을 판정한다. 선형화한 방정식의 해가 진동한다는 것만으로는 원래 방정식의 평형점이 안정이라는 결론이 나오지 않으므로, (1)은 보존량으로 만든 랴푸노프 함수로 증명한다. (2)는 선형화의 행렬에 양수인 고윳값이 있다는 데서 나오고 이것은 식 (7.46)과 같은 계산이다. 두 주관성모멘트가 같은 경우 (3), (4)는 출처의 범위 밖이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 두 주관성모멘트가 같은 경우와 질점이 하나인 경우에 거짓이던 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 주고, $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]]이다. 관성행렬은
$$
\mathsf{I} = \operatorname{diag}(I_1, I_2, I_3)
$$
이고 $I_1$, $I_2$, $I_3$은 양수이다. 크기의 순서는 정하지 않는다. $x' = e(x)$는 [[euler-rigid-body-equations|강체의 오일러 방정식]]의 오일러 방정식이고, $\mathcal{T}$와 $\mathcal{S}$는 그 항목의 제일적분이다. 평형점의 안정, 불안정, 점근 안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다.

$\omega$가 $0$이 아닌 실수이고 $p = \omega e_3$이라 하자. $p$는 오일러 방정식의 평형점이고, $e_3$을 축으로 각속도 $\omega$로 도는 회전에 해당한다. 다음이 성립한다. (1)–(4)는 서로 겹치지 않고 모든 경우를 다룬다.

1. (가장 크거나 가장 작은 축) $I_3 > I_1$이고 $I_3 > I_2$이면 $p$는 안정이다. $I_3 < I_1$이고 $I_3 < I_2$이어도 $p$는 안정이다.
2. (가운데 축) $I_1 < I_3 < I_2$이거나 $I_2 < I_3 < I_1$이면 $p$는 불안정이다.
3. (하나하고만 같은 축) $I_3$이 $I_1$, $I_2$ 가운데 정확히 하나와 같으면 $p$는 불안정이다.
4. (셋이 같을 때) $I_1 = I_2 = I_3$이면 모든 점이 평형점이고 안정이다.
5. (원점과 점근 안정) 평형점 $0$은 안정이다. 오일러 방정식의 평형점 가운데 점근 안정인 것은 없다.
6. (바닥에서 본 축) $p$가 안정이라 하자. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\lVert \Omega(0) - p \rVert < \delta$인 모든 자유 회전 $R : \mathbb{R} \to M_{3 \times 3}$과 모든 $t \ge 0$에서
   $$
   \lVert R(t)e_3 - R(0)e_3 \rVert < \varepsilon
   $$
   이다. 여기서 $\Omega$는 $R$의 몸에서 본 [[angular-velocity|각속도]]이다.
:::

:::english
Let $\mathsf{I} = \operatorname{diag}(I_1, I_2, I_3)$ with $I_1, I_2, I_3 > 0$ in any order, let $x' = e(x)$ be Euler's equations for $\mathsf{I}$, and let $\mathcal{T}$, $\mathcal{S}$ be their first integrals. Let $\omega \ne 0$ be real and $p = \omega e_3$; this is an equilibrium point, corresponding to the rotation about $e_3$ with angular velocity $\omega$. The cases (1)–(4) are mutually exclusive and exhaust all possibilities. (1) If $I_3 > I_1$ and $I_3 > I_2$, then $p$ is stable. If $I_3 < I_1$ and $I_3 < I_2$, then $p$ is also stable. (2) If $I_1 < I_3 < I_2$ or $I_2 < I_3 < I_1$, then $p$ is unstable. (3) If $I_3$ is equal to exactly one of $I_1$, $I_2$, then $p$ is unstable. (4) If $I_1 = I_2 = I_3$, then every point is an equilibrium point and is stable. (5) The equilibrium point $0$ is stable. No equilibrium point of Euler's equations is asymptotically stable. (6) Suppose that $p$ is stable. For every $\varepsilon > 0$ there is $\delta > 0$ such that $\lVert R(t)e_3 - R(0)e_3\rVert < \varepsilon$ for every free rotation $R : \mathbb{R} \to M_{3 \times 3}$ with $\lVert \Omega(0) - p\rVert < \delta$ and every $t \ge 0$, where $\Omega$ is the angular velocity of $R$ seen from the body.
:::

## 직관

책을 고무줄로 묶어 공중에 돌려 던져 봅시다. 두께 방향의 축이나 가장 긴 변 방향의 축으로 돌리면 책은 그 축 둘레로 얌전히 돕니다. 나머지 축으로 돌리면 조금만 흔들려도 도중에 뒤집힙니다. 앞의 두 축은 주관성모멘트가 가장 큰 축과 가장 작은 축이고, 뒤집히는 축은 가운데 축입니다.

까닭은 보존량에 있습니다. 해는 $\mathcal{T}$와 $\mathcal{S}$가 처음 값과 같은 곳을 벗어나지 못합니다. $p$가 가장 큰 축이나 가장 작은 축 위에 있으면 $p$ 가까이에서 두 값이 $p$에서의 값과 비슷한 점은 $p$ 둘레의 작은 영역을 벗어나지 못합니다. 가운데 축이면 그런 점들이 $p$에서 멀리까지 이어져 있습니다.

여기서 안정이라고 말하는 것은 몸에서 본 각속도입니다. (6)은 이때 바닥에서 본 회전축의 방향도 조금밖에 움직이지 않는다고 말합니다. 물체가 그 축 둘레로 얼마나 돌아가 있는지는 다릅니다. 빠르기가 조금만 달라도 시간이 지나면 돌아간 각의 차이가 커집니다.

## 증명

:::idea
$\mathcal{S} - 2I_3\mathcal{T} = I_1(I_1 - I_3)x_1^2 + I_2(I_2 - I_3)x_2^2$이다. $I_3$이 가장 크거나 가장 작으면 두 항의 부호가 같으므로 여기에 $\mathcal{S}$의 차의 제곱을 더해 랴푸노프 함수를 만든다. 가운데이면 선형화에 양수인 고윳값이 있다.
:::

:::hint
$I_2 = I_3$이면 오일러 방정식의 해 $(x_2, x_3)$은 $x_1$에 비례하는 각속도로 원을 돈다.
:::

:::proof
"오일러 (n)"은 [[euler-rigid-body-equations|강체의 오일러 방정식]]의 번호이다. $e_1, e_2, e_3$이 주축이므로 오일러 (1)의 (ii)에 의해
$$
\begin{aligned}
e(x) = \bigl(&\tfrac{I_2 - I_3}{I_1}x_2x_3, \\
&\tfrac{I_3 - I_1}{I_2}x_3x_1, \\
&\tfrac{I_1 - I_2}{I_3}x_1x_2\bigr)
\end{aligned}
$$
이다. $\mathcal{S}(x) = \sum_k I_k^2x_k^2$, $2\mathcal{T}(x) = \sum_k I_kx_k^2$이므로
$$
\begin{aligned}
&\mathcal{S}(x) - 2I_3\mathcal{T}(x) \\
&\quad = I_1(I_1 - I_3)x_1^2 \\
&\qquad + I_2(I_2 - I_3)x_2^2
\end{aligned}
$$
이다. 이 함수를 $D(x)$라 하자. $D(p) = 0$이고 $\mathcal{S}(p) = I_3^2\omega^2$이다.

**(1)** $I_3$이 $I_1$, $I_2$보다 작으면 $\sigma = 1$, 크면 $\sigma = -1$이라 하고, 열린집합 $O = \{x \in \mathbb{R}^3 : \omega x_3 > 0\}$에서
$$
\begin{aligned}
V(x) &= \sigma D(x) \\
&\quad + \bigl(\mathcal{S}(x) - I_3^2\omega^2\bigr)^2
\end{aligned}
$$
이라 하자. $p \in O$이고 $V(p) = 0$이다. $\sigma D(x)$에서 $x_1^2$과 $x_2^2$의 계수가 모두 양수이므로 $V \ge 0$이고, $V(x) = 0$이면 $x_1 = x_2 = 0$이고 $I_3^2x_3^2 = I_3^2\omega^2$이다. $x \in O$이면 $x_3$과 $\omega$의 부호가 같으므로 $x = p$이다. $\mathcal{T}$와 $\mathcal{S}$가 제일적분이므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 $V$도 제일적분이고 해를 따른 도함수가 $0$이다. 그러므로 $V$는 $O$에서 $p$의 랴푸노프 함수이고, [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (1)에 의해 $p$는 안정이다.

**(2)** 위의 식에서 $e$의 $p$에서의 야코비 행렬은
$$
\begin{pmatrix} 0 & \frac{I_2 - I_3}{I_1}\omega & 0 \\ \frac{I_3 - I_1}{I_2}\omega & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$
이고, 특성다항식은
$$
\begin{aligned}
&\lambda(\lambda^2 - \rho), \\
&\rho = \frac{(I_2 - I_3)(I_3 - I_1)}{I_1I_2}\omega^2
\end{aligned}
$$
이다. 가정에 의해 $I_2 - I_3$과 $I_3 - I_1$의 부호가 같으므로 $\rho > 0$이고 $\sqrt{\rho}$는 양수인 고윳값이다. [[instability-by-linearization|선형화로 판정하는 불안정]]의 (1)에 의해 $p$는 불안정이다.

**(3)** $I_3 = I_2 \ne I_1$이라 하자. $e(x)$의 첫째 성분이 $0$이므로 해를 따라 $x_1$은 상수이다. $s \ne 0$이 실수이고 $\mu = \frac{I_2 - I_1}{I_2}s$라 하면, $(s, 0, \omega)$에서 출발한 해의 방정식은 $x_2' = \mu x_3$, $x_3' = -\mu x_2$이고
$$
\begin{aligned}
\varphi(t) = (&s,\ \omega\sin(\mu t), \\
&\omega\cos(\mu t))
\end{aligned}
$$
가 그 해이다. $t_1 = \pi/|\mu|$에서 $\varphi(t_1) = (s, 0, -\omega)$이고 $\lVert \varphi(t_1) - p \rVert \ge 2|\omega|$이다. 출발점과 $p$의 거리는 $|s|$이고 이것은 얼마든지 작게 잡을 수 있으므로 $p$는 불안정이다. $I_3 = I_1 \ne I_2$이면 $e(x)$의 둘째 성분이 $0$이고, 같은 계산으로 $(0, s, \omega)$에서 출발한 해는 $\mu = \frac{I_1 - I_2}{I_1}s$에 대하여 $(-\omega\sin(\mu t), s, \omega\cos(\mu t))$이며 $t = \pi/|\mu|$에서 $(0, s, -\omega)$에 이른다.

**(4)** $e = 0$이므로 모든 해가 상수이다. $\delta = \varepsilon$으로 두면 된다.

네 경우가 겹치지 않고 모두라는 것은 $I_3$과 $I_1$, $I_3$과 $I_2$의 크기를 견주어 얻는 아홉 경우를 나누면 보인다. 둘 다 크거나 둘 다 작은 것이 (1), 하나보다 크고 하나보다 작은 것이 (2), 하나하고만 같은 것이 (3), 둘 다 같은 것이 (4)이다.

**(5)** $\mathcal{T}$는 $\mathcal{T}(0) = 0$이고 $x \ne 0$이면 $\mathcal{T}(x) > 0$인 제일적분이므로 $\mathbb{R}^3$에서 $0$의 랴푸노프 함수이고, $0$은 안정이다. $z$가 점근 안정인 평형점이면 해를 따른 도함수와 제일적분의 (5)에 의해 $z$를 중심으로 하는 어떤 열린 공에서 $\mathcal{T}$가 상수이다. 그런데 $\mathcal{T}((1 + s)z) = (1 + s)^2\mathcal{T}(z)$이고 $\mathcal{T}(se_1) = \tfrac{1}{2}I_1s^2$이므로, $z \ne 0$이어도 $z = 0$이어도 그런 공은 없다.

**(6)** $\varsigma = \omega/|\omega|$라 하자. $\mathsf{I}p \ne 0$이므로 $\mathsf{I}x \ne 0$인 $x$ 전체의 열린집합에 $p$가 들고, 거기에서
$$
h(x) = 2 - 2\varsigma\frac{I_3x_3}{\lVert \mathsf{I}x \rVert}
$$
는 연속이며 $h(p) = 0$이다. $\varepsilon > 0$이라 하자. $\lVert x - p \rVert < \varepsilon'$이면 $\mathsf{I}x \ne 0$이고 $h(x) < \varepsilon^2/4$인 양수 $\varepsilon'$이 있고, $p$가 안정이므로 $\lVert x - p \rVert < \delta$에서 출발한 해가 $t \ge 0$에서 $\lVert \varphi_x(t) - p \rVert < \varepsilon'$을 만족하는 양수 $\delta$가 있다. $R$가 $\lVert \Omega(0) - p \rVert < \delta$인 자유 회전이라 하자. 오일러 (3)에 의해 $\Omega(t) = \varphi_{\Omega(0)}(t)$이다. $\Lambda = R\,\mathsf{I}\,\Omega \ne 0$은 상수이고, $q = \varsigma\Lambda/\lVert \Lambda \rVert$라 하면 $q$와 $R(t)e_3$은 단위벡터이므로 $t \ge 0$에서
$$
\begin{aligned}
&\lVert R(t)e_3 - q \rVert^2 \\
&= 2 - 2\langle R(t)e_3, q \rangle \\
&= 2 - 2\varsigma\frac{\langle e_3, \mathsf{I}\,\Omega(t) \rangle}{\lVert \mathsf{I}\,\Omega(t) \rVert} \\
&= h(\Omega(t)) < \frac{\varepsilon^2}{4}
\end{aligned}
$$
이다. $t$와 $0$에서 이 부등식을 쓰면 $\lVert R(t)e_3 - R(0)e_3 \rVert < \varepsilon$이다.
:::

## 예시와 반례

:::example[세 축의 길이가 다른 물체]
$\alpha > \beta > \gamma > 0$이고 질량이 $1$인 질점을 $\pm\alpha e_1$, $\pm\beta e_2$, $\pm\gamma e_3$에 하나씩 놓으면 관성행렬은 $\operatorname{diag}\bigl(2(\beta^2 + \gamma^2), 2(\alpha^2 + \gamma^2), 2(\alpha^2 + \beta^2)\bigr)$입니다. 주관성모멘트는 $e_1$, $e_2$, $e_3$의 순서로 커집니다. 가장 긴 방향 $e_1$과 가장 짧은 방향 $e_3$을 축으로 하는 회전은 안정이고, 중간 길이의 방향 $e_2$를 축으로 하는 회전은 불안정입니다. 축의 번호를 바꾸어 정리를 쓴 것입니다.
:::

:::example[가운데 축에서 뒤집히는 해]
$\mathsf{I} = \operatorname{diag}(1, 2, 3)$이고 $c > 0$이라 합시다. 강체의 오일러 방정식의 반례 '되풀이하지 않는 해'의 해는 $t$가 작아지면 $-ce_2$에, $t$가 커지면 $ce_2$에 한없이 다가갑니다. 이 해는 $-ce_2$에 아무리 가까운 점도 지나고, 그 뒤에는 $ce_2$ 가까이로 갑니다. 몸에서 본 회전축의 방향이 뒤집힙니다.
:::

:::counterexample[안정한 축에서도 돌아간 각은 벌어진다]
$\eta \ne 0$이고 $R(t) = \operatorname{Rot}(e_3, \omega t)$, $\tilde{R}(t) = \operatorname{Rot}(e_3, (\omega + \eta)t)$라 합시다. 둘 다 자유 회전이고 $t = 0$에서 같으며 각속도의 차는 $|\eta|$입니다. 그런데 $t = \pi/|\eta|$에서 $\tilde{R}(t)$는 $R(t)$에 $\operatorname{Rot}(e_3, \pi)$를 곱한 것이어서 $\tilde{R}(t)e_1 = -R(t)e_1$입니다. $\eta$가 아무리 작아도 그렇습니다. $p$의 안정에서 $R$ 전체가 가까이 머문다는 결론은 나오지 않습니다.
:::

## 확인 질문

:::check[$\mathsf{I} = \operatorname{diag}(2, 2, 3)$인 대칭 팽이에서 안정한 평형점은 어느 것인가?]
$0$과 $\omega e_3$($\omega \ne 0$)입니다. $3$은 다른 둘보다 크므로 (1)에 의해 $\omega e_3$은 안정입니다. 나머지 평형점은 $e_3$과 직교하는 $0$이 아닌 벡터입니다. 이 평면의 벡터는 모두 주축 방향이고, 그 방향의 주관성모멘트 $2$는 나머지 둘 가운데 하나하고만 같으므로 (3)에 의해 불안정입니다.
:::

:::check[(3)의 불안정을 선형화로 판정할 수 있는가?]
$I_3 = I_2$이면 (2)의 증명의 $\rho$가 $0$이므로 특성다항식은 $\lambda^3$이고 근은 $0$뿐입니다. 실수부가 양수인 근이 없으므로 선형화에 의한 불안정 판정은 아무것도 말하지 않습니다. 그래서 해를 직접 적었습니다.
:::
