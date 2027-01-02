---
title: 시각에 따르는 퍼텐셜과 다이슨 급수
title_en: Time-Dependent Potentials and the Dyson Series
aliases: [다이슨 급수, 시각에 따르는 슈뢰딩거 방정식, 시간 의존 퍼텐셜, 상호작용 표현, 진화 작용소, Dyson series, interaction picture, evolution family, propagator of a time-dependent equation]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "47D08", "34G10"]
level: grad
summary: 풀 수 있는 유니터리 군에 시각에 따라 바뀌는 유계 작용소가 더해진 방정식은 적분방정식으로 바꾸면 하나뿐인 해를 갖는다. 해를 되풀이 적분의 급수로 적고, 자른 급수의 오차와 노름의 보존, 미분가능한 해가 되는 조건, 퍼텐셜을 바꿀 때의 오차를 증명한다.
requires: [continuous-on-compact-is-uniformly-continuous, mean-value-theorem, unitary-groups-and-their-generators, hilbert-space, space-of-bounded-operators, self-adjoint-operator, unitary-and-normal-operators, integral-of-a-banach-valued-function, unbounded-self-adjoint-operators, kato-rellich-theorem, unitary-group-of-a-self-adjoint-operator, complex-l2-and-sobolev-spaces, particle-in-a-uniform-field]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[27.2]–[27.4], 식 (27.10), (27.22)–(27.32), pp. 132–135"
    checked: original
    note: "섭동의 거듭제곱으로 되풀이 적분한 급수의 꼴을 견주었다. 시각에 따라 바뀌는 섭동까지 쓸 수 있는 식은 (27.32)이다(p.135). 강한 연속성만 가정한 존재와 유일성, 나머지의 한계, 미분가능성의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 스칼라가 $\mathbb{C}$인 [[hilbert-space|힐베르트 공간]], $U_0$은 $H$의 [[unitary-groups-and-their-generators|유니터리 군]]이고 $A$는 그 생성작용소이다. $T > 0$이고 $B$는 $[0, T]$에서 [[space-of-bounded-operators|유계 작용소의 공간]] $\mathscr{L}(H)$로 가는 함수이며 다음을 만족한다.

- 모든 $t$에서 $B(t)$는 [[self-adjoint-operator|자기수반]]이고, 모든 $x \in H$에서 $t$에서의 값이 $B(t)x$인 함수는 연속이다.
- 연속함수 $b : [0, T] \to [0, \infty)$가 모든 $t$에서 $\lVert B(t) \rVert_{\mathrm{op}} \le b(t)$를 만족한다. $\mathfrak{b}(t) = \int_0^tb$로 쓴다.

$x \in H$에 대하여 방정식 $iu' = Au + B(t)u$, $u(0) = x$의 **해**를, 연속이고 모든 $t \in [0, T]$에서
$$
\begin{aligned}
u(t) &= U_0(t)x \quad (\ast) \\
&\quad - i\int_0^tU_0(t - s) \\
&\qquad\quad \cdot B(s)u(s)\,ds
\end{aligned}
$$
인 함수 $u : [0, T] \to H$로 정한다.

다음이 성립한다.

1. (**존재와 유일성**) 해가 정확히 하나 있다. 연속함수 $u : [0, T] \to H$가 해인 것은 정확히, $u(0) = x$이고 모든 $v \in D(A)$에서 $\langle u(t), v \rangle$가 미분가능하며 $i\frac{d}{dt}\langle u(t), v \rangle = \langle u(t), Av \rangle + \langle B(t)u(t), v \rangle$일 때이다.
2. (**다이슨 급수**, Dyson series) $D_0(t) = U_0(t)x$이고 $m \ge 1$에서
   $$
   \begin{aligned}
   D_m(t) &= -i\int_0^tU_0(t - s) \\
   &\qquad \cdot B(s)D_{m-1}(s)\,ds
   \end{aligned}
   $$
   라 하면 $\lVert D_m(t) \rVert \le \dfrac{\mathfrak{b}(t)^m}{m!}\lVert x \rVert$이고 $u(t) = \sum_{m=0}^{\infty}D_m(t)$이다. $N \ge 0$이면
   $$
   \begin{aligned}
   &\Bigl\lVert u(t) - \sum_{m=0}^{N}D_m(t) \Bigr\rVert \\
   &\quad \le \frac{\mathfrak{b}(t)^{N+1}}{(N + 1)!}\lVert x \rVert
   \end{aligned}
   $$
   이다.
3. (**노름과 진화**) $x$를 $u(t)$로 보내는 사상 $Y(t) : H \to H$는 전사인 [[unitary-and-normal-operators|유니터리 사상]]이다. 특히 $\lVert u(t) \rVert = \lVert x \rVert$이다. $U(t, s) = Y(t)Y(s)^{-1}$로 두면 $U(t, t) = i_H$, $U(t, s)U(s, r) = U(t, r)$이고, 모든 $y \in H$에서 $(t, s)$에서의 값이 $U(t, s)y$인 함수는 연속이며, $0 \le s \le t \le T$이면 $u(t) = U(t, s)u(s)$는
   $$
   \begin{aligned}
   u(t) &= U_0(t - s)u(s) \\
   &\quad - i\int_s^tU_0(t - r) \\
   &\qquad\quad \cdot B(r)u(r)\,dr
   \end{aligned}
   $$
   를 만족한다.
4. (**미분가능한 해**) 모든 $y \in H$에서 $B(t)y$가 C¹이고 그 도함수를 $B'(t)y$로 쓸 때, 실수 $L$이 모든 $t$와 $y$에서 $\lVert B'(t)y \rVert \le L\lVert y \rVert$를 만족한다고 하자. $x \in D(A)$이면 해 $u$는 C¹이고 모든 $t$에서 $u(t) \in D(A)$이며 $iu'(t) = Au(t) + B(t)u(t)$이다.
5. (**퍼텐셜을 바꾸면**) $\tilde{B}$도 위의 두 조건을 만족하고 $\tilde{u}$가 $\tilde{B}$와 같은 $x$에서의 해이면
   $$
   \begin{aligned}
   &\lVert u(t) - \tilde{u}(t) \rVert \\
   &\quad \le \int_0^t\lVert (B(s) - \tilde{B}(s))\tilde{u}(s) \rVert\,ds
   \end{aligned}
   $$
   이다.
6. (**시각에 따르지 않을 때**) $B(t) = B$가 $t$에 상관없으면 $u(t) = e^{-it(A + B)}x$이다.
7. (**슈뢰딩거 방정식**) $H = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$라 하자. $V : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이고 $|V(x, t)| \le b(t)$이면, $V(\cdot, t)$를 곱하는 작용소 $B(t) = \mathsf{M}_{V(\cdot, t)}$는 위의 두 조건을 만족한다. 더욱이 $\partial_tV$가 $\mathbb{R}^n \times [0, T]$에서 있고 연속이며 유계이면 (4)의 조건도 만족한다.
:::

:::english
$H$ is a Hilbert space with scalar field $\mathbb{C}$, $U_0$ a unitary group in $H$ and $A$ its generator. $T > 0$ and $B : [0, T] \to \mathscr{L}(H)$ satisfies the following.

- Every $B(t)$ is self-adjoint, and for every $x \in H$ the function $t \to B(t)x$ is continuous.
- A continuous $b : [0, T] \to [0, \infty)$ satisfies $\lVert B(t) \rVert_{\mathrm{op}} \le b(t)$ for all $t$. Write $\mathfrak{b}(t) = \int_0^tb$.

For $x \in H$ a **solution** of $iu' = Au + B(t)u$, $u(0) = x$ is a continuous $u : [0, T] \to H$ with
$$
\begin{aligned}
u(t) &= U_0(t)x \quad (\ast) \\
&\quad - i\int_0^tU_0(t - s) \\
&\qquad\quad \cdot B(s)u(s)\,ds
\end{aligned}
$$
for all $t \in [0, T]$.

The following hold.

1. (**Existence and uniqueness**) There is exactly one solution. A continuous $u : [0, T] \to H$ is the solution exactly when $u(0) = x$ and for all $v \in D(A)$ the function $\langle u(t), v \rangle$ is differentiable with $i\frac{d}{dt}\langle u(t), v \rangle = \langle u(t), Av \rangle + \langle B(t)u(t), v \rangle$.
2. (**Dyson series**) Let $D_0(t) = U_0(t)x$ and for $m \ge 1$
   $$
   \begin{aligned}
   D_m(t) &= -i\int_0^tU_0(t - s) \\
   &\qquad \cdot B(s)D_{m-1}(s)\,ds
   \end{aligned} .
   $$
   Then $\lVert D_m(t) \rVert \le \dfrac{\mathfrak{b}(t)^m}{m!}\lVert x \rVert$ and $u(t) = \sum_{m=0}^{\infty}D_m(t)$. For $N \ge 0$
   $$
   \begin{aligned}
   &\Bigl\lVert u(t) - \sum_{m=0}^{N}D_m(t) \Bigr\rVert \\
   &\quad \le \frac{\mathfrak{b}(t)^{N+1}}{(N + 1)!}\lVert x \rVert
   \end{aligned} .
   $$
3. (**Norm and evolution**) The map $Y(t) : H \to H$ sending $x$ to $u(t)$ is a surjective unitary map. In particular $\lVert u(t) \rVert = \lVert x \rVert$. With $U(t, s) = Y(t)Y(s)^{-1}$ we have $U(t, t) = i_H$, $U(t, s)U(s, r) = U(t, r)$, for every $y \in H$ the function $(t, s) \to U(t, s)y$ is continuous, and for $0 \le s \le t \le T$ the value $u(t) = U(t, s)u(s)$ satisfies
   $$
   \begin{aligned}
   u(t) &= U_0(t - s)u(s) \\
   &\quad - i\int_s^tU_0(t - r) \\
   &\qquad\quad \cdot B(r)u(r)\,dr .
   \end{aligned}
   $$
4. (**Differentiable solutions**) Suppose that for every $y \in H$ the function $B(t)y$ is C¹ with derivative written $B'(t)y$, and that a real $L$ satisfies $\lVert B'(t)y \rVert \le L\lVert y \rVert$ for all $t$ and $y$. If $x \in D(A)$, then the solution $u$ is C¹, $u(t) \in D(A)$ and $iu'(t) = Au(t) + B(t)u(t)$ for all $t$.
5. (**Changing the potential**) If $\tilde{B}$ also satisfies the two conditions and $\tilde{u}$ is the solution for $\tilde{B}$ and the same $x$, then
   $$
   \begin{aligned}
   &\lVert u(t) - \tilde{u}(t) \rVert \\
   &\quad \le \int_0^t\lVert (B(s) - \tilde{B}(s))\tilde{u}(s) \rVert\,ds .
   \end{aligned}
   $$
6. (**No dependence on time**) If $B(t) = B$ does not depend on $t$, then $u(t) = e^{-it(A + B)}x$.
7. (**Schrödinger equation**) Let $H = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$. If $V : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ is continuous and $|V(x, t)| \le b(t)$, then the operator $B(t) = \mathsf{M}_{V(\cdot, t)}$ of multiplication by $V(\cdot, t)$ satisfies the two conditions. If moreover $\partial_tV$ exists and is continuous and bounded on $\mathbb{R}^n \times [0, T]$, the condition of (4) holds as well.
:::

## 직관

퍼텐셜이 시각에 따라 바뀌면 정상상태가 없고, 군 $e^{-itA}$처럼 지나간 시간만으로 정해지는 해도 없습니다. 오늘 한 시간과 내일 한 시간이 다르기 때문입니다. 그래서 출발 시각과 도착 시각을 둘 다 적은 $U(t, s)$가 필요합니다.

푸는 방법은 이미 풀 수 있는 부분을 떼어 내는 것입니다. $w(t) = U_0(-t)u(t)$로 바꾸면 $A$가 사라지고 $w' = -iU_0(-t)B(t)U_0(t)w$만 남습니다. 남은 작용소는 유계이므로 적분을 되풀이하면 됩니다. 물리학에서는 이것을 상호작용 표현이라 합니다.

다이슨 급수의 $D_m$은 섭동을 $m$번 받은 몫입니다. $D_1$은 시각 $s$까지 자유롭게 가다가 $B(s)$에 한 번 부딪히고 다시 자유롭게 가는 것을 모든 $s$에 대하여 더한 것입니다. 부딪힌 시각들의 순서가 정해져 있으므로 $m!$로 나누게 되고, 급수는 $b$가 아무리 커도 수렴합니다. 그러나 $\mathfrak{b}(t)$가 크면 항들이 한참 커졌다가 작아지므로 몇 항만으로는 쓸모가 없습니다.

## 증명

:::idea
$w = U_0(-t)u$로 바꾸어 유계 작용소의 적분방정식을 얻는다. 아무 시각 $s$에서 출발해도 되는 꼴로 존재와 유일성을 증명해 두면, 거꾸로 푸는 것으로 전사임을 얻는다.
:::

:::hint
$C(r)$이 자기수반이면 $\operatorname{Re}\langle -iC(r)w, w \rangle = 0$이다.
:::

:::hint
(4)에서는 항마다 $D_m$이 C¹임을 보이고 $\lVert D_m' \rVert$의 합을 어림하라.
:::

:::proof
**떼어 내기.** $C(r) = U_0(-r)B(r)U_0(r)$로 둔다. $C(r)$은 자기수반이고 $\lVert C(r) \rVert_{\mathrm{op}} \le b(r)$이다. 유계인 작용소들이 강하게 연속이면, $z$가 연속일 때 $B(r)z(r)$도 연속이다.
$$
\begin{aligned}
&\lVert B(r)z(r) - B(r_0)z(r_0) \rVert \\
&\quad \le b(r)\lVert z(r) - z(r_0) \rVert \\
&\qquad + \lVert (B(r) - B(r_0))z(r_0) \rVert
\end{aligned}
$$
이기 때문이다. 유니터리 군의 (1)의 (i)과 함께 쓰면 $C(r)z(r)$도 연속이다. [[integral-of-a-banach-valued-function|벡터값 적분]]의 (2)의 (iii)에 의해 $(\ast)$는 $w(t) = U_0(-t)u(t)$의 방정식 $w(t) = x - i\int_0^tC(r)w(r)\,dr$과 같다.

**보조 사실.** $s \in [0, T]$이고 $y \in H$이면, 모든 $t \in [0, T]$에서
$$
w(t) = y - i\int_s^tC(r)w(r)\,dr
$$
인 연속함수 $w : [0, T] \to H$가 정확히 하나 있고 $\lVert w(t) \rVert = \lVert y \rVert$이다. 실제로 $E_0 = y$, $E_m(t) = -i\int_s^tC(r)E_{m-1}(r)\,dr$이라 하면 귀납법으로 $\lVert E_m(t) \rVert \le \frac{1}{m!}\bigl|\int_s^tb\bigr|^m\lVert y \rVert$이므로 $w = \sum_mE_m$은 고르게 수렴하고 방정식을 만족한다. 두 해의 차 $z$의 노름의 최댓값을 $K$라 하면 $z(t) = -i\int_s^tC(r)z(r)\,dr$을 되풀이하여 모든 $m$에서 $\lVert z(t) \rVert \le \frac{K}{m!}\bigl|\int_s^tb\bigr|^m$이므로 $z = 0$이다. $w$는 C¹이고 $w' = -iC(t)w$이므로 $\frac{d}{dt}\lVert w \rVert^2 = 2\operatorname{Re}\langle -iC(t)w, w \rangle = 0$이다.

**(1).** 보조 사실을 $s = 0$, $y = x$에 쓰면 앞 문장이 나온다. 연속인 $u$에 대하여 $f(t) = B(t)u(t)$는 연속이므로, 둘째 문장은 유니터리 군의 (4)이다.

**(3).** 위의 $w$를 쓰면 $\lVert u(t) \rVert = \lVert w(t) \rVert = \lVert x \rVert$이고, 유일성에 의해 $Y(t)$는 선형이다. $y \in H$이고 $t_1 \in [0, T]$이면, 보조 사실에서 $s = t_1$이고 $y$ 대신 $U_0(-t_1)y$를 넣은 $w$를 잡고 $x = w(0)$이라 하자. $w(t) = w(0) - i\int_0^tC(r)w(r)\,dr$이므로 $U_0(t)w(t)$는 $x$에서의 해이고 $Y(t_1)x = y$이다. 따라서 $Y(t)$는 전사이다. $U(t, s)$의 두 등식은 정의에서 나온다. 연속성은
$$
\begin{aligned}
&\lVert Y(t)Y(s)^{-1}y - Y(t_0)Y(s_0)^{-1}y \rVert \\
&\quad \le \lVert Y(s)^{-1}y - Y(s_0)^{-1}y \rVert \\
&\qquad + \lVert (Y(t) - Y(t_0))Y(s_0)^{-1}y \rVert
\end{aligned}
$$
이고 첫째 항이 $\lVert y - Y(s)Y(s_0)^{-1}y \rVert$와 같다는 데서 나온다. 마지막 식은 $w(t) = w(s) - i\int_s^tC(r)w(r)\,dr$에 $U_0(t)$를 쓴 것이다.

**(2).** $D_m(t) = U_0(t)E_m(t)$($s = 0$)이므로 첫 문장은 보조 사실의 증명에 있다. $R_N = u - \sum_{m=0}^{N}D_m$이라 하면 $R_0(t) = -i\int_0^tU_0(t - s)B(s)u(s)\,ds$이고, $\lVert u(s) \rVert = \lVert x \rVert$이므로 $\lVert R_0(t) \rVert \le \mathfrak{b}(t)\lVert x \rVert$이다. $N \ge 1$이면 $R_N(t) = -i\int_0^tU_0(t - s)B(s)R_{N-1}(s)\,ds$이므로 귀납법으로 나머지의 한계가 나온다.

**(4).** $f : [0, T] \to H$가 C¹이면 $G(t) = \int_0^tU_0(t - s)f(s)\,ds$도 C¹이고
$$
\begin{aligned}
G'(t) &= U_0(t)f(0) \\
&\quad + \int_0^tU_0(t - s)f'(s)\,ds
\end{aligned}
$$
이다. 실제로 $h > 0$이면
$$
\begin{aligned}
&G(t + h) - G(t) \\
&\quad = \int_0^hU_0(t + h - s)f(s)\,ds \\
&\qquad + \int_0^tU_0(t - s) \\
&\qquad\quad \cdot (f(s + h) - f(s))\,ds
\end{aligned}
$$
이고 $h$로 나누어 $h$를 $0$으로 보낸다. $h < 0$이면 $t + h$와 $t$의 역할을 바꾼다.

$D_0 = U_0(t)x$는 C¹이고 $\lVert D_0' \rVert = \lVert Ax \rVert$이다. $D_{m-1}$이 C¹이면
$$
\begin{aligned}
(B D_{m-1})'(t) &= B'(t)D_{m-1}(t) \\
&\quad + B(t)D_{m-1}'(t)
\end{aligned}
$$
이다. 이 도함수가 연속이라는 것은 $B'(t)$가 $L$로 눌리고 강하게 연속이라는 데서 나온다. 그러므로 $D_m$도 C¹이다. $\beta = \max b$라 하자. $m \ge 2$이면 $D_{m-1}(0) = 0$이므로, 귀납법으로 모든 $m \ge 1$에서
$$
\begin{aligned}
\lVert D_m'(t) \rVert &\le \frac{(\beta t)^m}{m!}\lVert Ax \rVert \\
&\quad + \frac{(\beta t)^{m-1}}{(m-1)!}(\beta + Lt)\lVert x \rVert
\end{aligned}
$$
이다. $m = 1$이면 위의 $G'$의 식이고, $m - 1$에서 $m$으로 갈 때에는 $\beta\int_0^t\lVert D_{m-1}' \rVert + L\int_0^t\lVert D_{m-1} \rVert$를 계산한다. $L$이 있는 항은
$$
\begin{aligned}
&\frac{L\beta^{m-1}t^m}{m\,(m-2)!} + \frac{L\beta^{m-1}t^m}{m!} \\
&\quad = \frac{L\beta^{m-1}t^m}{(m-1)!}
\end{aligned}
$$
으로 맞다. 그러므로 $\sum_mD_m'$은 고르게 수렴하고, 벡터값 적분의 (3)에 의해 $u$는 C¹이다. $f = Bu$도 C¹이므로 유니터리 군의 (5)의 (i)에 의해 결론이 나온다.

**(5).** $\tilde{C}$, $\tilde{w}$를 $\tilde{B}$의 것이라 하고 $p = w - \tilde{w}$라 하자. $p(0) = 0$이고 $p' = -iC(t)p - i(C(t) - \tilde{C}(t))\tilde{w}$이므로 $\frac{d}{dt}\lVert p \rVert^2 \le 2\lVert (C - \tilde{C})\tilde{w} \rVert\lVert p \rVert$이다. $\epsilon > 0$에 대하여 $(\lVert p \rVert^2 + \epsilon)^{1/2}$의 도함수는 $\lVert (C - \tilde{C})\tilde{w} \rVert = \lVert (B - \tilde{B})\tilde{u} \rVert$ 이하이다. 적분하고 $\epsilon$을 $0$으로 보낸다.

**(6).** $A$는 [[unbounded-self-adjoint-operators|자기수반작용소]]이고((6)의 (iii)), [[kato-rellich-theorem|가토–렐리히 정리]]의 (5)에 의해 $A + B$는 $D(A)$에서 자기수반이다. (1)의 미분 조건은 $i\frac{d}{dt}\langle u(t), v \rangle = \langle u(t), (A + B)v \rangle$이므로 [[unitary-group-of-a-self-adjoint-operator|자기수반작용소의 유니터리 군]]의 (5)의 (i)에 의해 $u(t) = e^{-it(A + B)}x$이다.

**(7).** $B(t)$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 공간]]의 (7)의 (i)과 (ii)에 의해 유계이고 자기수반이며 노름은 $b(t)$ 이하이다. $t \in [0, T]$, $y \in H$와 $\varepsilon > 0$을 고정하고, $\lVert y - J\varphi \rVert < \varepsilon$인 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$를 하나 잡자(같은 항목의 (5)의 (ii)). $\varphi$는 어떤 콤팩트 집합 $K$의 밖에서 $0$이다. $\beta = \max b$라 하면
$$
\begin{aligned}
&\lVert B(t')y - B(t)y \rVert \\
&\quad \le 2\beta\varepsilon + \lVert J\varphi \rVert \\
&\qquad \cdot \max_{x \in K}|V(x, t') - V(x, t)|
\end{aligned}
$$
이다. $V$는 콤팩트 집합 $K \times [0, T]$에서 고르게 연속이므로([[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속함수의 고른 연속]]의 (1)) $t'$이 $t$에 가까우면 오른쪽은 $(2\beta + 1)\varepsilon$ 이하이다. 따라서 $B(t)y$는 $t$에 대하여 연속이다.

$\partial_tV$가 연속이고 $|\partial_tV| \le L$이라 하자. $h \ne 0$이고 $q_h = h^{-1}(V(\cdot, t + h) - V(\cdot, t)) - \partial_tV(\cdot, t)$라 하면 [[mean-value-theorem|평균값 정리]]에 의해 $|q_h| \le 2L$이고, $\max_K|q_h|$는 $K$의 $x$와 $|s - t| \le |h|$인 $s$에 걸친 $|\partial_tV(x, s) - \partial_tV(x, t)|$의 상한 이하이다. $\partial_tV$도 $K \times [0, T]$에서 고르게 연속이므로 $h$가 $0$에 가까우면 $\lVert \mathsf{M}_{q_h}y \rVert \le (2L + 1)\varepsilon$이다. 곧 $B(t)y$의 도함수는 $\mathsf{M}_{\partial_tV(\cdot, t)}y$이다. 그 노름은 $L\lVert y \rVert$ 이하이고, 연속성은 $V$ 대신 $\partial_tV$에 앞의 논법을 쓴 것이다.
:::

## 예시와 반례

:::example[자리에 상관없는 퍼텐셜]
$B(t) = c(t)i_H$이고 $c : [0, T] \to \mathbb{R}$가 연속이면 $c$를 곱하는 것은 $U_0$과 교환하므로 $D_m(t) = \frac{1}{m!}\bigl(-i\int_0^tc\bigr)^mU_0(t)x$이고
$$
u(t) = \exp\Bigl(-i\int_0^tc\Bigr)U_0(t)x
$$
입니다. 상태에 위상만 곱해지므로 확률밀도는 $c$가 없을 때와 같습니다. $c \ge 0$이고 $b = c$이면 (2)의 $\lVert D_m \rVert$의 한계가 등식이 됩니다.
:::

:::example[몇 항이 필요한가]
$\mathfrak{b}(T) = 1$이면 $N = 3$까지의 합의 오차는 $\frac{1}{4!} \approx 0.042$ 이하이고, $N = 5$이면 $\frac{1}{720}$ 이하입니다. $\mathfrak{b}(T) = 10$이면 한계가 $\frac{10^{N+1}}{(N+1)!}$이므로 $0.01$ 이하로 만들려면 $N = 29$가 필요하고, 중간의 한계는 $2755$까지 커집니다.

이때는 구간을 열로 나누는 편이 낫습니다. (3)에 의해 $u(T) = U(T, t_9) \cdots U(t_1, 0)x$이고, 구간마다 $\mathfrak{b}$의 늘어난 양이 $1$이 되게 나누면 구간마다 $N = 5$인 합을 써도 됩니다. 사상이 유니터리이므로 앞 구간의 오차는 커지지 않고 더해지기만 합니다. 자른 합의 노름은 $1 + \frac{1}{720}$ 이하이므로 전체 오차는 $0.015$보다 작습니다.
:::

:::counterexample[자기수반이 아닌 섭동]
$A = o$이고 $B = -i\gamma i_H$, $\gamma > 0$이면 적분방정식의 해는 $u(t) = e^{-\gamma t}x$이고 노름이 줄어듭니다. 해의 존재와 유일성의 증명은 $B(t)$가 유계라는 것만 썼으므로 그대로 통하지만, 노름의 보존에는 자기수반이 필요합니다. 입자가 흡수되는 현상을 흉내 낼 때 이런 퍼텐셜을 일부러 씁니다.
:::

:::counterexample[유계가 아닌 섭동]
시각에 따라 바뀌는 고른 전기장 $V(x, t) = -F(t)x_1$은 $x$에 대하여 유계가 아니므로 이 항목을 쓸 수 없습니다. 이 경우는 움직이는 좌표계로 옮겨 자유 입자로 바꿀 수 있습니다. $F$가 일정할 때의 계산이 [[particle-in-a-uniform-field|고른 힘을 받는 입자]]에 있습니다. 멀리에서 끝없이 커지는 퍼텐셜이 시각에 따라 바뀌는 일반적인 경우는 여기서 다루지 않습니다.
:::

## 확인 질문

:::check[$A = o$일 때에도 $u(t) = \exp\bigl(-i\int_0^tB\bigr)x$라는 식이 일반적으로 틀린 까닭은 무엇인가?]
$K(t) = \int_0^tB$라 하면 $K(t)^2$의 도함수는 $B(t)K(t) + K(t)B(t)$이고, $B(t)$와 $K(t)$가 교환하지 않으면 $2B(t)K(t)$와 다르기 때문입니다. 다이슨 급수의 둘째 항은 늦은 시각의 $B$를 왼쪽에 두어 이 순서를 지킵니다.
:::

:::check[$|V - \tilde{V}| \le \delta$인 두 퍼텐셜로 노름이 $1$인 같은 처음 상태에서 시각 $t$까지 계산한 두 상태의 차는 얼마 이하인가?]
(5)에 의해 $\delta t$ 이하입니다. 지수함수로 커지지 않고 시각에 비례해서만 커집니다.
:::
