---
title: 드람 코호몰로지의 호모토피 불변성
title_en: "Homotopy Invariance of De Rham Cohomology"
aliases: ["매끄러운 호모토피(다양체)", "매끄러운 호모토피 동치", "호모토피 연산자", "올을 따른 적분의 호모토피 공식", "smooth homotopy equivalence", "smoothly homotopic maps of manifolds", "homotopy operator"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55P10"]
level: grad
summary: "매끄럽게 호모토픽인 두 사상이 드람 코호몰로지에 같은 사상을 유도한다는 것을 증명한다. 시간 방향으로 적분해 차수를 하나 낮추는 연산자를 만들고, 그것으로 두 당김의 차이를 적는다. 유클리드 공간을 곱하거나 매끄럽게 변형 수축해도 코호몰로지가 바뀌지 않는다는 결론을 얻는다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, interior-product-and-lie-derivative-of-forms, de-rham-cohomology, chain-homotopy, parameter-integral-on-an-open-set, smooth-bump-functions, submanifold-of-an-abstract-manifold, embedded-and-abstract-manifolds-agree, smooth-homotopy]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "De Rham cohomology, dg.tex:2455–2559"
    checked: original
    note: "매끄러운 호모토피의 정의(2455–2462행)와 불변성의 증명(2465–2512행)이 있다. 형식을 dt 를 품은 부분과 품지 않은 부분으로 나누고 시간으로 적분하는 계산이 (1)의 증명과 같은 길이다. 매끄러운 호모토피 동치는 2551–2559행이다."
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 3절 Integration over a fiber and the Poincare Lemma, Theorem 3.1–3.3, Exercise 6, p.35–37"
    checked: original
    note: "ℝ × X 와 X 의 코호몰로지가 같다는 Theorem 3.1은 (4)의 (ii)에서 유클리드 공간이 1차원인 경우이고, 호모토픽인 사상이 같은 사상을 유도한다는 Theorem 3.3은 (2)에 해당한다. 변형 수축은 p.37의 Exercise 6이고 (4)의 (iii)에 해당한다. 출처의 연산자는 0에서 t까지 적분해 곱공간 위의 형식을 만들고, 이 항목의 연산자는 0에서 1까지 적분해 M 위의 형식을 만든다."
  - ref: seri-analysis-on-manifolds
    loc: "Poincaré lemma, 9-cohomology.tex:61–260, 283–302"
    checked: original
    note: "호모토피와 호모토피 동치의 정의는 61–65행, 불변성은 69–146행과 197–237행, 축약가능한 경우는 241–260행이다. 76–79행의 연산자와 공식은 (1)의 것과 같고, 출처는 그것을 흐름과 카르탕의 공식으로 증명한다. 원점을 뺀 유클리드 공간과 구면이 호모토피 동치라는 290행의 말은 (4)의 (v)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식과 당김은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], $d$는 [[exterior-derivative-on-a-manifold|다양체의 외미분]], $H^k$와 코호몰로지류는 [[de-rham-cohomology|드람 코호몰로지]], 끼워 넣기 $\lrcorner$는 [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]]의 것이다. $M$, $N$, $P$는 [[abstract-smooth-manifold|매끄러운 다양체]]이고 $M$의 차원은 $m$이다. 시간은 곱의 앞자리에 둔다.

**시간 방향 벡터장과 단면.** $t \in \mathbb{R}$일 때 $i_t : M \to \mathbb{R} \times M$을 $i_t(p) = (t, p)$로 정한다. $(t, p)$에서의 값이 곡선 $s \to (s, p)$의 $s = t$에서의 속도인 $\mathbb{R} \times M$의 벡터장을 $\partial_t$로 쓴다. $M$의 차트 $(U, x)$에서 만든 $\mathbb{R} \times U$의 차트 $(t, x_1, \dots, x_m)$의 첫째 좌표 접벡터가 $\partial_t$이다.

**호모토피 연산자.** $k \ge 1$이고 $\omega \in \Omega^k(\mathbb{R} \times M)$이면 $p \in M$에서
$$
\begin{aligned}
&(K\omega)_p \\
&\ = \int_0^1 \bigl(i_t^*(\partial_t \lrcorner \omega)\bigr)_p\,dt
\end{aligned}
$$
로 정한다. 오른쪽은 유한차원 공간 $\operatorname{Alt}^{k-1}(T_pM)$에서 값을 갖는 함수의 성분마다의 적분이다. $k = 0$이면 $K\omega = 0$으로 둔다.

**매끄러운 호모토피.** $f, g : M \to N$이 매끄럽다고 하자. 모든 $p \in M$에서 $F(0, p) = f(p)$이고 $F(1, p) = g(p)$인 매끄러운 $F : \mathbb{R} \times M \to N$을 $f$에서 $g$로의 **매끄러운 호모토피**라 하고, 그런 $F$가 있으면 $f$와 $g$가 **매끄럽게 호모토픽**이라고 한다. $a : M \to N$과 $b : N \to M$이 매끄럽고 $b \circ a$가 $M$의 항등사상과, $a \circ b$가 $N$의 항등사상과 매끄럽게 호모토픽이면 $a$를 **매끄러운 호모토피 동치**(smooth homotopy equivalence)라 한다.

다음이 성립한다.

1. (호모토피 공식) $K$는 $\Omega^k(\mathbb{R} \times M)$에서 $\Omega^{k-1}(M)$으로의 선형사상이고, 모든 $\omega \in \Omega^k(\mathbb{R} \times M)$에서
   $$
   d(K\omega) + K(d\omega) = i_1^*\omega - i_0^*\omega
   $$
   이다.
2. (호모토피 불변성) 매끄러운 $f, g : M \to N$이 매끄럽게 호모토픽이면 모든 $k$에서 $f^* = g^* : H^k(N) \to H^k(M)$이다.
3. (호모토피 만들기) $f, g, h : M \to N$이 매끄럽다고 하자.
   - (i) $E$가 $[0, 1] \times M$을 포함하는 $\mathbb{R} \times M$의 열린집합이고 매끄러운 $F : E \to N$이 $F(0, p) = f(p)$, $F(1, p) = g(p)$를 만족하면 $f$와 $g$는 매끄럽게 호모토픽이다.
   - (ii) 매끄럽게 호모토픽이라는 것은 매끄러운 사상 $M \to N$ 사이의 동치관계이다.
   - (iii) $f$와 $g$가 매끄럽게 호모토픽이고 $u : P \to M$, $v : N \to P$가 매끄러우면 $f \circ u$와 $g \circ u$, $v \circ f$와 $v \circ g$가 각각 매끄럽게 호모토픽이다.
4. (코호몰로지가 같은 다양체)
   - (i) $a : M \to N$이 매끄러운 호모토피 동치이고 $b$가 정의의 사상이면 모든 $k$에서 $a^* : H^k(N) \to H^k(M)$은 동형사상이고 그 역은 $b^*$이다.
   - (ii) $n \ge 0$이고 $\pi : \mathbb{R}^n \times M \to M$이 사영이면 $\pi^* : H^k(M) \to H^k(\mathbb{R}^n \times M)$은 동형사상이다. $y \in \mathbb{R}^n$이면 그 역은 $p$를 $(y, p)$로 보내는 사상의 당김이고, $y$에 따르지 않는다.
   - (iii) (매끄러운 변형 수축) $S$가 $M$의 [[submanifold-of-an-abstract-manifold|부분다양체]], $\iota : S \to M$이 포함사상, $r : M \to S$가 매끄럽고 $r \circ \iota$가 항등사상이며 $\iota \circ r$이 $M$의 항등사상과 매끄럽게 호모토픽이면 $\iota^* : H^k(M) \to H^k(S)$는 동형사상이고 그 역은 $r^*$이다.
   - (iv) (한 점으로 줄어드는 경우) $M \ne \emptyset$이고 $M$의 항등사상이 어떤 상수 사상과 매끄럽게 호모토픽이면 $H^0(M)$은 $1$차원이고 모든 $k \ge 1$에서 $H^k(M) = \{0\}$이다.
   - (v) (원점을 뺀 공간) $n \ge 0$이고 $\iota : \mathbb{S}^n \to \mathbb{R}^{n+1} - \{0\}$이 포함사상, $\rho(x) = \lVert x \rVert^{-1}x$이면 $\iota^* : H^k(\mathbb{R}^{n+1} - \{0\}) \to H^k(\mathbb{S}^n)$은 동형사상이고 그 역은 $\rho^*$이다.
:::

:::english
Write $i_t(p) = (t, p)$ for $M \to \mathbb{R} \times M$ and $\partial_t$ for the vector field in the time direction. For $\omega \in \Omega^k(\mathbb{R} \times M)$ put $K\omega = \int_0^1 i_t^*(\partial_t \lrcorner \omega)\,dt$, and $K\omega = 0$ for $k = 0$. A **smooth homotopy** from $f$ to $g : M \to N$ is a smooth $F : \mathbb{R} \times M \to N$ with $F(0, \cdot) = f$ and $F(1, \cdot) = g$. A **smooth homotopy equivalence** is a smooth map with a smooth inverse up to smooth homotopy.

1. (Homotopy formula) $K : \Omega^k(\mathbb{R} \times M) \to \Omega^{k-1}(M)$ is linear and $d(K\omega) + K(d\omega) = i_1^*\omega - i_0^*\omega$.
2. (Homotopy invariance) Smoothly homotopic maps induce the same map $H^k(N) \to H^k(M)$.
3. (Making homotopies) It suffices to have $F$ on an open set containing $[0, 1] \times M$. Being smoothly homotopic is an equivalence relation compatible with composition on either side.
4. (Same cohomology) (i) A smooth homotopy equivalence induces isomorphisms. (ii) The projection induces $H^k(M) \cong H^k(\mathbb{R}^n \times M)$, with inverse the pullback by $p \to (y, p)$ for any $y$. (iii) If $S \subseteq M$ is a submanifold, $r : M \to S$ is smooth with $r \circ \iota = \mathrm{id}$ and $\iota \circ r$ is smoothly homotopic to the identity, then $\iota^*$ is an isomorphism with inverse $r^*$. (iv) If $M \ne \emptyset$ and the identity is smoothly homotopic to a constant map, then $\dim H^0(M) = 1$ and $H^k(M) = \{0\}$ for $k \ge 1$. (v) The inclusion $\mathbb{S}^n \to \mathbb{R}^{n+1} - \{0\}$ induces isomorphisms with inverse $\rho^*$, $\rho(x) = \lVert x \rVert^{-1}x$.
:::

## 직관

함수 $u$가 $\mathbb{R} \times M$ 위에 있으면 $u(1, p) - u(0, p)$는 시간 방향 도함수를 $0$에서 $1$까지 적분한 것입니다. (1)은 이것을 모든 차수로 넓힌 식입니다. $\partial_t \lrcorner \omega$는 형식에서 시간 방향 성분을 꺼내고, 적분이 시간을 없앱니다. $k = 0$이면 $K(d\omega) = \int_0^1 \frac{\partial \omega}{\partial t}\,dt$이므로 미적분의 기본정리 그대로입니다.

$\omega$가 닫힌 형식이면 (1)의 둘째 항이 사라지고 $i_1^*\omega$와 $i_0^*\omega$는 완전 형식만큼만 다릅니다. 그래서 사상을 매끄럽게 움직여도 류의 당김이 바뀌지 않습니다.

호모토피의 시간을 $[0, 1]$이 아니라 $\mathbb{R}$ 전체로 둔 것은 $[0, 1] \times M$에 가장자리가 있어 이 강의의 다양체가 아니기 때문입니다. (3)의 (i)에 따르면 이것은 불편한 조건이 아닙니다. 시간을 매끄러운 계단 함수로 바꾸면 $0$ 앞과 $1$ 뒤에서는 멈춰 있는 호모토피가 됩니다.

## 증명

:::idea
차트에서 $\omega = dt \wedge \alpha + \beta$로 나눈다. $K$는 $\alpha$의 계수를 시간으로 적분한다. $d\omega$의 $dt$가 든 부분은 $\alpha$를 $M$ 방향으로 미분한 것과 $\beta$를 시간으로 미분한 것이고, 앞의 것은 $d(K\omega)$와 지워지며 뒤의 것이 양 끝의 차이를 준다.
:::

:::hint
$\alpha = a\,dx_J$이면 $d(dt \wedge \alpha) = -\,dt \wedge d\alpha$이다. 이 부호가 어디에서 쓰이는지 보라.
:::

:::hint
(3)의 (i)에서 $\sigma(0) = 0$, $\sigma(1) = 1$이고 값이 $[0, 1]$에 드는 매끄러운 $\sigma$를 써서 $F(\sigma(t), p)$를 생각한다.
:::

:::proof
**(1).** $(U, x)$를 $M$의 차트라 하자. $\mathbb{R} \times U$의 차트 $(t, x_1, \dots, x_m)$에서, 크기순으로 적은 첨자 가운데 시간을 품은 것과 품지 않은 것을 나누면
$$
\begin{aligned}
\omega &= \sum_J a_J\,dt \wedge dx_J \\
&\quad + \sum_I b_I\,dx_I
\end{aligned}
$$
이다. $J$는 $\{1, \dots, m\}$의 원소 $k - 1$개, $I$는 $k$개인 부분집합이고 $a_J$, $b_I$는 $(t, p)$의 매끄러운 함수이다. $k = 0$이면 첫째 합은 없다. $\partial_t \lrcorner dt = 1$이고 $\partial_t \lrcorner dx_i = 0$이므로 벡터장 끼워 넣기와 형식의 리 미분의 (1)의 (iii)에 의해 $\partial_t \lrcorner \omega = \sum_J a_J\,dx_J$이다. $x_i \circ i_t = x_i$이고 $t \circ i_t$는 상수이므로 $i_t^*dx_I = dx_I$, $i_t^*dt = 0$이다. 그래서
$$
K\omega = \sum_J \Bigl(\int_0^1 a_J(t, \cdot)\,dt\Bigr)\,dx_J
$$
이다. $m \ge 1$이면 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (2)와 (3)을 거듭 써서 이 계수는 매끄럽고, $x_i$에 관한 편미분을 적분 안으로 넣을 수 있다. $m = 0$이면 계수는 한 점의 함수이다. 그러므로 $K\omega \in \Omega^{k-1}(M)$이고, 선형인 것은 정의에서 보인다.

편미분을 모두 차트에서 쓰면
$$
\begin{aligned}
d\omega &= -\sum_J \sum_i \frac{\partial a_J}{\partial x_i}\,dt \wedge dx_i \wedge dx_J \\
&\quad + \sum_I \frac{\partial b_I}{\partial t}\,dt \wedge dx_I \\
&\quad + \sum_I \sum_i \frac{\partial b_I}{\partial x_i}\,dx_i \wedge dx_I
\end{aligned}
$$
이다. 첫째 줄의 부호는 $dx_i \wedge dt = -\,dt \wedge dx_i$에서 나온다. $\partial_t$를 끼워 넣고 적분하면
$$
\begin{aligned}
&K(d\omega) \\
&\ = -\sum_J \sum_i \Bigl(\int_0^1 \frac{\partial a_J}{\partial x_i}\,dt\Bigr)\,dx_i \wedge dx_J \\
&\quad + \sum_I \bigl(b_I(1, \cdot) - b_I(0, \cdot)\bigr)\,dx_I
\end{aligned}
$$
이다. 첫째 줄은 편미분을 적분 밖으로 꺼내면 $-d(K\omega)$이고, 둘째 줄은 $i_1^*\omega - i_0^*\omega$이다.

**(2).** $F$가 $f$에서 $g$로의 매끄러운 호모토피이면 $f = F \circ i_0$, $g = F \circ i_1$이다. $\omega \in \Omega^k(N)$에 $K(F^*\omega)$를 주는 사상들을 생각하면, (1)과 $d(F^*\omega) = F^*(d\omega)$에 의해
$$
\begin{aligned}
&g^*\omega - f^*\omega \\
&\ = d\bigl(K(F^*\omega)\bigr) + K\bigl(F^*(d\omega)\bigr)
\end{aligned}
$$
이다. 이것은 두 사슬 사상 $f^*$, $g^*$ 사이의 [[chain-homotopy|사슬 호모토피]]이므로 그 항목의 (1)의 (i)에 의해 유도하는 사상이 같다.

**(3).** (i) [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (3)에 의해 $0$에서 $1$까지의 이음 함수 $\sigma$가 있다. $t \le 0$이면 $\sigma(t) = 0$, $t \ge 1$이면 $\sigma(t) = 1$이고 늘 $0 \le \sigma(t) \le 1$이므로 $(t, p)$를 $(\sigma(t), p)$로 보내는 것은 $\mathbb{R} \times M$에서 $E$로의 매끄러운 사상이다. $F(\sigma(t), p)$가 매끄러운 호모토피이다.

(ii) $F(t, p) = f(p)$가 반사성을, $F(1 - t, p)$가 대칭성을 준다. $F$가 $f$에서 $g$로의, $G$가 $g$에서 $h$로의 매끄러운 호모토피라 하자. $\frac{1}{3}$에서 $\frac{2}{3}$까지의 이음 함수를 시간에 넣어, $F(s, p)$는 $s \ge \frac{2}{3}$에서 $g(p)$이고 $G(s, p)$는 $s \le \frac{1}{3}$에서 $g(p)$라고 해도 된다. $t < \frac{2}{3}$이면 $F(2t, p)$, $t > \frac{1}{3}$이면 $G(2t - 1, p)$로 정한다. $\frac{1}{3} < t < \frac{2}{3}$이면 $2t > \frac{2}{3}$이고 $2t - 1 < \frac{1}{3}$이므로 두 값은 모두 $g(p)$이다. 열린 덮개 위에서 붙였으므로 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (2)의 (iii)에 의해 매끄럽고, $t = 0$에서 $f$, $t = 1$에서 $h$이다.

(iii) $F(t, u(q))$와 $v(F(t, p))$가 매끄러운 호모토피이다.

**(4).** (i) (2)와 드람 코호몰로지의 (2)에 의해 $a^* \circ b^* = (b \circ a)^*$와 $b^* \circ a^* = (a \circ b)^*$는 항등사상이다.

(ii) $j(p) = (y, p)$라 하자. $\pi \circ j$는 항등사상이고, $F(t, (z, p)) = (y + t(z - y), p)$는 $j \circ \pi$에서 항등사상으로의 매끄러운 호모토피이다. (i)에 의해 $\pi^*$는 동형사상이고 그 역은 $j^*$이다. 역은 하나뿐이므로 $y$에 따르지 않는다.

(iii) $\iota$와 $r$에 (i)을 쓴다.

(iv) 상수 사상의 값을 $q$라 하고 $a : M \to \{q\}$와 포함사상 $b : \{q\} \to M$을 생각하면 $a \circ b$는 항등사상이고 $b \circ a$는 상수 사상이다. (i)에 의해 $H^k(M)$은 한 점의 코호몰로지와 동형이고, 이것은 드람 코호몰로지의 (6)에 있다.

(v) $\mathbb{S}^n$은 [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 (1)에 의해 $\mathbb{R}^{n+1}$의 부분다양체이고, [[smooth-homotopy|ℝᴺ 안의 다양체의 매끄러운 호모토피]]의 (4)의 (i)과 일치의 (2)에 의해 $\rho$는 다양체 사이의 사상으로 매끄럽다. $\rho \circ \iota$는 항등사상이다. $c(t, x) = t + (1 - t)\lVert x \rVert^{-1}$이라 하고 $c > 0$인 열린집합 $E \subseteq \mathbb{R} \times (\mathbb{R}^{n+1} - \{0\})$에서 $F(t, x) = c(t, x)\,x$로 정한다. $0 \le t \le 1$이면 $c > 0$이므로 $E$는 $[0, 1] \times (\mathbb{R}^{n+1} - \{0\})$을 포함하고, $F(0, x) = \rho(x)$, $F(1, x) = x$이다. (3)의 (i)에 의해 $\iota \circ \rho$는 항등사상과 매끄럽게 호모토픽이므로 (iii)을 쓴다.
:::

## 예시와 반례

:::example[뫼비우스 띠와 가운데 원]
$\mathbb{R}^2$에서 $\alpha(s, u) = (s + 1, -u)$가 생성하는 군으로 나눈 다양체 $M$은 열린 뫼비우스 띠입니다. $(s, u)$의 궤도를 $[s, u]$로 쓰면 $F(t, [s, u]) = [s, tu]$는 $\alpha$로 대표를 바꾸어도 값이 같으므로 매끄러운 사상 $\mathbb{R} \times M \to M$입니다. $F(1, \cdot)$은 항등사상이고 $F(0, \cdot)$의 상은 가운데 원 $S = \{[s, 0]\}$입니다. (4)의 (iii)에 의해 $M$의 코호몰로지는 원의 것과 같습니다. $2$차원이지만 $H^2(M) = \{0\}$입니다.
:::

:::example[공식을 손으로 확인하기]
$M = \mathbb{R}$이고 $\omega = t\,x\,dt$라 합시다. $\partial_t \lrcorner \omega = tx$이므로 $K\omega = \frac{1}{2}x$이고 $d(K\omega) = \frac{1}{2}\,dx$입니다. $d\omega = t\,dx \wedge dt = -t\,dt \wedge dx$이므로 $K(d\omega) = -\frac{1}{2}\,dx$입니다. 둘의 합은 $0$이고, $i_1^*\omega$와 $i_0^*\omega$도 모두 $0$입니다.
:::

:::counterexample[형식 자체는 호모토피로 바뀐다]
$\mathbb{R}$에서 $f(x) = 0$과 $g(x) = x$는 $F(t, x) = tx$로 매끄럽게 호모토픽이지만 $f^*dx = 0$이고 $g^*dx = dx$입니다. 같아지는 것은 류이고, 두 형식의 차이 $dx$는 완전 형식입니다. 닫힌 형식이 아니면 차이가 완전 형식일 까닭도 없습니다. $\mathbb{R}^2$에서 $f = 0$, $g = \mathrm{id}$이고 $\omega = x_1\,dx_2$이면 $g^*\omega - f^*\omega = x_1\,dx_2$의 외미분은 $0$이 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2 - \{0\}$의 항등사상은 상수 사상과 매끄럽게 호모토픽인가?]
아닙니다. 그렇다면 (4)의 (iv)에 의해 $H^1(\mathbb{R}^2 - \{0\}) = \{0\}$이어야 하는데, 각 형식의 류는 $0$이 아닙니다.
:::

:::check[$H^k(\mathbb{R} \times M)$의 류는 $t = 0$의 단면과 $t = 5$의 단면에서 다른 류를 줄 수 있는가?]
없습니다. (4)의 (ii)에 의해 $i_0^*$와 $i_5^*$는 모두 $\pi^*$의 역이므로 같습니다.
:::
