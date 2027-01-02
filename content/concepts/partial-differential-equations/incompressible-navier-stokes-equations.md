---
title: 비압축 나비에–스토크스 방정식
title_en: The Incompressible Navier–Stokes Equations
aliases: [나비에–스토크스 방정식, 나비에-스토크스 방정식, 비압축 오일러 방정식, 스토크스 방정식, 점착 조건, 유체의 압력, 대류항, 동점성계수, Navier-Stokes equations, incompressible Euler equations, Stokes equations, no-slip condition, convective term, kinematic viscosity]
kind: definition
field: partial-differential-equations
msc: ["35Q30", "76D05"]
level: grad
summary: 압축되지 않는 점성 유체의 속도와 압력이 만족하는 방정식과 그 고전적 해, 벽에서의 점착 조건을 정한다. 압력은 시각만의 함수만큼 정해지지 않고, 비선형항은 발산의 꼴과 회전의 꼴로 바꾸어 쓸 수 있으며, 압력은 속도로 정해지는 푸아송 방정식을 만족한다.
requires: [partial-differential-equation, vector-fields-and-forms, cross-product, partial-derivative, second-partial-derivatives, k-times-continuously-differentiable, symmetry-of-mixed-partial-derivatives, zero-derivative-on-connected-open-set, chain-rule-for-total-derivative, leibniz-integral-rule, fundamental-theorem-of-calculus-first-form, open-set-in-metric-space, connected-space, interval, continuous-map, norm-in-inner-product-space, standard-inner-product, matrix, bounded-domain-with-smooth-boundary, interior-and-closure]
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§10, 식 (6)과 그 뒤의 설명 (pp.42–43), 소용돌이도의 방정식을 얻는 계산 (p.45); §11, 움직이지 않는 벽과 움직이는 벽의 조건 (p.46); 압력의 방정식과 그 해석 (p.57); §5 (p.13), §8 (p.26), 속도의 기울기와 회전의 항등식; §6, 이상 유체의 벽의 조건 (p.23)"
    checked: original
    note: "출처는 밀도 ρ 와 점성 η 를 남긴 3차원의 식으로 적고 ν = η/ρ 라 둔다. 압축되지 않는 유체에서는 div v = 0 과 처음 값, 경계 값을 함께 준다고 설명하고, 벽에서는 유체의 속도가 벽의 속도와 같다고 적는다. 압력의 방정식은 힘이 없는 경우를 계산 결과로 적고, 압력이 같은 순간의 속도로 정해진다고 설명한다. 이 항목의 (4)에 해당한다. (3)의 첫 항등식은 3차원의 꼴로 §5 와 §8 에서 쓰고, 이상 유체에서는 벽을 뚫지 않는다는 조건만 둔다(§6). 이 항목은 n 차원에서 해의 뜻을 정하고 ρ 로 나눈 압력을 p 로 쓰며, 번호 붙은 성질의 증명은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "1절, 식 (1.1), (1.2) (pp.1–2), 식 (1.4) (p.2)"
    checked: original
    note: "출처는 n = 2, 3 에서 힘 f 가 있는 방정식과 소용돌이도의 정의를 적고, 점성을 0 으로 둔 방정식을 오일러 방정식이라 부른다. 이 항목의 방정식과 같은 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 [[open-set-in-metric-space|열린집합]], $I$는 점을 둘 이상 가진 [[interval|구간]]이다. $\Omega \times I$의 점은 $(x, t)$로 쓰고 $t$는 시각이다. 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]], $\partial_i\partial_j$는 [[second-partial-derivatives|이계 편도함수]]의 것이고, $\partial_t$는 시각에 대한 편도함수이다. $t$가 $I$의 끝점이면 $\partial_t$는 한쪽 미분계수이다. $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{curl}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식]]의 것이고 언제나 $x$에 대해서만 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], [[standard-inner-product|표준내적]]은 $\langle \cdot, \cdot \rangle$이다. 이 강의에서 $v \in \mathbb{R}^n$의 [[norm-in-inner-product-space|노름]]은 $|v|$로 쓰고, $\lVert \cdot \rVert$는 함수나 벡터장의 크기를 재는 데 쓴다.

**벡터장의 미분.** 벡터장 $v : \Omega \to \mathbb{R}^n$의 성분을 $v_1, \dots, v_n$으로 쓴다. $\partial_jv$와 $\operatorname{lap} v$는 성분마다 계산한 벡터장이다. $Dv$는 $(i, j)$ 성분이 $\partial_jv_i$인 [[matrix|행렬]]이다. 벡터장 $v$, $w$와 함수 $g$에 대하여
$$
\begin{aligned}
(v \cdot \nabla)w &= \sum_{j=1}^{n} v_j\,\partial_jw, \\
v \cdot \nabla g &= \sum_{j=1}^{n} v_j\,\partial_jg
\end{aligned}
$$
로 쓴다. 곧 $(v \cdot \nabla)w$의 $i$번째 성분은 $v \cdot \nabla w_i$이다. 행렬을 값으로 갖는 $T = (T_{ij})$에서 $\operatorname{div} T$는 $i$번째 성분이 $\sum_{j=1}^{n} \partial_jT_{ij}$인 벡터장이고, $w \otimes v$는 $(i, j)$ 성분이 $w_iv_j$인 행렬이다.

**방정식.** $\nu > 0$은 수이고 $f : \Omega \times I \to \mathbb{R}^n$이라 하자. $u : \Omega \times I \to \mathbb{R}^n$과 $p : \Omega \times I \to \mathbb{R}$에 대한 연립방정식
$$
\begin{aligned}
&\partial_tu + (u \cdot \nabla)u \\
&\quad = -\operatorname{grad} p + \nu\operatorname{lap} u + f, \\
&\operatorname{div} u = 0
\end{aligned}
$$
을 **비압축 나비에–스토크스 방정식**(incompressible Navier–Stokes equations)이라 한다. $u$는 유체의 속도, $p$는 유체의 압력을 밀도로 나눈 것, $f$는 단위 질량에 주는 힘이고, $\nu$는 **동점성계수**(kinematic viscosity)이다. $(u \cdot \nabla)u$를 **대류항**이라 한다.

- $\nu = 0$으로 둔 방정식은 **비압축 오일러 방정식**이다.
- 대류항을 뺀 $\partial_tu = -\operatorname{grad} p + \nu\operatorname{lap} u + f$, $\operatorname{div} u = 0$은 **스토크스 방정식**이다. 시각에 따르지 않으면 $-\nu\operatorname{lap} u + \operatorname{grad} p = f$, $\operatorname{div} u = 0$이다.

**고전적 해.** [[partial-differential-equation|편미분방정식과 고전적 해]]의 뜻을 연립방정식으로 옮긴다. $(u, p)$가 이 방정식의 $\Omega \times I$에서의 **고전적 해**라는 것은 정확히 다음이 모두 성립할 때이다. $u$가 연속이고, $1 \le i, j \le n$인 모든 $i$, $j$에서 $\partial_ju$, $\partial_i\partial_ju$와 $\partial_tu$가 있고 $\Omega \times I$에서 연속이다. 모든 $j$에서 $\partial_jp$가 있고 $\Omega \times I$에서 연속이다. 두 식이 $\Omega \times I$의 모든 점에서 성립한다. 오일러 방정식에서는 $\partial_i\partial_ju$에 대한 조건을 뺀다. $\Omega = \mathbb{R}^n$이고 $u$와 $p$가 모든 좌표 $x_j$에 대하여 주기가 $2\pi$일 때 $(u, p)$를 **주기해**라 한다. $u$와 $p$가 $t$에 따르지 않으면 **정상해**라 한다.

**처음 조건과 벽의 조건.** $I$의 왼쪽 끝이 $0 \in I$이면 처음 조건은 $u(x, 0) = u_0(x)$이다. $\partial\Omega$는 $\Omega$의 [[interior-and-closure|폐포]] $\overline{\Omega}$에서 $\Omega$를 뺀 집합이다. $u$가 $\overline{\Omega} \times I$까지 연속으로 늘어날 때, $\partial\Omega \times I$에서 $u = 0$이라는 조건을 **점착 조건**(no-slip condition)이라 한다. 벽이 속도 $U_w$로 움직이면 점착 조건은 $u = U_w$이다. $\Omega$가 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]일 때 바깥쪽 단위법벡터를 이 강의에서는 $\hat{n}$으로 쓴다. 그 항목에서는 $\nu$로 쓰지만 여기서 $\nu$는 동점성계수이다. 오일러 방정식에서 벽의 조건은 $\langle u, \hat{n} \rangle = 0$이다.

다음이 성립한다. (1), (4), (5), (6)에서 $(u, p)$는 힘이 $f$인 나비에–스토크스 방정식의 $\Omega \times I$에서의 고전적 해이다.

1. (**압력은 시각만의 함수만큼 정해지지 않는다**) $c : I \to \mathbb{R}$가 함수이면 $(u, p + c(t))$도 같은 방정식의 고전적 해이다. 거꾸로 $\Omega$가 [[connected-space|연결]]이고 $(u, q)$도 고전적 해이면 $q - p$의 값은 $t$만으로 정해진다.
2. (**발산의 꼴**) $v, w : \Omega \to \mathbb{R}^n$이 [[k-times-continuously-differentiable|연속미분가능]]하면
   $$
   \begin{aligned}
   &\operatorname{div}(w \otimes v) \\
   &\quad = (v \cdot \nabla)w + (\operatorname{div} v)\,w
   \end{aligned}
   $$
   이다. 특히 $\operatorname{div} v = 0$이면 $(v \cdot \nabla)v = \operatorname{div}(v \otimes v)$이다.
3. (**회전의 꼴**) $v : \Omega \to \mathbb{R}^n$이 연속미분가능하다고 하자.
   - (i) $n = 3$이면, [[cross-product|외적]]으로
     $$
     \begin{aligned}
     (v \cdot \nabla)v &= \operatorname{grad}\tfrac12|v|^2 \\
     &\quad - v \times \operatorname{curl} v
     \end{aligned}
     $$
     이다.
   - (ii) $n = 2$이고 $\omega = \partial_1v_2 - \partial_2v_1$이면
     $$
     \begin{aligned}
     (v \cdot \nabla)v &= \operatorname{grad}\tfrac12|v|^2 \\
     &\quad + \omega\,(-v_2, v_1)
     \end{aligned}
     $$
     이다.
4. (**압력의 방정식**) $u$의 $x$에 대한 삼계 편도함수와 $\partial_j\partial_tu$가 모두 있고 $\Omega \times I$에서 연속이며, 시각마다 $f$가 $x$에 대하여 연속미분가능하다고 하자. 그러면 시각마다 $p$는 $x$에 대하여 두 번 연속미분가능하고
   $$
   \begin{aligned}
   -\operatorname{lap} p &= \sum_{i=1}^{n}\sum_{j=1}^{n} \partial_iu_j\,\partial_ju_i \\
   &\quad - \operatorname{div} f
   \end{aligned}
   $$
   이다. 스토크스 방정식의 해에서는 같은 가정 아래 $-\operatorname{lap} p = -\operatorname{div} f$이다.
5. (**일정한 속도로 움직이는 관찰자**) $\Omega = \mathbb{R}^n$이고 $I$가 열린구간이며 $a \in \mathbb{R}^n$이라 하자.
   $$
   \begin{aligned}
   v(x, t) &= u(x - ta, t) + a, \\
   q(x, t) &= p(x - ta, t)
   \end{aligned}
   $$
   로 두면 $(v, q)$는 힘이 $f(x - ta, t)$인 나비에–스토크스 방정식의 고전적 해이다.
6. (**기울기인 힘**) $\Phi : \Omega \times I \to \mathbb{R}$이고 모든 $\partial_j\Phi$가 있고 연속이면, $(u, p + \Phi)$는 힘이 $f + \operatorname{grad} \Phi$인 나비에–스토크스 방정식의 고전적 해이다.
7. ($n = 1$) $n = 1$이고 $\Omega$가 열린구간이며 $f = 0$이라 하자. $(u, p)$가 고전적 해인 것은 정확히, 연속미분가능한 $a : I \to \mathbb{R}$와 함수 $c : I \to \mathbb{R}$가 있어 $u(x, t) = a(t)$이고 $p(x, t) = -a'(t)x + c(t)$일 때이다.
:::

:::english
Let $n$ be a natural number, $\Omega \subseteq \mathbb{R}^n$ a nonempty open set and $I$ an interval with more than one point. Points of $\Omega \times I$ are written $(x, t)$, and $t$ is the time. Partial derivatives $\partial_j$ and $\partial_i\partial_j$ are those of their entries, and $\partial_t$ is the partial derivative in time, a one-sided derivative when $t$ is an endpoint of $I$. The operators $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{curl}$ and $\operatorname{lap}$ are those of the entry on vector fields and forms and always act in $x$ only. The standard inner product is $\langle \cdot, \cdot \rangle$. In this course the norm of $v \in \mathbb{R}^n$ is written $|v|$, while $\lVert \cdot \rVert$ measures the size of functions and vector fields.

**Derivatives of vector fields.** The components of a vector field $v : \Omega \to \mathbb{R}^n$ are $v_1, \dots, v_n$. The fields $\partial_jv$ and $\operatorname{lap} v$ are computed component by component, and $Dv$ is the matrix with $(i, j)$ entry $\partial_jv_i$. For vector fields $v$, $w$ and a function $g$ we write $(v \cdot \nabla)w = \sum_{j=1}^{n} v_j\,\partial_jw$ and $v \cdot \nabla g = \sum_{j=1}^{n} v_j\,\partial_jg$, so the $i$-th component of $(v \cdot \nabla)w$ is $v \cdot \nabla w_i$. For a matrix-valued $T = (T_{ij})$, $\operatorname{div} T$ is the vector field with $i$-th component $\sum_{j=1}^{n} \partial_jT_{ij}$, and $w \otimes v$ is the matrix with $(i, j)$ entry $w_iv_j$.

**The equations.** Let $\nu > 0$ be a number and $f : \Omega \times I \to \mathbb{R}^n$. The system
$$
\begin{aligned}
&\partial_tu + (u \cdot \nabla)u \\
&\quad = -\operatorname{grad} p + \nu\operatorname{lap} u + f, \\
&\operatorname{div} u = 0
\end{aligned}
$$
for $u : \Omega \times I \to \mathbb{R}^n$ and $p : \Omega \times I \to \mathbb{R}$ is called the **incompressible Navier–Stokes equations**. Here $u$ is the velocity of the fluid, $p$ is its pressure divided by its density, $f$ is the force per unit mass and $\nu$ is the **kinematic viscosity**. The term $(u \cdot \nabla)u$ is called the **convective term**.

- The equations with $\nu = 0$ are the **incompressible Euler equations**.
- Without the convective term, $\partial_tu = -\operatorname{grad} p + \nu\operatorname{lap} u + f$, $\operatorname{div} u = 0$ are the **Stokes equations**. When nothing depends on time they read $-\nu\operatorname{lap} u + \operatorname{grad} p = f$, $\operatorname{div} u = 0$.

**Classical solutions.** We carry the notion of the entry on partial differential equations over to the system. The pair $(u, p)$ is a **classical solution** on $\Omega \times I$ exactly when all of the following hold. The field $u$ is continuous, and for all $1 \le i, j \le n$ the derivatives $\partial_ju$, $\partial_i\partial_ju$ and $\partial_tu$ exist and are continuous on $\Omega \times I$. For every $j$ the derivative $\partial_jp$ exists and is continuous on $\Omega \times I$. Both equations hold at every point of $\Omega \times I$. For the Euler equations the condition on $\partial_i\partial_ju$ is dropped. If $\Omega = \mathbb{R}^n$ and $u$ and $p$ have period $2\pi$ in every coordinate $x_j$, then $(u, p)$ is called a **periodic solution**. If $u$ and $p$ do not depend on $t$, it is called a **steady solution**.

**Initial and wall conditions.** If $0 \in I$ is the left endpoint of $I$, the initial condition is $u(x, 0) = u_0(x)$. The set $\partial\Omega$ is the closure $\overline{\Omega}$ of $\Omega$ with $\Omega$ removed. When $u$ extends continuously to $\overline{\Omega} \times I$, the condition $u = 0$ on $\partial\Omega \times I$ is called the **no-slip condition**. For a wall moving with velocity $U_w$ the no-slip condition is $u = U_w$. When $\Omega$ is a bounded open set with smooth boundary, this course writes $\hat{n}$ for the outward unit normal. The entry on such sets writes $\nu$, but here $\nu$ is the kinematic viscosity. For the Euler equations the wall condition is $\langle u, \hat{n} \rangle = 0$.

The following hold. In (1), (4), (5) and (6), $(u, p)$ is a classical solution of the Navier–Stokes equations with force $f$ on $\Omega \times I$.

1. (The pressure is determined only up to a function of time) For every function $c : I \to \mathbb{R}$, $(u, p + c(t))$ is a classical solution of the same equations. Conversely, if $\Omega$ is connected and $(u, q)$ is also a classical solution, then the value of $q - p$ depends on $t$ only.
2. (Divergence form) If $v, w : \Omega \to \mathbb{R}^n$ are continuously differentiable, then $\operatorname{div}(w \otimes v) = (v \cdot \nabla)w + (\operatorname{div} v)\,w$. In particular $(v \cdot \nabla)v = \operatorname{div}(v \otimes v)$ when $\operatorname{div} v = 0$.
3. (Rotation form) Let $v : \Omega \to \mathbb{R}^n$ be continuously differentiable.
   - (i) For $n = 3$, $(v \cdot \nabla)v = \operatorname{grad}\tfrac12|v|^2 - v \times \operatorname{curl} v$, with the cross product.
   - (ii) For $n = 2$ and $\omega = \partial_1v_2 - \partial_2v_1$, $(v \cdot \nabla)v = \operatorname{grad}\tfrac12|v|^2 + \omega\,(-v_2, v_1)$.
4. (The equation for the pressure) Suppose that all third partial derivatives of $u$ in $x$ and all $\partial_j\partial_tu$ exist and are continuous on $\Omega \times I$, and that $f$ is continuously differentiable in $x$ at each time. Then at each time $p$ is twice continuously differentiable in $x$ and $-\operatorname{lap} p = \sum_{i=1}^{n}\sum_{j=1}^{n} \partial_iu_j\,\partial_ju_i - \operatorname{div} f$. For solutions of the Stokes equations, $-\operatorname{lap} p = -\operatorname{div} f$ under the same assumptions.
5. (An observer moving with constant velocity) Let $\Omega = \mathbb{R}^n$, let $I$ be an open interval and let $a \in \mathbb{R}^n$. Put $v(x, t) = u(x - ta, t) + a$ and $q(x, t) = p(x - ta, t)$. Then $(v, q)$ is a classical solution of the Navier–Stokes equations with force $f(x - ta, t)$.
6. (Forces that are gradients) If $\Phi : \Omega \times I \to \mathbb{R}$ is such that every $\partial_j\Phi$ exists and is continuous, then $(u, p + \Phi)$ is a classical solution of the Navier–Stokes equations with force $f + \operatorname{grad} \Phi$.
7. ($n = 1$) Let $n = 1$, let $\Omega$ be an open interval and let $f = 0$. Then $(u, p)$ is a classical solution exactly when there are a continuously differentiable $a : I \to \mathbb{R}$ and a function $c : I \to \mathbb{R}$ with $u(x, t) = a(t)$ and $p(x, t) = -a'(t)x + c(t)$.
:::

## 직관

첫째 식은 유체의 작은 덩어리에 쓴 뉴턴의 운동 법칙입니다. 왼쪽은 덩어리를 따라가며 잰 가속도이고, 오른쪽은 압력이 높은 쪽에서 낮은 쪽으로 미는 힘, 이웃한 유체가 끌어 주는 마찰, 바깥에서 주는 힘입니다. 둘째 식은 덩어리의 부피가 변하지 않는다는 말입니다.

모르는 것은 속도의 성분 $n$개와 압력, 모두 $n + 1$개이고 식도 $n + 1$개입니다. 그런데 압력에는 시간 미분이 없습니다. 압력은 처음에 정해 주고 그 뒤의 변화를 따라가는 양이 아니라, 순간마다 $\operatorname{div} u = 0$이 지켜지도록 맞추어지는 양입니다. (4)가 그 말을 식으로 적은 것입니다. 오른쪽에는 그 순간의 속도와 힘만 있습니다. 압력의 값 자체에는 뜻이 없고 차이에만 뜻이 있다는 것이 (1)입니다.

어려움은 대류항에서 옵니다. 이 항 때문에 두 해의 합은 대개 해가 아닙니다. (2)와 (3)은 이 항을 다루는 두 가지 손잡이입니다. 발산의 꼴에서는 미분이 곱 전체의 바깥에 있어서, 미분을 시험함수로 옮길 수 있습니다. 회전의 꼴에서는 한 부분이 기울기라서 압력이 받아 낼 수 있고, 남는 부분은 속도와 수직입니다.

점착 조건은 유체가 벽에 붙어 있다는 말입니다. 벽을 뚫지 못한다는 것뿐 아니라 벽을 따라 미끄러지지도 않는다는 것이 들어 있습니다. 점성이 없는 오일러 방정식에서는 미끄러지는 것을 막을 마찰이 없으므로 뚫지 못한다는 조건만 남습니다.

## 증명

:::idea
모두 편도함수의 곱의 미분법으로 하는 계산이다. 압력의 방정식은 운동 방정식의 발산을 계산한 것이고, $\operatorname{div} u = 0$ 덕분에 시간 미분과 점성의 항이 사라진다.
:::

:::hint
$\operatorname{div}\bigl((u \cdot \nabla)u\bigr)$를 성분으로 써서 미분하면 항이 두 종류 나온다. 그 가운데 하나에는 $\partial_i(\operatorname{div} u)$가 들어 있다.
:::

:::proof
**1의 증명.** $x$에 대한 미분에서 $c(t)$는 사라지므로 $\operatorname{grad}(p + c) = \operatorname{grad} p$이고 첫째 주장이 나온다. 거꾸로 $(u, p)$와 $(u, q)$가 모두 해이면 두 운동 방정식을 빼서 $\operatorname{grad}(q - p) = 0$을 얻는다. $t$를 고정하면 $q - p$는 $x$의 함수로 편도함수가 모두 연속이므로 미분가능하고 그 벡터가 $0$이다. $\Omega$가 연결이므로 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 상수이다.

**2의 증명.** 곱의 미분법으로 $i$번째 성분은
$$
\begin{aligned}
&\sum_{j=1}^{n} \partial_j(w_iv_j) \\
&\ = \sum_{j=1}^{n} v_j\,\partial_jw_i + w_i\sum_{j=1}^{n} \partial_jv_j
\end{aligned}
$$
이다.

**3의 증명.** 어느 $n$에서나 $\partial_i\tfrac12|v|^2 = \sum_j v_j\,\partial_iv_j$이므로
$$
\begin{aligned}
&\partial_i\tfrac12|v|^2 - \sum_{j=1}^{n} v_j\,\partial_jv_i \\
&\ = \sum_{j=1}^{n} v_j\,(\partial_iv_j - \partial_jv_i)
\end{aligned}
$$
이고, $j = i$인 항은 $0$이다.

(i) $(i, k, l)$이 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나라 하고 $\zeta = \operatorname{curl} v$로 쓰자. $\zeta_l = \partial_iv_k - \partial_kv_i$이고 $\zeta_k = \partial_lv_i - \partial_iv_l$이다. 따라서 위 합은 $v_k\zeta_l - v_l\zeta_k$이고, 이것은 $v \times \zeta$의 $i$번째 성분이다.

(ii) $i = 1$이면 위 합은 $v_2(\partial_1v_2 - \partial_2v_1) = \omega v_2$이고, $i = 2$이면 $v_1(\partial_2v_1 - \partial_1v_2) = -\omega v_1$이다. 그러므로 $(v \cdot \nabla)v = \operatorname{grad}\tfrac12|v|^2 - \omega\,(v_2, -v_1)$이다.

**4의 증명.** 운동 방정식에서
$$
\begin{aligned}
\partial_jp &= f_j + \nu\operatorname{lap} u_j - \partial_tu_j \\
&\quad - \sum_{i=1}^{n} u_i\,\partial_iu_j
\end{aligned}
$$
이다. 가정에 의해 오른쪽은 시각마다 $x$에 대하여 연속미분가능하므로 $p$는 $x$에 대하여 두 번 연속미분가능하다. 이 식을 $\partial_j$로 미분하여 $j$에 대해 더한다.

점성의 항: 시각을 고정하면 $u$는 $x$에 대하여 세 번 연속미분가능하므로 편미분의 순서를 바꿀 수 있고([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)), $\sum_j \partial_j\operatorname{lap} u_j = \operatorname{lap}(\operatorname{div} u) = 0$이다.

시간 미분의 항: $s < t$가 $I$의 원소이면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $u_j(x, t) - u_j(x, s) = \int_s^t \partial_tu_j(x, \tau)\,d\tau$이다. $\partial_j\partial_tu_j$가 연속이므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $x_j$로 적분 안에서 미분할 수 있고, $j$에 대해 더하면
$$
\begin{aligned}
&\int_s^t \sum_{j=1}^{n} \partial_j\partial_tu_j(x, \tau)\,d\tau \\
&\ = \operatorname{div} u(x, t) - \operatorname{div} u(x, s) = 0
\end{aligned}
$$
이다. 피적분함수는 $\tau$에 대하여 연속이고 모든 $s < t$에서 적분이 $0$이므로 $\sum_j \partial_j\partial_tu_j = 0$이다.

대류항: 곱의 미분법과 혼합 편도함수의 대칭으로
$$
\begin{aligned}
&\sum_{j=1}^{n}\sum_{i=1}^{n} \partial_j(u_i\,\partial_iu_j) \\
&\ = \sum_{i=1}^{n}\sum_{j=1}^{n} \partial_ju_i\,\partial_iu_j \\
&\quad + \sum_{i=1}^{n} u_i\,\partial_i(\operatorname{div} u)
\end{aligned}
$$
이고 마지막 합은 $0$이다. 셋을 모으면 $\operatorname{lap} p = \operatorname{div} f - \sum_{i,j} \partial_ju_i\,\partial_iu_j$이다. 스토크스 방정식에서는 대류항이 없으므로 그 합이 빠진다.

**5의 증명.** $u$는 편도함수가 모두 연속이므로 $\mathbb{R}^n \times I$에서 미분가능하다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해, 오른쪽의 값을 $(x - ta, t)$에서 계산할 때 $\partial_jv = \partial_ju$, $\partial_i\partial_jv = \partial_i\partial_ju$, $\partial_jq = \partial_jp$이고
$$
\partial_tv = \partial_tu - (a \cdot \nabla)u
$$
이다. 이 함수들은 모두 연속이고 $\operatorname{div} v = 0$이다. 또 $(v \cdot \nabla)v = (u \cdot \nabla)u + (a \cdot \nabla)u$이므로
$$
\begin{aligned}
&\partial_tv + (v \cdot \nabla)v \\
&\quad = \partial_tu + (u \cdot \nabla)u
\end{aligned}
$$
이다. $(u, p)$의 방정식을 점 $(x - ta, t)$에서 쓰면 된다.

**6의 증명.** $-\operatorname{grad}(p + \Phi) + f + \operatorname{grad} \Phi = -\operatorname{grad} p + f$이다.

**7의 증명.** $n = 1$이면 $\operatorname{div} u = \partial_1u = 0$이다. $(u, p)$가 해이면 (1)의 증명처럼 $u(x, t) = a(t)$이고, $\partial_tu$가 연속이므로 $a$는 연속미분가능하다. 대류항과 점성의 항은 $0$이므로 $\partial_1p = -a'(t)$이고, $p + a'(t)x$의 $x$에 대한 미분계수는 $0$이므로 그 값은 $t$만으로 정해진다. 거꾸로 이런 꼴의 $(u, p)$를 넣으면 두 식이 모두 성립한다.
:::

## 예시와 반례

:::example[평면의 회전]
$n = 2$이고 $\Omega = \mathbb{R}^2$일 때 $u(x, t) = (-x_2, x_1)$은 원점 둘레를 각속도 $1$로 도는 흐름입니다. $\operatorname{div} u = 0$이고 $\operatorname{lap} u = 0$입니다. 대류항의 첫째 성분은 $u_1\,\partial_1u_1 + u_2\,\partial_2u_1 = -x_1$이고 둘째 성분은 $-x_2$입니다. 곧 $(u \cdot \nabla)u = -x$이고, 이것은 원운동의 구심 가속도입니다. $p = \tfrac12|x|^2$이면 $-\operatorname{grad} p = -x$이므로 $(u, p)$는 힘이 없는 정상해입니다. 바깥으로 갈수록 높은 압력이 유체를 안으로 밀어 원을 돌게 합니다.

압력의 방정식도 맞추어 봅시다. $0$이 아닌 편도함수는 $\partial_2u_1 = -1$과 $\partial_1u_2 = 1$이므로 $\sum\partial_iu_j\,\partial_ju_i = 2 \cdot (1)(-1) = -2$이고, $-\operatorname{lap} p = -2$입니다.
:::

:::example[움직이는 관찰자가 본 회전]
$(u, p)$가 $\mathbb{R}^n$ 전체의 정상해이면 (5)의 $v(x, t) = u(x - ta, t) + a$는 시각에 따르는 해입니다. 같은 흐름을 속도 $-a$로 움직이는 관찰자가 본 것이기 때문입니다. 앞의 회전에 $a = (1, 0)$을 쓰면 $v(x, t) = (1 - x_2,\ x_1 - t)$입니다. 중심이 $(t, 1)$에 있어서 오른쪽으로 옮겨 가는 회전입니다. 그래서 흐름이 시각에 따라 변하는지는 누가 보는지에 달렸습니다.
:::

:::counterexample[두 정상해를 더한 것이 해가 아닌 경우]
$n = 2$에서 $u = (-x_2, x_1)$과 $w = (x_2^2, 0)$은 저마다 힘이 없는 정상해입니다. $w$는 대류항이 $0$이고 $\nu\operatorname{lap} w = (2\nu, 0)$이므로 압력은 $2\nu x_1$입니다. 합 $u + w$의 대류항에는 두 대류항 말고도 섞인 항
$$
\begin{aligned}
&(u \cdot \nabla)w + (w \cdot \nabla)u \\
&\quad = (2x_1x_2, 0) + (0, x_2^2)
\end{aligned}
$$
이 더 있습니다. 두 대류항과 점성의 항은 기울기이지만 섞인 항은 기울기가 아닙니다. 둘째 성분의 $\partial_1$은 $0$이고 첫째 성분의 $\partial_2$는 $2x_1$이기 때문입니다. 그래서 $u + w$는 어떤 압력을 붙여도 힘이 없는 해가 되지 않습니다. 대류항이 없는 스토크스 방정식에서는 해의 합이 언제나 합한 힘에 대한 해입니다.
:::

:::counterexample[발산이 0이 아닌 속도의 발산 꼴]
(2)에서 $\operatorname{div} v = 0$을 빼면 $(v \cdot \nabla)v$와 $\operatorname{div}(v \otimes v)$는 다릅니다. $n = 1$에서 $v = x$이면 앞의 것은 $x$이고 뒤의 것은 $(x^2)' = 2x$입니다. 계산한 속도의 발산이 조금 어긋나는 수치 방법에서 두 꼴이 다른 답을 주는 까닭입니다.
:::

## 확인 질문

:::check[중력을 더하면 막힌 그릇 속의 흐름의 속도가 달라지는가?]
벽의 조건이 속도에만 걸려 있으면 달라지지 않습니다. 일정한 중력은 $\operatorname{grad}(-g_0x_n)$처럼 기울기이므로 (6)에 의해 압력만 바뀝니다. 물의 겉면이 움직이는 그릇에서는 겉면의 조건에 압력이 들어가므로 이 말을 쓸 수 없습니다.
:::

:::check[처음 속도의 발산이 0이 아니면 어떤 일이 생기는가?]
시각 $0$을 포함하는 구간에서 고전적 해가 없습니다. 고전적 해는 시각 $0$에서도 $\operatorname{div} u = 0$을 만족해야 하기 때문입니다. 그래서 처음 속도는 발산이 $0$인 것 가운데서 골라야 합니다.
:::
