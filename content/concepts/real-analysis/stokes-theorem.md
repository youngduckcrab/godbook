---
title: 스토크스 정리
title_en: Stokes' Theorem
aliases: [일반 스토크스 정리, 입방체 사슬의 스토크스 정리, 외미분을 두 번 하면 0, generalized Stokes theorem, Stokes theorem for chains]
kind: theorem
field: real-analysis
msc: ["58A10", "58C35", "26B20"]
level: undergrad
summary: "두 번 연속미분가능한 입방체 사슬 위에서 외미분한 형식의 적분은 그 사슬의 경계 위에서 원래 형식을 적분한 것과 같다. 경계의 적분이 같은 사슬끼리 견주는 따름과, 형식과 그 외미분이 연속미분가능하기만 하면 외미분을 두 번 한 것이 0 이라는 따름을 증명한다."
requires: [set, subset, function, function-composition, image-and-preimage, real-number-arithmetic, order-properties-of-reals, absolute-value, finite-sum-of-reals, metric-space-examples, open-set-in-metric-space, continuous-map, standard-basis, euclidean-metric-on-rn, rn-identifications-and-concatenation, continuously-differentiable-map, k-times-continuously-differentiable, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, curve-on-a-closed-interval, vector-field-and-line-integral, potential-of-a-vector-field, fundamental-theorem-for-line-integrals, circle-curve, cosine-and-sine, definition-of-pi, basis-of-alternating-forms, differential-form, exterior-derivative, pullback-of-a-form, pullback-commutes-with-exterior-derivative, vector-fields-and-forms, closed-and-exact-forms, angle-form-is-not-exact, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, integrals-over-cubes-and-known-integrals, polar-cylindrical-and-spherical-cubes, boundary-of-a-cube, boundary-of-a-boundary, stokes-theorem-on-a-box]
proof: full
sources:
  - ref: hulak-stokes-singular-cubes
    loc: "2.3절 Proof Strategy (p.6–7); 2.4절 The Main Theorem, Theorem 2.8 (p.7–8); 2.5절 Chain-Level Extension, Definition 2.9 (p.8), Remark 2.11 (p.9)"
    checked: original
    note: "입방체 위의 정리를 외미분과 당김의 교환으로 상자 위의 정리로 옮겨 증명하고, 정수 계수 사슬로 넓힌다. (1)의 증명의 순서가 같다. 출처는 전체 공간에서 매끄러운 입방체와 형식을 쓰고, 이 항목은 두 번 연속미분가능한 사슬과 연속미분가능한 형식에서 진술한다. 2.4절 끝은 반지름이 1 과 2 인 두 원 사이를 극좌표로 매개하고 ω = ½(x dy − y dx) 로 양쪽을 계산해 넓이 3π 를 얻는다. 예시 '원판의 넓이를 둘레에서 구하기'와 같은 발상이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Stokes' theorem 절, tex/diffgeo/stokes.tex:433–446; 연습문제, tex/diffgeo/stokes.tex:899–909"
    checked: original
    note: "k-cell 에서 같은 등식을 증명 없이 진술하고, 구간이면 미적분의 기본정리라고 적는다. 닫힌 형식이면 왼쪽이 0 이라는 말이 (3)의 (i)에 해당한다. 899–909행의 연습문제는 동심원 둘 위의 완전 1-형식의 적분이 같음을 두 원 사이의 집합과 이 정리로 보이게 한다. 형식의 적분을 경계가 같은 사슬끼리 견주는 (3)의 (iii)과 같은 쓰임이다."
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 2절 뒤의 Exercise 3, Exercise 7 (p.16)"
    checked: original
    note: "Exercise 3 은 자신과 만나지 않는 경로에서 스토크스 정리가 미적분의 기본정리임을 보이게 하며, (2)와 같은 내용이다. Exercise 7 은 원점을 뺀 평면의 닫힌 형식 (x dy − y dx)/(x² + y²) 이 완전 형식이 아님을 보이게 한다. 반례 '외미분이 0 인데 원 위의 적분이 0 이 아닌 형식'이 같은 형식을 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$, $k$는 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 형식은 [[differential-form|미분형식]], $d$는 [[exterior-derivative|외미분]], 두 번 연속미분가능한 사슬, 사슬의 상, 사슬 위의 적분, "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], 경계 $\partial A$는 [[boundary-of-a-cube|입방체의 경계]]의 것이다. $A$, $B$는 $\mathbb{R}^n$의 두 번 연속미분가능한 $k$-입방체 사슬이다. $\partial A$는 $(k - 1)$-입방체 사슬이고 그 상은 $A$의 상에 포함된다.

1. (스토크스 정리) $\omega$가 $A$의 상을 포함하는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]] $U$ 위의 연속미분가능한 $(k - 1)$-형식이면
   $$
   \int_A d\omega = \int_{\partial A} \omega
   $$
   이다.
2. ($k = 1$) $c$가 정의역이 $\{te_1 : a \le t \le b\}$인 $1$-입방체이고 $g$가 $c$의 상을 포함하는 열린집합 $U$ 위의 연속미분가능한 함수이면
   $$
   \begin{aligned}
   \int_c dg &= \int_{\partial c} g \\
   &= g(c(be_1)) - g(c(ae_1))
   \end{aligned}
   $$
   이다. $c$가 두 번 연속미분가능할 필요는 없고, 사슬에서도 그렇다. $c = \overline{\gamma}$가 곡선 $\gamma : [a, b] \to \mathbb{R}^n$을 [[integrals-over-cubes-and-known-integrals|옮긴 1-입방체]]이면 이 등식은 $F = \operatorname{grad} g$일 때의 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (1)
   $$
   \int_\gamma F = g(\gamma(b)) - g(\gamma(a))
   $$
   과 같은 등식이다.
3. (경계와 외미분이 만나는 경우) $\omega$, $U$는 (1)의 것이다.
   - (i) $\omega$가 [[closed-and-exact-forms|닫힌 형식]]이면, 곧 $d\omega = 0$이면 $\int_{\partial A} \omega = 0$이다.
   - (ii) $\partial A$와 빈 사슬의 적분이 같으면 $\int_A d\omega = 0$이다.
   - (iii) $U$가 $B$의 상도 포함하고 $\partial A$와 $\partial B$의 적분이 같으면 $\int_A d\omega = \int_B d\omega$이다.
4. (적분이 같은 사슬의 경계) $A$와 $B$의 적분이 같으면, $A$와 $B$의 상을 포함하는 열린집합 위의 모든 연속미분가능한 $(k - 1)$-형식 $\omega$에서 $\int_{\partial A} \omega = \int_{\partial B} \omega$이다.
5. (외미분을 두 번 하면 $0$) $q$가 $0$ 이상인 정수이고 $U \subseteq \mathbb{R}^n$이 열린집합이며, $\eta$가 $U$ 위의 연속미분가능한 $q$-형식이고 $d\eta$도 연속미분가능하면
   $$
   d(d\eta) = 0
   $$
   이다. $\eta$가 두 번 연속미분가능할 필요는 없다. 따라서 $U$ 위의 연속미분가능한 완전 형식은 모두 닫힌 형식이다.
:::

:::english
$n$, $k$ are natural numbers, and $A$, $B$ are twice continuously differentiable chains of $k$-cubes in $\mathbb{R}^n$. The boundary $\partial A$ is a chain of $(k-1)$-cubes whose image is contained in that of $A$.

1. (Stokes' theorem) If $\omega$ is a continuously differentiable $(k-1)$-form on an open set $U \subseteq \mathbb{R}^n$ containing the image of $A$, then $\int_A d\omega = \int_{\partial A} \omega$.
2. ($k = 1$) If $c$ is a $1$-cube with domain $\{te_1 : a \le t \le b\}$ and $g$ is a continuously differentiable function on an open set $U$ containing its image, then $\int_c dg = \int_{\partial c} g = g(c(be_1)) - g(c(ae_1))$. Here $c$ need not be twice continuously differentiable, and the same holds for chains. If $c = \overline{\gamma}$ is the $1$-cube of a curve $\gamma : [a, b] \to \mathbb{R}^n$, this is the equation $\int_\gamma F = g(\gamma(b)) - g(\gamma(a))$ in (1) of the fundamental theorem for line integrals with $F = \operatorname{grad} g$.
3. (When the boundary or the derivative vanishes) Let $\omega$ and $U$ be as in (1). (i) If $\omega$ is closed, that is, $d\omega = 0$, then $\int_{\partial A} \omega = 0$. (ii) If $\partial A$ and the empty chain have the same integrals, then $\int_A d\omega = 0$. (iii) If $U$ also contains the image of $B$ and $\partial A$ and $\partial B$ have the same integrals, then $\int_A d\omega = \int_B d\omega$.
4. (Boundaries of chains with the same integrals) If $A$ and $B$ have the same integrals, then $\int_{\partial A} \omega = \int_{\partial B} \omega$ for every continuously differentiable $(k-1)$-form $\omega$ on an open set containing the images of $A$ and $B$.
5. (Two exterior derivatives give $0$) If $q$ is a nonnegative integer, $U \subseteq \mathbb{R}^n$ is open, $\eta$ is a continuously differentiable $q$-form on $U$ and $d\eta$ is also continuously differentiable, then $d(d\eta) = 0$. It is not required that $\eta$ be twice continuously differentiable. Hence every continuously differentiable exact form on $U$ is closed.
:::

## 직관

구간 위의 기본정리, 상자 위의 정리, 그리고 이 정리는 모두 같은 문장입니다. 안쪽에서 $d\omega$를 모두 더한 것은 가장자리에서 $\omega$를 더한 것과 같습니다.

증명은 새 계산을 하지 않습니다. 입방체 $c$ 위의 적분은 형식을 상자로 당겨 와서 한 적분입니다. 당김은 외미분과 순서를 바꿀 수 있고, 상자의 경계를 $c$로 옮기면 $c$의 경계입니다. 그래서 $\mathbb{R}^n$ 안의 휘어진 입방체에 관한 등식이 곧은 상자에 관한 등식으로 통째로 옮겨집니다.

사슬이 두 번 연속미분가능하다는 가정은 당김과 외미분을 바꾸는 단계에서 씁니다. 형식을 당기면 계수에 입방체의 편도함수가 곱해지는데, 그것을 외미분하려면 편도함수를 한 번 더 미분해야 합니다. $k = 1$이면 함수를 당기는 것은 합성뿐이라 편도함수가 곱해지지 않고, 그래서 (2)에서는 한 번만 미분할 수 있으면 됩니다.

(5)는 거꾸로 쓰는 예입니다. $d(d\eta)$를 작은 입방체에서 적분하면 스토크스 정리를 두 번 써서 경계의 경계 위의 적분이 되고, 그것은 $0$입니다. 모든 작은 입방체에서 적분이 $0$인 연속인 형식은 $0$일 수밖에 없습니다.

## 증명

:::idea
입방체 하나에서 확장으로 형식을 상자에 당기고, 당김과 외미분의 교환과 상자 위의 스토크스 정리를 쓴다. (5)는 (1)을 두 번 쓰고 경계의 경계를 쓴다.
:::

:::hint
- $\hat{c}$가 $c$의 확장이면 $\hat{c} \circ \partial i_T$는 어떤 사슬인가?
- (5)에서 $d(d\eta)$의 어떤 계수가 한 점에서 $0$이 아니라면, 그 점의 가까이에서 어떤 입방체를 잡으면 되는가?
:::

:::proof
**1의 증명.** 먼저 두 번 연속미분가능한 $k$-입방체 $c : T \to \mathbb{R}^n$ 하나의 상을 $U$가 포함한다고 하자. $c$의 두 번 연속미분가능한 확장을 정의역을 줄여 $\hat{c} : O \to \mathbb{R}^n$, $\hat{c}(O) \subseteq U$로 잡는다([[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (3)의 (ii)). [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (2)에 의해 $\hat{c}^*\omega$는 $O$ 위의 연속미분가능한 $(k - 1)$-형식이고 $\hat{c}^*(d\omega) = d(\hat{c}^*\omega)$이다. 따라서
$$
\begin{aligned}
\int_c d\omega &= \int_{i_T} \hat{c}^*(d\omega) \\
&= \int_{i_T} d(\hat{c}^*\omega) \\
&= \int_{\partial i_T} \hat{c}^*\omega \\
&= \int_{\hat{c} \circ \partial i_T} \omega \\
&= \int_{\partial c} \omega
\end{aligned}
$$
이다. 첫째 등호는 입방체 위의 적분의 (3)의 (ii), 셋째는 [[stokes-theorem-on-a-box|상자 위의 스토크스 정리]]의 (3), 넷째는 [[chain-of-cubes|입방체 사슬]]의 (2)이고, 다섯째는 $\hat{c} \circ i_T = c$이므로 [[boundary-of-a-cube|입방체의 경계]]의 (2)에서 나온다.

$A = m_1c_1 + \cdots + m_rc_r$이면 사슬 위의 적분의 정의와 입방체 사슬의 (1)의 (ii)에 의해
$$
\begin{aligned}
\int_A d\omega &= \sum_{i=1}^{r} m_i\int_{c_i} d\omega \\
&= \sum_{i=1}^{r} m_i\int_{\partial c_i} \omega = \int_{\partial A} \omega
\end{aligned}
$$
이다. 빈 사슬이면 양쪽이 $0$이다.

**2의 증명.** $k = 1$이면 (1)의 증명에서 당김과 외미분의 교환의 (2) 대신 (1)을 쓸 수 있고, 거기서는 $\hat{c}$가 연속미분가능하기만 하면 된다. 나머지는 그대로이다. $\int_{\partial c} g$는 $0$-입방체 위의 적분의 정의에 의해 $g(c(be_1)) - g(c(ae_1))$이다. $c = \overline{\gamma}$이면 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (2)에 의해 $dg = {\operatorname{wk}_F}$이고 $g$는 $F$의 [[potential-of-a-vector-field|퍼텐셜]]이므로, [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (2)에 의해 $\int_c dg = \int_\gamma F$이고 오른쪽은 $g(\gamma(b)) - g(\gamma(a))$이다.

**3의 증명.** (i) (1)에서 왼쪽이 $0$이다. (ii), (iii) $\omega$는 $U$ 위의 연속인 형식이므로 입방체 사슬의 (5)에 의해 경계 위의 적분이 $0$이거나 서로 같고, (1)을 쓴다.

**4의 증명.** $d\omega$는 연속인 $k$-형식이므로([[exterior-derivative|외미분]]의 (1)) (1)과 입방체 사슬의 (5)에 의해
$$
\begin{aligned}
\int_{\partial A} \omega &= \int_A d\omega \\
&= \int_B d\omega = \int_{\partial B} \omega
\end{aligned}
$$
이다.

**5의 증명.** $\zeta = d(d\eta)$는 $U$ 위의 연속인 $(q + 2)$-형식이다. $q + 2 > n$이면 $\zeta = 0$이다. $q + 2 \le n$이라 하고 $\zeta \ne 0$이라 가정하자. 어떤 $x \in U$와 크기가 $q + 2$인 $I \subseteq \{1, \dots, n\}$에서 계수 $\zeta_I(x) \ne 0$이다. $I$의 크기순 나열을 $i_1 < \cdots < i_{q+2}$라 하자. $\zeta_I$는 연속이고 $U$는 열린집합이므로, 양수 $\delta$가 있어 $\lVert y - x \rVert \le \delta$인 모든 $y$는 $U$의 원소이고 $\zeta_I(y)$는 $\zeta_I(x)$와 부호가 같으며 $|\zeta_I(y)| \ge \frac{1}{2}|\zeta_I(x)|$이다. $\rho = \delta/(q + 2)$로 두고
$$
\begin{gathered}
\begin{aligned}
Q = \{&t \in \mathbb{R}^{q+2} : \\
&\text{모든 } l \text{에서 } 0 \le t_l \le \rho\},
\end{aligned} \\
c(t) = x + \sum_{l=1}^{q+2} t_l\,e_{i_l}
\end{gathered}
$$
이라 하자. $c$는 아핀이므로 두 번 연속미분가능한 $(q + 2)$-입방체이고([[cube-in-rn|k-입방체]]의 (5)), $\lVert c(t) - x \rVert \le (q + 2)\rho = \delta$이므로 상은 $U$에 포함된다. $\partial_lc(t) = e_{i_l}$이므로 피적분함수는 $\zeta_I(c(t))$이고
$$
\begin{aligned}
\Bigl|\int_c \zeta\Bigr| &= \int_Q |\zeta_I(c(t))|\,dt \\
&\ge \frac{1}{2}|\zeta_I(x)|\,\rho^{q+2} > 0
\end{aligned}
$$
이다. 한편 $d\eta$가 연속미분가능하므로 (1)에 의해 $\int_c d(d\eta) = \int_{\partial c} d\eta$이다. 입방체의 경계의 (1)에 의해 $\partial c$는 두 번 연속미분가능한 $(q + 1)$-입방체 사슬이고 $\eta$는 연속미분가능하므로, (1)과 [[boundary-of-a-boundary|경계의 경계]]의 (3)에 의해
$$
\int_{\partial c} d\eta = \int_{\partial(\partial c)} \eta = 0
$$
이다. 이것은 모순이다. $\omega$가 연속미분가능한 완전 형식이면 연속미분가능한 $\eta$가 있어 $\omega = d\eta$이므로 $d\omega = 0$이다.
:::

## 예시와 반례

:::example[안장 모양 곡면에서 양쪽을 계산하기]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$, $c(t) = (t_1, t_2, t_1t_2)$, $\omega = x_3\,dx_1$이라 합시다. $d\omega = dx_3 \wedge dx_1$이고 $\partial_1c = (1, 0, t_2)$, $\partial_2c = (0, 1, t_1)$이므로
$$
\begin{aligned}
&(dx_3 \wedge dx_1)(\partial_1c, \partial_2c) \\
&\quad = t_2 \cdot 0 - t_1 \cdot 1 = -t_1, \\
&\int_c d\omega = -\frac{1}{2}
\end{aligned}
$$
입니다. 경계에서 $x_1$은 $c_1^+$와 $c_1^-$에서 변하지 않고, $c_2^-$에서는 $x_3 = 0$입니다. $c_2^+(te_1) = (t, 1, t)$에서 $\int_{c_2^+} \omega = \int_0^1 t\,dt = \frac{1}{2}$이고 계수가 $-1$이므로 $\int_{\partial c} \omega = -\frac{1}{2}$입니다.
:::

:::example[원판의 넓이를 둘레에서 구하기]
$q = q_{p,r}$을 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 원판이라 하고 $p = 0_{\mathbb{R}^2}$, $\omega = x_1\,dx_2$라 합시다. $d\omega = dx_1 \wedge dx_2$의 적분은 원판의 넓이입니다. 입방체의 경계의 (7)의 (i)에 의해 경계 위의 적분은 원 곡선에서 하면 되고
$$
\begin{aligned}
\int_{\partial q} \omega &= \int_0^{2\pi} r\cos t \cdot r\cos t\,dt \\
&= \pi r^2
\end{aligned}
$$
입니다.
:::

:::counterexample[외미분이 0 인데 원 위의 적분이 0 이 아닌 형식]
원점을 뺀 평면 위의 형식
$$
\vartheta = \frac{-x_2\,dx_1 + x_1\,dx_2}{x_1^2 + x_2^2}
$$
은 닫힌 형식입니다([[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (1)). 그런데 단위원을 한 바퀴 도는 $1$-입방체에서 피적분함수가 $(\sin t)^2 + (\cos t)^2 = 1$이므로 적분은 $2\pi$입니다. 원판의 입방체 $q_{p,1}$($p = 0_{\mathbb{R}^2}$)의 경계는 이 원과 적분이 같지만 그 상에 원점이 들어 있어 $\vartheta$가 정의된 열린집합에 포함되지 않습니다. 그래서 (3)의 (i)을 쓸 수 없습니다. 원점을 뺀 평면 안에 있는 두 번 연속미분가능한 $2$-입방체 사슬이라면 (3)의 (i)에 의해 경계 위의 $\vartheta$의 적분이 $0$이므로, 그 경계는 이 원과 적분이 같을 수 없습니다.
:::

## 확인 질문

:::check[(3)의 (iii)에서 A 와 B 의 상이 전혀 다른 곡면이어도 되는가?]
됩니다. 경계의 적분만 같으면 됩니다. 이를테면 반구와 그 밑의 원판은 상이 다르지만, 알맞게 매개하면 두 경계의 적분이 같은 원 위의 적분이 됩니다. 둘을 모두 포함하는 열린집합 위의 연속미분가능한 $1$-형식 $\omega$에서 $d\omega$의 적분은 두 곡면에서 같습니다. $d\omega$ 꼴이 아닌 $2$-형식에서는 이 결론을 쓸 수 없습니다.
:::

:::check[(5)의 가정만으로는 왜 편도함수의 순서를 바꾸어 바로 증명하지 못하는가?]
$d\eta$가 연속미분가능하다는 것은 $\partial_i\eta_J$들을 부호를 붙여 더한 것이 연속미분가능하다는 말입니다. 더하기 전의 $\partial_i\eta_J$ 하나하나가 미분가능한지는 알 수 없습니다. 이를테면 $g$가 두 번 연속미분가능하지만 그 이계 편도함수가 미분가능하지 않은 함수이고 $\eta = dg$이면, $\partial_i\eta_j - \partial_j\eta_i = 0$은 얼마든지 미분할 수 있지만 $\partial_i\eta_j$는 그렇지 않습니다. 그래서 이계 편도함수를 쓰는 대신 적분으로 보입니다.
:::
