---
title: 특이성은 특성곡면을 따라서만
title_en: Jumps of Second Derivatives Lie on Characteristic Surfaces
aliases: [이계도함수의 도약, 약한 불연속, 특이성의 전파, 아다마르의 도약 조건, weak discontinuity, propagation of singularities, jump of second derivatives]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35A18", "35L67"]
level: grad
summary: 파동방정식의 해가 연속미분가능하지만 이계도함수가 어떤 곡면을 건너며 뛰면, 뛰는 양은 곡면의 법선의 곱으로 정해지고 그 곡면은 특성곡면이다. 1차원에서는 뛰는 양이 특성선을 따라 변하지 않는다.
requires: [general-solution-of-the-wave-equation, implicit-function-theorem, symmetry-of-mixed-partial-derivatives, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, chain-rule-for-total-derivative, continuous-partials-imply-differentiable, continuous-on-compact-is-uniformly-continuous, rules-for-k-times-continuously-differentiable-maps, convex-set, euclidean-metric-on-rn]
proof: full
sources:
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "1.2절 Characteristic Manifolds, 식 (1.30), (1.31) (pp.10–11); 1.3절 The Concept of Wavelike Propagation (pp.11–13); 2장, 식 (2.3), (2.4) (pp.39–40)"
    checked: original
    note: "일계도함수까지 이어지고 이계도함수가 뛰는 두 해를 파동면에서 맞붙인다는 설정과, 파동면이 특성곡면이라는 주장이 여기에 있다. 출처는 그 까닭으로 특성곡면이 아닌 곳에서는 적분의 유일성을 보장하는 정리를 쓸 수 없다고 적는다(원문은 'out of them it is not possible to apply the theorem that guarantees uniqueness of the integrals'). 이 항목은 그 대신 도약의 꼴 (1)을 직접 계산하고, 증명과 (4), (5)는 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "7.4절 Characteristic curves, 식 (113), (114) (pp.82–84)"
    checked: original
    note: "두 변수의 이계 선형방정식에서 일계도함수까지 이어지고 이계도함수가 뛰는 곡선은 특성곡선이어야 한다는 것을, 곡선에 맞춘 좌표에서 방정식의 양쪽 극한을 빼서 얻는다. (2)와 같은 결론과 같은 계산이다. p.84 는 파동방정식에서 처음 자료의 특이성이 특성선을 따라 전해지고 사라지지 않는다고 말하며, 예시 '처음 모양의 꺾인 곡률'이 그런 해이다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Strong Solution of the Wave equation 절, wave_equ.tex:601–771"
    checked: original
    note: "시험함수로 뜻을 준 해가 특성선을 건너며 값이 뛸 때의 조건을 부분적분으로 구하고, 파동방정식에서는 그 도약이 특성선을 따라 상수라는 것을 얻는다. (4)는 이계도함수의 도약에 대한 같은 꼴의 결론이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m \ge 2$는 자연수, $U \subseteq \mathbb{R}^m$은 열린집합이고 $G : U \to \mathbb{R}$는 연속미분가능하다.
$$
\begin{aligned}
\Sigma &= \{z \in U : G(z) = 0\}, \\
U_+ &= \{z \in U : G(z) > 0\}, \\
U_- &= \{z \in U : G(z) < 0\}
\end{aligned}
$$
라 하고, $\Sigma$의 모든 점에서 $DG = (\partial_1G, \dots, \partial_mG)$가 영벡터가 아니라고 하자.

**이계도함수만 뛰는 함수.** $u : U \to \mathbb{R}$는 연속미분가능하고, $U_+$와 $U_-$에서 각각 두 번 연속미분가능하며, 모든 $i$, $j$에서 $\partial_i\partial_ju$가 $U_+ \cup \Sigma$의 연속함수로도, $U_- \cup \Sigma$의 연속함수로도 늘어난다고 하자. 두 연속함수의 $\Sigma$에서의 값을 차례로 뺀 것(플러스 쪽에서 마이너스 쪽을 뺀 것)을 $[\partial_i\partial_ju] : \Sigma \to \mathbb{R}$로 쓰고 $\partial_i\partial_ju$의 **도약**(jump)이라 한다. 다음이 성립한다.

1. (**도약의 꼴**) $\Sigma$에서
   $$
   \alpha = \frac{1}{\lVert DG \rVert^2}\sum_{i=1}^{m}[\partial_i\partial_iu]
   $$
   라 하면 $\alpha$는 연속이고, 모든 $i$, $j$에서
   $$
   [\partial_i\partial_ju] = \alpha\,\partial_iG\,\partial_jG
   $$
   이다. $\alpha = 0$이 $\Sigma$ 전체에서 성립하면 $u$는 $U$에서 두 번 연속미분가능하다.

(2)–(5)에서 $n$은 자연수, $m = n + 1$이고 $\mathbb{R}^m$의 점을 $(x, t)$로 쓴다. $\partial_t = \partial_{n+1}$이고, $\operatorname{grad}$와 $\operatorname{lap}$은 공간 변수 $n$개의 것이다.

2. (**특성곡면**) $c : U \to \mathbb{R}$는 값이 양수인 연속함수이고, $b_1, \dots, b_{n+1}, q, h : U \to \mathbb{R}$는 연속이며, $u$가 $U_+$와 $U_-$에서
   $$
   \begin{aligned}
   \partial_t\partial_tu &= c^2\operatorname{lap}u \\
   &\quad + \sum_{j=1}^{n+1}b_j\,\partial_ju + qu + h
   \end{aligned}
   $$
   를 만족한다고 하자. 그러면 $\Sigma$에서
   $$
   \alpha\bigl((\partial_tG)^2 - c^2\lVert \operatorname{grad}G \rVert^2\bigr) = 0
   $$
   이다. 곧 $\alpha \ne 0$인 점에서 $\Sigma$는 이 방정식의 **특성곡면**의 조건 $(\partial_tG)^2 = c^2\lVert \operatorname{grad}G \rVert^2$을 만족한다. 이 조건이 $\Sigma$의 어느 점에서도 성립하지 않으면 $u$는 $U$에서 두 번 연속미분가능하다.
3. (**시각의 함수로 적은 곡면**) (2)에서 $G(x, t) = t - \phi(x)$이면 $\alpha \ne 0$인 점 $(x, \phi(x))$에서
   $$
   c(x, \phi(x))\,\lVert \operatorname{grad}\phi(x) \rVert = 1
   $$
   이다. $c$가 상수이면 $c\phi$가 아이코날 방정식(eikonal equation) $\lVert \operatorname{grad}w \rVert = 1$을 만족한다는 말이다.
4. (**1차원에서 도약은 변하지 않는다**) $n = 1$, $c$는 상수이고 $U$는 볼록하며, 실수 $k$에 대하여 $G(x, t) = x - ct - k$이고 $\Sigma \ne \emptyset$이라 하자. $u$가 $U_+$와 $U_-$에서 $\partial_t\partial_tu = c^2\,\partial_1\partial_1u$를 만족하면 $\alpha$는 $\Sigma$에서 상수이다. $G(x, t) = x + ct - k$이어도 같다.
5. (**정말로 뛰는 해**) $c > 0$, $\omega \in \mathbb{R}^n$, $\lVert \omega \rVert = 1$이고 $a$가 실수이면
   $$
   u(x, t) = \frac a2\max\{\langle x, \omega \rangle - ct,\ 0\}^2
   $$
   은 $U = \mathbb{R}^{n+1}$, $G(x, t) = \langle x, \omega \rangle - ct$에서 위의 가정을 모두 만족하고, $G \ne 0$인 곳에서 $\partial_t\partial_tu = c^2\operatorname{lap}u$이며, $\alpha = a$이다.
:::

:::english
Let $m \ge 2$ be a natural number, $U \subseteq \mathbb{R}^m$ open and $G : U \to \mathbb{R}$ continuously differentiable. Put
$$
\begin{aligned}
\Sigma &= \{z \in U : G(z) = 0\}, \\
U_+ &= \{z \in U : G(z) > 0\}, \\
U_- &= \{z \in U : G(z) < 0\},
\end{aligned}
$$
and assume that $DG = (\partial_1G, \dots, \partial_mG)$ is not the zero vector at any point of $\Sigma$.

**Functions whose second derivatives alone jump.** Let $u : U \to \mathbb{R}$ be continuously differentiable, twice continuously differentiable on each of $U_+$ and $U_-$, and suppose that for all $i$, $j$ the function $\partial_i\partial_ju$ extends to a continuous function on $U_+ \cup \Sigma$ and to a continuous function on $U_- \cup \Sigma$. The difference on $\Sigma$ of these two functions (plus side minus minus side) is denoted by $[\partial_i\partial_ju] : \Sigma \to \mathbb{R}$ and called the **jump** of $\partial_i\partial_ju$. The following hold.

1. (**Form of the jump**) With
   $$
   \alpha = \frac{1}{\lVert DG \rVert^2}\sum_{i=1}^{m}[\partial_i\partial_iu]
   $$
   on $\Sigma$, the function $\alpha$ is continuous and, for all $i$, $j$,
   $$
   [\partial_i\partial_ju] = \alpha\,\partial_iG\,\partial_jG.
   $$
   If $\alpha = 0$ on all of $\Sigma$, then $u$ is twice continuously differentiable on $U$.

In (2)–(5), $n$ is a natural number, $m = n + 1$, and points of $\mathbb{R}^m$ are written $(x, t)$. We put $\partial_t = \partial_{n+1}$, and $\operatorname{grad}$ and $\operatorname{lap}$ are taken in the $n$ space variables.

2. (**Characteristic surfaces**) Let $c : U \to \mathbb{R}$ be continuous with positive values, let $b_1, \dots, b_{n+1}, q, h : U \to \mathbb{R}$ be continuous, and let $u$ satisfy
   $$
   \begin{aligned}
   \partial_t\partial_tu &= c^2\operatorname{lap}u \\
   &\quad + \sum_{j=1}^{n+1}b_j\,\partial_ju + qu + h
   \end{aligned}
   $$
   on $U_+$ and $U_-$. Then on $\Sigma$
   $$
   \alpha\bigl((\partial_tG)^2 - c^2\lVert \operatorname{grad}G \rVert^2\bigr) = 0.
   $$
   So at points where $\alpha \ne 0$, $\Sigma$ satisfies the condition $(\partial_tG)^2 = c^2\lVert \operatorname{grad}G \rVert^2$ for a **characteristic surface** of this equation. If this condition holds at no point of $\Sigma$, then $u$ is twice continuously differentiable on $U$.
3. (**Surfaces given by a function of arrival time**) If $G(x, t) = t - \phi(x)$ in (2), then at points $(x, \phi(x))$ where $\alpha \ne 0$
   $$
   c(x, \phi(x))\,\lVert \operatorname{grad}\phi(x) \rVert = 1.
   $$
   For constant $c$ this says that $c\phi$ satisfies the eikonal equation $\lVert \operatorname{grad}w \rVert = 1$.
4. (**In one dimension the jump does not change**) Let $n = 1$, let $c$ be constant and $U$ convex, and for a real number $k$ let $G(x, t) = x - ct - k$ with $\Sigma \ne \emptyset$. If $u$ satisfies $\partial_t\partial_tu = c^2\,\partial_1\partial_1u$ on $U_+$ and $U_-$, then $\alpha$ is constant on $\Sigma$. The same is true for $G(x, t) = x + ct - k$.
5. (**A solution that really jumps**) Let $c > 0$, $\omega \in \mathbb{R}^n$ with $\lVert \omega \rVert = 1$, and let $a$ be a real number. Then
   $$
   u(x, t) = \frac a2\max\{\langle x, \omega \rangle - ct,\ 0\}^2
   $$
   satisfies all the assumptions above with $U = \mathbb{R}^{n+1}$ and $G(x, t) = \langle x, \omega \rangle - ct$; it satisfies $\partial_t\partial_tu = c^2\operatorname{lap}u$ where $G \ne 0$, and $\alpha = a$.
:::

## 직관

매끄러운 두 해를 어떤 곡면에서 이어 붙인다고 합시다. 값과 일계도함수가 이어지면, 곡면을 따라가는 방향의 이계도함수도 이어집니다. 곡면 위에서 같은 함수를 곡면을 따라 미분한 것이기 때문입니다. 뛸 수 있는 것은 곡면을 가로지르는 방향으로 두 번 미분한 것 하나뿐이고, 그래서 도약 전체가 수 $\alpha$ 하나로 적힙니다.

방정식은 이 하나에도 조건을 겁니다. 곡면이 특성곡면이 아니면 방정식이 가로지르는 방향의 이계도함수를 나머지 값으로 정해 버리므로, 양쪽에서 같은 값이 나오고 뛸 수 없습니다. 특성곡면에서는 그 계수가 $0$이 되어 방정식이 이 도함수에 대해 아무 말도 하지 않습니다. 파동의 앞머리처럼 해가 갑자기 달라지는 곳이 속도 $c$로 움직이는 까닭입니다.

이 항목은 이계도함수가 처음으로 뛰는 경우만 다룹니다. 값이나 일계도함수가 뛰는 함수는 방정식에 그대로 넣을 수 없어서 해의 뜻부터 넓혀야 합니다.

## 증명

:::idea
$w = \partial_ju$는 연속이므로 $\Sigma$ 위에서의 값은 어느 쪽에서 보아도 같다. 그것을 $\Sigma$를 따라 미분한 것을 양쪽의 도함수로 적어 뺀다.
:::

:::hint
$\Sigma$를 $z_m = \psi$ 꼴의 그래프로 적고, 그래프를 $\varepsilon$만큼 옮긴 곳에서 $w$의 도함수를 적분한 뒤 $\varepsilon \to 0$으로 보낸다.
:::

:::hint
(4)에서는 $U_+$와 $U_-$의 해를 각각 두 파동의 합으로 적고 $[\partial_1\partial_1u]$와 $[\partial_1\partial_tu]$를 견준다.
:::

:::proof
**(1).** $\alpha$는 연속함수들의 몫이므로 연속이다. $z_0 \in \Sigma$를 잡는다. 좌표의 순서를 바꾸고 필요하면 $G$를 $-G$로 바꾸어 $\partial_mG(z_0) > 0$이라 해도 된다($G$를 $-G$로 바꾸면 도약과 $\alpha$의 부호가 함께 바뀌고 식의 꼴은 그대로이다). [[implicit-function-theorem|음함수 정리]]의 (1), (4)에 의해, $z_0$ 근처에서 점을 $(y, r)$, $y \in \mathbb{R}^{m-1}$로 쓰면 연속미분가능한 $\psi$가 있어 $\Sigma$는 $r = \psi(y)$이고
$$
\partial_i\psi = -\frac{\partial_iG}{\partial_mG} \qquad (i < m)
$$
이다($\Sigma$ 위에서). 근방을 줄이면 $\partial_mG > 0$이므로 $r > \psi(y)$인 쪽이 $U_+$, $r < \psi(y)$인 쪽이 $U_-$이다.

*따라가는 방향.* $w = \partial_ju$라 하자. $U_+ \cup \Sigma$로 늘인 $\partial_iw$를 $w_i^+$, $U_- \cup \Sigma$로 늘인 것을 $w_i^-$로 쓴다. $i < m$이라 하고 작은 $\varepsilon > 0$에 대하여 $W_\varepsilon(y) = w(y, \psi(y) + \varepsilon)$이라 하자. 이 점들은 $U_+$에 있으므로 연쇄법칙과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]에 의해, $y$에서 $i$번째 방향으로 작은 $s$만큼 간 점까지
$$
\begin{aligned}
&W_\varepsilon(y + se_i) - W_\varepsilon(y) \\
&= \int_0^s\bigl(w_i^+ + w_m^+\,\partial_i\psi\bigr)\,ds'
\end{aligned}
$$
이다. 피적분함수에서 $w_i^+$, $w_m^+$는 $(y + s'e_i, \psi(y + s'e_i) + \varepsilon)$에서의 값이다. $w$, $w_i^+$, $w_m^+$는 $U_+ \cup \Sigma$의 콤팩트 부분집합에서 고르게 연속이므로 $\varepsilon \to 0^+$으로 보내면 같은 식이 $W_0(y) = w(y, \psi(y))$에 대해, $\Sigma$ 위의 값으로 성립한다. 따라서 $\partial_iW_0 = w_i^+ + w_m^+\,\partial_i\psi$이다. $-\varepsilon$으로 같은 일을 하면 $\partial_iW_0 = w_i^- + w_m^-\,\partial_i\psi$이다. $w$가 연속이므로 두 $W_0$은 같은 함수이고, 빼면
$$
[\partial_i\partial_ju] = \frac{[\partial_m\partial_ju]}{\partial_mG}\,\partial_iG \qquad (1)
$$
이다. $i = m$이면 (1)은 당연하다.

*대칭.* $\beta_j = [\partial_m\partial_ju]/\partial_mG$라 하면 모든 $i$, $j$에서 $[\partial_i\partial_ju] = \beta_j\,\partial_iG$이다. $U_\pm$에서 $\partial_i\partial_ju = \partial_j\partial_iu$이므로([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)) 도약도 대칭이고, $i = m$으로 두면 $\beta_j\,\partial_mG = \beta_m\,\partial_jG$이다. 그래서 $\alpha' = \beta_m/\partial_mG$로 두면 $[\partial_i\partial_ju] = \alpha'\,\partial_iG\,\partial_jG$이다. $i = j$로 두고 더하면 $\sum_i[\partial_i\partial_iu] = \alpha'\lVert DG \rVert^2$이므로 $\alpha' = \alpha$이다.

*$\alpha = 0$일 때.* 이때 모든 도약이 $0$이므로 $w_i^+$와 $w_i^-$는 $U$의 연속함수 $w_i$ 하나로 이어진다. $z_0$ 근처에서 $\widetilde{W}(y, r) = w(y, \psi(y) + r)$라 하자. $r \ne 0$이면 $\partial_i\widetilde{W} = w_i + w_m\,\partial_i\psi$($i < m$), $\partial_m\widetilde{W} = w_m$이고, $r = 0$에서도 앞의 계산에 의해 첫 식이 성립한다. $r = 0$에서의 $\partial_m$은, $\widetilde{W}(y, \cdot)$가 연속이고 $r \ne 0$에서의 도함수가 $r = 0$까지 연속으로 이어지므로 있고 그 값은 $w_m$이다. 편도함수가 모두 연속이므로 $\widetilde{W}$는 연속미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (3)), $w(y, r) = \widetilde{W}(y, r - \psi(y))$도 그렇다. 모든 $j$에서 $\partial_ju$가 연속미분가능하므로 $u$는 두 번 연속미분가능하다.

**(2).** $u$, $\partial_ju$, $c$, $b_j$, $q$, $h$는 $U$에서 연속이므로, 양쪽의 방정식을 $\Sigma$까지 늘여 빼면
$$
[\partial_t\partial_tu] = c^2\sum_{i=1}^{n}[\partial_i\partial_iu]
$$
이다. (1)을 넣으면 $\alpha(\partial_tG)^2 = c^2\alpha\lVert \operatorname{grad}G \rVert^2$이다. 괄호 안이 $\Sigma$의 어디에서도 $0$이 아니면 $\alpha = 0$이고 (1)의 마지막 문장을 쓴다.

**(3).** $\partial_tG = 1$, $\operatorname{grad}G = -\operatorname{grad}\phi$이므로 (2)에서 $1 = c^2\lVert \operatorname{grad}\phi \rVert^2$이고 $c > 0$이다. $c$가 상수이면 $\lVert \operatorname{grad}(c\phi) \rVert = 1$이다.

**(4).** $G(x, t) = x - ct - k$라 하자. $U_+$와 $U_-$는 볼록한 열린집합이고, $DG \ne 0$이므로 $\Sigma$의 점 가까이에 두 쪽의 점이 모두 있어 공집합이 아니다. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (2)에 의해 $U_\pm$에서
$$
u(x, t) = F_\pm(x + ct) + H_\pm(x - ct)
$$
인 두 번 연속미분가능한 $F_\pm$, $H_\pm$가 있다. $(x_1, t_1) \in \Sigma$라 하자. $U$가 열린집합이므로 작은 $\varepsilon > 0$에서 $(x_1 \pm \varepsilon, t_1 \mp \varepsilon/c)$는 $U_\pm$의 점이고 $x + ct$의 값은 $x_1 + ct_1$ 그대로이다. 따라서 $F_\pm$는 $x_1 + ct_1$에서 정의되고, 이 점들을 따라 $\partial_1\partial_1u - F_\pm''(x_1 + ct_1) = H_\pm''(k \pm 2\varepsilon)$이다. 왼쪽이 $\varepsilon \to 0$에서 수렴하므로 $H_\pm''(s)$는 $s$가 $k$의 그쪽에서 $k$로 갈 때 어떤 수 $\ell_\pm$로 수렴한다. 그래서 $(x_1, t_1)$에서
$$
\begin{aligned}
[\partial_1\partial_1u] &= F_+'' - F_-'' + \ell_+ - \ell_-, \\
[\partial_1\partial_tu] &= c\,(F_+'' - F_-'') \\
&\quad - c\,(\ell_+ - \ell_-)
\end{aligned}
$$
이다($F_\pm''$은 $x_1 + ct_1$에서의 값). $\partial_1G = 1$, $\partial_tG = -c$이므로 (1)에 의해 왼쪽은 각각 $\alpha$와 $-c\alpha$이다. 첫 식에 $c$를 곱해 둘째 식을 빼면 $2c\alpha = 2c(\ell_+ - \ell_-)$이다. $\ell_\pm$는 $\Sigma$의 점에 따르지 않으므로 $\alpha$는 상수이다. $G(x, t) = x + ct - k$인 경우는 $u(x, -t)$에 이것을 쓴다.

**(5).** $\theta(s) = \frac a2\max\{s, 0\}^2$은 연속미분가능하고 $\theta'(s) = a\max\{s, 0\}$이며, $\theta''$은 $s > 0$에서 $a$, $s < 0$에서 $0$이다. $u = \theta \circ G$이고 $\partial_iG = \omega_i$, $\partial_tG = -c$이므로 $u$는 연속미분가능하고, $G \ne 0$인 곳에서 $\partial_i\partial_ju = \theta''(G)\,\partial_iG\,\partial_jG$이다. 이 값은 양쪽에서 상수이므로 $\Sigma$까지 늘어나고 도약은 $a\,\partial_iG\,\partial_jG$이다. 따라서 $\alpha = a$이다. $G \ne 0$에서 $\partial_t\partial_tu = c^2\theta''(G) = c^2\lVert \omega \rVert^2\theta''(G) = c^2\operatorname{lap}u$이다.
:::

## 예시와 반례

:::example[처음 모양의 꺾인 곡률]
$n = 1$이고 $f(x) = x^2$($x \ge 0$), $f(x) = 0$($x < 0$), $g = 0$이라 합시다. $f$는 연속미분가능하지만 $f''$이 $0$에서 $2$만큼 뜁니다. $u(x, t) = \frac12(f(x + ct) + f(x - ct))$는 $t > 0$에서 두 직선 $x = ct$와 $x = -ct$를 따라서만 $\partial_1\partial_1u$가 뛰고, 도약은 두 직선에서 모두 $1$입니다. 처음의 도약 $2$가 반씩 나뉘어 속도 $c$로 양쪽으로 가고, (4)가 말하듯 시간이 지나도 줄지 않습니다.
:::

:::example[원뿔을 따라 퍼지는 앞머리]
$G(x, t) = ct - \lVert x \rVert$라 하고 $x \ne 0$인 곳을 봅시다. $\partial_tG = c$, $\lVert \operatorname{grad}G \rVert = 1$이므로 원뿔 $\lVert x \rVert = ct$는 특성곡면입니다. $n = 3$에서 $u(x, t) = \max\{ct - \lVert x \rVert, 0\}^2/\lVert x \rVert$는 $x \ne 0$, $t > 0$에서 이런 해이고, 도약은 $\alpha = 2/\lVert x \rVert = 2/(ct)$입니다. 1차원과 달리 앞머리가 넓어지면서 도약이 작아집니다.
:::

:::counterexample[느린 곡면에서는 뛸 수 없다]
$n = 1$, $c = 1$에서 직선 $x = \frac12t$를 따라 이계도함수가 뛰는 해를 만들어 보려고 $u = \max\{x - \frac12t, 0\}^2$을 넣으면, $x > \frac12t$에서 $\partial_t\partial_tu = \frac12$이고 $\partial_1\partial_1u = 2$여서 방정식이 깨집니다. $G = x - \frac12t$에서 $(\partial_tG)^2 - \lVert \operatorname{grad}G \rVert^2 = -\frac34 \ne 0$이므로, (2)에 의해 이 항목의 가정을 만족하는 어떤 해의 이계도함수도 이 직선을 건너며 뛰지 않습니다.
:::

## 확인 질문

:::check[직선 $t = t_1$을 건너며 이계도함수가 뛰는 해가 있습니까?]
없습니다. $G = t - t_1$이면 $\partial_tG = 1$, $\operatorname{grad}G = 0$이므로 (2)의 괄호는 $1$이고 $\alpha = 0$입니다. 어느 시각에 갑자기 모든 곳에서 이계도함수가 바뀌는 일은, 방정식의 $h$가 연속인 한 일어나지 않습니다. $h$가 그 시각에 뛰면 (2)의 가정이 깨지고 $\partial_t\partial_tu$도 뛸 수 있습니다.
:::

:::check[낮은 차수의 항 $b_j\,\partial_ju$, $qu$는 왜 (2)의 결론에 나타나지 않습니까?]
$u$와 일계도함수는 $\Sigma$에서 이어지고 계수도 연속이므로, 양쪽의 방정식을 뺄 때 이 항들이 지워지기 때문입니다. 그래서 어느 곡면을 따라 뛸 수 있는지는 이계도함수의 항만으로 정해집니다. 도약이 곡면을 따라가며 어떻게 커지거나 작아지는지에는 낮은 차수의 항이 영향을 줍니다.
:::
