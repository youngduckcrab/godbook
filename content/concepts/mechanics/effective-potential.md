---
title: 유효 퍼텐셜과 원운동
title_en: Effective Potential and Circular Orbits
aliases: [유효 퍼텐셜, 유효퍼텐셜, 원운동의 안정성, effective potential, circular orbit]
kind: theorem
field: mechanics
msc: ["70F05", "70K20"]
level: undergrad
summary: 중심력의 운동에서 각운동량의 크기를 정해 두면 거리만의 방정식이 나온다. 그것은 퍼텐셜에 각운동량의 항을 더한 유효 퍼텐셜로 움직이는 한 변수의 뉴턴 방정식이다. 등속 원운동은 유효 퍼텐셜의 임계점과 대응하고, 엄격한 극소이면 거리의 운동이 안정이다.
requires: [chain-rule, trigonometric-addition-formulas, curves-and-mean-value-inequality, central-force-motion, newton-equation-of-motion, positively-oriented-orthonormal-basis, rules-for-higher-derivatives-of-real-functions, newtonian-equation-and-energy, equilibrium-and-stability, second-derivative-test, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, orthonormal-list, real-power, cross-product, k-times-continuously-differentiable-curve]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "2.1.1 소절, 식 (2.7)–(2.12) (pp.43–45)"
    checked: original
    note: "출처는 거리의 방정식과 유효 퍼텐셜, 에너지의 식을 적고 그림으로 운동을 나눈다. 이 항목은 거리의 방정식의 해에서 운동을 되찾는 것과 최대 해의 정의역이 같다는 것을 더해 적고, 원운동의 안정성은 한 변수의 뉴턴 방정식의 정리를 써서 증명한다. 출처의 예는 만유인력과 조화진동자의 퍼텐셜이고, 이 항목의 (5)는 거듭제곱 꼴의 퍼텐셜이다."
  - ref: chua-variational-principles
    loc: "Hamilton's principle 절, The Lagrangian 소절의 중심력의 예 (원고 1055–1095행)"
    checked: original
    note: "출처는 운동이 평면에서 일어난다는 것을 쓰고 극좌표의 오일러–라그랑주 방정식에서 거리의 방정식과 유효 퍼텐셜을 얻는다. (1)의 거리의 방정식과 같고, 질량을 남겨 두었다."
  - ref: trench-differential-equations-bvp
    loc: "6.4절 Motion Under a Central Force, Exercise 6.4.6, book/chapters/06/6.4.tex:330–345"
    checked: original
    note: "거리의 세제곱에 반비례하는 힘을 받는 운동의 자취를 각운동량의 제곱이 힘의 상수보다 작을 때, 같을 때, 클 때로 나누어 구하는 문제이다. (5)의 (ii)와 같은 힘이고, 출처의 k 는 이 항목의 k 의 두 배이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$U : (0, \infty) \to \mathbb{R}$는 두 번 연속미분가능하고([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]), $h = -U'$이다. 중심력의 운동, 퍼텐셜, 거리 $r$, 각운동량 $L$, 에너지 $E$는 [[central-force-motion|중심력의 운동]]의 것이다. 운동의 방정식은 $y'' = -U'(\lVert y \rVert)\,y/\lVert y \rVert$이다. 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다.

**유효 퍼텐셜.** $\ell$이 양수일 때
$$
V_\ell(r) = U(r) + \frac{\ell^2}{2r^2}
$$
으로 정한 함수 $V_\ell : (0, \infty) \to \mathbb{R}$를 각운동량의 크기가 $\ell$일 때의 **유효 퍼텐셜**(effective potential)이라 한다. 구간 $I$ 위에서 값이 양수인 두 번 미분가능한 함수 $r$가 만족하는 방정식
$$
r'' = -V_\ell'(r)
$$
을 **거리의 방정식**이라 부른다. $V_\ell'(r) = U'(r) - \ell^2r^{-3}$이다. 이것은 $\mathbb{R}^1$의 원소를 실수로 적을 때 자리의 집합이 $(0, \infty)$이고 질량이 $1$인 뉴턴 방정식이다. 정규직교 열 $f_1, f_2$와 실수 $\theta$에 대하여 $\mathbf{w}(\theta) = (\cos\theta)f_1 + (\sin\theta)f_2$로 쓴다.

다음이 성립한다. $\ell$은 양수이다.

1. (운동에서 거리로) $y : I \to \mathbb{R}^3$이 $\lVert L \rVert = \ell$인 운동이면 $r = \lVert y \rVert$는 거리의 방정식의 해이고
   $$
   \begin{aligned}
   \lVert y' \rVert^2 &= (r')^2 + \frac{\ell^2}{r^2}, \\
   E &= \tfrac{1}{2}(r')^2 + V_\ell(r)
   \end{aligned}
   $$
   이다.
2. (거리에서 운동으로) $f_1, f_2$가 [[orthonormal-list|정규직교 열]]이고, $r : I \to \mathbb{R}$가 거리의 방정식의 해이며, $\varphi : I \to \mathbb{R}$가 미분가능하고 $\varphi' = \ell/r^2$이라 하자. 그러면 $y(t) = r(t)\mathbf{w}(\varphi(t))$는 $L = \ell f_1 \times f_2$인 운동이다. $y$가 최대 해인 것은 정확히 $r$가 거리의 방정식의 최대 해일 때이다.
3. (원운동) $r_0$이 양수라 하자.
   - (i) $\lVert L \rVert = \ell$이고 $r$가 값이 $r_0$인 상수함수인 최대 해 $y$가 있는 것은 정확히 $V_\ell'(r_0) = 0$일 때이다. 이때 그런 $y$의 정의역은 $\mathbb{R}$이고, 어떤 정규직교 열 $f_1, f_2$에서
     $$
     y(t) = r_0\,\mathbf{w}\bigl(\ell r_0^{-2}t\bigr)
     $$
     이다. 이것을 반지름이 $r_0$인 **등속 원운동**이라 한다.
   - (ii) 반지름이 $r_0$인 등속 원운동이 어떤 $\ell$에서 있는 것은 정확히 $0 < U'(r_0)$일 때이고, 그 $\ell$은 $\sqrt{r_0^3U'(r_0)}$뿐이다.
4. (원운동의 안정성) $V_\ell'(r_0) = 0$이라 하자.
   - (i) $V_\ell$이 $r_0$에서 [[second-derivative-test|엄격한 극소]]이면, 양수 $\varepsilon$마다 양수 $\delta$가 있어 다음이 성립한다. $y : J \to \mathbb{R}^3$이 $\lVert L \rVert = \ell$인 최대 해이고 어떤 $t_1 \in J$에서 $\lvert r(t_1) - r_0 \rvert < \delta$, $\lvert r'(t_1) \rvert < \delta$이면, $t_1 \le t$인 모든 실수 $t$가 $J$에 들고 그 모든 $t$에서 $\lvert r(t) - r_0 \rvert < \varepsilon$, $\lvert r'(t) \rvert < \varepsilon$이다.
   - (ii) $V_\ell''(r_0) < 0$이면 (i)의 결론은 거짓이다. 곧 어떤 양수 $\varepsilon$에는 그런 $\delta$가 없다.
5. (거듭제곱 꼴의 퍼텐셜) $k$와 $\beta$가 양수이고 $U(r) = -kr^{-\beta}$라 하자.
   - (i) $\beta \ne 2$이면 $V_\ell'(r_0) = 0$인 양수 $r_0$은
     $$
     r_0 = \Bigl(\frac{\ell^2}{k\beta}\Bigr)^{1/(2 - \beta)}
     $$
     하나뿐이고 $V_\ell''(r_0) = (2 - \beta)\ell^2r_0^{-4}$이다. $\beta < 2$이면 $V_\ell$은 $r_0$에서 엄격한 극소이고, $2 < \beta$이면 엄격한 극대이다.
   - (ii) $\beta = 2$이면 $V_\ell(r) = \bigl(\tfrac{1}{2}\ell^2 - k\bigr)r^{-2}$이다. $\ell^2 = 2k$이면 모든 양수 $r_0$에서 $V_\ell'(r_0) = 0$이고, $\ell^2 \ne 2k$이면 그런 $r_0$이 없다. 어느 경우에도 $V_\ell$이 엄격한 극소인 점은 없다.
:::

:::english
Let $U : (0, \infty) \to \mathbb{R}$ be twice continuously differentiable and consider motions in the central force with potential $U$, that is, $y'' = -U'(\lVert y \rVert)y/\lVert y \rVert$, with $r = \lVert y \rVert$, angular momentum $L$ and energy $E$. For $\ell > 0$ the function $V_\ell(r) = U(r) + \ell^2/(2r^2)$ on $(0, \infty)$ is the **effective potential**, and $r'' = -V_\ell'(r)$ for a positive twice differentiable function $r$ is called the radial equation. For an orthonormal list $f_1, f_2$ write $\mathbf{w}(\theta) = (\cos\theta)f_1 + (\sin\theta)f_2$. Let $\ell > 0$. The following hold.

1. (From the motion to the distance) If $y$ is a motion with $\lVert L \rVert = \ell$, then $r$ solves the radial equation, $\lVert y' \rVert^2 = (r')^2 + \ell^2/r^2$ and $E = \tfrac{1}{2}(r')^2 + V_\ell(r)$.
2. (From the distance to the motion) If $f_1, f_2$ is an orthonormal list, $r : I \to \mathbb{R}$ solves the radial equation and $\varphi : I \to \mathbb{R}$ is differentiable with $\varphi' = \ell/r^2$, then $y = r\,\mathbf{w}(\varphi)$ is a motion with $L = \ell f_1 \times f_2$. The solution $y$ is maximal precisely when $r$ is a maximal solution of the radial equation.
3. (Circular motion) Let $r_0 > 0$.
   - (i) A maximal solution $y$ with $\lVert L \rVert = \ell$ and $r$ constant equal to $r_0$ exists precisely when $V_\ell'(r_0) = 0$. In this case any such $y$ is defined on $\mathbb{R}$ and $y(t) = r_0\,\mathbf{w}(\ell r_0^{-2}t)$ for some orthonormal list $f_1, f_2$. This is called uniform circular motion of radius $r_0$.
   - (ii) Uniform circular motion of radius $r_0$ exists for some $\ell$ precisely when $U'(r_0) > 0$, and then only for $\ell = \sqrt{r_0^3U'(r_0)}$.
4. (Stability of circular motion) Let $V_\ell'(r_0) = 0$.
   - (i) If $V_\ell$ has a strict local minimum at $r_0$, then for every $\varepsilon > 0$ there is $\delta > 0$ such that, whenever $y : J \to \mathbb{R}^3$ is a maximal solution with $\lVert L \rVert = \ell$ and $\lvert r(t_1) - r_0 \rvert < \delta$, $\lvert r'(t_1) \rvert < \delta$ for some $t_1 \in J$, every real $t \ge t_1$ lies in $J$ and satisfies $\lvert r(t) - r_0 \rvert < \varepsilon$, $\lvert r'(t) \rvert < \varepsilon$.
   - (ii) If $V_\ell''(r_0) < 0$, the conclusion of (i) is false.
5. (Power potentials) Let $k, \beta > 0$ and $U(r) = -kr^{-\beta}$.
   - (i) If $\beta \ne 2$, the only $r_0 > 0$ with $V_\ell'(r_0) = 0$ is $r_0 = (\ell^2/(k\beta))^{1/(2 - \beta)}$, and $V_\ell''(r_0) = (2 - \beta)\ell^2r_0^{-4}$. It is a strict local minimum of $V_\ell$ if $\beta < 2$ and a strict local maximum if $\beta > 2$.
   - (ii) If $\beta = 2$, then $V_\ell(r) = (\tfrac{1}{2}\ell^2 - k)r^{-2}$. If $\ell^2 = 2k$, then $V_\ell'(r_0) = 0$ for every $r_0 > 0$; if $\ell^2 \ne 2k$ there is no such $r_0$. In neither case does $V_\ell$ have a strict local minimum.
:::

## 직관

질점과 함께 도는 사람은 거리가 늘고 주는 것만 봅니다. 그 사람에게는 원래의 퍼텐셜에 $\ell^2/(2r^2)$이 더해진 것처럼 보입니다. 이 항은 새로운 힘이 아니라, 속도 가운데 원점 둘레를 도는 몫의 운동에너지를 각운동량이 일정하다는 것으로 거리의 함수로 바꾸어 적은 것입니다. $r$가 $0$에 가까우면 이 항이 커지므로, 원점으로 끌려가던 질점을 되돌려 보내는 담장의 구실을 할 수 있습니다.

그러면 한 변수의 뉴턴 방정식에서 하던 대로 $V_\ell$의 그래프를 보고 운동을 짐작할 수 있습니다. $V_\ell(r) \le E$인 곳에만 있을 수 있고, 골짜기의 바닥에서는 거리가 변하지 않는 운동, 곧 원운동을 합니다. 바닥이 엄격한 극소이면 조금 밀어도 거리가 바닥 가까이에 머뭅니다.

(5)는 이 담장이 언제 이기는지를 말합니다. 당기는 힘의 퍼텐셜이 $-kr^{-\beta}$이고 $\beta < 2$이면 원점 가까이에서 $r^{-2}$이 더 빨리 커지므로 골짜기가 생깁니다. $2 < \beta$이면 거꾸로 당기는 쪽이 이겨서, 임계점은 봉우리입니다.

(4)는 거리만을 말합니다. 각까지 포함한 자리 $y(t)$가 원운동의 자리와 늘 가깝다는 말이 아닙니다. 도는 빠르기가 조금만 달라도 오랜 시간이 지나면 각은 크게 벌어집니다.

## 증명

:::idea
극좌표로 적은 $y = r\,\mathbf{w}(\varphi)$를 $\varphi' = \ell/r^2$을 써서 두 번 미분하면, 도는 방향의 성분은 지워지고 $r$ 방향에만 $r'' - \ell^2/r^3$이 남는다. 나머지는 한 변수의 뉴턴 방정식에 대한 정리를 옮긴 것이다.
:::

:::hint
$\mathbf{w}'(\theta)$는 $\mathbf{w}(\theta)$에 수직인 단위벡터이고 $\mathbf{w}'' = -\mathbf{w}$이다. $y' = r'\mathbf{w} + (\ell/r)\mathbf{w}'$을 한 번 더 미분하라.
:::

:::hint
(4)는 $(0, \infty)$ 위의 퍼텐셜 $V_\ell$에 한 변수의 뉴턴 방정식의 안정성 정리를 쓰면 된다. 시각은 옮길 수 있다.
:::

:::proof
$V_\ell$은 고계 도함수의 규칙의 (2), (6)에 의해 두 번 연속미분가능하다. $f_1, f_2$가 정규직교 열이면 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]의 (3)에 의해 $f_1, f_2, f_1 \times f_2$는 양의 방향 정규직교 기저이다. $\mathbf{w}'(\theta) = -(\sin\theta)f_1 + (\cos\theta)f_2$로 쓰면 $\mathbf{w}(\theta)$, $\mathbf{w}'(\theta)$는 정규직교 열이고 $\mathbf{w}'' = -\mathbf{w}$이며, [[cross-product|외적]]의 (1)에 의해
$$
\begin{aligned}
&\mathbf{w}(\theta) \times \mathbf{w}'(\theta) \\
&\quad = \bigl((\cos\theta)^2 + (\sin\theta)^2\bigr)f_1 \times f_2 \\
&\quad = f_1 \times f_2
\end{aligned}
$$
이다.

**미분의 계산.** $r : I \to \mathbb{R}$가 값이 양수인 두 번 미분가능한 함수이고 $\varphi' = \ell/r^2$이며 $y = r\,\mathbf{w}(\varphi)$라 하자. 아래에서 $\mathbf{w}$와 $\mathbf{w}'$은 $\varphi(t)$에서의 값이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)과 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
y' &= r'\mathbf{w} + r\varphi'\mathbf{w}' \\
&= r'\mathbf{w} + \frac{\ell}{r}\mathbf{w}', \\
y'' &= r''\mathbf{w} + r'\frac{\ell}{r^2}\mathbf{w}' \\
&\quad - \frac{\ell r'}{r^2}\mathbf{w}' - \frac{\ell}{r}\cdot\frac{\ell}{r^2}\mathbf{w} \\
&= \Bigl(r'' - \frac{\ell^2}{r^3}\Bigr)\mathbf{w}
\end{aligned}
$$
이고 $y \times y' = \ell\,\mathbf{w} \times \mathbf{w}' = \ell f_1 \times f_2$이다.

**(1)** 중심력의 운동의 (4)에 의해 $f_1, f_2$와 $\varphi$가 있어 $y = r\,\mathbf{w}(\varphi)$이고 $\varphi' = \ell/r^2$이다. 그 항목의 (2)의 증명처럼 $y$는 두 번 연속미분가능하므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (iii)에 의해 $r$는 두 번 미분가능하다. 위의 계산과 $y'' = -U'(r)\mathbf{w}$를 견주면 $r'' = \ell^2r^{-3} - U'(r) = -V_\ell'(r)$이다. $y'$의 식에서 $\lVert y' \rVert^2 = (r')^2 + \ell^2/r^2$이고, $E = \tfrac{1}{2}\lVert y' \rVert^2 + U(r)$에 넣으면 둘째 식이다.

**(2)** $r'' = -U'(r) + \ell^2r^{-3}$이므로 위의 계산에서 $y'' = -U'(r)\mathbf{w}(\varphi)$이다. $\lVert y \rVert = r$이므로 $y$는 운동이고 $L = \ell f_1 \times f_2$이다.

$y$가 최대 해라 하고 $t_0 \in I$를 잡자. $\tilde{r} : \tilde{I} \to \mathbb{R}$를 $t_0$에서의 처음 상태가 $r$와 같은 거리의 방정식의 최대 해라 하면 $I \subseteq \tilde{I}$이고 $r$는 $\tilde{r}$의 제한이다. $\tilde{\varphi}(t) = \varphi(t_0) + \int_{t_0}^{t} \ell\tilde{r}^{-2}$으로 두면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\tilde{\varphi}' = \ell/\tilde{r}^2$이고, 앞 문단에 의해 $\tilde{r}\,\mathbf{w}(\tilde{\varphi})$는 $\tilde{I}$ 위의 운동이며 $t_0$에서의 처음 상태가 $y$와 같다. $y$가 최대 해이므로 $\tilde{I} \subseteq I$이다. 따라서 $\tilde{I} = I$이고 $r = \tilde{r}$이다.

거꾸로 $r$가 최대 해라 하고, $\tilde{y} : \tilde{I} \to \mathbb{R}^3$을 $t_0$에서의 처음 상태가 $y$와 같은 최대 해라 하자. $I \subseteq \tilde{I}$이고 $y$는 $\tilde{y}$의 제한이다. $\tilde{y}$의 각운동량은 상수이고 $t_0$에서 $\ell f_1 \times f_2$이므로 크기가 $\ell$이고, (1)에 의해 $\lVert \tilde{y} \rVert$는 $\tilde{I}$ 위에서 거리의 방정식의 해이며 $t_0$에서의 처음 상태가 $r$와 같다. 따라서 $\tilde{I} \subseteq I$이고 $\tilde{y} = y$이다.

**(3)** (i) 그런 $y$가 있으면 (1)에 의해 $0 = r'' = -V_\ell'(r_0)$이다. 거꾸로 $V_\ell'(r_0) = 0$이면 값이 $r_0$인 상수함수는 $\mathbb{R}$ 위에서 거리의 방정식의 해이고, $\varphi(t) = \ell r_0^{-2}t$로 두면 (2)에 의해 $r_0\,\mathbf{w}(\ell r_0^{-2}t)$는 그런 최대 해이다.

$y : J \to \mathbb{R}^3$이 그런 최대 해이고 $t_0 \in J$라 하자. 중심력의 운동의 (4)에 의해 정규직교 열 $g_1, g_2$와 $\varphi$가 있어 $y = r_0\bigl((\cos\varphi)g_1 + (\sin\varphi)g_2\bigr)$이고 $\varphi' = \ell/r_0^2$이므로, 어떤 실수 $\alpha$에서 $\varphi(t) = \ell r_0^{-2}t + \alpha$이다. $f_1 = (\cos\alpha)g_1 + (\sin\alpha)g_2$, $f_2 = -(\sin\alpha)g_1 + (\cos\alpha)g_2$로 두면 이것은 정규직교 열이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해 $J$에서 $y(t) = r_0\,\mathbf{w}(\ell r_0^{-2}t)$이다. 오른쪽은 $\mathbb{R}$ 위의 운동이고 $y$는 최대 해이므로 $J = \mathbb{R}$이다.

(ii) $V_\ell'(r_0) = U'(r_0) - \ell^2r_0^{-3}$이 $0$인 것은 정확히 $\ell^2 = r_0^3U'(r_0)$일 때이다. 그런 양수 $\ell$이 있는 것은 정확히 $0 < U'(r_0)$일 때이다.

**(4)** [[newtonian-equation-and-energy|한 변수 뉴턴 방정식과 에너지]]의 정리를 $P = (0, \infty)$와 퍼텐셜 $V_\ell$에 쓴다. 그 항목의 (1)에 의해 $V_\ell'(r_0) = 0$이면 $(r_0, 0)$은 평형점이다. $\mathbb{R}^2$의 점 $(x_1, x_2)$에서 $\lvert x_1 \rvert$과 $\lvert x_2 \rvert$는 $\lVert x \rVert$ 이하이고 $\lVert x \rVert \le \lvert x_1 \rvert + \lvert x_2 \rvert$이다.

(i) 그 항목의 (2)의 (i)에 의해 $(r_0, 0)$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 뜻으로 안정이다. 양수 $\varepsilon$에 대하여 안정의 정의에서 얻는 양수를 $\delta_1$이라 하고 $\delta = \delta_1/2$로 두자. $y$와 $t_1$이 진술과 같으면 (2)와 중심력의 운동의 (4)에 의해 $r : J \to \mathbb{R}$는 거리의 방정식의 최대 해이고, $(r(t_1), r'(t_1))$과 $(r_0, 0)$의 거리는 $\delta_1$보다 작다. 시각을 $t_1$만큼 옮기면(뉴턴 방정식의 (2)) $t_1 \le t$인 모든 $t$가 $J$에 들고 $(r(t), r'(t))$와 $(r_0, 0)$의 거리는 $\varepsilon$보다 작다.

(ii) 그 항목의 (2)의 (iii)에 의해 $(r_0, 0)$은 불안정이다. 따라서 양수 $\varepsilon_1$이 있어, 모든 양수 $\delta$에 대하여 $(r_0, 0)$과의 거리가 $\delta$보다 작은 $(s, v)$를 처음 상태로 하는 거리의 방정식의 최대 해 가운데, $0$ 이상인 모든 시각에서 있으면서 $(r_0, 0)$과의 거리가 늘 $\varepsilon_1$보다 작다는 것이 거짓인 것이 있다. (2)에 의해 그런 $r$마다 $\lVert L \rVert = \ell$이고 거리가 $r$인 최대 해 $y$가 있다. $\varepsilon = \varepsilon_1/2$로 두면, $\delta$가 (i)의 결론을 만족할 수 없다. 만족하면 $0 \le t$인 모든 $t$에서 $(r(t), r'(t))$와 $(r_0, 0)$의 거리가 $\varepsilon_1$보다 작기 때문이다.

**(5)** [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해
$$
\begin{aligned}
V_\ell'(r) &= k\beta r^{-\beta - 1} - \ell^2r^{-3} \\
&= r^{-3}\bigl(k\beta r^{2 - \beta} - \ell^2\bigr), \\
V_\ell''(r) &= -k\beta(\beta + 1)r^{-\beta - 2} \\
&\quad + 3\ell^2r^{-4}
\end{aligned}
$$
이다. (i) $\beta \ne 2$이면 $r^{2 - \beta} = \ell^2/(k\beta)$인 양수 $r$는 진술의 $r_0$ 하나이다(그 항목의 (4)). $k\beta r_0^{-\beta - 2} = \ell^2r_0^{-4}$이므로 $V_\ell''(r_0) = \bigl(3 - (\beta + 1)\bigr)\ell^2r_0^{-4}$이다. 부호에 따라 이계도함수 판정법의 (2)와 (3)을 쓴다. (ii) $\beta = 2$이면 $V_\ell'(r) = (2k - \ell^2)r^{-3}$이므로 앞의 두 문장이 나온다. $\ell^2 = 2k$이면 $V_\ell$은 상수함수이고, $\ell^2 \ne 2k$이면 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이거나 순감소이므로, 엄격한 극소인 점이 없다.
:::

## 예시와 반례

:::example[거리의 제곱에 반비례하는 힘]
$U(r) = -k/r$이면 (5)에서 $\beta = 1$입니다. 각운동량의 크기가 $\ell$인 원운동의 반지름은 $r_0 = \ell^2/k$ 하나이고 $V_\ell''(r_0) = \ell^2/r_0^4 > 0$이므로 거리의 운동은 안정입니다. $V_\ell(r_0) = -k^2/(2\ell^2)$이고, 이것은 $V_\ell$의 가장 작은 값입니다. 실제로
$$
\begin{aligned}
V_\ell(r) &= -\frac{k^2}{2\ell^2} \\
&\quad + \frac{\ell^2}{2}\Bigl(\frac{1}{r} - \frac{k}{\ell^2}\Bigr)^2
\end{aligned}
$$
입니다.
:::

:::example[힘이 없는 경우의 담장]
$U = 0$이면 $V_\ell(r) = \ell^2/(2r^2)$에는 임계점이 없으므로 원운동이 없습니다. 에너지가 $E$이면 $E = \tfrac{1}{2}(r')^2 + \ell^2/(2r^2)$이고, 이로부터 $\ell/\sqrt{2E} \le r$입니다. 오른쪽 끝의 값은 직선 운동이 원점에 가장 가까이 갈 때의 거리입니다. 힘이 전혀 없는데도 거리만 보면 원점이 밀어내는 것처럼 보입니다.
:::

:::counterexample[거리의 세제곱에 반비례하는 힘의 원운동]
$k = 1$, $\beta = 2$, $\ell^2 = 2$이면 거리의 방정식은 $r'' = 0$입니다. $r_0$이 양수이면 상수함수 $r_0$은 원운동이지만, 양수 $\delta$를 아무리 작게 잡아도 $r(t) = r_0 + \tfrac{1}{2}\delta t$는 $r'$의 값이 $\delta$보다 작으면서 한없이 멀어집니다. $V_\ell$은 상수함수라 $r_0$에서 극소이기는 하지만 엄격한 극소는 아닙니다. (4)의 (i)에서 "엄격한"을 뺄 수 없습니다.
:::

## 확인 질문

:::check[거리가 변하지 않는 중심력의 운동은 모두 등속 원운동인가?]
아닙니다. $h(r_0) = 0$이면 거리가 $r_0$인 점에 가만히 있는 것도 운동이고 이때 $L = 0$입니다. $L \ne 0$이고 거리가 일정하면 (3)의 (i)에 의해 등속 원운동입니다.
:::

:::check[미는 힘만 있는 곳, 곧 $U' < 0$인 곳에 원운동이 있는가?]
없습니다. (3)의 (ii)에 의해 반지름이 $r_0$인 등속 원운동이 있으려면 $0 < U'(r_0)$이어야 합니다. $h = -U'$이므로 거리 $r_0$에서 원점으로 당기는 힘이 있어야 한다는 뜻입니다.
:::
