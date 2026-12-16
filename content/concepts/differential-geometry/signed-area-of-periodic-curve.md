---
title: 주기 곡선의 부호 있는 넓이
title_en: Signed Area of a Periodic Curve
aliases: [부호 있는 넓이, 주기 곡선의 넓이, 신발끈 공식, signed area, shoelace formula]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "1번 연속미분가능한 L-주기 평면 곡선 γ 에 대하여 한 주기에서 γ₁γ₂′ − γ₂γ₁′ 를 적분한 값의 절반을 L-주기 곡선으로서의 부호 있는 넓이라 한다. 적분 구간의 시작점에 무관하고, 한 성분의 적분과 벡터 미적분의 선적분 ½∫(−y dx + x dy) 로도 쓸 수 있다. 행렬 M 과 평행이동으로 옮기면 det M 배가 되고, 주기를 지키는 다시 매기기에서는 방향을 지키면 같고 뒤집으면 부호가 바뀐다. 반지름 r 인 원 곡선의 값은 πr² 이다."
requires: [interval, real-valued-function, real-function-space, standard-inner-product, matrix, matrix-vector-product, determinant, orthogonal-matrix, continuous-function, continuity-of-sum-and-product, continuity-of-maps-into-rn, riemann-integral, oriented-integral, linearity-of-the-integral, continuous-implies-integrable, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, integration-by-parts, change-of-variables, cosine-and-sine, definition-of-pi, integral-of-periodic-function, curves-and-mean-value-inequality, curve-on-a-closed-interval, vector-field-and-line-integral, area-as-line-integral, circle-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, periodic-curve, plane-and-complex-plane]
proof: full
sources:
  - ref: samarakkody-isoperimetric-formalization
    loc: "7 Hurwitz's Proof of the Isoperimetric Inequality, 7.2 Step 1: The Area Formula, 7.2.1 The Shoelace Formula, 식 (18) (p.20); 7.2.2 Reparametrization, 식 (19) (p.21); 7.3 Step 2: Integration by Parts, Lemma 7.1 과 Lemma 7.2 (p.21)"
    checked: original
    note: "출처 7.2.1 은 단순 닫힌 곡선 γ 가 둘러싼 부호 있는 넓이를 그린 정리로 A = ½∫_0^L (x(t)y′(t) − y(t)x′(t)) dt (식 (18))로 계산할 수 있다고 적고, 이 식을 shoelace formula 또는 surveyor's formula 라 부른다고 한 뒤, Lean 에서 넓이를 이 적분으로 정의한다(area). 이 항목의 정의는 같은 식을 단순이라는 가정 없이 1번 연속미분가능한 L-주기 곡선마다 정의로 둔 것이고, 둘러싼 영역의 넓이와의 관계는 진술하지 않는다. 출처 Lemma 7.1 은 곡선의 두 좌표를 2π-주기로 다시 매긴 f, g 에서 ∫_0^{2π} f g′ = −∫_0^{2π} g f′ 를 곱의 미분법, 미적분의 기본정리, f 와 g 의 2π-주기성으로 보이고, Lemma 7.2 는 그것으로 A = ∫_0^{2π} f g′ 를 얻는다. (2)의 첫 식이 이것을 아무 L 과 아무 시작점 a 로 진술한 것이다. 출처 7.2.2 는 t = Lθ/(2π) 로 바꾼 식 (19)를 적는데, (4)의 h(t) = ct 꼴 다시 매기기의 경우이다."
status: reviewed
added: 2026-12-16
updated: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(등호 경우 증명 통독). det = 0 경우에 거짓이던 직관 문장과 틀린 직관 한 문장을 고침"
---

:::statement
$\mathbb{R}^2$와 그 원소 $(x_1, x_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$을 준다. 곡선과 그 도함수, 성분 함수 $\gamma_1$, $\gamma_2$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]과 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이고, $1$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이다. 실함수의 $1$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 적분은 [[riemann-integral]]의 것이고 방향 있는 적분 $\int_\alpha^\beta$는 [[oriented-integral]]의 것이다. $2 \times 2$ 행렬, 행렬과 벡터의 곱 $Mx$, 행렬식 $\det M$, 직교행렬은 [[matrix|행렬]], [[matrix-vector-product|행렬과 벡터의 곱]], [[determinant|행렬식]], [[orthogonal-matrix|직교행렬]]의 것이고, $I_2$는 단위행렬이다. 직각 회전 $J$는 [[plane-and-complex-plane|평면과 복소평면]]의 것이고, 원 곡선의 연장 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이며, 표기 $\int_\gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 것이다. 아래에서 $L$은 양의 실수이다.

**부호 있는 넓이.** $\gamma : \mathbb{R} \to \mathbb{R}^2$가 $1$번 연속미분가능한 $L$-주기 곡선이고 $\gamma_1$, $\gamma_2$가 그 성분 함수라 하자. 실수
$$
\begin{aligned}
A_L(\gamma) &= \frac{1}{2}\int_0^L \bigl(\gamma_1(t)\,\gamma_2'(t) \\
&\qquad - \gamma_2(t)\,\gamma_1'(t)\bigr)\,dt
\end{aligned}
$$
를 $\gamma$의 $L$-주기 곡선으로서의 **부호 있는 넓이**(signed area)라 한다. 이 정의는 $\gamma$가 정칙 곡선이라는 것도, 단순 주기 곡선이라는 것도 묻지 않는다. 같은 곡선을 다른 주기로 보면 값이 달라지므로((1)) 기호의 $L$을 생략하지 않는다.

다음이 성립한다. 아래에서 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 $1$번 연속미분가능한 $L$-주기 곡선이고, $t$에서의 값이 $\gamma_1(t)\,\gamma_2'(t) - \gamma_2(t)\,\gamma_1'(t)$인 실함수를 $w_\gamma : \mathbb{R} \to \mathbb{R}$로 쓴다.

1. (피적분함수와 적분 구간) $w_\gamma$는 연속이고 $L$-주기이다. 모든 실수 $t$에서 $w_\gamma(t) = \langle J\gamma(t), \gamma'(t) \rangle$이고, 이것은 첫째 열이 $\gamma(t)$, 둘째 열이 $\gamma'(t)$인 $2 \times 2$ 행렬의 행렬식이다. 모든 실수 $a$에서 $A_L(\gamma) = \frac{1}{2}\int_a^{a + L} w_\gamma$이다. 자연수 $m$에서 $\gamma$는 $mL$-주기 곡선이고 $A_{mL}(\gamma) = m\,A_L(\gamma)$이다.
2. (한 성분의 적분과 선적분) 모든 실수 $a$에서
   $$
   \begin{aligned}
   A_L(\gamma) &= \int_a^{a + L} \gamma_1(t)\,\gamma_2'(t)\,dt \\
   &= -\int_a^{a + L} \gamma_2(t)\,\gamma_1'(t)\,dt
   \end{aligned}
   $$
   이다. 또 $P(x, y) = -y$, $Q(x, y) = x$로 정한 함수 $P$, $Q : \mathbb{R}^2 \to \mathbb{R}$는 연속이고, $\gamma|_{[a, a + L]}$은 $\mathbb{R}^2$ 안의 연속미분가능한 곡선이며
   $$
   A_L(\gamma) = \frac{1}{2}\int_{\gamma|_{[a, a + L]}} -y\,dx + x\,dy
   $$
   이다. 오른쪽은 이 $P$, $Q$의 $\int_{\gamma|_{[a, a + L]}} P\,dx + Q\,dy$이다.
3. (행렬과 평행이동) $M$이 $2 \times 2$ 행렬이고 $c \in \mathbb{R}^2$이며, $\eta : \mathbb{R} \to \mathbb{R}^2$가 $t$에서의 값이 $M\gamma(t) + c$인 곡선이라 하자. 그러면 $\eta$는 $1$번 연속미분가능한 $L$-주기 곡선이고
   $$
   A_L(\eta) = (\det M)\,A_L(\gamma)
   $$
   이다. 특히
   - (i) (평행이동) $t$에서의 값이 $\gamma(t) + c$인 곡선의 부호 있는 넓이는 $A_L(\gamma)$이다.
   - (ii) (직교행렬) $Q$가 $2 \times 2$ 직교행렬이면 $\det Q$는 $1$이거나 $-1$이고, $t$에서의 값이 $Q\gamma(t) + c$인 곡선의 부호 있는 넓이는 $\det Q = 1$이면 $A_L(\gamma)$, $\det Q = -1$이면 $-A_L(\gamma)$이다.
   - (iii) (닮음) $\lambda$가 실수이면 $t$에서의 값이 $\lambda\gamma(t) + c$인 곡선의 부호 있는 넓이는 $\lambda^2 A_L(\gamma)$이다.
4. (주기를 지키는 다시 매기기) $L'$이 양의 실수이고 $h : \mathbb{R} \to \mathbb{R}$가 $1$번 연속미분가능한 실함수라 하자.
   - (i) 모든 실수 $t$에서 $h(t + L') = h(t) + L$이면, $\gamma \circ h$는 $1$번 연속미분가능한 $L'$-주기 곡선이고 $A_{L'}(\gamma \circ h) = A_L(\gamma)$이다.
   - (ii) 모든 실수 $t$에서 $h(t + L') = h(t) - L$이면, $\gamma \circ h$는 $1$번 연속미분가능한 $L'$-주기 곡선이고 $A_{L'}(\gamma \circ h) = -A_L(\gamma)$이다.

   $h$가 단조라는 것은 묻지 않는다. 특히 실수 $c$에 대하여 $t$에서의 값이 $\gamma(t + c)$인 곡선의 $A_L$은 $A_L(\gamma)$이고, $t$에서의 값이 $\gamma(-t)$인 곡선의 $A_L$은 $-A_L(\gamma)$이며, 양수 $c$에 대하여 $t$에서의 값이 $\gamma(ct)$인 곡선의 $A_{L/c}$는 $A_L(\gamma)$이다.
5. (원) $p \in \mathbb{R}^2$이고 $r$가 양수이면 $\tilde{c}_{p,r}$는 $1$번 연속미분가능한 $2\pi$-주기 곡선이고 $A_{2\pi}(\tilde{c}_{p,r}) = \pi r^2$이다. $t$에서의 값이 $\tilde{c}_{p,r}(-t)$인 곡선은 $1$번 연속미분가능한 $2\pi$-주기 곡선이고 그 $A_{2\pi}$는 $-\pi r^2$이다. 자연수 $m$에 대하여 $t$에서의 값이 $\tilde{c}_{p,r}(mt)$인 곡선은 $1$번 연속미분가능한 $2\pi$-주기 곡선이고 그 $A_{2\pi}$는 $m\pi r^2$이다.

글자 $w_\gamma$는 이 항목 안에서만 쓰는 이름이다. $A_L(\gamma)$를 곡선이 둘러싼 영역의 넓이와 잇는 진술은 이 강의는 다루지 않는다.
:::

:::english
$\mathbb{R}^2$ and its elements $(x_1, x_2)$ are as in "Space of Real-Valued Functions", with the standard inner product. Curves, their derivatives and component functions are as in "Derivatives of Curves and the Mean Value Inequality" and "Continuity of Maps into ℝᵐ"; once continuously differentiable curves and $L$-periodic curves are as in "k Times Continuously Differentiable Curves" and "Periodic Curves". Integrals are Riemann integrals and $\int_\alpha^\beta$ is the oriented integral. Matrices, $Mx$, $\det M$ and orthogonal matrices are as in the linear algebra entries, and $I_2$ is the identity matrix. The right-angle rotation $J$ is as in "The Plane and the Complex Plane", $\tilde{c}_{p,r}$ is the extension of the circle curve, and $\int_\gamma P\,dx + Q\,dy$ is the notation of "Line Integrals of Vector Fields" (3). Below $L$ is a positive real number.

**Signed area.** Let $\gamma : \mathbb{R} \to \mathbb{R}^2$ be a once continuously differentiable $L$-periodic curve with component functions $\gamma_1$, $\gamma_2$. The real number $A_L(\gamma) = \frac{1}{2}\int_0^L (\gamma_1(t)\gamma_2'(t) - \gamma_2(t)\gamma_1'(t))\,dt$ is called the **signed area** of $\gamma$ as an $L$-periodic curve. The definition does not require $\gamma$ to be regular or simple. Since the value changes when the same curve is regarded with another period ((1)), the $L$ in the notation is never dropped.

The following hold, where $\gamma$ is a once continuously differentiable $L$-periodic curve and $w_\gamma(t) = \gamma_1(t)\gamma_2'(t) - \gamma_2(t)\gamma_1'(t)$.

1. (The integrand and the interval) $w_\gamma$ is continuous and $L$-periodic, $w_\gamma(t) = \langle J\gamma(t), \gamma'(t) \rangle$, and this is the determinant of the $2 \times 2$ matrix with columns $\gamma(t)$, $\gamma'(t)$. For every real $a$, $A_L(\gamma) = \frac{1}{2}\int_a^{a + L} w_\gamma$. For every natural $m$, $\gamma$ is $mL$-periodic and $A_{mL}(\gamma) = m A_L(\gamma)$.
2. (One component and the line integral) For every real $a$, $A_L(\gamma) = \int_a^{a + L} \gamma_1\gamma_2' = -\int_a^{a + L} \gamma_2\gamma_1'$. With $P(x, y) = -y$ and $Q(x, y) = x$ (continuous on $\mathbb{R}^2$), $\gamma|_{[a, a + L]}$ is a continuously differentiable curve in $\mathbb{R}^2$ and $A_L(\gamma) = \frac{1}{2}\int_{\gamma|_{[a, a + L]}} -y\,dx + x\,dy$.
3. (Matrices and translations) If $M$ is a $2 \times 2$ matrix, $c \in \mathbb{R}^2$ and $\eta(t) = M\gamma(t) + c$, then $\eta$ is a once continuously differentiable $L$-periodic curve and $A_L(\eta) = (\det M) A_L(\gamma)$. In particular: (i) translating does not change the signed area; (ii) if $Q$ is a $2 \times 2$ orthogonal matrix then $\det Q$ is $1$ or $-1$, and the signed area of $Q\gamma + c$ is $A_L(\gamma)$ if $\det Q = 1$ and $-A_L(\gamma)$ if $\det Q = -1$; (iii) for real $\lambda$ the signed area of $\lambda\gamma + c$ is $\lambda^2 A_L(\gamma)$.
4. (Period-preserving reparametrizations) Let $L' > 0$ and let $h : \mathbb{R} \to \mathbb{R}$ be once continuously differentiable. (i) If $h(t + L') = h(t) + L$ for all $t$, then $\gamma \circ h$ is a once continuously differentiable $L'$-periodic curve and $A_{L'}(\gamma \circ h) = A_L(\gamma)$. (ii) If $h(t + L') = h(t) - L$ for all $t$, then likewise with $A_{L'}(\gamma \circ h) = -A_L(\gamma)$. Monotonicity of $h$ is not required. In particular $\gamma(t + c)$ has $A_L$ equal to $A_L(\gamma)$, $\gamma(-t)$ has $A_L$ equal to $-A_L(\gamma)$, and for $c > 0$, $\gamma(ct)$ has $A_{L/c}$ equal to $A_L(\gamma)$.
5. (Circles) For $p \in \mathbb{R}^2$ and $r > 0$, $\tilde{c}_{p,r}$ is a once continuously differentiable $2\pi$-periodic curve with $A_{2\pi}(\tilde{c}_{p,r}) = \pi r^2$. The curve $\tilde{c}_{p,r}(-t)$ is a once continuously differentiable $2\pi$-periodic curve with $A_{2\pi}$ equal to $-\pi r^2$. For natural $m$, the curve $\tilde{c}_{p,r}(mt)$ is a once continuously differentiable $2\pi$-periodic curve with $A_{2\pi}$ equal to $m\pi r^2$.

The letter $w_\gamma$ is used only in this entry. This course does not treat statements relating $A_L(\gamma)$ to the area of a region enclosed by the curve.
:::

## 직관

시각 $t$에서 $t + \Delta t$까지 곡선이 움직이는 동안, 원점과 $\gamma(t)$, $\gamma(t + \Delta t)$를 꼭짓점으로 하는 가느다란 삼각형을 생각해 봅시다. $\gamma(t + \Delta t)$는 대략 $\gamma(t) + \Delta t\,\gamma'(t)$이므로 이 삼각형의 넓이는 대략 $\frac{1}{2}\,|\det(\gamma(t), \gamma'(t))|\,\Delta t$입니다. 행렬식은 원점에서 보아 곡선이 그 순간 시계 반대 방향으로 돌면 양수, 시계 방향으로 돌면 음수이고, $\gamma(t)$가 원점이거나 곡선이 원점을 향해 또는 원점에서 멀어지는 쪽으로 곧게 움직이면($\gamma'(t)$가 $\gamma(t)$의 실수배이면) $0$입니다. 이 작은 넓이에 부호를 붙여 한 주기 동안 더한 것이 $A_L(\gamma)$입니다((1)).

원점을 다른 점으로 옮기면 삼각형 하나하나의 넓이는 달라질 수 있지만, 한 주기를 다 더한 값은 달라지지 않습니다((3)의 (i)). 곡선이 같은 점으로 돌아오기 때문에 옮긴 몫이 한 주기에서 서로 지워지는 것입니다.

부호가 붙어 있으므로 같은 원을 거꾸로 돌면 $-\pi r^2$이 되고, 두 바퀴 돌면 $2\pi r^2$이 됩니다((5)). 8자처럼 두 고리를 반대 방향으로 도는 곡선에서는 두 고리의 몫이 서로 지워질 수 있습니다(아래 '8자 곡선').

벡터 미적분의 [[area-as-line-integral|넓이를 선적분으로 구하기]]는 단순 영역들의 합집합 $K$의 넓이를 그 경계 곡선열을 따른 $\frac{1}{2}\int -y\,dx + x\,dy$로 나타냅니다. (2)의 선적분은 같은 꼴의 식이지만, 이 항목은 주기 곡선과 그 경계 곡선열을 잇는 진술을 두지 않으므로 $A_L(\gamma)$를 그 넓이라고 부르지 않습니다.

## 증명

:::idea
피적분함수가 연속인 주기함수이므로 적분 구간을 길이 $L$인 아무 구간으로 옮길 수 있다((1)). 부분적분에서 경계항이 주기성으로 지워지면 (2)가 나온다. (3)은 피적분함수를 전개하면 $\det M$배와, 주기함수의 도함수의 적분($0$)만 남는다는 계산이다. (4)는 치환적분이고, $h$가 $L$을 더하는지 빼는지에 따라 적분의 끝점이 바뀌어 부호가 정해진다.
:::

:::hint
(3)에서 $u = m_{1,1}\gamma_1 + m_{1,2}\gamma_2$, $v = m_{2,1}\gamma_1 + m_{2,2}\gamma_2$로 두면 $uv' - vu' = (\det M)\,w_\gamma$이다.
:::

:::proof
**처음 문단의 정의가 뜻을 갖는 것과 (1).** $k$번 연속미분가능한 곡선의 정의에 의해 $\gamma_1$, $\gamma_2$는 $1$번 연속미분가능한 실함수이고, 같은 항목의 (1)의 (i)에 의해 $\gamma'$의 두 성분 함수는 $\gamma_1'$, $\gamma_2'$이다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (iii)에 의해 $\gamma_1$, $\gamma_2$, $\gamma_1'$, $\gamma_2'$은 연속함수이므로, [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $w_\gamma$는 연속함수이다. [[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)에 의해 $w_\gamma$는 모든 닫힌구간에서 적분가능하므로 $A_L(\gamma)$는 실수로 정해진다. [[periodic-curve|주기 곡선]]의 (2)에 의해 $\gamma'$은 $L$-주기 곡선이고, 같은 항목의 (1)의 (i)에 의해 $\gamma_1$, $\gamma_2$, $\gamma_1'$, $\gamma_2'$은 $L$-주기이다. 따라서 모든 $t$에서 $w_\gamma(t + L) = w_\gamma(t)$이다.

[[plane-and-complex-plane|평면과 복소평면]]의 (5)의 (v)를 $x = \gamma(t)$, $y = \gamma'(t)$에 쓰면 $\langle J\gamma(t), \gamma'(t) \rangle = \gamma_1(t)\gamma_2'(t) - \gamma_2(t)\gamma_1'(t) = w_\gamma(t)$이고, 이것은 첫째 열이 $\gamma(t)$, 둘째 열이 $\gamma'(t)$인 행렬의 행렬식이다.

[[integral-of-periodic-function|주기함수의 적분]]의 (5)와 (1)을 $L$-주기 실함수 $w_\gamma$에 쓰면 모든 실수 $a$에서 $\int_a^{a + L} w_\gamma = \int_0^L w_\gamma = 2A_L(\gamma)$이다.

자연수 $m$에 대하여 주기 곡선의 (1)의 (ii)에 의해 $\gamma$는 $mL$-주기 곡선이다. $\int_0^{mL} w_\gamma = 2mA_L(\gamma)$를 $m$에 대한 귀납으로 보인다. $m = 1$이면 정의이다. $m$에서 성립하면, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)(구간 $\mathbb{R}$ 위의 연속함수 $w_\gamma$, 세 점 $0$, $mL$, $mL + L$)과 위의 문단에 의해
$$
\begin{aligned}
\int_0^{(m+1)L} w_\gamma &= \int_0^{mL} w_\gamma + \int_{mL}^{mL + L} w_\gamma \\
&= 2mA_L(\gamma) + 2A_L(\gamma)
\end{aligned}
$$
이다. 따라서 $A_{mL}(\gamma) = \frac{1}{2}\int_0^{mL} w_\gamma = mA_L(\gamma)$이다.

**(2).** $a$를 실수라 하자. 실함수의 고계 도함수의 규칙의 (1)의 (v)에 의해 $\gamma_1$, $\gamma_2$를 $[a, a + L]$로 제한한 것은 연속미분가능하고 그 도함수는 $\gamma_1'$, $\gamma_2'$의 제한이다. [[integration-by-parts|부분적분]]의 (1)과 $\gamma_1(a + L)\gamma_2(a + L) = \gamma_1(a)\gamma_2(a)$(주기성)에 의해
$$
\int_a^{a + L} \gamma_1\gamma_2' = -\int_a^{a + L} \gamma_1'\gamma_2
$$
이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_a^{a + L} w_\gamma = \int_a^{a + L} \gamma_1\gamma_2' - \int_a^{a + L} \gamma_2\gamma_1' = 2\int_a^{a + L} \gamma_1\gamma_2' = -2\int_a^{a + L} \gamma_2\gamma_1'$이므로 (1)에서 첫 두 식이 나온다.

[[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $(x, y)$를 $x$로, $y$로 보내는 좌표 함수 $\mathbb{R}^2 \to \mathbb{R}$는 연속이고, 같은 항목의 (2)에 의해 값이 $-1$인 상수함수와의 곱도 연속이므로 $P$와 $Q$는 연속이다. 주기 곡선의 (3)의 (i)에 의해 $\gamma|_{[a, a + L]}$은 $[a, a + L]$ 위의 연속미분가능한 곡선이고, $\mathbb{R}^2$은 $\mathbb{R}^2$의 열린집합이므로 그 안의 곡선이다. 그 도함수는 $\gamma'$의 제한이다([[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (iv)). [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&\int_{\gamma|_{[a, a + L]}} -y\,dx + x\,dy \\
&\quad = \int_a^{a + L} -\gamma_2(t)\,\gamma_1'(t)\,dt \\
&\qquad + \int_a^{a + L} \gamma_1(t)\,\gamma_2'(t)\,dt
\end{aligned}
$$
이고, 이것은 적분의 선형성의 (4)에 의해 $\int_a^{a + L} w_\gamma = 2A_L(\gamma)$이다.

**(3).** $M$의 $(j, k)$ 성분을 $m_{j,k}$로, $c = (c_1, c_2)$로 쓰자. [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_M$은 선형사상이므로, k번 연속미분가능한 곡선의 (2)의 (i)과 (iv)에 의해 $\eta$는 $1$번 연속미분가능하고 모든 $t$에서 $\eta'(t) = M\gamma'(t)$이다. 모든 $t$에서 $\eta(t + L) = M\gamma(t + L) + c = \eta(t)$이므로 $\eta$는 $L$-주기 곡선이다. 행렬과 벡터의 곱의 (1)에 의해 실함수
$$
\begin{aligned}
u &= m_{1,1}\gamma_1 + m_{1,2}\gamma_2, \\
v &= m_{2,1}\gamma_1 + m_{2,2}\gamma_2
\end{aligned}
$$
에 대하여 $\eta_1 = u + c_1$, $\eta_2 = v + c_2$이고, $\eta' = M\gamma'$의 성분을 보면 $\eta_1' = u' = m_{1,1}\gamma_1' + m_{1,2}\gamma_2'$, $\eta_2' = v' = m_{2,1}\gamma_1' + m_{2,2}\gamma_2'$이다(이 문단의 $u$, $v$는 이 증명 안에서만 쓰는 이름이다). 전개하면 $\gamma_1\gamma_1'$과 $\gamma_2\gamma_2'$의 항이 지워져
$$
\begin{aligned}
uv' - vu' &= (m_{1,1}m_{2,2} - m_{2,1}m_{1,2}) \\
&\qquad \cdot (\gamma_1\gamma_2' - \gamma_2\gamma_1')
\end{aligned}
$$
이고, [[determinant|행렬식]]의 (4)에 의해 첫째 인수는 $\det M$이다. 따라서
$$
\begin{aligned}
w_\eta &= \eta_1\eta_2' - \eta_2\eta_1' \\
&= (\det M)\,w_\gamma + c_1 v' - c_2 u'
\end{aligned}
$$
이다. $u$와 $v$는 실함수의 고계 도함수의 규칙의 (2)에 의해 연속미분가능하고, 모든 $t$에서 $u(t + L) = u(t)$, $v(t + L) = v(t)$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $\int_0^L v' = v(L) - v(0) = 0$이고 같은 방법으로 $\int_0^L u' = 0$이다. 적분의 선형성의 (4)에 의해 $\int_0^L w_\eta = (\det M)\int_0^L w_\gamma$이므로 $A_L(\eta) = (\det M)A_L(\gamma)$이다.

(i): $M = I_2$로 두면 행렬과 벡터의 곱의 (3)에 의해 $I_2\gamma(t) = \gamma(t)$이고, 행렬식의 (1)의 (iii)에 의해 $\det I_2 = 1$이다. (ii): 직교행렬의 (5)에 의해 $\det Q$는 $1$이거나 $-1$이다. (iii): $M = \lambda I_2$로 두면 행렬과 벡터의 곱의 (4)와 (3)에 의해 $(\lambda I_2)\gamma(t) = \lambda\gamma(t)$이고, 행렬식의 (4)에 의해 $\det(\lambda I_2) = \lambda \cdot \lambda - 0 \cdot 0 = \lambda^2$이다.

**(4).** (i)과 (ii)의 어느 경우든 주기 곡선의 (5)의 (i)에 의해 $\gamma \circ h$는 $L'$-주기 곡선이고, (5)의 (ii)를 $k = 1$로 쓰면 $1$번 연속미분가능하다. k번 연속미분가능한 곡선의 (3)에 의해 모든 $t$에서 $(\gamma \circ h)'(t) = h'(t)\,\gamma'(h(t))$이므로, 그 성분을 보면
$$
\begin{aligned}
w_{\gamma \circ h}(t) &= \gamma_1(h(t))\,h'(t)\,\gamma_2'(h(t)) \\
&\quad - \gamma_2(h(t))\,h'(t)\,\gamma_1'(h(t)) \\
&= w_\gamma(h(t))\,h'(t)
\end{aligned}
$$
이다. 실함수의 고계 도함수의 규칙의 (1)의 (v)에 의해 $h|_{[0, L']}$은 연속미분가능하고, $w_\gamma$는 구간 $\mathbb{R}$ 위의 연속함수이므로, [[change-of-variables|치환적분]]의 (2)에 의해
$$
\int_0^{L'} w_{\gamma \circ h} = \int_{h(0)}^{h(L')} w_\gamma
$$
이다(오른쪽은 방향 있는 적분).

(i)의 경우 $h(L') = h(0) + L$이므로 오른쪽은 $\int_{h(0)}^{h(0) + L} w_\gamma = 2A_L(\gamma)$이다((1)). (ii)의 경우 $h(L') = h(0) - L < h(0)$이므로 방향 있는 적분의 정의와 (1)($a = h(0) - L$)에 의해 오른쪽은 $-\int_{h(0) - L}^{h(0)} w_\gamma = -2A_L(\gamma)$이다. 양쪽을 $2$로 나누면 된다.

끝 문장: 실함수의 고계 도함수의 규칙의 (2)에 의해 $h(t) = t + c$, $h(t) = -t$, $h(t) = ct$는 $1$번 연속미분가능하다. 처음 것은 $h(t + L) = h(t) + L$이므로 (i)을 $L' = L$로, 둘째 것은 $h(t + L) = h(t) - L$이므로 (ii)를 $L' = L$로, 셋째 것은 $h(t + L/c) = h(t) + L$이므로 (i)을 $L' = L/c$로 쓴다.

**(5).** 주기 곡선의 (7)에 의해 $\tilde{c}_{p,r}$는 $1$번 연속미분가능한 $2\pi$-주기 곡선이다. $o = (0, 0)$으로 두면 $\tilde{c}_{o,r}(t) = (r\cos t, r\sin t)$이고 [[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $\tilde{c}_{o,r}'(t) = (-r\sin t, r\cos t)$이므로, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해
$$
\begin{aligned}
w_{\tilde{c}_{o,r}}(t) &= r\cos t \cdot r\cos t \\
&\quad - r\sin t \cdot (-r\sin t) \\
&= r^2
\end{aligned}
$$
이다. [[riemann-integral]]의 (5)에 의해 $\int_0^{2\pi} r^2\,dt = 2\pi r^2$이므로 $A_{2\pi}(\tilde{c}_{o,r}) = \pi r^2$이다. 모든 $t$에서 $\tilde{c}_{p,r}(t) = \tilde{c}_{o,r}(t) + p$이므로 (3)의 (i)에 의해 $A_{2\pi}(\tilde{c}_{p,r}) = \pi r^2$이다.

$t$에서의 값이 $\tilde{c}_{p,r}(-t)$인 곡선에는 (4)의 끝 문장을 $L = 2\pi$로 쓴다. 자연수 $m$에 대하여 (1)에 의해 $\tilde{c}_{p,r}$는 $2\pi m$-주기 곡선이고 $A_{2\pi m}(\tilde{c}_{p,r}) = m\pi r^2$이다. $h(t) = mt$는 $1$번 연속미분가능하고 $h(t + 2\pi) = h(t) + 2\pi m$이므로, (4)의 (i)을 주기 $2\pi m$의 곡선 $\tilde{c}_{p,r}$와 $L' = 2\pi$에 쓰면 $t$에서의 값이 $\tilde{c}_{p,r}(mt)$인 곡선은 $1$번 연속미분가능한 $2\pi$-주기 곡선이고 그 $A_{2\pi}$는 $m\pi r^2$이다.
:::

## 예시와 반례

:::example[중심을 옮긴 원의 피적분함수]
$p = (p_1, p_2)$이고 $r > 0$이면 $\tilde{c}_{p,r}(t) = (p_1 + r\cos t, p_2 + r\sin t)$의 피적분함수는
$$
w(t) = r^2 + r\,(p_1\cos t + p_2\sin t)
$$
입니다. 원점에서 보면 곡선이 시계 방향으로 움직이는 시각도 있으므로(예를 들어 $p = (2r, 0)$, $t = \pi$에서 $w(\pi) = r^2 - 2r^2 < 0$), 이 함수는 음수인 값도 가집니다. 그래도 $\int_0^{2\pi}(p_1\cos t + p_2\sin t)\,dt = 0$이어서 $A_{2\pi}(\tilde{c}_{p,r}) = \pi r^2$이고, 이것은 (3)의 (i)이 말하는 것과 같습니다.
:::

:::example[8자 곡선]
$\gamma(t) = (\sin t, \sin t\cos t)$로 정한 곡선은 $1$번 연속미분가능한 $2\pi$-주기 곡선입니다. $\gamma'(t) = (\cos t, (\cos t)^2 - (\sin t)^2)$이고, $\cos t = 0$이면 둘째 성분이 $-1$이므로 $\gamma$는 정칙 곡선입니다. $\gamma(0) = \gamma(\pi) = (0, 0)$이므로 단순 주기 곡선은 아닙니다.

모든 $t$에서 $\gamma(-t) = -\gamma(t) = (-I_2)\gamma(t)$입니다. (4)에 의해 $t$에서의 값이 $\gamma(-t)$인 곡선의 $A_{2\pi}$는 $-A_{2\pi}(\gamma)$이고, (3)에 의해 그것은 $\det(-I_2)\,A_{2\pi}(\gamma) = A_{2\pi}(\gamma)$입니다. 따라서 $A_{2\pi}(\gamma) = 0$입니다. 실제로 피적분함수는 $w_\gamma(t) = -(\sin t)^3$이고 그 한 주기의 적분은 $0$입니다. $0 < t < \pi$에서 $\gamma$는 오른쪽 고리를 시계 방향으로 돌고 $\pi < t < 2\pi$에서 왼쪽 고리를 시계 반대 방향으로 돌아, 두 몫이 지워집니다.
:::

## 역사와 맥락

Samarakkody 의 논문은 이 식을 단순 닫힌 곡선이 둘러싼 넓이를 그린 정리로 계산하는 식으로 소개하며, 신발끈 공식(shoelace formula) 또는 측량사의 공식(surveyor's formula)이라고도 부른다고 적습니다. 논문의 Lean 형식화는 넓이를 바로 이 적분으로 정의해서 등주 부등식을 증명합니다.

## 확인 질문

:::check[$L$-주기 곡선 $\gamma$를 $2L$-주기 곡선으로 보면 부호 있는 넓이는 어떻게 되는가?]
(1)에 의해 $\gamma$는 $2L$-주기 곡선이고 $A_{2L}(\gamma) = 2A_L(\gamma)$입니다. 그래서 기호에서 주기 $L$을 생략하지 않습니다.
:::

:::check[$t$에서의 값이 $J\gamma(t)$인 곡선의 부호 있는 넓이는 얼마인가?]
[[plane-and-complex-plane|평면과 복소평면]]의 (5)의 (i)에 의해 $J\gamma(t)$는 첫째 행이 $(0, -1)$, 둘째 행이 $(1, 0)$인 행렬 $A$와 $\gamma(t)$의 곱입니다. 행렬식의 (4)에 의해 $\det A = 0 \cdot 0 - 1 \cdot (-1) = 1$이므로, (3)에 의해 부호 있는 넓이는 $A_L(\gamma)$ 그대로입니다.
:::

:::check[상수 곡선의 부호 있는 넓이는 얼마인가?]
상수 곡선은 도함수가 $0_{\mathbb{R}^2}$이므로 피적분함수가 늘 $0$이고, 모든 양수 $L$에서 $A_L = 0$입니다.
:::
