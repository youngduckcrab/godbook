---
title: 브로킷의 필요조건
title_en: Brockett's Necessary Condition
aliases: [브로켓의 필요조건, 되먹임 안정화의 필요조건, Brockett's theorem, Brockett condition, Brockett's necessary condition for feedback stabilization]
kind: theorem
field: control-theory
msc: ["93D15", "93B52", "55M25"]
level: undergrad
summary: 상태로 정해지고 콤팩트 집합마다 립시츠인 되먹임으로 평형점을 점근 안정하게 만들 수 있으면, 제어계의 속도로 나올 수 있는 벡터들이 영벡터의 둘레를 채운다. 상태의 차원보다 제어의 수가 적고 표류항이 없는 제어계는 평형점에서 벡터장들이 일차독립일 때 이런 되먹임을 갖지 않는다.
requires: [equilibrium-and-stability, flow-of-an-autonomous-system, open-set-in-metric-space, continuous-map, unit-sphere-in-rn, sphere-is-not-a-retract-of-ball, homotopy-of-maps, homotopy-is-an-equivalence-relation, compact-space, heine-borel-in-rn, curves-and-mean-value-inequality, orthogonal-complement, linear-independence, linear-combination-and-span, continuously-differentiable-maps-are-locally-lipschitz]
proof: full
sources:
  - ref: kvalheim-koditschek-feedback-stabilization
    loc: "1절의 Theorem 과 식 (2), p.2; Remark 6, p.9; Theorem 1 의 증명, pp.9–10"
    checked: original
    note: "출처는 브로킷의 정리를 연속미분가능한 되먹임에 대하여 적고, 해가 하나뿐인 연속 벡터장이면 같은 결과가 나온다고 덧붙인다. 출처의 증명은 랴푸노프 함수의 존재와 푸앵카레–호프 정리를 쓴다. 이 항목의 증명은 흐름으로 만든 호모토피와 구면의 항등함수가 영호모토픽이 아니라는 것을 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\Omega$는 $0$을 품는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. $F : \Omega \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다고 하자. 곧 $F$는 연속이고 $\Omega$의 콤팩트 부분집합마다 립시츠이다. 평형점과 점근 안정은 그 항목의 것이다. $0$이 $x' = F(x)$의 점근 안정인 평형점이라 하자. 그러면 다음이 성립한다.

1. (속도가 둘레를 채운다) 모든 $r > 0$에 대하여 $\rho > 0$이 있어, $\lVert y \rVert < \rho$인 모든 $y \in \mathbb{R}^n$에 대하여 $\lVert x \rVert < r$이고 $F(x) = y$인 $x \in \Omega$가 있다.

다음 두 번호에서는 $m$이 자연수이고, 되먹임은 상태 $x$에서 제어의 값을 정하는 [[continuous-map|연속]]함수 $k$이다.

2. (제어계) $V \subseteq \mathbb{R}^m$이고 $f : \Omega \times V \to \mathbb{R}^n$, $k : \Omega \to V$이며 $k$가 연속이고 모든 $x \in \Omega$에서 $F(x) = f(x, k(x))$라 하자. 그러면 모든 $r > 0$에 대하여 $\rho > 0$이 있어, $\lVert y \rVert < \rho$인 모든 $y \in \mathbb{R}^n$이 $\lVert x \rVert < r$, $\lVert u - k(0) \rVert < r$인 어떤 $x \in \Omega$, $u \in V$에서의 값 $f(x, u)$이다.
3. (표류항이 없는 제어계) $m < n$이고 $g_1, \dots, g_m : \Omega \to \mathbb{R}^n$이 연속이며 $g_1(0), \dots, g_m(0)$이 [[linear-independence|일차독립]]이라 하자. 그러면 모든 $x \in \Omega$에서
   $$
   \begin{aligned}
   F(x) &= k_1(x)g_1(x) + \cdots \\
   &\quad + k_m(x)g_m(x)
   \end{aligned}
   $$
   인 연속함수 $k_1, \dots, k_m : \Omega \to \mathbb{R}$는 없다. 곧 이런 제어계 $x' = u_1g_1(x) + \cdots + u_mg_m(x)$에서 $0$을 점근 안정하게 만들고 닫힌 고리의 오른쪽이 위의 가정을 만족하게 하는 연속인 되먹임은 없다.
:::

:::english
Let $n$ be a natural number and $\Omega$ an open subset of $\mathbb{R}^n$ containing $0$. Let $F : \Omega \to \mathbb{R}^n$ satisfy the assumption of the item on equilibria and asymptotic stability. That is, $F$ is continuous and is Lipschitz on each compact subset of $\Omega$. Equilibria and asymptotic stability are as defined there. Suppose that $0$ is an asymptotically stable equilibrium of $x' = F(x)$. Then the following hold.

1. (The velocities fill a neighbourhood) For every $r > 0$ there is $\rho > 0$ such that for every $y \in \mathbb{R}^n$ with $\lVert y \rVert < \rho$ there is $x \in \Omega$ with $\lVert x \rVert < r$ and $F(x) = y$.

In the next two parts $m$ is a natural number, and a feedback is a continuous function $k$ that determines the value of the control from the state $x$.

2. (Control systems) Let $V \subseteq \mathbb{R}^m$, $f : \Omega \times V \to \mathbb{R}^n$ and $k : \Omega \to V$, with $k$ continuous and $F(x) = f(x, k(x))$ for all $x \in \Omega$. Then for every $r > 0$ there is $\rho > 0$ such that every $y \in \mathbb{R}^n$ with $\lVert y \rVert < \rho$ is the value $f(x, u)$ at some $x \in \Omega$, $u \in V$ with $\lVert x \rVert < r$ and $\lVert u - k(0) \rVert < r$.
3. (Driftless control systems) Let $m < n$, let $g_1, \dots, g_m : \Omega \to \mathbb{R}^n$ be continuous and let $g_1(0), \dots, g_m(0)$ be linearly independent. Then there are no continuous functions $k_1, \dots, k_m : \Omega \to \mathbb{R}$ with
   $$
   \begin{aligned}
   F(x) &= k_1(x)g_1(x) + \cdots \\
   &\quad + k_m(x)g_m(x)
   \end{aligned}
   $$
   for all $x \in \Omega$. In other words, for such a control system $x' = u_1g_1(x) + \cdots + u_mg_m(x)$ there is no continuous feedback that makes $0$ asymptotically stable and for which the right-hand side of the closed loop satisfies the assumption above.
:::

## 직관

점근 안정인 평형점의 둘레에 작은 구면을 그려 봅시다. 구면 위의 점은 모두 언젠가 안으로 들어와 가운데로 모입니다. 그래서 구면 위의 속도 벡터 $F(x)$들은, 하나하나가 꼭 안쪽을 가리키지는 않더라도 구면을 한 바퀴 도는 동안 전체로 보면 안쪽을 가리키는 벡터 $-x$들과 같은 방식으로 돕니다.

이제 $F$에서 작은 상수 벡터 $y$를 뺀다고 합시다. 구면 위에서 도는 방식은 바뀌지 않습니다. 만일 공 안의 어디에서도 $F(x) = y$가 아니라면, 구면을 점점 줄여 가면서 $F - y$의 방향을 보면 도는 일이 없어져야 합니다. 두 말이 서로 어긋나므로 $F(x) = y$인 점이 공 안에 있어야 합니다.

$n = 1$이면 더 쉽습니다. $0$이 점근 안정이면 $0$의 가까이에서 $x > 0$일 때 $F(x) < 0$이고 $x < 0$일 때 $F(x) > 0$이므로, 사잇값 정리에 의해 $F$는 $0$에 가까운 모든 값을 갖습니다. 이 항목은 이것을 모든 차원으로 옮긴 것입니다.

(3)은 뜻밖의 결론입니다. 두 점을 언제나 이을 수 있는 제어계라도, 상태만 보고 매끄럽게 제어를 정하는 방법으로는 한 점에 안정하게 세우지 못할 수 있습니다. 이 정리가 막는 것은 상태만으로 정해지는 연속인 되먹임 가운데 닫힌 고리의 오른쪽이 콤팩트 집합마다 립시츠인 것입니다. 시각에 따라 바뀌는 되먹임이나 불연속인 되먹임에 대해서는 말하지 않습니다.

## 증명

:::idea
흐름을 써서 작은 구면 위의 $F$를 $-x$의 양수배로 잇는 호모토피를 만든다. $F(x) = y$인 점이 없으면 구면의 항등함수가 영호모토픽이 되어 모순이다.
:::

:::hint
$\tfrac{1}{t}(\varphi_t(x) - x)$는 $t$가 $0$으로 갈 때 $F(x)$로 가고, $t$가 크면 $-\tfrac{1}{t}x$에 가깝다. $0$이 되지 않는 까닭은 무엇인가?
:::

:::hint
구면 위의 모든 점이 같은 시각 $T$에 반지름의 반 안쪽에 들게 하려면, 안정하다는 것과 구면의 콤팩트성을 함께 쓴다.
:::

:::hint
(3)에서는 $g_1(0), \dots, g_m(0)$에 모두 수직인 방향의 작은 벡터를 $y$로 잡는다.
:::

:::proof
$x \in \Omega$에서 출발한 최대 해의 시각 $t$에서의 값을 $\varphi_t(x)$로 쓴다. $\mathbb{S}^{n-1}$은 $\mathbb{R}^n$의 [[unit-sphere-in-rn|단위구면]]이고, $z \ne 0$에 대하여 $\rho_0(z) = \lVert z \rVert^{-1}z$라 한다. 그 항목의 (2)에 의해 $\rho_0$은 연속이다.

**1단계: 반지름과 시각.** $r > 0$이라 하자. $0$이 점근 안정이므로, $\lVert x \rVert < \eta$이면 $x \in \Omega$이고 $0 \le t$인 모든 $t$에서 $\varphi_t(x)$가 정의되며 $t$가 $\infty$로 갈 때 $0$으로 수렴하는 $\eta > 0$이 있다. $0 < a < \min\{r, \eta\}$인 $a$를 잡는다. $0$이 안정이므로, $\lVert z \rVert < \delta$이면 $0 \le t$인 모든 $t$에서 $\lVert \varphi_t(z) \rVert < \tfrac{a}{2}$인 $\delta > 0$이 있다. 자연수 $j$에 대하여
$$
O_j = \{v \in \mathbb{S}^{n-1} : \lVert \varphi_j(av) \rVert < \delta\}
$$
라 하자. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (4)의 (ii)에 의해 $O_j$는 $\mathbb{S}^{n-1}$에서 열려 있고, $\varphi_t(av)$가 $0$으로 수렴하므로 $O_j$들은 $\mathbb{S}^{n-1}$을 덮는다. $\mathbb{S}^{n-1}$은 [[compact-space|콤팩트]]이므로 유한 개로 덮인다. 그 번호 가운데 가장 큰 것을 $T$라 하자. $v \in O_j$이고 $j \le T$이면 $\varphi_T(av) = \varphi_{T-j}(\varphi_j(av))$이므로, 모든 $v \in \mathbb{S}^{n-1}$에서
$$
\lVert \varphi_T(av) \rVert < \frac{a}{2} \qquad (1)
$$
이다.

**2단계: 돌아오지 않는다.** $v \in \mathbb{S}^{n-1}$이고 $x = av$라 하자. $t > 0$이면 $\varphi_t(x) \ne x$이다. 만일 $\varphi_t(x) = x$이면 자율 연립 방정식의 흐름의 (2)에 의해 모든 자연수 $j$에서 $\varphi_{jt}(x) = x$이고 $\lVert x \rVert = a > 0$이므로 $\varphi_t(x)$가 $0$으로 수렴하지 않는다. 또 $F(x) \ne 0$이다. $F(x) = 0$이면 평형점과 점근 안정의 (3)에 의해 $x$에서 출발한 해가 상수이기 때문이다.

**3단계: $F$에서 $-v$로.** $(v, s) \in \mathbb{S}^{n-1} \times [0, 1]$에 대하여
$$
H_1(v, s) = \begin{cases} \dfrac{\varphi_{sT}(av) - av}{sT}, & s > 0 \\[2ex] F(av), & s = 0 \end{cases}
$$
이라 하자. 2단계에 의해 $H_1$의 값은 $0$이 아니다. $H_1$은 연속이다. $s > 0$인 점에서는 흐름의 연속에서 나온다. $(v_0, 0)$에서 보자. $\varepsilon > 0$이라 하자. $F$와 흐름이 연속이므로 $\delta_1 > 0$과 $\sigma > 0$이 있어, $\lVert v - v_0 \rVert < \delta_1$이고 $0 \le t < \sigma$이면
$$
\lVert F(\varphi_t(av)) - F(av_0) \rVert \le \varepsilon
$$
이다. 이런 $v$를 고정하면 곡선 $\varphi_t(av) - tF(av_0)$의 $t$에 대한 도함수의 노름이 $[0, \sigma)$에서 $\varepsilon$ 이하이므로, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (6)에 의해 $0 < t < \sigma$이면
$$
\begin{aligned}
&\lVert \varphi_t(av) - av - tF(av_0) \rVert \\
&\quad \le \varepsilon t
\end{aligned}
$$
이다. $t = sT$로 두고 $t$로 나누면 $0 < sT < \sigma$일 때 $\lVert H_1(v, s) - F(av_0) \rVert \le \varepsilon$이고, $s = 0$일 때도 그렇다. 따라서 $H_1$은 $(v_0, 0)$에서 연속이다.

또
$$
H_2(v, s) = \frac{(1 - s)\varphi_T(av) - av}{T}
$$
라 하자. 식 (1)에 의해 $\lVert (1 - s)\varphi_T(av) \rVert < \tfrac{a}{2} < \lVert av \rVert$이므로 $H_2$의 값은 $0$이 아니고, $H_2$는 연속이다. $H_1(v, 1) = H_2(v, 0)$이고 $\rho_0(H_2(v, 1)) = -v$이다. $\rho_0 \circ H_1$과 $\rho_0 \circ H_2$는 [[homotopy-of-maps|호모토피]]이고, [[homotopy-is-an-equivalence-relation|호모토픽하다는 것은 동치관계]]이므로(그 항목의 (3)), $v$에서의 값이 $\rho_0(F(av))$인 함수 $\mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$은 $v$에서의 값이 $-v$인 함수와 호모토픽이다.

**4단계: 모순.** $\lVert F(av) \rVert$는 $v \in \mathbb{S}^{n-1}$의 양수인 연속함수이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 양수인 최솟값 $\rho$를 갖는다. $\lVert y \rVert < \rho$라 하고, $\lVert x \rVert \le a$인 모든 $x$에서 $F(x) \ne y$라고 가정하자. $s \in [0, 1]$이면 $\lVert sy \rVert < \rho$이므로 $F(av) - sy \ne 0$이고, $\rho_0(F(av) - sy)$는 $\rho_0(F(av))$에서 $\rho_0(F(av) - y)$로의 호모토피이다. 한편 $\lVert z \rVert \le 1$인 $z$에서의 값이 $\rho_0(F(az) - y)$인 함수는 닫힌 공 $C(0, 1)$에서 $\mathbb{S}^{n-1}$로 가는 연속함수이므로, [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (2)에 의해 $\mathbb{S}^{n-1}$로 제한한 $\rho_0(F(av) - y)$는 영호모토픽이다. 3단계와 합치면 $v$에서의 값이 $-v$인 함수가 영호모토픽이다. 여기에 $v$를 $-v$로 보내는 함수를 뒤에 합성하면 연속사상의 호모토피의 (3)에 의해 $\mathbb{S}^{n-1}$의 항등함수가 영호모토픽이다. 이것은 구면은 공의 수축이 아니다의 (1)에 어긋난다.

따라서 $\lVert y \rVert < \rho$이면 $F(x) = y$이고 $\lVert x \rVert \le a < r$인 $x$가 있다. 이것이 (1)이다.

**(2)** $r > 0$이라 하자. $k$가 연속이므로 $0 < r' \le r$을, $\lVert x \rVert < r'$이고 $x \in \Omega$이면 $\lVert k(x) - k(0) \rVert < r$이도록 잡는다. $r'$에 (1)을 써서 얻은 $\rho$가 조건을 만족한다. $F(x) = y$이고 $\lVert x \rVert < r'$이면 $u = k(x)$로 두면 된다.

**(3)** 그런 $k_1, \dots, k_m$이 있다고 하자. $u \in \mathbb{R}^m$에 대하여 $G(x)u = u_1g_1(x) + \cdots + u_mg_m(x)$로 쓴다. $m < n$이므로 $g_1(0), \dots, g_m(0)$이 [[linear-combination-and-span|생성하는 부분공간]]의 차원은 $n$보다 작고, [[orthogonal-complement|직교 여공간]]의 (4)에 의해 모든 $i$에서 $\langle \nu, g_i(0) \rangle = 0$이고 $\lVert \nu \rVert = 1$인 $\nu \in \mathbb{R}^n$이 있다. $g_1(0), \dots, g_m(0)$이 일차독립이므로 $\lVert u \rVert = 1$인 $u$에서 $\lVert G(0)u \rVert$는 양수이고, ℝⁿ 의 하이네–보렐 정리의 (4)에 의해 양수인 최솟값 $c$를 갖는다. 따라서 모든 $u \in \mathbb{R}^m$에서 $\lVert G(0)u \rVert \ge c\lVert u \rVert$이다. $g_1, \dots, g_m$이 연속이므로 $\delta > 0$이 있어, $\lVert x \rVert < \delta$이면 $x \in \Omega$이고 모든 $u \in \mathbb{R}^m$에서
$$
\lVert G(x)u - G(0)u \rVert \le \frac{c}{4}\lVert u \rVert
$$
이다.

(1)을 $r = \delta$에 써서 얻은 $\rho$에 대하여 $0 < \varepsilon < \rho$를 잡고 $y = \varepsilon\nu$라 하자. $F(x) = \varepsilon\nu$이고 $\lVert x \rVert < \delta$인 $x$가 있다. $u = (k_1(x), \dots, k_m(x))$라 하면 $G(x)u = \varepsilon\nu$이고
$$
\begin{aligned}
\varepsilon &= \lVert G(x)u \rVert \\
&\ge \lVert G(0)u \rVert - \frac{c}{4}\lVert u \rVert \ge \frac{3c}{4}\lVert u \rVert
\end{aligned}
$$
이다. 한편 $\langle \nu, G(0)u \rangle = 0$이므로
$$
\begin{aligned}
\varepsilon &= \langle \nu, G(x)u \rangle \\
&= \langle \nu, G(x)u - G(0)u \rangle \\
&\le \frac{c}{4}\lVert u \rVert \le \frac{\varepsilon}{3}
\end{aligned}
$$
이다. $\varepsilon > 0$이므로 모순이다.
:::

## 예시와 반례

:::example[선형 제어계]
$A$가 $n \times n$ 행렬, $B$가 $n \times m$ 행렬이고 $f(x, u) = Ax + Bu$라 합시다. (2)에 의해, 연속이고 콤팩트 집합마다 립시츠인 되먹임으로 $0$을 점근 안정하게 만들 수 있으면 $Ax + Bu$ 꼴의 벡터들이 $0$의 둘레를 채웁니다. 이 벡터 전체는 부분공간이므로 $\mathbb{R}^n$ 전체여야 합니다. 예컨대 $A = 0$이고 $m < n$이면 그렇게 할 수 없습니다.
:::

:::example[콤팩트 집합마다 립시츠라는 조건을 확인하는 법]
$f$가 열린집합에서 연속미분가능하고 $k$가 콤팩트 집합마다 립시츠이면 $F(x) = f(x, k(x))$는 이 항목의 가정을 만족합니다. $K$가 콤팩트이면 $(x, k(x))$, $x \in K$ 전체도 콤팩트이고, 연속미분가능한 사상은 콤팩트 집합 위에서 립시츠이기 때문입니다. [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]의 (4)는 정의역과 값의 차원이 같은 경우인데, $f$의 값에 $0$을 $m$개 이어 붙이면 그 경우가 됩니다.
:::

:::counterexample[충분조건은 아니다]
$n = m = 1$이고 $f(x, u) = x$라 합시다. $f$의 값은 모든 실수이므로 (2)의 결론에 나온 조건은 성립합니다. 그러나 제어가 방정식에 들어가지 않고 $x' = x$의 $0$은 불안정하므로, 어떤 되먹임으로도 $0$을 안정하게 만들 수 없습니다.
:::

:::counterexample[일차독립이 아닐 때]
$n = 2$, $m = 1$이고 $g_1(x) = x$라 합시다. $g_1(0) = 0$이므로 (3)의 가정이 성립하지 않습니다. 상수인 되먹임 $k_1(x) = -1$을 쓰면 $x' = -x$이고 $0$은 점근 안정입니다. (3)에서 $0$에서의 일차독립을 뺄 수 없습니다.
:::

:::counterexample[안정이기만 할 때]
$n = 1$이고 $F(x) = 0$이면 $0$은 안정이지만 점근 안정이 아닙니다. $F$의 값은 $0$뿐이므로 (1)의 결론도 거짓입니다.
:::

## 확인 질문

:::check[m = n 이고 g₁(0), …, gₙ(0) 이 일차독립이면 0 을 점근 안정하게 만드는 되먹임이 있는가?]
$g_i$가 매끄러우면 $0$의 둘레에서는 있습니다. $0$의 둘레에서 $g_1(x), \dots, g_n(x)$를 열로 하는 행렬 $G(x)$가 가역이므로 $k(x) = -G(x)^{-1}x$로 두면 $x' = -x$가 됩니다. (3)에서 $m < n$을 뺄 수 없습니다.
:::

:::check[증명에서 시각 T 를 구면 위의 점마다 다르게 잡으면 왜 안 되는가?]
$T$가 $v$에 따라 연속으로 바뀐다는 보장이 없으면 $H_1$과 $H_2$가 연속이라고 할 수 없습니다. 콤팩트성과 안정성을 써서 모든 $v$에 통하는 $T$ 하나를 잡았기 때문에 두 식이 호모토피가 됩니다.
:::
