---
title: 매끄러운 영역에서의 어림과 콤팩트 포함
title_en: Approximation and Compact Embedding on Smooth Domains
aliases: [경계까지 매끄러운 함수로 하는 어림, 안으로 미는 흐름, 경계 층의 부등식, density of smooth functions up to the boundary, boundary layer estimate]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "35J20"]
level: grad
summary: 경계가 매끄러운 유계 열린집합에서 𝐇¹ 의 원소를 공간 전체에서 매끄러운 함수로 어림할 수 있다는 것을 영역을 안으로 미는 흐름으로 보인다. 경계 가까운 얇은 층에서 원소가 작다는 부등식을 증명하고, 그것으로 𝐇¹ 에서 𝐋² 로의 포함이 콤팩트라는 것과 푸앵카레–비르팅거 부등식을 얻는다.
requires: [bounded-domain-with-smooth-boundary, sobolev-space-h1, sobolev-space-h1-zero, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, weak-derivatives-of-classical-functions, product-and-change-of-variables-in-h1, change-of-variables-in-l2, local-approximation-in-h1, mollification-in-l2, flow-on-a-manifold, smooth-bump-functions, smooth-map-on-a-subset, divergence-theorem-on-smooth-domains, vector-fields-and-forms, compact-operator, rellich-theorem, neumann-problem-in-weak-form, heine-borel-in-rn, connected-space, integral-on-an-open-set, continuous-on-compact-is-uniformly-continuous]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dense Subsets 절, 선분 성질의 정의 (sobolev.tex:365–374), 정리 DDRRnDWkp (sobolev.tex:758–765); 렐리히 정리 sob_rell_th (sobolev.tex:3411–3420)"
    checked: original
    note: "출처의 첫 정리는 선분 성질을 갖는 열린집합과 모든 차수, 모든 자연수 지수에 대한 것이고, 둘째 정리는 확장 성질을 갖는 유계 열린집합에 대한 것이다. 이 항목은 경계가 매끄러운 유계 열린집합, 차수 1, 지수 2 만 다룬다. 출처는 경계를 조각으로 나누어 옮기지만 여기서는 정의함수의 그래디언트를 따르는 흐름 하나로 영역 전체를 민다. 콤팩트라는 것도 바깥으로 늘이는 작용소를 쓰지 않고 얇은 층의 부등식 (2)로 보였다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절의 (S2), p.4; (S6), p.5; Theorem 1.6, p.6"
    checked: original
    note: "유계 립시츠 영역에서 폐포까지 매끄러운 함수가 조밀하다는 것 (S6), 평균을 뺀 푸앵카레 부등식(Theorem 1.6), 그리고 콤팩트 포함 (S2)를 증명 없이 적는다. 차례로 (1), (4), (3)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $G$는 그 정의함수이다. $\Omega$가 연결이라고는 가정하지 않는다. $\mathbf{H}^1(\Omega)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $C_c^\infty(\mathbb{R}^n)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], 당김 $T^*$는 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 것이다.

1. (조밀성) $\{J_\Omega(\varphi|_\Omega) : \varphi \in C_c^\infty(\mathbb{R}^n)\}$은 $\mathbf{H}^1(\Omega)$에서 조밀하다.
2. (경계 층) $\Omega$와 $G$만으로 정해지는 실수 $C$가 있어, 모든 $\delta > 0$에서 $V_\delta = \{x \in \mathbb{R}^n : 0 < G(x) < \delta\}$로 두면 모든 $u \in \mathbf{H}^1(\Omega)$에서
   $$
   \lVert \operatorname{res}_{V_\delta}u \rVert^2 \le C\delta\,\lVert u \rVert_{\mathbf{H}^1}^2
   $$
   이다.
3. (콤팩트 포함) 포함사상 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$는 [[compact-operator|콤팩트 작용소]]이다.
4. (푸앵카레–비르팅거) $\Omega$가 [[connected-space|연결]]이면 $\Omega$만으로 정해지는 실수 $C_\Omega > 0$이 있어, 모든 $u \in \mathbf{H}^1(\Omega)$와 그 평균 $\overline{u}$([[neumann-problem-in-weak-form|약한 꼴의 노이만 문제]])에서
   $$
   \lVert u - \overline{u}\,J_\Omega1 \rVert \le C_\Omega\lVert \mathsf{D}u \rVert
   $$
   이다.
5. (안으로 미는 흐름) 실수 $t$마다 미분동형 $\psi_t : \mathbb{R}^n \to \mathbb{R}^n$을 다음이 성립하게 정할 수 있다.
   - (i) $(t, x)$를 $\psi_t(x)$로 보내는 사상은 [[smooth-map-on-a-subset|매끄럽고]], $\psi_0$은 항등함수이며 $\psi_s \circ \psi_t = \psi_{s+t}$이다. $t$에 따르지 않는 콤팩트 집합 $K$가 있어 $x \notin K$이면 $\psi_t(x) = x$이다. $D\psi_t$의 모든 성분은 유계이다.
   - (ii) $t > 0$이면 $\psi_t(\overline{\Omega}) \subseteq \Omega$이다.
   - (iii) $u \in \mathbf{H}^1(\mathbb{R}^n)$이면 $t \to 0$일 때 $\psi_t^*u$는 $\mathbf{H}^1(\mathbb{R}^n)$에서 $u$로 수렴한다.
:::

:::english
Let $\Omega \subset \mathbb{R}^n$ be a bounded open set with smooth boundary and let $G$ be a defining function; $\Omega$ need not be connected.

1. (Density) The elements given by restrictions to $\Omega$ of functions in $C_c^\infty(\mathbb{R}^n)$ are dense in $\mathbf{H}^1(\Omega)$.
2. (Boundary layer) There is $C$, depending only on $\Omega$ and $G$, such that for every $\delta > 0$ and $V_\delta = \{0 < G < \delta\}$ we have $\lVert \operatorname{res}_{V_\delta}u \rVert^2 \le C\delta\lVert u \rVert_{\mathbf{H}^1}^2$ for all $u \in \mathbf{H}^1(\Omega)$.
3. (Compactness) The inclusion $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$ is a compact operator.
4. (Poincaré–Wirtinger) If $\Omega$ is connected, there is $C_\Omega > 0$ depending only on $\Omega$ with $\lVert u - \overline{u}J_\Omega1 \rVert \le C_\Omega\lVert \mathsf{D}u \rVert$ for all $u \in \mathbf{H}^1(\Omega)$, where $\overline{u}$ is the mean of $u$.
5. (Inward flow) There are diffeomorphisms $\psi_t$ of $\mathbb{R}^n$, $t \in \mathbb{R}$, such that (i) the map sending $(t, x)$ to $\psi_t(x)$ is smooth, $\psi_0$ is the identity, $\psi_s \circ \psi_t = \psi_{s+t}$, $\psi_t$ is the identity outside a compact set independent of $t$, and the entries of $D\psi_t$ are bounded; (ii) $\psi_t(\overline{\Omega}) \subseteq \Omega$ for $t > 0$; (iii) $\psi_t^*u \to u$ in $\mathbf{H}^1(\mathbb{R}^n)$ as $t \to 0$ for every $u \in \mathbf{H}^1(\mathbb{R}^n)$.
:::

## 직관

영역 안쪽에서는 𝐇¹ 의 원소를 매끄럽게 하기가 쉽습니다. 점 $x$의 둘레에서 평균을 내면 됩니다. 경계 가까이에서는 평균을 낼 공이 영역 밖으로 나가므로 이 방법이 막힙니다.

막힌 곳을 푸는 길은 영역을 조금 밀어 넣는 것입니다. 정의함수 $G$는 안쪽으로 갈수록 커지므로 $\operatorname{grad} G$는 경계에서 안쪽을 가리킵니다. 이 방향으로 모든 점을 시간 $t$만큼 흘려보내면 닫힌 영역 전체가 열린 영역 안으로 들어갑니다. $u$ 대신 "점 $x$에서 흘러간 자리의 $u$의 값"을 읽으면, 이것은 경계를 넘어선 곳에서도 뜻이 있는 원소입니다. $t$가 작으면 $u$와 가깝고, 이제 경계에서도 평균을 낼 수 있습니다.

(2)는 에너지가 유한하면 얇은 층에 많이 몰릴 수 없다는 말입니다. 층의 두께가 $\delta$이면 층에서 잰 크기의 제곱도 $\delta$의 상수배 아래입니다. 그래서 층을 잘라 버려도 조금만 틀리고, 남은 안쪽 부분에는 경계에서 $0$인 원소의 렐리히 정리를 쓸 수 있습니다. 이것이 (3)입니다.

## 증명

:::idea
(5)의 흐름을 먼저 만듭니다. 벡터장은 $\operatorname{grad} G$를 잘라 낸 것입니다. (1)은 흐름으로 민 원소를 매끄럽게 하는 것이고, (2)는 경계에서 $0$이면서 층 안에서 $G$처럼 커지는 벡터장에 발산 정리를 쓰는 것입니다. (3)은 (2)로 경계 층을 버립니다.
:::

:::hint
$x$가 흐름을 따라 움직일 때 $G$의 값은 어떻게 변할까요? 시간으로 미분해 보세요.
:::

:::hint
(2)에서 $q(s)$가 $0 \le s \le \delta$에서 $s$이고 그 뒤로는 곧 상수가 되는 함수일 때, 벡터장 $q(G)\,u^2\operatorname{grad} G$의 발산을 계산해 보세요. $q$의 값은 $\delta$의 두 배 아래입니다.
:::

:::hint
(3)에서는 유한 개의 원소로 $\varepsilon$만큼 가까이 가는 일을 두 부분으로 나눕니다. 안쪽은 렐리히 정리가, 층은 (2)가 맡습니다.
:::

:::proof
**5의 증명.** *흐름.* $\overline{\Omega}$는 콤팩트이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 $\overline{\Omega}$에서 $1$이고 어떤 콤팩트 집합 $K$ 밖에서 $0$인 매끄러운 $\chi : \mathbb{R}^n \to [0, 1]$이 있다. $X = \chi\operatorname{grad} G$([[vector-fields-and-forms|그래디언트]])는 $\mathbb{R}^n$ 위의 매끄러운 벡터장이고 $K$ 밖에서 $0$이다. $X$의 최대 적분곡선을 $\theta_q : J_q \to \mathbb{R}^n$이라 하고 [[flow-on-a-manifold|접벡터장의 적분곡선과 흐름]]을 쓴다. $q \notin K$이면 $X(q) = 0$이므로 그 항목의 (3)에 의해 $J_q = \mathbb{R}$이고 $\theta_q$의 값은 모두 $q$이다. $q \in K$라 하자. 어떤 $s \in J_q$에서 $y = \theta_q(s) \notin K$이면 $\theta_y$의 값은 모두 $y$인데, 그 항목의 (4)에 의해 $\theta_y(-s) = \theta_q(0) = q$이므로 $y = q \in K$가 되어 모순이다. 따라서 $\theta_q$의 값은 모두 $K$에 들고, 그 항목의 (8)에 의해 $J_q = \mathbb{R}$이다.

$\psi_t(x) = \theta_x(t)$로 둔다. 그 항목의 (5)에 의해 $(t, x)$를 $\psi_t(x)$로 보내는 사상은 매끄럽고, (4)와 (6)에 의해 $\psi_s \circ \psi_t = \psi_{s+t}$이며 $\psi_t$는 매끄러운 미분동형이다. $x \notin K$이면 $\psi_t(x) = x$이다. $D\psi_t$의 성분은 콤팩트 집합 $K$에서 유계이고, 열린집합 $\mathbb{R}^n - K$에서는 단위행렬의 성분이다. (i)이 증명되었다.

(ii) $x \in \overline{\Omega}$이고 $g(t) = G(\psi_t(x))$라 하자.
$$
g'(t) = \chi(\psi_t(x))\,\lVert \operatorname{grad} G(\psi_t(x)) \rVert^2 \ge 0
$$
이므로 $g$는 감소하지 않는다. $x \in \Omega$이면 $g(0) > 0$이므로 모든 $t > 0$에서 $g(t) > 0$이다. $x \in \partial\Omega$이면 $g(0) = 0$이고 $g'(0) = \lVert \operatorname{grad} G(x) \rVert^2 > 0$이므로 작은 $t > 0$에서 $g(t) > 0$이고, $g$가 감소하지 않으므로 모든 $t > 0$에서 그렇다. $\Omega = \{G > 0\}$이므로 $\psi_t(x) \in \Omega$이다.

*민 원소의 수렴.* (1)과 (iii)에 함께 쓸 주장을 보인다. $(E, P)$가 $(\Omega, (0, 1])$이거나 $(\mathbb{R}^n, [-1, 1])$이라 하자. $t \in P$이면 $\psi_t(E) \subseteq E$이다. $w \in \mathbf{L}^2(E)$에 대하여 $S_tw \in \mathbf{L}^2(E)$를, $\psi_t$를 $E$에서 $\psi_t(E)$로 가는 미분동형으로 보고 $\operatorname{res}_{\psi_t(E)}w$를 당긴 것이라 하자. 그러면 $t \to 0$($t \in P$)일 때
$$
\begin{aligned}
&\lVert S_tw - w \rVert \to 0 \\
&\qquad (w \in \mathbf{L}^2(E)), \\
&\lVert S_tu - u \rVert_{\mathbf{H}^1} \to 0 \\
&\qquad (u \in \mathbf{H}^1(E))
\end{aligned} \qquad (*)
$$
이다. 실제로 $(t, x)$의 함수 $|\det D\psi_t(x)|$는 연속이고 값이 양수이며 $K$ 밖에서 $1$이므로, $|t| \le 1$에서 어떤 양수 $m$ 이상이다. 𝐋² 에서의 변수변환의 (2)의 (i)에 의해 $\lVert S_tw \rVert \le m^{-1/2}\lVert w \rVert$이다. $w = J_E\varphi$이고 $\varphi \in C_c(E)$이면 $\varphi$를 $0$으로 늘인 함수를 $\widetilde{\varphi}$라 할 때 $S_tw$는 $\widetilde{\varphi} \circ \psi_t$를 $E$로 제한한 함수가 준다. 함수 $\widetilde{\varphi} \circ \psi_t - \widetilde{\varphi}$는 $t$에 따르지 않는 콤팩트 집합 밖에서 $0$이고, $\widetilde{\varphi} \circ \psi_t$는 $[-1, 1]$과 콤팩트 집합의 곱에서 고르게 연속이므로([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]) $t \to 0$일 때 $0$으로 고르게 수렴한다. 그러므로 이런 $w$에서 첫째 수렴이 성립한다. 이런 $w$는 조밀하고 $S_t$의 노름은 $t$에 상관없이 유계이므로 모든 $w$에서 성립한다. $u \in \mathbf{H}^1(E)$이면 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (2)에 의해
$$
\mathsf{D}_i(S_tu) = \sum_{j=1}^{n}\mathsf{M}_{\partial_i\psi_{t,j}}S_t(\mathsf{D}_ju)
$$
이다. $\psi_{t,j}$는 $\psi_t$의 $j$번째 성분이고 $\mathsf{M}_g$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]이다. $i = j$이면 $c_{ij} = 1$, $i \ne j$이면 $c_{ij} = 0$이라 하자. $\partial_i\psi_{t,j}$는 $K$ 밖에서 $c_{ij}$와 같고 $K$ 위에서는 $t \to 0$일 때 $c_{ij}$로 고르게 수렴하므로, 오른쪽은 $\mathsf{D}_iu$로 수렴한다.

$E = \mathbb{R}^n$이면 $S_t = \psi_t^*$이므로 (iii)이 증명되었다.

**1의 증명.** $\varphi \in C_c^\infty(\mathbb{R}^n)$이면 $\varphi$와 $\partial_j\varphi$는 유계이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)에 의해 $J_\Omega(\varphi|_\Omega) \in \mathbf{H}^1(\Omega)$이다. $u \in \mathbf{H}^1(\Omega)$이고 $\varepsilon > 0$이라 하자. $(*)$에 의해 $\lVert S_tu - u \rVert_{\mathbf{H}^1} < \varepsilon$인 $t \in (0, 1]$이 있다. $\Omega_t = \{x : \psi_t(x) \in \Omega\}$로 두면 $\Omega_t$는 열린집합이고 (5)의 (ii)에 의해 $\overline{\Omega} \subseteq \Omega_t$이다. 미분동형 $\psi_t : \Omega_t \to \Omega$로 $u$를 당긴 것을 $v \in \mathbf{H}^1(\Omega_t)$라 하면 𝐋² 에서의 변수변환의 (2)의 (iv)에 의해 $\operatorname{res}_\Omega v = S_tu$이다.

$\overline{\Omega}$는 $\Omega_t$에 포함되는 콤팩트 집합이다. [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (2)의 (i)과 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (1)에 의해, $\overline{\Omega} \subseteq (\Omega_t)_{[\eta]}$이고 $J_\Omega(v^{[\eta]}|_\Omega)$와 $S_tu$의 $\mathbf{H}^1(\Omega)$에서의 거리가 $\varepsilon$보다 작은 $\eta > 0$이 있다. $v^{[\eta]}$은 열린집합 $O = (\Omega_t)_{[\eta]}$에서 매끄럽다. $\overline{\Omega}$에서 $1$이고 $O$에 포함되는 콤팩트 집합 밖에서 $0$인 매끄러운 함수를 $v^{[\eta]}$에 곱하고 $O$ 밖에서 $0$으로 늘인 함수를 $\varphi$라 하면, $\varphi \in C_c^\infty(\mathbb{R}^n)$이고 $\Omega$에서 $\varphi = v^{[\eta]}$이다. $\lVert J_\Omega(\varphi|_\Omega) - u \rVert_{\mathbf{H}^1} < 2\varepsilon$이다.

**2의 증명.** 연속함수 $\lVert \operatorname{grad} G \rVert^2 + G^2$의 값은 $\Omega$에서도 $\partial\Omega$에서도 양수이므로, 콤팩트 집합 $\overline{\Omega}$에서 어떤 양수 $\mu$ 이상이다. $4\delta_0^2 = \mu/2$인 양수 $\delta_0$을 잡으면, $x \in \overline{\Omega}$이고 $G(x) \le 2\delta_0$일 때 $\lVert \operatorname{grad} G(x) \rVert^2 \ge \mu/2$이다. $\overline{\Omega}$에서 $|\operatorname{lap} G| \le L$, $\lVert \operatorname{grad} G \rVert \le L$인 실수 $L$을 잡는다.

$\delta \ge \delta_0$이면 왼쪽은 $\lVert u \rVert^2 \le (\delta/\delta_0)\lVert u \rVert^2$ 이하이므로 $C \ge 1/\delta_0$이면 된다. $0 < \delta < \delta_0$이라 하자. 범프 함수 항목의 (3)의 이음 함수로 만든, $s \le 1$에서 $1$이고 $s \ge 2$에서 $0$인 매끄러운 $\rho : \mathbb{R} \to [0, 1]$을 쓰고
$$
q(s) = \int_0^s \rho(r/\delta)\,dr
$$
로 둔다. $q(0) = 0$이고 $q'(s) = \rho(s/\delta)$이며, $s \ge 0$이면 $0 \le q(s) \le 2\delta$이다. $u = J_\Omega(\varphi|_\Omega)$이고 $\varphi \in C_c^\infty(\mathbb{R}^n)$이라 하자. 벡터장 $Y = q(G)\varphi^2\operatorname{grad} G$는 매끄럽고 $\partial\Omega$에서 $0$이므로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)에 의해 $\int_\Omega \operatorname{div} Y = 0$이다. 곧
$$
\begin{aligned}
&\int_\Omega \rho(G/\delta)\,\varphi^2\,\lVert \operatorname{grad} G \rVert^2 \\
&\ = -\int_\Omega q(G)\bigl(\varphi^2\operatorname{lap} G \\
&\qquad\quad + 2\varphi\langle \operatorname{grad} \varphi, \operatorname{grad} G \rangle\bigr)
\end{aligned}
$$
이다. 왼쪽의 적분되는 함수는 $0$ 이상이고, $V_\delta$에서 $\frac{\mu}{2}\varphi^2$ 이상이다. 오른쪽은 $2\delta L\int_\Omega(\varphi^2 + 2|\varphi|\lVert \operatorname{grad} \varphi \rVert)$ 이하이고, $2|\varphi|\lVert \operatorname{grad} \varphi \rVert \le \varphi^2 + \lVert \operatorname{grad} \varphi \rVert^2$이므로
$$
\frac{\mu}{2}\lVert \operatorname{res}_{V_\delta}u \rVert^2 \le 4L\delta\,\lVert u \rVert_{\mathbf{H}^1}^2
$$
이다. 두 쪽은 $u \in \mathbf{H}^1(\Omega)$에 대하여 연속이고 이런 $u$는 (1)에 의해 조밀하므로 모든 $u$에서 성립한다. $C = \max(1/\delta_0,\ 8L/\mu)$로 두면 된다.

**3의 증명.** $\delta > 0$이라 하고 $\rho$를 (2)의 증명의 것, $\eta_\delta = 1 - \rho(G/\delta)$라 하자. $\eta_\delta$는 $G \le \delta$인 곳에서 $0$이고 $G \ge 2\delta$인 곳에서 $1$이며 값은 $[0, 1]$에 든다. $\{x \in \overline{\Omega} : G(x) \ge \delta\}$는 $\Omega$에 포함되는 콤팩트 집합이므로 $\eta_\delta|_\Omega \in C_c^\infty(\Omega)$이다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (3)의 (ii)와 곱과 변수변환의 (1)에 의해 $\mathsf{M}_{\eta_\delta}$는 $\mathbf{H}^1(\Omega)$에서 $\mathbf{H}^1_0(\Omega)$로의 유계 작용소이고, [[rellich-theorem|렐리히 정리]]의 (1)에 의해 $\mathbf{H}^1_0(\Omega)$에서 $\mathbf{L}^2(\Omega)$로의 포함사상은 콤팩트 작용소이다. 콤팩트 작용소의 (3)에 의해 $u$를 $\mathsf{M}_{\eta_\delta}u$로 보내는 $P_\delta : \mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$는 콤팩트 작용소이다.

$F = \{x \in \Omega : G(x) \le 2\delta\}$로 두면 $F \subseteq V_{3\delta}$이고 $\Omega - F$는 열린집합이며 거기서 $1 - \eta_\delta = 0$이다. $u \in \mathbf{L}^2(\Omega)$일 때 $w = u - \mathsf{M}_{\eta_\delta}u = \mathsf{M}_{1 - \eta_\delta}u$를 $\Omega - F$로 제한하면 $0$이므로 𝐋² 에서의 제한과 영 연장의 (6)에 의해 $w$는 $\operatorname{res}_{V_{3\delta}}w$를 $0$으로 늘인 것이고, $0 \le 1 - \eta_\delta \le 1$이므로 $\lVert w \rVert = \lVert \operatorname{res}_{V_{3\delta}}w \rVert \le \lVert \operatorname{res}_{V_{3\delta}}u \rVert$이다. (2)에 의해 $u \in \mathbf{H}^1(\Omega)$이면
$$
\lVert u - P_\delta u \rVert \le (3C\delta)^{1/2}\lVert u \rVert_{\mathbf{H}^1}
$$
이다. $\delta$는 임의이므로 콤팩트 작용소의 (5)에 의해 포함사상은 콤팩트 작용소이다.

**4의 증명.** (3)에 의해 $\Omega$는 약한 꼴의 노이만 문제의 (1)의 가정을 만족하고, 그 (1)이 이 번호의 주장이다.
:::

## 예시와 반례

:::example[공에서의 흐름]
$\Omega = B(0, R)$이고 $G(x) = R^2 - \lVert x \rVert^2$이라 합니다. $\operatorname{grad} G(x) = -2x$이므로 $\overline{\Omega}$의 점 $x$는 $\psi_t(x) = e^{-2t}x$를 따라 움직입니다. $t > 0$이면 닫힌 공이 반지름 $e^{-2t}R$인 닫힌 공으로 줄어듭니다. 민 원소는 $x$에서 $u(e^{-2t}x)$를 읽은 것이고, 이것은 반지름이 $e^{2t}R$인 더 큰 공에서 뜻이 있습니다. 공에서는 (1)의 증명이 조금 늘이고 평균을 내는 것과 같습니다.
:::

:::example[(2)의 지수는 더 좋아지지 않는다]
$\Omega = (0, 1)$, $G(x) = x(1 - x)$이고 $u = J_\Omega1$이라 합니다. $0 < \delta < \frac14$이면 $V_\delta$는 길이가 저마다 $\frac12(1 - \sqrt{1 - 4\delta})$인 두 구간이고, 이 길이는 $\delta$ 이상입니다. 그러므로 $\lVert \operatorname{res}_{V_\delta}u \rVert^2 \ge 2\delta$입니다. (2)의 오른쪽의 $\delta$를 $\delta^a$($a > 1$)로 바꾼 부등식은 어떤 $C$로도 성립하지 않습니다.
:::

:::counterexample[틈이 있는 원판에서는 (1)이 성립하지 않는다]
평면의 원판 $B = B(0, 1)$에서 선분 $\{(s, 0) : 0 \le s < 1\}$을 뺀 열린집합을 $\Omega$라 합니다. 이 집합의 경계는 매끄럽지 않습니다. 틈의 위쪽과 아래쪽에서 값이 다른 함수를 만듭니다. $\Omega$의 점을 $0 < r < 1$, $0 < \theta < 2\pi$로 $(r\cos\theta, r\sin\theta)$라 쓰고, $r \le \frac14$에서 $0$이고 $r \ge \frac12$에서 $1$인 매끄러운 $\sigma$로 $u(x) = \sigma(r)\theta$라 둡니다. $u$와 그 편도함수는 유계이므로 $J_\Omega u \in \mathbf{H}^1(\Omega)$입니다.

틈은 $B$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이므로 $\operatorname{res}_\Omega : \mathbf{H}^1(B) \to \mathbf{H}^1(\Omega)$는 노름을 지키고, 그 상은 닫힌 부분공간입니다. 공간 전체에서 매끄러운 함수를 제한한 것은 모두 이 상에 듭니다. 그러므로 $J_\Omega u$를 이런 함수로 어림할 수 있다면 $J_\Omega u = \operatorname{res}_\Omega w$인 $w \in \mathbf{H}^1(B)$가 있어야 합니다. 그러나 점 $(\frac34, 0)$ 둘레의 작은 원판에서 $w$는 가로 직선을 사이에 두고 $0$에 가까운 값에서 $2\pi$에 가까운 값으로 뜁니다. 매끄러운 부분을 빼면 반평면의 지시함수의 $2\pi$배가 남고, 이미 아는 함수의 약한 도함수의 (4)의 (ii)에 의해 이것에는 $x_2$ 방향의 약한 도함수가 없습니다.
:::

:::counterexample[연결이 아니면 (4)가 성립하지 않는다]
$\Omega$가 폐포가 만나지 않는 두 공의 합집합이고, $u$가 한 공에서 $1$, 다른 공에서 $0$인 함수가 주는 원소라 합니다. $\mathsf{D}u = 0$인데 $u$는 $\overline{u}\,J_\Omega1$과 다릅니다. (1), (2), (3), (5)는 이 $\Omega$에서도 성립합니다.
:::

## 확인 질문

:::check[(1)의 증명에서 영역을 안으로 밀지 않고 바깥으로 밀면 어떻게 되는가?]
$t < 0$이면 $\psi_t$는 $\overline{\Omega}$의 점을 바깥으로 보냅니다. $\psi_t(x)$가 $\Omega$의 점인 $x$만 모은 집합은 $\Omega$보다 작아지므로, 당긴 원소는 경계 가까이에서 뜻을 잃습니다. 반대로 $\mathbb{R}^n$ 전체에서 정의되고 $\Omega$ 밖에서 $0$인 원소를 이 방향으로 당기면, $0$이 아닌 부분이 $\Omega$ 안의 콤팩트 집합에 들어갑니다. 경계에서 $0$인 원소를 다룰 때는 이 방향을 씁니다.
:::

:::check[(3)에서 포함사상의 정의역을 𝐋²(Ω) 로 바꾸면 여전히 콤팩트인가?]
아닙니다. $\mathbf{L}^2(\Omega)$의 항등함수는 콤팩트 작용소가 아닙니다(렐리히 정리의 (4)의 (ii)). 증명에서 막히는 곳은 (2)입니다. 도함수를 재지 않으면, 층이 아무리 얇아도 노름이 $1$이면서 그 층 밖에서 $0$인 원소가 있습니다.
:::
