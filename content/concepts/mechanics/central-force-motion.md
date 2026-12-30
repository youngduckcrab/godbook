---
title: 중심력의 운동
title_en: Motion in a Central Force
aliases: [중심력, 중심력 문제, 면적 속도 일정, 케플러 제2법칙, central force, central force problem, areal velocity, Kepler's second law]
kind: theorem
field: mechanics
msc: ["70F05", "70B05"]
level: undergrad
summary: 힘이 늘 원점을 향하거나 원점에서 멀어지는 방향이고 크기가 거리에만 따라 달라지면 각운동량이 일정하다. 각운동량이 0이 아닌 운동은 각운동량에 수직인 평면 안에서 일어나고, 각운동량이 0인 운동은 한 반직선 위에서 일어난다. 평면 운동은 거리와 각으로 적을 수 있고, 같은 시간 동안 쓸고 간 넓이는 같다.
requires: [curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, k-times-continuously-differentiable, continuously-differentiable-map, continuously-differentiable, rules-for-higher-derivatives-of-real-functions, rules-for-k-times-continuously-differentiable-maps, newton-equation-of-motion, energy-conservation-in-a-potential, angular-momentum-of-a-system, cross-product, positively-oriented-orthonormal-basis, orthonormal-basis, rotation-about-an-axis, cosine-and-sine, derivatives-of-cosine-and-sine, inverse-cosine, derivative-and-monotonicity, oriented-integral, fundamental-theorem-of-calculus-second-form, chain-rule, vector-fields-and-forms]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "2.1절의 평면 운동에 대한 문단과 식 (2.4), (2.5), 2.1.1 소절의 식 (2.6) (p.43), 2.2.2 소절의 쓸고 간 넓이 (p.50)"
    checked: original
    note: "출처는 가속도가 지름 방향이라는 것에서 운동이 한 평면에서 일어난다고 하고, 라그랑지언을 극좌표로 적은 뒤 각에 대한 라그랑주 방정식에서 각운동량의 보존 (2.6)을 얻는다. 이 항목은 외적의 미분으로 바로 계산하고, 극좌표의 각이 미분가능한 함수로 있다는 것을 증명하며, 각운동량이 0 인 운동을 따로 다룬다. 출처는 환산질량을 남겨 두고 이 항목은 질량을 1 로 둔다."
  - ref: trench-differential-equations-bvp
    loc: "6.4절 Motion Under a Central Force, 식 (6.4.1)–(6.4.7), book/chapters/06/6.4.tex:14–125; Theorem 6.4.1과 증명, 6.4.tex:156–186"
    checked: original
    note: "출처는 처음 자리와 처음 속도가 나란하면 직선 위에서, 나란하지 않으면 둘이 정하는 평면에서 움직인다고 적고, 극좌표의 두 단위벡터를 미분해 (4)의 끝에 있는 식과 같은 (6.4.7)을 얻는다. Theorem 6.4.1은 (5)와 같은 내용을 부호 있는 넓이로 적은 것이다. 출처는 질량을 남겨 두고 이 항목은 질량을 1로 둔다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
질점과 그 운동방정식, 상태공간, 처음 상태와 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이고, 퍼텐셜 에너지와 에너지는 [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]]의 것이다. $\times$는 [[cross-product|외적]]이고, 곡선의 미분은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

**중심력.** $h : (0, \infty) \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능]]하고 $Q = \{a \in \mathbb{R}^3 : a \ne 0\}$이라 하자. 질량이 $1$인 질점 하나가 힘
$$
F(a, b) = \frac{h(\lVert a \rVert)}{\lVert a \rVert}\,a
$$
를 받는 방정식
$$
y'' = \frac{h(\lVert y \rVert)}{\lVert y \rVert}\,y
$$
을 생각한다. 이런 힘을 **중심력**(central force)이라 하고, 이 방정식의 해를 **중심력의 운동**이라 한다. $h(r) < 0$이면 거리가 $r$인 곳에서 원점으로 당기는 힘이고, $0 < h(r)$이면 원점에서 미는 힘이다. $h = 0$이어도 된다. 운동 $y : I \to \mathbb{R}^3$에 대하여
$$
r = \lVert y \rVert, \qquad L = y \times y'
$$
으로 쓴다. 질량이 $1$이므로 $L$은 [[angular-momentum-of-a-system|각운동량]]이다. $y(t) \in Q$이므로 늘 $0 < r(t)$이다.

다음이 성립한다. $y : I \to \mathbb{R}^3$은 중심력의 운동이다.

1. (힘과 퍼텐셜 에너지) $Q$는 열린집합이고 $F$는 [[continuously-differentiable-map|연속미분가능]]하다. $U : (0, \infty) \to \mathbb{R}$가 두 번 연속미분가능하고 $U' = -h$이면, $W(a) = U(\lVert a \rVert)$로 정한 $W : Q \to \mathbb{R}$는 [[k-times-continuously-differentiable|두 번 연속미분가능]]하고 $F(a, b) = -\operatorname{grad} W(a)$이다($\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다). 이때 에너지는
   $$
   E(a, b) = \tfrac{1}{2}\lVert b \rVert^2 + U(\lVert a \rVert)
   $$
   이고 운동을 따라 일정하다. 이런 $U$는 언제나 있고, 두 개의 차는 상수이다. $U$를 이 중심력의 **퍼텐셜**이라 한다.
2. (각운동량) $L$은 상수이다. 또 모든 $t \in I$에서
   $$
   \begin{aligned}
   r'(t) &= \frac{\langle y(t), y'(t) \rangle}{r(t)}, \\
   \Bigl(\frac{y}{r}\Bigr)'(t) &= \frac{1}{r(t)^3}\,L \times y(t)
   \end{aligned}
   $$
   이다.
3. (평면 운동과 직선 운동)
   - (i) 모든 $t \in I$에서 $\langle L, y(t) \rangle = \langle L, y'(t) \rangle = 0$이다. 따라서 $L \ne 0$이면 $y$와 $y'$의 값은 원점을 지나고 $L$에 수직인 평면에 든다.
   - (ii) $L = 0$이면 단위벡터 $u$가 있어 모든 $t \in I$에서 $y(t) = r(t)u$이고, $r$는 두 번 미분가능하며 $r'' = h(r)$이다. 거꾸로 $u$가 단위벡터이고, 값이 양수인 $r : I' \to \mathbb{R}$가 구간 $I'$에서 두 번 미분가능하며 $r'' = h(r)$이면, $r(t)u$는 각운동량이 $0$인 중심력의 운동이다.
4. (극좌표) $L \ne 0$이라 하고 $\ell = \lVert L \rVert$, $f_3 = L/\ell$이라 하자. $f_1, f_2, f_3$이 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]인 $f_1$, $f_2$가 있다. 그런 $f_1$, $f_2$를 고르고 실수 $\theta$에 대하여
   $$
   \mathbf{w}(\theta) = (\cos\theta)f_1 + (\sin\theta)f_2
   $$
   로 쓴다. $t_0 \in I$이면 $y(t_0) = r(t_0)\mathbf{w}(\varphi_0)$인 실수 $\varphi_0$이 있고, 그런 $\varphi_0$마다 모든 $t \in I$에서
   $$
   y(t) = r(t)\,\mathbf{w}(\varphi(t))
   $$
   이고 $\varphi(t_0) = \varphi_0$인 미분가능한 함수 $\varphi : I \to \mathbb{R}$가 정확히 하나 있다. 이 $\varphi$는
   $$
   r^2\varphi' = \ell
   $$
   을 만족하고, 따라서 순증가이다.
5. (쓸고 간 넓이) $t_1$, $t_2 \in I$이고 $t_1 \le t_2$일 때 $\frac{1}{2}\int_{t_1}^{t_2} \lVert y(t) \times y'(t) \rVert\,dt$를 $t_1$부터 $t_2$까지 $y$가 **쓸고 간 넓이**라 한다. 이것은
   $$
   \tfrac{1}{2}\lVert L \rVert\,(t_2 - t_1)
   $$
   이다. 곧 걸린 시간이 같으면 쓸고 간 넓이도 같다.
:::

:::english
Let $h : (0, \infty) \to \mathbb{R}$ be continuously differentiable and $Q = \{a \in \mathbb{R}^3 : a \ne 0\}$. A **central force** on a single point mass of mass $1$ is $F(a, b) = h(\lVert a \rVert)a/\lVert a \rVert$, and the equation of motion is $y'' = h(\lVert y \rVert)y/\lVert y \rVert$. For a solution $y : I \to \mathbb{R}^3$ write $r = \lVert y \rVert$ and $L = y \times y'$, the angular momentum. The following hold.

1. (Force and potential energy) $Q$ is open and $F$ is continuously differentiable. If $U : (0, \infty) \to \mathbb{R}$ is twice continuously differentiable with $U' = -h$, then $W(a) = U(\lVert a \rVert)$ is twice continuously differentiable on $Q$ and $F(a, b) = -\operatorname{grad} W(a)$. The energy is $E(a, b) = \tfrac{1}{2}\lVert b \rVert^2 + U(\lVert a \rVert)$ and is constant along each solution. Such a $U$ always exists and is unique up to an additive constant; it is called the potential of the central force.
2. (Angular momentum) $L$ is constant. For all $t \in I$, $r' = \langle y, y' \rangle/r$ and $(y/r)' = r^{-3}L \times y$.
3. (Motion in a plane or on a ray)
   - (i) $\langle L, y(t) \rangle = \langle L, y'(t) \rangle = 0$ for all $t \in I$. Hence if $L \ne 0$, the values of $y$ and $y'$ lie in the plane through the origin perpendicular to $L$.
   - (ii) If $L = 0$, there is a unit vector $u$ with $y(t) = r(t)u$ for all $t \in I$, and $r$ is twice differentiable with $r'' = h(r)$. Conversely, if $u$ is a unit vector and $r : I' \to \mathbb{R}$ is a positive twice differentiable function on an interval with $r'' = h(r)$, then $r(t)u$ is a solution with zero angular momentum.
4. (Polar coordinates) Let $L \ne 0$, $\ell = \lVert L \rVert$ and $f_3 = L/\ell$. There are $f_1, f_2$ such that $f_1, f_2, f_3$ is a positively oriented orthonormal basis. Fix such $f_1, f_2$ and write $\mathbf{w}(\theta) = (\cos\theta)f_1 + (\sin\theta)f_2$. If $t_0 \in I$, there is a real $\varphi_0$ with $y(t_0) = r(t_0)\mathbf{w}(\varphi_0)$, and for each such $\varphi_0$ there is exactly one differentiable $\varphi : I \to \mathbb{R}$ with $\varphi(t_0) = \varphi_0$ and $y(t) = r(t)\mathbf{w}(\varphi(t))$ for all $t \in I$. It satisfies $r^2\varphi' = \ell$, hence is strictly increasing.
5. (Area swept out) For $t_1 \le t_2$ in $I$ the number $\frac{1}{2}\int_{t_1}^{t_2} \lVert y \times y' \rVert\,dt$ is called the area swept out by $y$ from $t_1$ to $t_2$. It equals $\tfrac{1}{2}\lVert L \rVert(t_2 - t_1)$: equal times give equal areas.
:::

## 직관

원점을 향하는 힘은 원점 둘레로 돌리는 힘을 주지 않습니다. 그래서 각운동량이 변하지 않습니다. 각운동량 $L$은 자리와 속도에 모두 수직인 벡터입니다. $L$이 $0$이 아니면서 방향이 변하지 않으면, 자리와 속도는 $L$에 수직인 평면을 떠날 수 없습니다. 세 좌표의 문제가 이렇게 평면의 문제로 줄어듭니다.

$L$의 방향이 평면을 정한다면, $L$의 크기는 도는 빠르기를 정합니다. (4)의 $r^2\varphi' = \ell$은 원점에 가까울수록 각이 빨리 늘어난다는 식입니다. 짧은 시간 동안 원점과 질점을 잇는 선분이 지나간 부분은 거의 삼각형이고, 그 넓이는 $\tfrac{1}{2}\lVert y \times y' \rVert$에 걸린 시간을 곱한 것입니다. (5)는 이 값을 시간에 대해 적분한 것을 쓸고 간 넓이라 부르고, 그 빠르기가 일정하다고 말합니다. 행성에 대해서는 케플러 제2법칙이라 불리는 사실이지만, 증명에서 보듯이 힘의 크기가 거리에 어떻게 따라 달라지는지는 아무 구실도 하지 않습니다.

$L = 0$인 경우는 속도가 자리와 나란하거나 $0$인 경우입니다. 이때 질점은 한 반직선을 떠나지 않습니다. 원점은 $Q$에 없으므로, 원점에 닿으려는 순간 운동은 끝납니다.

## 증명

:::idea
각운동량의 도함수는 자리와 힘의 외적이고, 둘이 나란하므로 $0$이다. 단위벡터 $y/r$의 도함수를 외적으로 적으면 $L = 0$일 때 방향이 변하지 않는다는 것이 바로 보인다. $L \ne 0$이면 각의 도함수가 될 $\ell/r^2$을 먼저 적분해 $\varphi$를 만들고, $\mathbf{w}(\varphi)$와 $y/r$가 같은 선형방정식을 만족한다는 것으로 둘이 같음을 보인다.
:::

:::hint
$a \times (a \times b) = \langle a, b \rangle a - \lVert a \rVert^2 b$를 써서 $y/\lVert y \rVert$의 도함수를 $L$로 적어 보라.
:::

:::hint
$\varphi(t) = \varphi_0 + \int_{t_0}^t \ell/r^2$으로 두고, $y/r - \mathbf{w}(\varphi)$의 노름의 제곱을 미분하라.
:::

:::proof
아래에서 "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], "외적 (n)"은 [[cross-product|외적]], "사상의 규칙 (n)"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]], "고계 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이다. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (i), (iii)에 의해 모든 $a$, $b \in \mathbb{R}^3$에서
$$
\begin{aligned}
&a \times (a \times b) \\
&\quad = \langle a, b \rangle a - \lVert a \rVert^2 b
\end{aligned}
$$
이다. 이것을 "두 번 외적한 식"이라 부른다.

**(1)** $a \in Q$이고 $\lVert x - a \rVert < \lVert a \rVert$이면 $x \ne 0$이므로 $Q$는 열린집합이다. $\lVert a \rVert^2 = a_1^2 + a_2^2 + a_3^2$은 사상의 규칙 (1), (2)에 의해 모든 차수로 연속미분가능하고 $Q$에서 값이 양수이다. $\theta(s) = \sqrt{s}$는 $(0, \infty)$에서 고계 (6)에 의해 모든 차수로 연속미분가능하고 $\theta'(s) = (2\sqrt{s})^{-1}$이므로, 사상의 규칙 (6)에 의해 $\lVert a \rVert$는 $Q$에서 모든 차수로 연속미분가능하고 그 $j$번째 편도함수는 $a_j/\lVert a \rVert$이다. $h(s)/s$는 고계 (4)에 의해 $(0, \infty)$에서 연속미분가능하므로 사상의 규칙 (6), (2)에 의해 $a$를 $\lVert a \rVert^{-1}h(\lVert a \rVert)a$로 보내는 사상은 연속미분가능하다. $a \frown b$를 $a$로 보내는 사상은 선형이므로 사상의 규칙 (1), (5)에 의해 $F$도 연속미분가능하다.

$U$가 두 번 연속미분가능하고 $U' = -h$이면 사상의 규칙 (6)에 의해 $W$는 두 번 연속미분가능하고 $j$번째 편도함수는 $U'(\lVert a \rVert)a_j/\lVert a \rVert$이다. 곧 $\operatorname{grad} W(a) = -h(\lVert a \rVert)a/\lVert a \rVert = -F(a, b)$이다. 질량 행렬이 단위행렬이므로 에너지는 진술의 식이고, 퍼텐셜 에너지와 에너지 보존의 (1)의 (i)에 의해 운동을 따라 일정하다. $U(s) = -\int_1^s h$로 두면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $U' = -h$이고, $h$가 연속미분가능하므로 고계 (1)의 (ii)에 의해 $U$는 두 번 연속미분가능하다. 두 퍼텐셜의 차가 상수인 것은 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)이다.

**(2)** 외적 (7)의 (iii), (1)에 의해
$$
\begin{aligned}
L' &= y' \times y' + y \times y'' \\
&= \frac{h(r)}{r}\,y \times y = 0
\end{aligned}
$$
이다. 성분마다 도함수와 증가·감소의 (1)을 쓰면 $L$은 상수이다. $y''$은 뉴턴 방정식의 (1)의 (iii)에 의해 연속이므로 $y$는 두 번 연속미분가능하고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (iii)에 의해 $r$는 두 번 연속미분가능하며 $r' = \langle y, y' \rangle/r$이다. 곡선 (3)과 두 번 외적한 식에 의해
$$
\begin{aligned}
\Bigl(\frac{y}{r}\Bigr)' &= \frac{y'}{r} - \frac{r'}{r^2}\,y \\
&= \frac{r^2y' - \langle y, y' \rangle y}{r^3} \\
&= -\frac{y \times (y \times y')}{r^3} \\
&= \frac{L \times y}{r^3}
\end{aligned}
$$
이다.

**(3)** (i) 외적 (3)이다. $L \ne 0$이면 $L$에 수직인 벡터 전체는 원점을 지나는 평면이다. (ii) $L = 0$이면 (2)에 의해 $y/r$의 도함수는 $0$이므로 $y/r$는 상수이고, 그 값 $u$의 노름은 $1$이다. $r = \langle y, u \rangle$이므로 $r$는 두 번 미분가능하고
$$
\begin{aligned}
r'' &= \langle y'', u \rangle \\
&= \frac{h(r)}{r}\langle ru, u \rangle = h(r)
\end{aligned}
$$
이다. 거꾸로 $y = ru$이면 $\lVert y \rVert = r$이고 $y'' = r''u = h(r)u = r^{-1}h(r)y$이며 $y \times y' = rr'\,u \times u = 0$이다.

**(4)** 축과 각으로 정한 회전의 (3)을 단위벡터 $f_3$에 쓰면 $f_3, v, f_3 \times v$가 양의 방향 정규직교 기저인 $v$가 있고, 양의 방향 정규직교 기저의 (5)에 의해 $v, f_3 \times v, f_3$도 그렇다. $f_1 = v$, $f_2 = f_3 \times v$로 둔다.

$f_1, f_2, f_3$을 진술처럼 고르자. 양의 방향 정규직교 기저의 (4)에 의해 $f_3 \times f_1 = f_2$이고 $f_3 \times f_2 = -f_1$이므로
$$
\begin{aligned}
\mathbf{w}'(\theta) &= -(\sin\theta)f_1 + (\cos\theta)f_2 \\
&= f_3 \times \mathbf{w}(\theta)
\end{aligned}
$$
이다([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)). 이것은 노름이 $1$인 벡터이다. $x = y/r$로 쓰자. $x(t_0)$은 (3)의 (i)에 의해 $f_3$에 수직인 단위벡터이므로 [[orthonormal-basis|정규직교 기저]]의 (2), (3)에 의해 $x(t_0) = \alpha f_1 + \beta f_2$이고 $\alpha^2 + \beta^2 = 1$이다. [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해 $\alpha = \cos\varphi_0$, $\beta = \sin\varphi_0$인 $\varphi_0$이 있다.

그런 $\varphi_0$을 하나 고르고 $\varphi(t) = \varphi_0 + \int_{t_0}^{t} \ell\,r(s)^{-2}\,ds$로 두자. $\ell/r^2$이 연속이므로 미적분의 기본정리 (둘째 꼴)의 (4)에 의해 $\varphi' = \ell/r^2$이다. $z(t) = \mathbf{w}(\varphi(t))$로 두면 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
z' &= \varphi'\,f_3 \times z = \frac{\ell}{r^2}\,f_3 \times z, \\
x' &= \frac{L \times y}{r^3} = \frac{\ell}{r^2}\,f_3 \times x
\end{aligned}
$$
이다. 따라서 $d = x - z$는 $d' = \ell r^{-2} f_3 \times d$를 만족하고, 외적 (3)에 의해 $\langle d, d \rangle' = 2\langle d', d \rangle = 0$이다. $d(t_0) = 0$이므로 $d = 0$이고 $y = r\,\mathbf{w}(\varphi)$이다.

$\tilde{\varphi}$도 미분가능하고 $y = r\,\mathbf{w}(\tilde{\varphi})$, $\tilde{\varphi}(t_0) = \varphi_0$이라 하자. $x = \mathbf{w}(\tilde{\varphi})$를 미분하면 $x' = \tilde{\varphi}'\,f_3 \times x$이고, 이것은 $\ell r^{-2}f_3 \times x$와 같다. $f_3 \times x$는 노름이 $1$이므로 $\tilde{\varphi}' = \ell/r^2 = \varphi'$이다. $t_0$에서의 값이 같으므로 $\tilde{\varphi} = \varphi$이다. $0 < \varphi'$이므로 도함수와 증가·감소의 (4)에 의해 $\varphi$는 순증가이다.

**(5)** (2)에 의해 $\lVert y \times y' \rVert$는 값이 $\lVert L \rVert$인 상수함수이므로 [[oriented-integral|방향 있는 적분]]의 (4)에 의해 적분은 $\lVert L \rVert(t_2 - t_1)$이다.
:::

## 예시와 반례

:::example[힘이 없는 경우]
$h = 0$이면 운동은 $y(t) = p + tq$입니다. $L = p \times q$이고, $L \ne 0$이면 원점을 지나지 않는 직선 위의 등속 운동이라 정의역은 $\mathbb{R}$입니다. (5)는 원점을 꼭짓점으로 하고 밑변이 이 직선 위에 있는 삼각형을 생각하면 눈으로 볼 수 있습니다. 같은 시간 동안 지나간 밑변의 길이가 같고 높이가 같으니 넓이도 같습니다. $L = 0$이고 $q \ne 0$이면 직선이 원점을 지나므로 운동은 원점에 닿는 시각에서 끝납니다. $q = 0$이면 멈춰 있습니다.
:::

:::example[거리에 비례하는 힘]
$\nu$가 양수이고 $h(r) = -\nu^2r$이면 방정식은 $y'' = -\nu^2y$이고 $U(r) = \tfrac{1}{2}\nu^2r^2$입니다. $a$와 $b$가 양수이면
$$
\begin{aligned}
y(t) &= a(\cos\nu t)f_1 \\
&\quad + b(\sin\nu t)f_2
\end{aligned}
$$
는 운동이고, $L = \nu ab\,f_1 \times f_2$는 정말로 $t$에 무관합니다. 원점은 이 타원의 중심입니다. 각 $\varphi$는 일정한 빠르기로 늘지 않습니다. $\varphi' = \nu ab/r^2$이므로 긴지름의 끝에서 가장 느리고 짧은지름의 끝에서 가장 빠릅니다($a = b$이면 일정합니다).
:::

:::counterexample[중심을 향하지 않는 힘]
힘의 크기가 거리와 같아도 방향이 원점을 지나는 직선에서 벗어나면 각운동량은 변할 수 있습니다. $y'' = e_3 \times y$라 하고 $0$에서 $y = e_1$, $y' = 0$이라 합시다. 이 해는 $e_3$에 수직인 평면에 머물고, 거기서 힘의 크기는 $\lVert y \rVert$입니다. $0$에서 $L = 0$이지만 $L' = y \times (e_3 \times y)$의 $0$에서의 값은 $e_1 \times e_2 = e_3$입니다. 그래서 $0$보다 조금 뒤의 시각에는 $L \ne 0$입니다.
:::

## 확인 질문

:::check[속도가 $0$이 되는 순간이 있는 중심력의 운동은 어떤 운동인가?]
그 순간에 $L = y \times 0 = 0$이고 $L$은 상수이므로 처음부터 끝까지 $L = 0$입니다. (3)의 (ii)에 의해 한 반직선 위의 운동입니다. $L \ne 0$인 운동은 한순간도 멈추지 않습니다.
:::

:::check[$L \ne 0$이면 질점은 원점 둘레를 몇 바퀴든 도는가?]
아닙니다. $\varphi$가 순증가라는 것뿐이고 한없이 커진다는 말은 없습니다. 힘이 없는 직선 운동에서는 $\varphi$가 늘어나는 양이 모두 합쳐 $\pi$를 넘지 않습니다.
:::
