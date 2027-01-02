---
title: 리만 함수
title_en: The Riemann Function of a Hyperbolic Equation
aliases: [쌍곡형 방정식의 리만 함수, 리만–그린 함수, Riemann function, Riemann–Green function]
kind: theorem
field: partial-differential-equations
msc: ["35L10", "35A08", "35C15"]
level: grad
summary: 특성좌표로 적은 이계 선형 쌍곡형 방정식마다, 수반 방정식의 구르사 문제로 리만 함수를 정한다. 해를 한 점에서의 값과 두 특성선 위의 자료의 적분으로 적는 표현식과 두 점의 구실을 바꾸는 대칭을 증명하고, 상수 계수일 때의 리만 함수를 구한다.
requires: [goursat-problem, fubini-theorem-on-a-rectangle, fundamental-theorem-of-calculus-first-form, exponential-function, laws-of-exponential-function, bessel-function, chain-rule, complex-derivative]
proof: full
sources:
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "1.5절, 식 (1.60)–(1.67) (pp.19–21), (1.75)–(1.82) (p.24), (1.84)–(1.91) (pp.25–27)"
    checked: original
    note: "수반 작용소, 발산 꼴의 항등식, 리만 함수를 정하는 조건 (i)–(iii)과 이름, 꺾인 특성선 위의 자료로 적는 식, 두 점의 구실을 바꾸는 대칭은 여기에서 왔다. 출처는 방정식의 해를 z, 수반 방정식의 해를 u 로 쓴다. 식 (1.80)과 (1.82)는 지수의 계수를 a(λ, ξ) 로 적었지만 (1.77)과 맞으려면 a(ξ, λ) 이다. 리만 함수의 존재는 구르사 문제의 정리로 보였고, 상수 계수의 식 (5)는 이 사이트에서 계산했다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Over a Finite Interval 소절, wave_equ.tex:326–338"
    checked: original
    note: "파동방정식의 해에서 변이 특성선인 평행사변형의 마주 보는 꼭짓점의 값의 합이 서로 같다는 등식이다. 예시 '직사각형의 네 꼭짓점'에서 h = 0 일 때의 등식을 (x, t) 로 적은 것과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
직사각형 $S = [\xi_1, \xi_2] \times [\eta_1, \eta_2]$와 $C(S)$, $C^1(S)$, $\mathcal{G}(S)$, 작용소 $\mathsf{L}$은 [[goursat-problem|구르사 문제]]의 것이고, 적분의 두 끝의 순서와 변 위의 편도함수도 그 항목의 약속을 따른다. 이 항목에서는 $a, b \in C^1(S)$, $q \in C(S)$이다.

**수반 작용소.** $z \in \mathcal{G}(S)$에 대하여
$$
\begin{aligned}
\mathsf{L}^*z &= \partial_1\partial_2 z - \partial_1(az) \\
&\quad - \partial_2(bz) + qz
\end{aligned}
$$
로 정한 $\mathsf{L}^*$를 $\mathsf{L}$의 **수반 작용소**(adjoint operator)라 한다. $\mathsf{L}^*$는 $\mathsf{L}$에서 계수 $a$, $b$, $q$를 $-a$, $-b$, $q - \partial_1 a - \partial_2 b$로 바꾼 것이고, $(\mathsf{L}^*)^* = \mathsf{L}$이다.

**리만 함수.** $S$의 점 $P = (\xi_0, \eta_0)$마다
$$
\begin{aligned}
\mathsf{L}^*z &= 0, \\
z(\xi, \eta_0) &= \exp\Bigl(\int_{\xi_0}^{\xi} b(s, \eta_0)\,ds\Bigr), \\
z(\xi_0, \eta) &= \exp\Bigl(\int_{\eta_0}^{\eta} a(\xi_0, s)\,ds\Bigr)
\end{aligned}
$$
인 $z \in \mathcal{G}(S)$가 구르사 문제의 (1)에 의해 정확히 하나 있다. 그 값을 $R(\xi, \eta; P) = z(\xi, \eta)$로 쓰고 $R$을 **방정식 $\mathsf{L}w = h$의 리만 함수**(Riemann function)라 한다. $R(P; P) = 1$이고, $\eta = \eta_0$ 위에서 $\partial_1 R = bR$, $\xi = \xi_0$ 위에서 $\partial_2 R = aR$이다. 여기서 $\partial_1$, $\partial_2$는 앞의 두 변수에 대한 것이다.

다음이 성립한다.

1. (**발산 꼴의 항등식**) $w, z \in \mathcal{G}(S)$이면 $S$에서
   $$
   z\,\mathsf{L}w - w\,\mathsf{L}^*z = \partial_1 M + \partial_2 N
   $$
   이다. 여기서
   $$
   \begin{aligned}
   M &= \tfrac12(z\,\partial_2 w - w\,\partial_2 z) + awz, \\
   N &= \tfrac12(z\,\partial_1 w - w\,\partial_1 z) + bwz
   \end{aligned}
   $$
   이다.
2. (**정의역을 줄여도 같다**) $S' \subseteq S$가 변이 좌표축과 나란한 닫힌 직사각형이고(두 변의 길이는 양수) $P \in S'$이면, $S'$에서 만든 리만 함수는 $R(\cdot; P)$를 $S'$으로 제한한 것이다.
3. (**표현식**) $w \in \mathcal{G}(S)$이고 $Q = (\xi_*, \eta_*)$, $P = (\xi_0, \eta_0)$이 $S$의 점이면
   $$
   \begin{aligned}
   &w(P) = R(Q; P)\,w(Q) \\
   &\ + \int_{\xi_*}^{\xi_0}\bigl[R(\cdot; P) \\
   &\qquad\quad \cdot (\partial_1 w + bw)\bigr](\xi, \eta_*)\,d\xi \\
   &\ + \int_{\eta_*}^{\eta_0}\bigl[R(\cdot; P) \\
   &\qquad\quad \cdot (\partial_2 w + aw)\bigr](\xi_*, \eta)\,d\eta \\
   &\ + \int_{\xi_*}^{\xi_0}\Bigl(\int_{\eta_*}^{\eta_0}\bigl[R(\cdot; P) \\
   &\qquad\quad \cdot \mathsf{L}w\bigr](\xi, \eta)\,d\eta\Bigr)d\xi
   \end{aligned}
   $$
   이다.
4. (**대칭**) $R^*$를 $\mathsf{L}^*$의 리만 함수라 하면($\mathsf{L}^*$의 0차 계수는 연속이므로 정해진다) $S$의 모든 점 $P$, $Q$에서
   $$
   R^*(P; Q) = R(Q; P)
   $$
   이다. 따라서 $Q$를 고정하면 $P$의 함수 $R(Q; P)$는 $\mathcal{G}(S)$의 원소이고 $\mathsf{L}w = 0$의 해이다.
5. (**상수 계수**) $a$, $b$, $q$가 상수이면
   $$
   \begin{aligned}
   &R(\xi, \eta; \xi_0, \eta_0) = e^{b(\xi - \xi_0) + a(\eta - \eta_0)} \\
   &\quad \cdot \mathcal{C}_0\bigl((ab - q)(\xi_0 - \xi)(\eta_0 - \eta)\bigr)
   \end{aligned}
   $$
   이다. $\mathcal{C}_0$은 [[bessel-function|베셀 함수]]의 함수이고 $\mathcal{C}_0(w) = \sum_{k=0}^{\infty} w^k/(k!)^2$이다. 특히 $q = ab$이면 $R$은 지수함수이고, $a = b = q = 0$이면 $R = 1$이다.
:::

:::english
The rectangle $S = [\xi_1, \xi_2] \times [\eta_1, \eta_2]$, the sets $C(S)$, $C^1(S)$, $\mathcal{G}(S)$ and the operator $\mathsf{L}$ are those of the entry on the Goursat problem, whose conventions on the order of the limits of integration and on partial derivatives on the sides are also used. In this entry $a, b \in C^1(S)$ and $q \in C(S)$.

**The adjoint operator.** For $z \in \mathcal{G}(S)$ put
$$
\begin{aligned}
\mathsf{L}^*z &= \partial_1\partial_2 z - \partial_1(az) \\
&\quad - \partial_2(bz) + qz.
\end{aligned}
$$
$\mathsf{L}^*$ is called the **adjoint operator** of $\mathsf{L}$. It is $\mathsf{L}$ with the coefficients $a$, $b$, $q$ replaced by $-a$, $-b$, $q - \partial_1 a - \partial_2 b$, and $(\mathsf{L}^*)^* = \mathsf{L}$.

**The Riemann function.** For each point $P = (\xi_0, \eta_0)$ of $S$ there is, by (1) of the Goursat problem, exactly one $z \in \mathcal{G}(S)$ with
$$
\begin{aligned}
\mathsf{L}^*z &= 0, \\
z(\xi, \eta_0) &= \exp\Bigl(\int_{\xi_0}^{\xi} b(s, \eta_0)\,ds\Bigr), \\
z(\xi_0, \eta) &= \exp\Bigl(\int_{\eta_0}^{\eta} a(\xi_0, s)\,ds\Bigr).
\end{aligned}
$$
We write $R(\xi, \eta; P) = z(\xi, \eta)$ and call $R$ the **Riemann function of the equation $\mathsf{L}w = h$**. We have $R(P; P) = 1$, $\partial_1 R = bR$ on $\eta = \eta_0$ and $\partial_2 R = aR$ on $\xi = \xi_0$, where $\partial_1$, $\partial_2$ refer to the first two variables.

The following hold.

1. (**Identity in divergence form**) If $w, z \in \mathcal{G}(S)$, then on $S$
   $$
   z\,\mathsf{L}w - w\,\mathsf{L}^*z = \partial_1 M + \partial_2 N,
   $$
   where
   $$
   \begin{aligned}
   M &= \tfrac12(z\,\partial_2 w - w\,\partial_2 z) + awz, \\
   N &= \tfrac12(z\,\partial_1 w - w\,\partial_1 z) + bwz.
   \end{aligned}
   $$
2. (**Restriction of the domain**) If $S' \subseteq S$ is a closed rectangle with sides of positive length parallel to the axes and $P \in S'$, then the Riemann function constructed on $S'$ is the restriction of $R(\cdot; P)$ to $S'$.
3. (**Representation formula**) If $w \in \mathcal{G}(S)$ and $Q = (\xi_*, \eta_*)$, $P = (\xi_0, \eta_0)$ are points of $S$, then
   $$
   \begin{aligned}
   &w(P) = R(Q; P)\,w(Q) \\
   &\ + \int_{\xi_*}^{\xi_0}\bigl[R(\cdot; P) \\
   &\qquad\quad \cdot (\partial_1 w + bw)\bigr](\xi, \eta_*)\,d\xi \\
   &\ + \int_{\eta_*}^{\eta_0}\bigl[R(\cdot; P) \\
   &\qquad\quad \cdot (\partial_2 w + aw)\bigr](\xi_*, \eta)\,d\eta \\
   &\ + \int_{\xi_*}^{\xi_0}\Bigl(\int_{\eta_*}^{\eta_0}\bigl[R(\cdot; P) \\
   &\qquad\quad \cdot \mathsf{L}w\bigr](\xi, \eta)\,d\eta\Bigr)d\xi.
   \end{aligned}
   $$
4. (**Symmetry**) Let $R^*$ be the Riemann function of $\mathsf{L}^*$ (defined, since the zeroth-order coefficient of $\mathsf{L}^*$ is continuous). Then for all points $P$, $Q$ of $S$
   $$
   R^*(P; Q) = R(Q; P).
   $$
   Hence, for fixed $Q$, $R(Q; P)$ as a function of $P$ belongs to $\mathcal{G}(S)$ and solves $\mathsf{L}w = 0$.
5. (**Constant coefficients**) If $a$, $b$, $q$ are constant, then
   $$
   \begin{aligned}
   &R(\xi, \eta; \xi_0, \eta_0) = e^{b(\xi - \xi_0) + a(\eta - \eta_0)} \\
   &\quad \cdot \mathcal{C}_0\bigl((ab - q)(\xi_0 - \xi)(\eta_0 - \eta)\bigr).
   \end{aligned}
   $$
   Here $\mathcal{C}_0$ is the function in the entry on Bessel functions, $\mathcal{C}_0(w) = \sum_{k=0}^{\infty} w^k/(k!)^2$. In particular $R$ is an exponential if $q = ab$, and $R = 1$ if $a = b = q = 0$.
:::

## 직관

선형 연립방정식 $Ax = y$의 해에서 한 성분만 알고 싶으면, $A^{\mathsf{T}}z$가 그 성분을 읽는 벡터가 되도록 $z$를 잡고 $y$와 내적하면 됩니다. 이 방정식의 리만 함수는 그 $z$의 구실을 합니다. $\mathsf{L}w$에 $z$를 곱해 적분하고 부분적분으로 미분을 $z$ 쪽으로 옮기면 $\mathsf{L}^*z$가 나타나고, $\mathsf{L}^*z = 0$이면 안쪽의 항이 사라집니다. 남는 것은 경계의 값입니다.

경계 가운데 $P$에서 만나는 두 변 위에서는 $w$를 모릅니다. 거기서 모르는 항이 정확한 미분이 되도록 $z$의 값을 정한 것이 두 지수함수입니다. 그러면 두 변의 적분은 끝점의 값만 남기고, 그것이 $w(P)$를 줍니다. $a = b = q = 0$일 때 $R = 1$이고 표현식은 직사각형의 네 꼭짓점의 값에 대한 등식이 됩니다.

리만 함수라는 이름은 리만 제타 함수나 리만 적분과는 관계가 없고, 방정식마다 하나씩 있는 함수를 부르는 말입니다.

## 증명

:::idea
항등식 (1)을 $Q$와 $P$를 마주 보는 꼭짓점으로 하는 직사각형에서 적분한다. 대칭 (4)는 표현식의 $w$에 $\mathsf{L}^*$의 리만 함수를 넣은 것이다.
:::

:::hint
$\xi = \xi_0$ 위에서 $\partial_2 z = az$이면 $M = \frac12\partial_2(zw)$이다. $\xi = \xi_*$ 위에서는 $M = -\frac12\partial_2(zw) + z(\partial_2 w + aw)$로 고쳐 쓴다.
:::

:::hint
(4)에서 $w = R^*(\cdot; Q)$를 넣으면 표현식의 세 적분이 모두 $0$이다.
:::

:::proof
**수반 작용소.** $\partial_1(az) = a\,\partial_1 z + (\partial_1 a)z$, $\partial_2(bz) = b\,\partial_2 z + (\partial_2 b)z$이므로 계수는 진술과 같다. $\mathsf{L}^*$에 같은 것을 한 번 더 하면 1차 계수는 $a$, $b$이고 0차 계수는 $q - \partial_1 a - \partial_2 b + \partial_1 a + \partial_2 b = q$이다. 리만 함수의 두 변 위의 자료는 연속미분가능하고 $P$에서 모두 $1$이므로 구르사 문제의 가정을 만족한다. 이 자료를 미분하면 $\partial_1 R = bR$, $\partial_2 R = aR$이다.

**(1).** $\mathcal{G}(S)$의 원소에서는 $\partial_1\partial_2$와 $\partial_2\partial_1$이 같으므로
$$
\begin{aligned}
&\partial_1(z\,\partial_2 w - w\,\partial_2 z) \\
&\quad = \partial_1 z\,\partial_2 w - \partial_1 w\,\partial_2 z \\
&\qquad + z\,\partial_1\partial_2 w - w\,\partial_1\partial_2 z, \\
&\partial_2(z\,\partial_1 w - w\,\partial_1 z) \\
&\quad = \partial_2 z\,\partial_1 w - \partial_2 w\,\partial_1 z \\
&\qquad + z\,\partial_1\partial_2 w - w\,\partial_1\partial_2 z
\end{aligned}
$$
이다. 두 식의 합의 절반은 $z\,\partial_1\partial_2 w - w\,\partial_1\partial_2 z$이다. 또 $\partial_1(awz) = za\,\partial_1 w + w\,\partial_1(az)$, $\partial_2(bwz) = zb\,\partial_2 w + w\,\partial_2(bz)$이다. 네 식을 더하고 $zqw - wqz = 0$을 쓰면 (1)이다.

**(2).** $R(\cdot; P)$를 $S'$으로 제한한 것은 $S'$에서 같은 방정식과 같은 자료의 구르사 문제의 해이고, 해는 하나뿐이다.

**(3).** $z = R(\cdot; P)$라 하자. $M$은 $\partial_1$에 대해, $N$은 $\partial_2$에 대해 미분가능하고 그 편도함수는 연속이다. (1)에서 $\mathsf{L}^*z = 0$이므로 $\xi_*$에서 $\xi_0$까지, $\eta_*$에서 $\eta_0$까지 적분하고 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)와 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]을 쓰면
$$
\begin{aligned}
&\int_{\xi_*}^{\xi_0}\Bigl(\int_{\eta_*}^{\eta_0} z\,\mathsf{L}w\,d\eta\Bigr)d\xi \\
&= \int_{\eta_*}^{\eta_0}\bigl(M(\xi_0, \eta) \\
&\qquad\quad - M(\xi_*, \eta)\bigr)d\eta \\
&\quad + \int_{\xi_*}^{\xi_0}\bigl(N(\xi, \eta_0) \\
&\qquad\quad - N(\xi, \eta_*)\bigr)d\xi
\end{aligned} \qquad (1)
$$
이다. 두 끝의 순서가 뒤집혀 있어도, 한 변의 길이가 $0$이어도 이 식은 성립한다.

$\xi = \xi_0$ 위에서 $\partial_2 z = az$이므로 $M = \frac12\partial_2(zw)$이고, $\eta = \eta_0$ 위에서 $\partial_1 z = bz$이므로 $N = \frac12\partial_1(zw)$이다. 다른 두 변에서는
$$
\begin{aligned}
M &= -\tfrac12\partial_2(zw) + z(\partial_2 w + aw), \\
N &= -\tfrac12\partial_1(zw) + z(\partial_1 w + bw)
\end{aligned}
$$
로 쓴다. $g = zw$라 하고 (1)의 오른쪽에서 $\frac12$이 붙은 항만 모으면
$$
\begin{aligned}
&\tfrac12\bigl(g(P) - g(\xi_0, \eta_*)\bigr) \\
&\ + \tfrac12\bigl(g(\xi_*, \eta_0) - g(Q)\bigr) \\
&\ + \tfrac12\bigl(g(P) - g(\xi_*, \eta_0)\bigr) \\
&\ + \tfrac12\bigl(g(\xi_0, \eta_*) - g(Q)\bigr) \\
&= g(P) - g(Q)
\end{aligned}
$$
이다. $g(P) = w(P)$, $g(Q) = R(Q; P)w(Q)$이므로 (1)을 정리하면 (3)이다.

**(4).** $w = R^*(\cdot; Q)$라 하자. $(\mathsf{L}^*)^* = \mathsf{L}$이고 $\mathsf{L}^*$의 1차 계수는 $-a$, $-b$이므로, $w \in \mathcal{G}(S)$는 $\mathsf{L}w = 0$, $w(Q) = 1$이고 $\eta = \eta_*$ 위에서 $\partial_1 w = -bw$, $\xi = \xi_*$ 위에서 $\partial_2 w = -aw$이다. (3)의 세 적분이 모두 $0$이므로 $R^*(P; Q) = w(P) = R(Q; P)$이다. 마지막 문장은 $R^*(\cdot; Q)$가 $\mathcal{G}(S)$의 원소이고 $\mathsf{L}$의 해라는 것을 다시 적은 것이다.

**(5).** $\mathcal{C}_0$의 급수는 $\mathsf{G}(k + 1) = 1/k!$에서 나온다. 베셀 함수의 (1)에 의해 $\mathcal{C}_0$은 실수를 실수로 보내고 $\mathcal{C}_0(0) = 1$이며, $\mathcal{C}_0' = \mathcal{C}_1$, $\mathcal{C}_1' = \mathcal{C}_2$, $\mathcal{C}_0(w) = \mathcal{C}_1(w) + w\,\mathcal{C}_2(w)$이다. $m = ab - q$, $\zeta = (\xi_0 - \xi)(\eta_0 - \eta)$라 하고 $G(\xi, \eta) = \mathcal{C}_0(m\zeta)$라 하자. $\partial_1\zeta = -(\eta_0 - \eta)$, $\partial_2\zeta = -(\xi_0 - \xi)$, $\partial_1\partial_2\zeta = 1$이므로
$$
\begin{aligned}
\partial_1\partial_2 G &= m\,\mathcal{C}_1(m\zeta) + m^2\zeta\,\mathcal{C}_2(m\zeta) \\
&= m\,\mathcal{C}_0(m\zeta) = mG
\end{aligned}
$$
이다. $E = e^{b(\xi - \xi_0) + a(\eta - \eta_0)}$, $z = EG$라 하면 $\partial_1 z = E(bG + \partial_1 G)$, $\partial_2 z = E(aG + \partial_2 G)$이고
$$
\begin{aligned}
\partial_1\partial_2 z &= E(abG + b\,\partial_2 G \\
&\qquad + a\,\partial_1 G + \partial_1\partial_2 G)
\end{aligned}
$$
이다. 상수 계수에서 $\mathsf{L}^*z = \partial_1\partial_2 z - a\,\partial_1 z - b\,\partial_2 z + qz$이므로
$$
\begin{aligned}
\mathsf{L}^*z &= E\bigl(\partial_1\partial_2 G + (q - ab)G\bigr) \\
&= 0
\end{aligned}
$$
이다. $\eta = \eta_0$이나 $\xi = \xi_0$이면 $\zeta = 0$이고 $G = 1$이므로 $z$의 두 변 위의 값은 리만 함수의 것과 같다. 구르사 문제의 해는 하나뿐이므로 $z = R(\cdot; P)$이다.
:::

## 예시와 반례

:::example[직사각형의 네 꼭짓점]
$a = b = q = 0$이면 $R = 1$이고 표현식의 두 선적분은 끝점의 차이가 됩니다. $\partial_1\partial_2 w = h$이면
$$
\begin{aligned}
w(P) &= w(\xi_0, \eta_*) + w(\xi_*, \eta_0) \\
&\quad - w(Q) \\
&\quad + \int_{\xi_*}^{\xi_0}\Bigl(\int_{\eta_*}^{\eta_0} h\,d\eta\Bigr)d\xi
\end{aligned}
$$
입니다. $h = 0$이면 마주 보는 꼭짓점의 값의 합이 서로 같다는 말이고, 달랑베르 공식에서 읽을 수 있는 성질과 같습니다.
:::

:::example[1차 항을 없앨 수 있는 방정식]
$\partial_1\partial_2 w + \partial_1 w = 0$이면 $a = 1$, $b = q = 0$이고 $q = ab$이므로 $R(\xi, \eta; \xi_0, \eta_0) = e^{\eta - \eta_0}$입니다. 해는 $\partial_1 w$가 $e^{-\eta}$에 비례하는 함수, 곧 $w = e^{-\eta}\alpha(\xi) + \beta(\eta)$입니다. $Q = (0, 0)$으로 표현식을 쓰면 $\xi$에 대한 적분이 $e^{-\eta_0}\int_0^{\xi_0}\alpha'\,d\xi = e^{-\eta_0}(\alpha(\xi_0) - \alpha(0))$이 되어 이 꼴과 맞습니다.
:::

:::counterexample[두 점의 구실을 그냥 바꾼 등식]
$R(P; Q) = R(Q; P)$는 일반으로 거짓입니다. 바로 앞의 예에서 $R(Q; P) = e^{\eta_* - \eta_0}$이지만 $R(P; Q) = e^{\eta_0 - \eta_*}$입니다. 점을 바꿀 때는 작용소도 수반 작용소로 바꾸어야 하고, 그래서 (4)에 $R^*$가 나옵니다. $a = b = 0$이면 $\mathsf{L}^* = \mathsf{L}$이므로 이때는 그냥 바꾸어도 됩니다.
:::

## 확인 질문

:::check[$\partial_1\partial_2 w + \mu w = 0$의 리만 함수는 $\mu > 0$일 때와 $\mu < 0$일 때 어떻게 다릅니까?]
(5)에서 $a = b = 0$이므로 $R = \mathcal{C}_0(-\mu(\xi_0 - \xi)(\eta_0 - \eta))$입니다. $(\xi_0 - \xi)(\eta_0 - \eta) > 0$인 곳에서 보면, $\mu < 0$일 때는 급수의 항이 모두 양수여서 $R > 1$입니다. $\mu > 0$일 때는 부호가 번갈아 나오고, 베셀 함수로 쓰면 $\operatorname{J}_0\bigl(2\sqrt{\mu(\xi_0 - \xi)(\eta_0 - \eta)}\bigr)$여서 진동합니다.
:::

:::check[표현식에서 $w(P)$를 구하는 데 $S$ 가운데 어느 부분의 자료를 씁니까?]
$Q$와 $P$를 마주 보는 꼭짓점으로 하는 직사각형만 씁니다. 그 가운데 $Q$에서 만나는 두 변 위의 $w$와, 안에서의 $\mathsf{L}w$입니다. (2)에 의해 $R$도 그 직사각형 안의 계수만으로 정해지므로, 밖에서 계수나 자료를 바꾸어도 $w(P)$는 변하지 않습니다.
:::
