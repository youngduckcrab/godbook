---
title: 랭킨–위고니오 조건
title_en: Rankine–Hugoniot Condition
aliases: [랭킨-위고니오 조건, 충격파의 속도, 조각마다 매끄러운 약한 해, Rankine-Hugoniot condition, jump condition, shock speed]
kind: theorem
field: partial-differential-equations
msc: ["35L67", "35L65", "35D30"]
level: grad
summary: 몇 개의 곡선을 따라서만 뛰고 그 밖에서는 매끄러운 함수가 보존법칙의 약한 해인지 판정한다. 곡선 밖에서 방정식을 만족하고, 곡선의 점마다 곡선의 빠르기에 값의 도약을 곱한 것이 유량의 도약과 같으면 되고, 그때만 된다. 곡선이 만나거나 끝나는 점에서는 확인할 것이 없다.
requires: [conservation-law, integrable-functions-continuous-in-time, weak-solution-of-a-conservation-law, square-integrable-functions-on-an-open-set, integral-on-an-open-set, change-of-variables-on-open-sets, iterated-integrals-on-a-box, smooth-bump-functions, compact-space, continuous-on-compact-is-uniformly-continuous, continuously-differentiable-map, continuously-differentiable-rules, chain-rule-for-total-derivative, fundamental-theorem-of-calculus-first-form, open-set-in-metric-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Rankine-Hugoniot 절, shock_waves.tex:285–495 (식은 395–411); 존재와 유일성의 예, shock_waves.tex:548–607"
    checked: original
    note: "출처는 불연속인 곡선 하나의 양쪽에서 부분적분하여 식을 이끌어 낸다. (2)의 계산의 뼈대는 같다. 이 항목은 곡선이 여럿 만나거나 끝나는 점을 허락하고, 편도함수가 곡선 가까이에서 유계라는 것을 가정하지 않도록 곡선에서 조금 물러난 곳에서 적분한 뒤 극한을 취한다. '비탈이 가팔라져 계단이 되기'의 초깃값은 출처의 예(shock_waves.tex:413–495)와 같은 것이다. 예시 '부채는 도약이 없는 두 곡선을 갖는다'의 함수는 548–607행의 예의 u₁ 이다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.2 Weak solutions, 식 (2.11), (2.12) (p.4), Definition 2.3, Theorem 2.1 (p.5)"
    checked: original
    note: "직선 하나를 따라 두 상수 사이에서 뛰는 함수에서, 연립까지 넣어 같은 식을 적은 곳이다. Theorem 2.1 은 근사적인 도약이 있는 점에서 유계인 약한 해가 같은 식을 만족한다고 적는다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Traffic_flow.ipynb 칸 10–19"
    checked: original
    note: "예시 '막힌 길의 끝이 뒤로 움직인다'는 출처의 교통 정체의 예에서 왼쪽의 밀도를 1/4 로 둔 것이다. 출처는 오른쪽의 밀도가 1 일 때 충격파의 속도가 왼쪽의 밀도에 음의 부호를 붙인 것임을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$은 자연수, $O \subseteq \mathbb{R}^N$은 공집합이 아닌 집합, $F : O \to \mathbb{R}^N$은 [[conservation-law|보존법칙]] $\partial_2 u + \partial_1(F(u)) = 0$의 유량함수이다. $0 < T \le \infty$이고 $E_T$, $G_T$, $\mathfrak{B}_T$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. $u : E_T \to O$는 함수이고 $Z \subseteq E_T$는 $E_T$에서 닫힌집합이다.

**조각마다 매끄러운 함수.** 다음 세 조건이 성립하면 $u$가 **$Z$ 밖에서 조각마다 매끄럽다**고 한다.

- (가) 모든 $t_0 \in [0, T)$와 $R > 0$에서 $\{x \in [-R, R] : (x, t_0) \in Z\}$는 유한집합이다.
- (나) $u$와 $F(u)$는 $E_T$에서 유계이고, $E_T - Z$의 모든 점에서 연속이며, [[open-set-in-metric-space|열린집합]] $G_T - Z$에서 [[continuously-differentiable-map|연속미분가능]]하다.
- (다) $Z \cap G_T$의 점 가운데 아래에서 정하는 곡선점이 아닌 것을 **모서리점**이라 하면, $G_T$에 포함되는 모든 콤팩트 집합은 모서리점을 유한 개만 품는다.

**곡선점.** $p = (x_0, t_0) \in Z \cap G_T$가 **곡선점**인 것은 정확히, 양수 $r$, $s$와 연속미분가능한 함수 $\gamma : (t_0 - s, t_0 + s) \to \mathbb{R}$가 있어 $\gamma(t_0) = x_0$이고, 집합
$$
\begin{aligned}
B = \{&(x, t) : |t - t_0| < s, \\
&\ |x - \gamma(t)| < r\}
\end{aligned}
$$
가 $G_T$에 포함되고 $Z \cap B = \{(\gamma(t), t) : |t - t_0| < s\}$이며, $u$와 $F(u)$를 $B$의 왼쪽 $\{(x, t) \in B : x < \gamma(t)\}$로 제한한 것과 오른쪽 $\{(x, t) \in B : x > \gamma(t)\}$로 제한한 것이 모두 곡선 $x = \gamma(t)$의 점까지 연속으로 늘어날 때이다. 늘어난 함수의 $p$에서의 값을 왼쪽은 $u^-(p)$, $F(u)^-(p)$로, 오른쪽은 $u^+(p)$, $F(u)^+(p)$로 쓰고, $u^+(p) - u^-(p)$를 $u$의 $p$에서의 **도약**이라 한다. 이 값들과 $\gamma'(t_0)$은 $r$, $s$를 고르는 방법에 따르지 않는다. $\gamma'(t_0)$을 곡선의 $p$에서의 **빠르기**라 한다. $F$가 $O$에서 연속이고 $u^{\pm}(p) \in O$이면 $F(u)^{\pm}(p) = F(u^{\pm}(p))$이다. $Z$의 점에서의 $u$의 값에는 (나)의 유계 말고는 조건이 없고, 도약은 $0$이어도 된다.

$u$가 $Z$ 밖에서 조각마다 매끄럽다고 하자. 다음이 성립한다.

1. (부류와 $Z$의 꼴)
   - (i) $u$와 $F(u)$의 모든 성분은 $\mathfrak{B}_T$의 원소이다.
   - (ii) 유한집합 $P \subseteq E_T$와, 유한 개의 구간 $I_j = [a_j, b_j]$($0 \le a_j < b_j < T$) 또는 $I_j = [a_j, T)$($0 \le a_j < T$)와, $I_j$에서 연속이고 그 내부에서 연속미분가능한 함수 $\gamma_j : I_j \to \mathbb{R}$가 있어
     $$
     \begin{aligned}
     &Z' = P \cup \bigcup_j \Gamma_j, \\
     &\Gamma_j = \{(\gamma_j(t), t) : t \in I_j\}
     \end{aligned}
     $$
     이고, 모든 $T' < T$에서 시각이 $T'$ 이하이면서 서로 다른 두 곡선에 함께 드는 점이 유한 개라 하자. 그러면 $Z'$은 $E_T$에서 닫힌집합이고 (가)를 만족한다. 함수 $v : E_T \to O$가 $Z = Z'$으로 (나)를 만족하고, $P$의 점과 곡선의 끝점과 두 곡선에 함께 드는 점을 뺀 $Z' \cap G_T$의 모든 점에서 $v$와 $F(v)$가 양쪽에서 곡선까지 연속으로 늘어나면, $v$는 $Z'$ 밖에서 조각마다 매끄럽다.
2. (**랭킨–위고니오 조건**) $u$가 초깃값이 $u(\cdot, 0)$인 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) $G_T - Z$의 모든 점에서 $\partial_2 u + \partial_1(F(u)) = 0$이다.
   - (ii) 모든 곡선점 $p = (x_0, t_0)$에서, 그 점에서의 곡선의 빠르기 $\gamma'(t_0)$에 대하여
     $$
     \begin{aligned}
     &\gamma'(t_0)\,\bigl(u^+(p) - u^-(p)\bigr) \\
     &\quad = F(u)^+(p) - F(u)^-(p)
     \end{aligned}
     $$
     이다.
3. (연립과 스칼라) (2)의 (ii)는 $\mathbb{R}^N$의 등식, 곧 성분마다의 식 $N$개이다. $N = 1$이고 $u^+(p) \ne u^-(p)$이면
   $$
   \gamma'(t_0) = \frac{F(u)^+(p) - F(u)^-(p)}{u^+(p) - u^-(p)}
   $$
   이다. $F$가 연속이면 이것은 $F$의 그래프에서 두 점 $(u^{\pm}(p), F(u^{\pm}(p)))$를 잇는 현의 기울기이다. $F$가 연속이고 $u^+(p) = u^-(p) \in O$이면 (ii)는 $\gamma'(t_0)$이 무엇이든 성립한다.
4. (곡선 하나의 둘레에서의 식) $p$가 곡선점이고 $B$, $\gamma$가 위와 같다고 하자. 곡선 $x = \gamma(t)$의 점 $p_t = (\gamma(t), t)$는 모두 곡선점이다. $v, w : B \to \mathbb{R}$가 유계이고 $B - Z$에서 연속미분가능하며 거기서 $\partial_2 v + \partial_1 w = 0$이고, $v$와 $w$가 양쪽에서 곡선의 점까지 연속으로 늘어난다고 하자. 그 값을 $v^{\pm}$, $w^{\pm}$로 쓰고
   $$
   \begin{aligned}
   J(t) &= \gamma'(t)\bigl(v^+(p_t) - v^-(p_t)\bigr) \\
   &\quad - \bigl(w^+(p_t) - w^-(p_t)\bigr)
   \end{aligned}
   $$
   로 두면, 모든 $\varphi \in C_c^1(B)$에서
   $$
   \begin{aligned}
   &\int_B (v\,\partial_2\varphi + w\,\partial_1\varphi) \\
   &\quad = \int_{t_0 - s}^{t_0 + s} \varphi(\gamma(t), t)\,J(t)\,dt
   \end{aligned}
   $$
   이다.
5. (등식과 부등식) $v, w : E_T \to \mathbb{R}$가 유계이고 $E_T - Z$의 모든 점에서 연속이며 $G_T - Z$에서 연속미분가능하고 거기서 $\partial_2 v + \partial_1 w = 0$이라 하자. 또 모든 곡선점에서 $v$와 $w$가 양쪽에서 곡선까지 연속으로 늘어난다고 하고, 곡선점 $p = (x_0, t_0)$에서 $J(p) = \gamma'(t_0)(v^+(p) - v^-(p)) - (w^+(p) - w^-(p))$로 쓴다.
   - (i) 모든 $\varphi \in C_c^1(G_T)$에서 $\int_{G_T} (v\,\partial_2\varphi + w\,\partial_1\varphi) = 0$인 것은 정확히 모든 곡선점 $p$에서 $J(p) = 0$일 때이다.
   - (ii) $0 \le \varphi$인 모든 $\varphi \in C_c^1(G_T)$에서 $\int_{G_T} (v\,\partial_2\varphi + w\,\partial_1\varphi) \ge 0$인 것은 정확히 모든 곡선점 $p$에서 $J(p) \ge 0$일 때이다.
:::

:::english
Let $N$ be a natural number, $O \subseteq \mathbb{R}^N$ a nonempty set, and $F : O \to \mathbb{R}^N$ the flux function of the conservation law $\partial_2 u + \partial_1(F(u)) = 0$. Let $0 < T \le \infty$, and let $E_T$, $G_T$, $\mathfrak{B}_T$ be as in the entry on bounded functions continuous in time. Let $u : E_T \to O$ be a function and $Z \subseteq E_T$ a closed subset of $E_T$.

**Piecewise smooth functions.** We say that $u$ is **piecewise smooth off $Z$** if the following three conditions hold.

- (a) For all $t_0 \in [0, T)$ and $R > 0$ the set $\{x \in [-R, R] : (x, t_0) \in Z\}$ is finite.
- (b) $u$ and $F(u)$ are bounded on $E_T$, continuous at every point of $E_T - Z$, and continuously differentiable on the open set $G_T - Z$.
- (c) Call the points of $Z \cap G_T$ that are not curve points in the sense below **corner points**. Every compact set contained in $G_T$ contains only finitely many corner points.

**Curve points.** A point $p = (x_0, t_0) \in Z \cap G_T$ is a **curve point** exactly when there are positive numbers $r$, $s$ and a continuously differentiable function $\gamma : (t_0 - s, t_0 + s) \to \mathbb{R}$ such that $\gamma(t_0) = x_0$, the set
$$
\begin{aligned}
B = \{&(x, t) : |t - t_0| < s, \\
&\ |x - \gamma(t)| < r\}
\end{aligned}
$$
is contained in $G_T$, $Z \cap B = \{(\gamma(t), t) : |t - t_0| < s\}$, and the restrictions of $u$ and $F(u)$ to the left part $\{(x, t) \in B : x < \gamma(t)\}$ and to the right part $\{(x, t) \in B : x > \gamma(t)\}$ all extend continuously to the points of the curve $x = \gamma(t)$. The values at $p$ of the extended functions are written $u^-(p)$, $F(u)^-(p)$ on the left and $u^+(p)$, $F(u)^+(p)$ on the right, and $u^+(p) - u^-(p)$ is called the **jump** of $u$ at $p$. These values and $\gamma'(t_0)$ do not depend on the choice of $r$, $s$. We call $\gamma'(t_0)$ the **speed** of the curve at $p$. If $F$ is continuous on $O$ and $u^{\pm}(p) \in O$, then $F(u)^{\pm}(p) = F(u^{\pm}(p))$. The values of $u$ at points of $Z$ are subject to no condition except boundedness in (b), and the jump may be $0$.

Let $u$ be piecewise smooth off $Z$. The following hold.

1. (The class and the form of $Z$)
   - (i) All components of $u$ and $F(u)$ are elements of $\mathfrak{B}_T$.
   - (ii) Let $P \subseteq E_T$ be a finite set, and let there be finitely many intervals $I_j = [a_j, b_j]$ ($0 \le a_j < b_j < T$) or $I_j = [a_j, T)$ ($0 \le a_j < T$) and functions $\gamma_j : I_j \to \mathbb{R}$, continuous on $I_j$ and continuously differentiable on its interior, with
     $$
     \begin{aligned}
     &Z' = P \cup \bigcup_j \Gamma_j, \\
     &\Gamma_j = \{(\gamma_j(t), t) : t \in I_j\},
     \end{aligned}
     $$
     such that for every $T' < T$ only finitely many points with time at most $T'$ lie on two different curves. Then $Z'$ is closed in $E_T$ and satisfies (a). If a function $v : E_T \to O$ satisfies (b) with $Z = Z'$, and if $v$ and $F(v)$ extend continuously to the curve from both sides at all points of $Z' \cap G_T$ other than the points of $P$, the endpoints of the curves and the points lying on two curves, then $v$ is piecewise smooth off $Z'$.
2. (**Rankine–Hugoniot condition**) The function $u$ is a weak solution of the conservation law with initial value $u(\cdot, 0)$ exactly when both of the following hold.
   - (i) $\partial_2 u + \partial_1(F(u)) = 0$ at all points of $G_T - Z$.
   - (ii) At every curve point $p = (x_0, t_0)$, with $\gamma'(t_0)$ the speed of the curve there,
     $$
     \begin{aligned}
     &\gamma'(t_0)\,\bigl(u^+(p) - u^-(p)\bigr) \\
     &\quad = F(u)^+(p) - F(u)^-(p).
     \end{aligned}
     $$
3. (Systems and scalar laws) Condition (ii) in (2) is an equation in $\mathbb{R}^N$, that is, $N$ componentwise equations. If $N = 1$ and $u^+(p) \ne u^-(p)$, then
   $$
   \gamma'(t_0) = \frac{F(u)^+(p) - F(u)^-(p)}{u^+(p) - u^-(p)}.
   $$
   If $F$ is continuous, this is the slope of the chord joining the two points $(u^{\pm}(p), F(u^{\pm}(p)))$ of the graph of $F$. If $F$ is continuous and $u^+(p) = u^-(p) \in O$, then (ii) holds whatever $\gamma'(t_0)$ is.
4. (Formula near one curve) Let $p$ be a curve point with $B$, $\gamma$ as above. All points $p_t = (\gamma(t), t)$ of the curve $x = \gamma(t)$ are curve points. Let $v, w : B \to \mathbb{R}$ be bounded, continuously differentiable on $B - Z$ with $\partial_2 v + \partial_1 w = 0$ there, and suppose that $v$ and $w$ extend continuously to the points of the curve from both sides. Write the values as $v^{\pm}$, $w^{\pm}$ and put
   $$
   \begin{aligned}
   J(t) &= \gamma'(t)\bigl(v^+(p_t) - v^-(p_t)\bigr) \\
   &\quad - \bigl(w^+(p_t) - w^-(p_t)\bigr).
   \end{aligned}
   $$
   Then for all $\varphi \in C_c^1(B)$
   $$
   \begin{aligned}
   &\int_B (v\,\partial_2\varphi + w\,\partial_1\varphi) \\
   &\quad = \int_{t_0 - s}^{t_0 + s} \varphi(\gamma(t), t)\,J(t)\,dt.
   \end{aligned}
   $$
5. (Equality and inequality) Let $v, w : E_T \to \mathbb{R}$ be bounded, continuous at every point of $E_T - Z$, and continuously differentiable on $G_T - Z$ with $\partial_2 v + \partial_1 w = 0$ there. Suppose that at every curve point $v$ and $w$ extend continuously to the curve from both sides, and at a curve point $p = (x_0, t_0)$ write $J(p) = \gamma'(t_0)(v^+(p) - v^-(p)) - (w^+(p) - w^-(p))$.
   - (i) $\int_{G_T} (v\,\partial_2\varphi + w\,\partial_1\varphi) = 0$ for all $\varphi \in C_c^1(G_T)$ exactly when $J(p) = 0$ at all curve points $p$.
   - (ii) $\int_{G_T} (v\,\partial_2\varphi + w\,\partial_1\varphi) \ge 0$ for all $\varphi \in C_c^1(G_T)$ with $0 \le \varphi$ exactly when $J(p) \ge 0$ at all curve points $p$.
:::

## 직관

왼쪽의 값이 $u^-$, 오른쪽의 값이 $u^+$인 계단이 빠르기 $\lambda$로 오른쪽으로 움직인다고 합시다. 짧은 시간 $h$ 동안 너비 $\lambda h$인 자리의 값이 $u^+$에서 $u^-$로 바뀌므로, 계단을 품은 구간 안의 양은 $\lambda h(u^- - u^+)$만큼 늘어납니다. 같은 동안 왼쪽 끝으로 $F(u^-)h$가 들어오고 오른쪽 끝으로 $F(u^+)h$가 나갑니다. 들어온 것과 늘어난 것이 같아야 하므로 $\lambda(u^+ - u^-) = F(u^+) - F(u^-)$입니다. 말로 하면 빠르기에 값의 도약을 곱한 것이 유량의 도약입니다.

정리는 이 셈이 필요할 뿐 아니라 충분하다는 것을 말합니다. 곡선 밖에서 방정식이 성립하고 곡선의 점마다 이 식이 맞으면 모든 시험함수에서 적분식이 맞습니다. 충격파가 만나 하나로 합치는 점처럼 곡선이 끝나거나 갈라지는 점에서는 아무것도 확인하지 않아도 됩니다. 점 하나의 둘레는 넓이가 너무 작아서 적분식에 기여하지 못하기 때문입니다. 손으로 푸는 해가 약한 해인지는 거의 모두 이 정리로 확인합니다.

## 증명

:::idea
곡선을 펴서 직선으로 만드는 변수 $y = x - \gamma(t)$를 쓰고, 곡선에서 $\delta$만큼 물러난 두 영역에서 부분적분한다. 방정식이 성립하므로 안쪽의 적분은 없어지고 경계의 적분만 남는다. $\delta \to 0$으로 보내면 (4)의 식이 나온다. 일반의 시험함수는 모서리점의 둘레를 잘라낸 뒤 단위분할로 나누어 곡선 하나의 둘레로 옮긴다.
:::

:::hint
모서리점의 둘레 반지름 $2\rho$인 원판에서만 $0$이 아니고 그래디언트의 크기가 $C/\rho$ 이하인 함수를 시험함수에 곱하면, 유계함수와의 적분은 $\rho^2 \cdot C/\rho$의 상수배를 넘지 못한다.
:::

:::hint
$V(y, t) = v(y + \gamma(t), t)$, $\psi(y, t) = \varphi(y + \gamma(t), t)$로 두면 $v\,\partial_2\varphi + w\,\partial_1\varphi = V\,\partial_2\psi + (W - \gamma'V)\,\partial_1\psi$이다.
:::

:::proof
"이어짐 (1)"은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 번호, "약한 해 (1)"은 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 번호이다.

**곡선점의 값이 잘 정해지는 것.** $p$의 둘레에서 $Z$는 $\gamma$의 그래프이므로 $\gamma$는 $t_0$의 둘레에서 $Z$만으로 정해진다. 늘어난 값은 $p$로 다가가는 극한이므로 하나뿐이다. $|t_1 - t_0| < s$이면 $(\gamma(t_1), t_1)$의 둘레에 같은 $\gamma$와 더 작은 $r$, $s$를 쓸 수 있으므로 이 점도 곡선점이다.

**(1).** (i) $Z$가 (가)를 만족하고 $u$와 $F(u)$의 성분이 유계이며 $E_T - Z$에서 연속이므로 이어짐 (6)을 쓴다.

(ii) 각 곡선은 $E_T$에서 닫힌집합이다. $I_j$가 $[0, T)$에서 닫혀 있고, 곡선은 $E_T$의 점 가운데 $t \in I_j$이고 $x = \gamma_j(t)$인 것 전체이기 때문이다. 유한 개의 합집합인 $Z'$도 닫혀 있다. 수평선은 곡선마다 많아야 한 점에서 만나므로 (가)가 성립한다. $p \in Z' \cap G_T$가 빼라고 한 점이 아니면, $p$는 곡선 하나의 안쪽 점이고 $P$와 다른 곡선들의 합집합에 들지 않는다. 그 합집합은 $E_T$에서 닫혀 있으므로 $p$의 둘레에는 그 점이 없고, $r$과 $s$를 작게 잡으면 $Z' \cap B$는 이 곡선의 그래프이다. 그래서 $p$는 곡선점이다. 모서리점은 모두 빼라고 한 점이고, $G_T$의 콤팩트 집합에서 시각은 어떤 $T' < T$ 이하이므로 그런 점은 유한 개이다.

**(4).** $B' = \{(y, t) : |y| < r,\ |t - t_0| < s\}$라 하자. $(y, t)$를 $(y + \gamma(t), t)$로 보내는 사상 $B' \to B$는 연속미분가능한 전단사이고 야코비 행렬식이 $1$이다. $B'$에서
$$
\begin{aligned}
V(y, t) &= v(y + \gamma(t), t), \\
W(y, t) &= w(y + \gamma(t), t), \\
\psi(y, t) &= \varphi(y + \gamma(t), t), \\
Q(y, t) &= W(y, t) - \gamma'(t)V(y, t)
\end{aligned}
$$
로 둔다. $\psi \in C_c^1(B')$이고 $\partial_1\psi$, $\partial_2\psi$의 값은 대응하는 점에서 $\partial_1\varphi$, $\partial_2\varphi + \gamma'\,\partial_1\varphi$이다. 그래서 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)에 의해
$$
\begin{aligned}
&\int_B (v\,\partial_2\varphi + w\,\partial_1\varphi) \\
&\quad = \int_{B'} (V\,\partial_2\psi + Q\,\partial_1\psi)
\end{aligned}
$$
이다.

$r' < r$과 $s' < s$를, $|y| \ge r'$이거나 $|t - t_0| \ge s'$이면 $\psi = 0$이 되게 잡는다. $0 < \delta < r'$이라 하자. 닫힌 상자 $[\delta, r'] \times [t_0 - s', t_0 + s']$에서 $V$는 연속미분가능하고, $Q$와 $\partial_1 Q$는 연속이며, [[chain-rule-for-total-derivative|연쇄법칙]]과 가정에 의해
$$
\begin{aligned}
&\partial_2 V + \partial_1 Q \\
&\quad = (\partial_2 v + \gamma'\,\partial_1 v) + (\partial_1 w - \gamma'\,\partial_1 v) \\
&\quad = \partial_2 v + \partial_1 w = 0
\end{aligned}
$$
이다(오른쪽은 대응하는 점에서의 값). $V\,\partial_2\psi$는 $t$로 먼저, $Q\,\partial_1\psi$는 $y$로 먼저 부분적분한다([[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (2)와 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]). $t = t_0 \pm s'$과 $y = r'$에서 $\psi = 0$이므로, 이 상자 위의 적분은
$$
\begin{aligned}
&-\int\!\!\int (\partial_2 V + \partial_1 Q)\psi\,dy\,dt \\
&\qquad - \int_{t_0 - s'}^{t_0 + s'} Q(\delta, t)\psi(\delta, t)\,dt \\
&\quad = -\int_{t_0 - s'}^{t_0 + s'} Q(\delta, t)\psi(\delta, t)\,dt
\end{aligned}
$$
이다. 같은 방법으로 $[-r', -\delta]$ 쪽의 적분은 $\int Q(-\delta, t)\psi(-\delta, t)\,dt$이다.

$\delta \to 0$으로 보낸다. $|y| < \delta$인 부분의 적분은, 피적분함수가 유계이므로($V$, $Q$, $\partial_1\psi$, $\partial_2\psi$는 $|t - t_0| \le s'$에서 유계) $\delta$의 상수배 이하이다. $Q$는 오른쪽에서 $y = 0$까지 연속으로 늘어나므로 콤팩트 집합 $[0, r'] \times [t_0 - s', t_0 + s']$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이고, $Q(\delta, t)\psi(\delta, t)$는 $Q^+(t)\psi(0, t)$로 고르게 수렴한다. 여기서 $Q^{\pm}(t) = w^{\pm}(p_t) - \gamma'(t)v^{\pm}(p_t)$이다. 왼쪽도 같다. 따라서
$$
\begin{aligned}
&\int_B (v\,\partial_2\varphi + w\,\partial_1\varphi) \\
&= \int_{t_0 - s}^{t_0 + s} \bigl(Q^-(t) - Q^+(t)\bigr)\varphi(p_t)\,dt
\end{aligned}
$$
이고, $Q^- - Q^+ = \gamma'(v^+ - v^-) - (w^+ - w^-) = J$이다.

**(5)의 필요성.** $v$와 $w$는 이어짐 (6)에 의해 $\mathfrak{B}_T$의 원소이므로 적분이 정해진다. $|v|, |w| \le M$이라 하고, $\varphi \in C_c^1(G_T)$에 대하여
$$
\Lambda(\varphi) = \int_{G_T} (v\,\partial_2\varphi + w\,\partial_1\varphi)
$$
로 쓴다. $p = (x_0, t_0)$이 곡선점이고 $J(p) \ne 0$이라 하자. (4)의 $J$는 연속이므로 $t_0$의 둘레에서 부호가 $J(p)$와 같다. $p$를 중심으로 하고 $B$에 포함되며 시각이 이 둘레에 드는 작은 원판을 잡고, 그 원판 밖에서 $0$이며 $0$ 이상이고 $p$에서 $1$인 [[smooth-bump-functions|범프 함수]]를 $\varphi$로 둔다. (4)의 오른쪽은 부호가 일정한 연속함수의 적분이고 $t_0$에서 피적분함수가 $0$이 아니므로, $\Lambda(\varphi)$는 $J(p)$와 같은 부호를 갖고 $0$이 아니다. 따라서 (i)의 왼쪽 조건이 성립하면 모든 $J(p) = 0$이고, (ii)의 왼쪽 조건이 성립하면 모든 $J(p) \ge 0$이다.

**(5)의 충분성.** (i)에서는 모든 $J(p) = 0$, (ii)에서는 모든 $J(p) \ge 0$을 가정하고 $\varphi \in C_c^1(G_T)$라 하자. (ii)에서는 $0 \le \varphi$라 한다. $\varphi$가 콤팩트 집합 $K \subseteq G_T$ 밖에서 $0$이라 하고, $K$에 드는 모서리점을 $p_1, \dots, p_k$라 하자.

*모서리점을 잘라내기.* $\beta : \mathbb{R}^2 \to [0, 1]$을 $C(0, 1)$에서 $1$이고 $B(0, 2)$ 밖에서 $0$인 범프 함수라 하고, $C$를 $|\partial_1\beta|$, $|\partial_2\beta|$의 상계라 하자. $\rho > 0$을 중심이 $p_j$이고 반지름이 $2\rho$인 원판들이 서로 만나지 않고 $G_T$에 포함되도록 작게 잡고, $\beta_\rho(q) = \beta((q - p_1)/\rho) + \dots + \beta((q - p_k)/\rho)$라 하자($k = 0$이면 $0$). $\beta_\rho\varphi$는 이 원판들 밖에서 $0$이고 편도함수의 크기는 $\sup|\partial_j\varphi| + (C/\rho)\sup|\varphi|$ 이하이다. 원판마다 한 변의 길이가 $4\rho$인 정사각형에 들므로
$$
\begin{aligned}
&|\Lambda(\beta_\rho\varphi)| \\
&\quad \le 16k\rho^2 M\Bigl(\sup|\partial_1\varphi| + \sup|\partial_2\varphi| \\
&\qquad\quad + \frac{2C}{\rho}\sup|\varphi|\Bigr)
\end{aligned}
$$
이고, $\rho \to 0$일 때 오른쪽은 $0$으로 간다. $\Lambda(\varphi) = \Lambda(\beta_\rho\varphi) + \Lambda((1 - \beta_\rho)\varphi)$이므로, 모든 작은 $\rho$에서 $\Lambda((1 - \beta_\rho)\varphi)$가 (i)에서는 $0$, (ii)에서는 $0$ 이상임을 보이면 된다.

*나머지를 나누기.* $\varphi_0 = (1 - \beta_\rho)\varphi$라 하자. 원판들이 서로 만나지 않으므로 $0 \le \beta_\rho \le 1$이고, $0 \le \varphi$이면 $0 \le \varphi_0$이다. $\varphi_0$은 $K$에서 중심이 $p_j$이고 반지름이 $\rho$인 열린 원판들을 뺀 콤팩트 집합 $K_0$ 밖에서 $0$이고, $K_0$에는 모서리점이 없다. 그래서 $K_0$의 점은 열린집합 $G_T - Z$에 들거나 곡선점이다. 곡선점의 정의에 나오는 꼴의 열린집합 $B$ 전체와 $G_T - Z$는 $K_0$을 덮으므로, 그 가운데 유한 개 $U_1, \dots, U_q$가 $K_0$을 덮는다. 이것에 딸린 $K_0$의 매끄러운 단위분할 $\chi_1, \dots, \chi_q$를 잡으면 $\varphi_0 = \chi_1\varphi_0 + \dots + \chi_q\varphi_0$이고 $\chi_l\varphi_0 \in C_c^1(U_l)$이다. $U_l = G_T - Z$이면 약한 해 (2)의 (i)에 의해 $\Lambda(\chi_l\varphi_0) = 0$이다. $U_l$이 곡선점의 $B$이면 (4)를 쓴다. 곡선의 모든 점이 곡선점이므로 (i)에서는 $J = 0$이고 $\Lambda(\chi_l\varphi_0) = 0$이다. (ii)에서는 $J \ge 0$이고 $\chi_l\varphi_0 \ge 0$이므로 $\Lambda(\chi_l\varphi_0) \ge 0$이다. 더하면 $\Lambda(\varphi_0)$에 대한 결론이 나온다.

**(2).** $u$가 약한 해이면 약한 해 (2)의 (ii)에 의해 (i)이 성립한다. 거꾸로 (1)의 (i)에 의해, (라)만 성립하면 $u$는 약한 해이다. (i)이 성립할 때 성분마다 $v = u_i$, $w = F_i(u)$로 (5)의 (i)을 쓰면, (라)는 모든 곡선점에서 (2)의 (ii)가 성립하는 것과 같은 말이다.

**(3).** 앞의 두 문장은 (2)의 (ii)를 적은 것이다. $F$가 연속이고 $u^+(p) = u^-(p) \in O$이면 $F(u)^+(p) = F(u^+(p)) = F(u^-(p)) = F(u)^-(p)$이므로 (ii)의 양쪽이 $0$이다.
:::

## 예시와 반례

:::example[막힌 길의 끝이 뒤로 움직인다]
교통 흐름 $F(\rho) = \rho(1 - \rho)$에서 왼쪽의 밀도가 $\frac{1}{4}$이고 오른쪽은 꽉 막혀 $1$이라 합시다. $F(\frac{1}{4}) = \frac{3}{16}$, $F(1) = 0$이므로 현의 기울기는
$$
\frac{0 - \frac{3}{16}}{1 - \frac{1}{4}} = -\frac{1}{4}
$$
입니다. $x < -t/4$이면 $\frac{1}{4}$, $x \ge -t/4$이면 $1$인 함수는 약한 해입니다. 자동차는 빠르기 $\frac{3}{4}$으로 앞으로 오는데 줄의 끝은 뒤로 물러납니다.
:::

:::example[비탈이 가팔라져 계단이 되기]
버거스 방정식 $F(s) = \frac{1}{2}s^2$에서 초깃값이 $x \le 0$일 때 $1$, $0 < x < 1$일 때 $1 - x$, $x \ge 1$일 때 $0$이라 합시다. $t < 1$에서는
$$
u(x, t) = \begin{cases} 1 & (x \le t) \\ \dfrac{1 - x}{1 - t} & (t < x < 1) \\ 0 & (x \ge 1) \end{cases}
$$
로 두고, $t \ge 1$에서는 $x < \frac{t + 1}{2}$이면 $1$, 아니면 $0$으로 둡니다. $Z$는 $0 \le t \le 1$에서의 두 선분 $x = t$, $x = 1$과 반직선 $x = \frac{t + 1}{2}$($t \ge 1$)의 합집합이고, 모서리점은 $(1, 1)$ 하나입니다. 두 선분에서는 도약이 $0$이고 반직선의 빠르기는 $\frac{1}{2}$로 현의 기울기와 같습니다. 가운데 영역에서 $\partial_2 u + u\,\partial_1 u = \frac{1 - x}{(1 - t)^2} - \frac{1 - x}{(1 - t)^2} = 0$입니다. 따라서 $u$는 약한 해입니다. $\partial_1 u = -\frac{1}{1 - t}$은 $(1, 1)$ 가까이에서 유계가 아니지만 정리를 쓰는 데에 지장이 없습니다.
:::

:::example[부채는 도약이 없는 두 곡선을 갖는다]
버거스 방정식에서 $x \le 0$이면 $0$, $0 < x < t$이면 $x/t$, $x \ge t$이면 $1$인 함수($t = 0$에서는 $x \le 0$이면 $0$, $x > 0$이면 $1$)를 봅시다. $Z$는 반직선 $x = 0$과 $x = t$입니다. 두 반직선 위에서 함수는 연속이지만 편도함수가 뛰므로 $Z$에 넣어야 합니다. 도약이 $0$이므로 (ii)는 저절로 성립하고, 가운데에서 $-x/t^2 + (x/t)(1/t) = 0$이므로 약한 해입니다.
:::

:::counterexample[유량함수를 바꾸면 같은 계단이 약한 해가 아니다]
$x < t/2$이면 $1$, $x \ge t/2$이면 $0$인 함수는 $F(s) = \frac{1}{2}s^2$의 약한 해입니다. 같은 함수를 $F(s) = \frac{1}{3}s^3$에서 보면 현의 기울기가 $\frac{1}{3}$이므로 (ii)가 깨집니다. 곡선 밖에서는 상수이므로 두 경우 모두 (i)은 성립합니다. 뛰는 곡선의 빠르기는 (i)이 아니라 (ii)가 정합니다.
:::

## 확인 질문

:::check[얕은 물 방정식에서 $(h^-, m^-)$와 $(h^+, m^+)$ 사이의 도약이 빠르기 $\lambda$로 움직이면 (ii)는 어떤 식인가?]
두 식 $\lambda(h^+ - h^-) = m^+ - m^-$와 $\lambda(m^+ - m^-) = \frac{(m^+)^2}{h^+} + \frac{g(h^+)^2}{2} - \frac{(m^-)^2}{h^-} - \frac{g(h^-)^2}{2}$입니다. 스칼라와 달리 두 상태를 아무렇게나 주면 두 식을 함께 만족하는 $\lambda$가 없을 수 있습니다.
:::

:::check[$Z$의 점에서 $u$의 값을 다른 유계인 값으로 바꾸면 약한 해라는 것이 달라지는가?]
달라지지 않습니다. (2)의 두 조건에는 $Z$의 점에서의 값이 나오지 않습니다. 다만 $Z$가 시각 $0$의 점을 품으면 그 점에서의 초깃값은 바뀌고, 새 초깃값은 앞의 것과 거의 같습니다.
:::
