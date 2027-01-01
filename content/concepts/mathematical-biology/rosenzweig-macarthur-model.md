---
title: 로젠즈바이그–맥아더 모형
title_en: The Rosenzweig–MacArthur Model
aliases: [로젠츠바이크-맥아더 모형, 먹는 양이 포화하는 포식 모형, 홀링 II형 포식 모형, Rosenzweig-MacArthur predator-prey model, predator-prey model with Holling type II response]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34D05", "34D20"]
level: undergrad
proof: full
summary: "먹이는 혼자 있을 때 로지스틱 방정식을 따르고 포식자 하나가 먹는 양에는 한계가 있는 두 종의 방정식을 정의한다. 해가 유계임을 보이고 평형점과 그 안정성을 구한다. 먹이가 환경 수용력만큼 있어도 포식자가 늘지 못하면, 먹이가 있는 모든 해는 먹이만 남는 평형점으로 수렴한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, derivative-and-monotonicity, chain-rule, limit-at-infinity, exponential-function, continuity-of-maps-into-rn, open-set-in-metric-space, partial-derivative, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, heine-borel-in-rn, equilibrium-and-stability, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, linearization-at-an-equilibrium, asymptotic-stability-by-linearization, instability-by-linearization, stability-of-planar-linear-systems, logistic-growth-equation, lotka-volterra-system, population-equation-in-product-form, competitive-planar-system-converges]
sources:
  - ref: dalziel-et-al-predator-prey
    loc: "1절 식 (1)–(3) (p.2), 2절 Lemma 1 (pp.4–5), Theorem 1 (pp.6–7), Theorem 2 의 증명 (p.7), 4절 (pp.17–19)"
    checked: original
    note: "식 (1), (2)에 (3)을 넣은 것이 이 모형이고, 이 항목의 (5)가 그 꼴을 여기의 꼴로 바꾼다. Lemma 1, Theorem 1, Theorem 2 는 포식자의 탐색률이 먹이의 수에 따라 바뀌는 모형 (6)에 대한 것이다. Lemma 1 은 삼각형이 앞쪽 불변임을 보여 해를 가두고, 이 항목은 m u + v 의 미분부등식으로 가둔다. Theorem 1 은 이 항목의 (4)에 해당하는 결론을 적고 증명을 생략하며, 먹이가 없는 해가 (0, 0) 으로 간다는 것도 적는다. 반례 '먹이가 없는 해' 가 그 경우이다. 두 종이 함께 있는 평형점의 조건과 좌표는 4절에 있다. (4)의 증명은 이 사이트가 썼다. 예시 '환경 수용력만 바꾸어 보기'는 19쪽에서 환경 수용력만 키워 평형점의 안정을 잃게 하는 논의와 같은 발상이다. 예시 '먹이가 많아도 소용없는 포식자' 는 출처의 기호로 m ≥ 1/h 인 경우, 곧 포식자의 성장률이 0 이 되는 먹이의 수가 없는 경우이다(p.6, p.18)."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 확인 질문과 직관의 빠진 가정을 고치고 평형점·유계 계산을 기호로 맞추었다. 지휘자가 대각합, 랴푸노프 함수의 도함수와 두 종의 판정을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\kappa$, $m$, $d$는 양수이고 $U = \{x \in \mathbb{R}^2 : -1 < x_1\}$이라 하자. $x \in U$에 대하여
$$
\begin{aligned}
f_1(x) &= x_1\Bigl(1 - \frac{x_1}{\kappa} - \frac{x_2}{1 + x_1}\Bigr), \\
f_2(x) &= x_2\Bigl(\frac{mx_1}{1 + x_1} - d\Bigr)
\end{aligned}
$$
이고 $f(x) = (f_1(x), f_2(x))$라 하자. $x' = f(x)$를 **로젠즈바이그–맥아더 모형**(Rosenzweig–MacArthur model)이라 한다. $x_1$은 먹이의 수, $x_2$는 포식자의 수로 읽는다. $x_2 = 0$이면 첫 식은 환경 수용력이 $\kappa$인 [[logistic-growth-equation|로지스틱 방정식]]이다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고(아래 증명), 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 점근 안정, 불안정은 그 항목의 것이다. $\varphi_x = (u, v)$로 쓴다. 아래에서 "$p$로 수렴한다"는 "$t$가 $\infty$로 갈 때 $p$로 수렴한다"를 줄인 것이다. 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이고, $D = \{x : 0 < x_1,\ 0 < x_2\}$는 [[lotka-volterra-system|로트카–볼테라 방정식]], $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$는 [[competitive-planar-system-converges|경쟁하는 두 종의 해의 수렴]]의 것이다.

$d < m$이면
$$
\begin{aligned}
\lambda &= \frac{d}{m - d}, \\
x^* &= \Bigl(\lambda,\ (1 + \lambda)\Bigl(1 - \frac{\lambda}{\kappa}\Bigr)\Bigr)
\end{aligned}
$$
라 하고, 언제나 $\sigma = (\kappa - 1)/2$라 하자. $d(1 + \kappa) < m\kappa$인 것은 정확히 $d < m$이고 $\lambda < \kappa$일 때이다. 다음이 성립한다.

1. (불변과 유계) $D$, $Q$와 두 집합 $\{x \in U : x_1 = 0\}$, $\{x \in U : x_2 = 0\}$은 불변이다. $x \in Q$라 하자.
   - (i) $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, $c = \kappa m(1 + d)^2/4$라 하면 그 모든 $t$에서
     $$
     \begin{aligned}
     &u(t) \le \kappa \\
     &\ + \max\{x_1 - \kappa, 0\} \\
     &\quad \cdot \exp(-t), \\
     &mu(t) + v(t) \le \frac{c}{d} \\
     &\ + \Bigl(mx_1 + x_2 - \frac{c}{d}\Bigr) \\
     &\quad \cdot \exp(-dt)
     \end{aligned}
     $$
     이다.
   - (ii) $x_1 = 0$이면 $I_x = \mathbb{R}$이고 $\varphi_x(t) = (0, x_2\exp(-dt))$이다.
   - (iii) $0 < x_1$이고 $v(t)$가 $t$가 $\infty$로 갈 때 $0$으로 수렴하면, $\varphi_x(t)$는 $(\kappa, 0)$으로 수렴한다. 특히 $0 < x_1$이고 $x_2 = 0$이면 그렇다.
2. (평형점) $Q$의 평형점은 $(0, 0)$, $(\kappa, 0)$과, $d(1 + \kappa) < m\kappa$일 때의 $x^*$뿐이다. 이때 $x^* \in D$이다. $(0, 0)$은 불안정이다. $(\kappa, 0)$은 $d(1 + \kappa) < m\kappa$이면 불안정이고, $m\kappa < d(1 + \kappa)$이면 점근 안정이다.
3. (함께 있는 평형점) $d(1 + \kappa) < m\kappa$라 하자. 행렬 $[Df(x^*)]$의 행렬식은 양수이고 대각합은
   $$
   \frac{2\lambda(\sigma - \lambda)}{\kappa(1 + \lambda)}
   $$
   이다. $\sigma < \lambda$이면 $x^*$는 점근 안정이다. $\lambda < \sigma$이면 $x^*$는 불안정이고, 시각을 뒤집은 방정식 $x' = -f(x)$의 점근 안정인 평형점이다.
4. (포식자가 사라진다) $m\kappa \le d(1 + \kappa)$이면, $0 < x_1$인 모든 $x \in Q$에서 $\varphi_x(t)$는 $(\kappa, 0)$으로 수렴한다.
5. (일반 꼴) $r$, $K$, $a$, $b$, $e$, $\delta$가 양수이고, 구간 $I'$ 위의 미분가능한 실함수 $N$, $P$가 모든 $t \in I'$에서 $0 \le N(t)$라 하자. $J = \{rt : t \in I'\}$이라 하고 $\tau \in J$에서의 값이
   $$
   z(\tau) = \Bigl(bN(\tau/r),\ \frac{a}{r}P(\tau/r)\Bigr)
   $$
   인 곡선 $z : J \to \mathbb{R}^2$을 생각하자. $I'$ 위에서
   $$
   \begin{aligned}
   N' &= rN\Bigl(1 - \frac{N}{K}\Bigr) - \frac{aN}{1 + bN}P, \\
   P' &= P\Bigl(\frac{eaN}{1 + bN} - \delta\Bigr)
   \end{aligned}
   $$
   인 것은 정확히 $z$가 $J$ 위에서 $\kappa = bK$, $m = ea/(br)$, $d = \delta/r$인 $x' = f(x)$의 해일 때이다.
:::

:::english
Let $\kappa$, $m$, $d$ be positive and let $U = \{x \in \mathbb{R}^2 : -1 < x_1\}$. For $x \in U$ let
$$
\begin{aligned}
f_1(x) &= x_1\Bigl(1 - \frac{x_1}{\kappa} - \frac{x_2}{1 + x_1}\Bigr), \\
f_2(x) &= x_2\Bigl(\frac{mx_1}{1 + x_1} - d\Bigr)
\end{aligned}
$$
and $f(x) = (f_1(x), f_2(x))$. The system $x' = f(x)$ is called the **Rosenzweig–MacArthur model**. We read $x_1$ as the number of prey and $x_2$ as the number of predators. If $x_2 = 0$, the first equation is the logistic equation with carrying capacity $\kappa$. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, asymptotic stability and instability are those of that entry. We write $\varphi_x = (u, v)$. Below, "converges to $p$" is short for "converges to $p$ as $t$ tends to $\infty$". Invariance is that of the entry on invariant sets of an autonomous system, $D = \{x : 0 < x_1,\ 0 < x_2\}$ is that of the entry on the Lotka–Volterra system, and $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$ is that of the entry on the convergence of two competing species.

If $d < m$, put
$$
\begin{aligned}
\lambda &= \frac{d}{m - d}, \\
x^* &= \Bigl(\lambda,\ (1 + \lambda)\Bigl(1 - \frac{\lambda}{\kappa}\Bigr)\Bigr),
\end{aligned}
$$
and in all cases put $\sigma = (\kappa - 1)/2$. We have $d(1 + \kappa) < m\kappa$ exactly when $d < m$ and $\lambda < \kappa$. Then the following hold.

1. (Invariance and boundedness) $D$, $Q$ and the two sets $\{x \in U : x_1 = 0\}$, $\{x \in U : x_2 = 0\}$ are invariant. Let $x \in Q$.
   - (i) Every real $t$ with $0 \le t$ belongs to $I_x$, and with $c = \kappa m(1 + d)^2/4$ we have, for all such $t$,
     $$
     \begin{aligned}
     &u(t) \le \kappa \\
     &\ + \max\{x_1 - \kappa, 0\} \\
     &\quad \cdot \exp(-t), \\
     &mu(t) + v(t) \le \frac{c}{d} \\
     &\ + \Bigl(mx_1 + x_2 - \frac{c}{d}\Bigr) \\
     &\quad \cdot \exp(-dt).
     \end{aligned}
     $$
   - (ii) If $x_1 = 0$, then $I_x = \mathbb{R}$ and $\varphi_x(t) = (0, x_2\exp(-dt))$.
   - (iii) If $0 < x_1$ and $v(t)$ converges to $0$ as $t$ tends to $\infty$, then $\varphi_x(t)$ converges to $(\kappa, 0)$. In particular this holds if $0 < x_1$ and $x_2 = 0$.
2. (Equilibrium points) The equilibrium points in $Q$ are only $(0, 0)$, $(\kappa, 0)$ and, when $d(1 + \kappa) < m\kappa$, $x^*$. In that case $x^* \in D$. $(0, 0)$ is unstable. $(\kappa, 0)$ is unstable if $d(1 + \kappa) < m\kappa$ and asymptotically stable if $m\kappa < d(1 + \kappa)$.
3. (The coexistence equilibrium) Let $d(1 + \kappa) < m\kappa$. The determinant of the matrix $[Df(x^*)]$ is positive and its trace is
   $$
   \frac{2\lambda(\sigma - \lambda)}{\kappa(1 + \lambda)}.
   $$
   If $\sigma < \lambda$, then $x^*$ is asymptotically stable. If $\lambda < \sigma$, then $x^*$ is unstable, and it is an asymptotically stable equilibrium point of the time-reversed system $x' = -f(x)$.
4. (The predator disappears) If $m\kappa \le d(1 + \kappa)$, then $\varphi_x(t)$ converges to $(\kappa, 0)$ for every $x \in Q$ with $0 < x_1$.
5. (General form) Let $r$, $K$, $a$, $b$, $e$, $\delta$ be positive, and let $N$, $P$ be differentiable real functions on an interval $I'$ with $0 \le N(t)$ for every $t \in I'$. Let $J = \{rt : t \in I'\}$ and consider the curve $z : J \to \mathbb{R}^2$ whose value at $\tau \in J$ is
   $$
   z(\tau) = \Bigl(bN(\tau/r),\ \frac{a}{r}P(\tau/r)\Bigr).
   $$
   We have, on $I'$,
   $$
   \begin{aligned}
   N' &= rN\Bigl(1 - \frac{N}{K}\Bigr) - \frac{aN}{1 + bN}P, \\
   P' &= P\Bigl(\frac{eaN}{1 + bN} - \delta\Bigr)
   \end{aligned}
   $$
   exactly when $z$ is a solution on $J$ of $x' = f(x)$ with $\kappa = bK$, $m = ea/(br)$, $d = \delta/r$.
:::

## 직관

로트카–볼테라 방정식에서는 포식자 하나가 먹는 양이 먹이의 수에 비례해서 끝없이 늘어납니다. 여기서는 그 양이 $x_1/(1 + x_1)$입니다. 먹이가 적을 때는 거의 비례하지만, 먹이가 아무리 많아도 $1$을 넘지 못합니다. 먹이를 잡는 데뿐 아니라 먹는 데도 시간이 든다고 보면 이런 식이 나옵니다. 또 먹이는 포식자가 없어도 $\kappa$를 향해 갈 뿐 끝없이 늘지 않습니다.

포식자의 성장률은 먹이의 수만으로 정해지고, 먹이가 많을수록 큽니다. 먹이의 수는 결국 $\kappa$를 거의 넘지 못하므로, 포식자가 오래 누릴 수 있는 가장 좋은 형편에서의 성장률은 $m\kappa/(1 + \kappa) - d$입니다. 이것이 $0$ 이하이면 포식자는 버틸 수 없습니다. 이것이 (4)이고, 부등식 $d(1 + \kappa) < m\kappa$는 바로 이 값이 양수라는 말입니다. 이때 성장률이 꼭 $0$이 되는 먹이의 수가 $\lambda$입니다.

(3)의 부호는 먹이의 성장률이 $0$인 점들이 이루는 포물선 $x_2 = (1 + x_1)(1 - x_1/\kappa)$로 읽을 수 있습니다. 꼭짓점의 첫 좌표가 $\sigma$입니다. $x^*$가 꼭짓점의 왼쪽에 있으면, $x^*$에서 먹이가 조금 늘 때 먹이의 성장률이 오히려 커집니다. 포식자가 이미 배가 불러서, 먹이 하나가 잡아먹힐 위험이 줄어드는 것이 자리가 좁아지는 것보다 크기 때문입니다. 그래서 작은 흔들림이 커집니다. 오른쪽에 있으면 반대입니다.

## 증명

:::idea
부호와 불변은 곱 꼴에서 나온다. 먹이는 로지스틱 방정식보다 빨리 늘지 못하고, $mu + v$에서는 잡아먹는 항이 상쇄되므로 둘 다 유계이다. 안정성은 선형화로 정한다. (4)에서는 ω-극한집합에서 포식자의 수가 가장 큰 점을 잡고 시각을 거꾸로 돌린다.
:::

:::hint
$(mu + v)' + d(mu + v)$를 계산하면 $v$가 사라진다. 남은 $u$의 이차식의 최댓값은 얼마인가?
:::

:::hint
(4)에서 ω-극한집합의 점 $y$에서 출발한 해는 모든 시각에 그 집합에 머물고, 그 위에서 먹이의 수는 $\kappa$ 이하이다. 그러면 포식자의 수는 늘지 않는다. $y$가 포식자의 수가 가장 큰 점이면 과거의 수는 어떠했는가?
:::

:::proof
**(공통)** $U$에서 $1 + x_1$은 양수이고 $f$의 성분은 좌표 함수의 다항식을 $1 + x_1$로 나눈 것의 합이므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)–(3)에 의해 $f$는 연속미분가능하다. [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $f$는 평형점과 점근 안정의 가정을 만족한다. 두 식은 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 곱 꼴이고 한 개체당 성장률은
$$
\begin{aligned}
g_1(x) &= 1 - \frac{x_1}{\kappa} - \frac{x_2}{1 + x_1}, \\
g_2(x) &= \frac{mx_1}{1 + x_1} - d
\end{aligned}
$$
이다. 이 항목의 (1), (3), (4)를 "곱 꼴의 (1)"처럼 가리킨다. $d(1 + \kappa) < m\kappa$는 $d < (m - d)\kappa$와 같은 말이다. 이 부등식이 성립하면 $m - d$는 양수이고 $\lambda < \kappa$이며, 거꾸로 $d < m$이고 $\lambda < \kappa$이면 이 부등식이 성립한다. 또 이것은 $0 < g_2(\kappa, 0)$과 같은 말이다.

**(1)** 네 집합의 불변은 곱 꼴의 (1)이다. $x \in Q$라 하자. $I_x$에서 $u$와 $v$는 $0$ 이상이다.

(i) $0 \le t$, $t \in I_x$라 하자. 첫 부등식을 보인다. $\kappa < u(t)$일 때만 보이면 된다. $\{s \in [0, t] : u(s) \le \kappa\}$가 공집합이 아니면, 이것은 유계인 닫힌집합이므로 가장 큰 원소 $s_0 < t$를 갖는다. $s_0 < s \le t$에서 $\kappa < u(s)$이므로 $u' \le u(1 - u/\kappa) < 0$이고, $u$의 연속에 의해 $u(s_0) = \kappa$이고 $u'(s_0) \le 0$이다. 따라서 $u$는 $[s_0, t]$에서 단조감소이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)) $u(t) \le \kappa$이다. 이것은 모순이다. 그러므로 $[0, t]$에서 $\kappa < u$이고
$$
\begin{aligned}
(u - \kappa)' &\le -\frac{u}{\kappa}(u - \kappa) \\
&\le -(u - \kappa)
\end{aligned}
$$
이다. 곧 $(u - \kappa)\exp(s)$는 $s \in [0, t]$에서 단조감소이고, $u(t) - \kappa \le (x_1 - \kappa)\exp(-t)$이다.

둘째 부등식을 보인다. $w = mu + v$라 하면 $uv/(1 + u)$의 항이 상쇄되어
$$
\begin{aligned}
w' + dw &= mu\Bigl(1 + d - \frac{u}{\kappa}\Bigr) \\
&= c - \frac{m}{\kappa}\Bigl(u - \frac{\kappa(1 + d)}{2}\Bigr)^2 \\
&\le c
\end{aligned}
$$
이다. 따라서 $(w - c/d)\exp(ds)$의 도함수는 $0$ 이하이고, $0 \le t$인 $t \in I_x$에서 둘째 부등식이 성립한다.

두 부등식에 의해 $0 \le t$인 $t \in I_x$에서 $\varphi_x(t)$는 $c_1 = \max\{\kappa, x_1\}$과 어떤 실수 $c_2$에 대하여 $K = \{y : 0 \le y_1 \le c_1,\ 0 \le y_2 \le c_2\}$에 든다. $K$는 $U$의 콤팩트 부분집합이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)), [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.

(ii) $x_1 = 0$이라 하자. $(0, x_2\exp(-dt))$는 $\mathbb{R}$ 위에서 $x' = f(x)$의 해이고 시각 $0$에서의 값이 $x$이므로, 흐름의 (8)의 (i)에 의해 $I_x = \mathbb{R}$이고 이것이 $\varphi_x$이다.

(iii) $0 < x_1$이고 $v(t)$가 $0$으로 수렴한다고 하자. 곱 꼴의 (1)에 의해 $0 < u$이다. $0 \le T$인 실수 $T$가 있어 $T \le t$에서 $v(t) \le 1/4$이다. $T \le t$이고 $u(t) \le \kappa/2$이면
$$
g_1(\varphi_x(t)) \ge 1 - \frac{1}{2} - \frac{1}{4} = \frac{1}{4}
$$
이므로 $u'(t) \ge u(t)/4$이다. 모든 $t \ge T$에서 $u(t) < \kappa/2$이면 $u(t)\exp(-t/4)$가 단조증가이므로 $u(t) \ge u(T)\exp((t - T)/4)$가 되어 $u$가 유계가 아니고, 이것은 모순이다. 그러므로 $T \le T_1$이고 $\kappa/2 \le u(T_1)$인 $T_1$이 있다. $T_1 < t$이고 $u(t) < \kappa/2$인 $t$가 있으면, $[T_1, t]$에서 $\kappa/2 \le u(s)$인 가장 큰 $s$를 $s_1$이라 할 때 $u(s_1) = \kappa/2$이고 $[s_1, t]$에서 $u \le \kappa/2$이므로 $0 < u'$이고 $\kappa/2 < u(t)$가 되어 모순이다. 따라서 $T_1 \le t$인 모든 $t$에서 $\kappa/2 \le u(t)$이다.

(i)의 $K$에 [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (2)를 쓰면 $\omega = \omega_f(x)$는 공집합이 아닌 콤팩트 집합이다. 모든 양수 $\eta$에 대하여 어느 시각부터 $\kappa/2 \le u \le \kappa + \eta$이므로, [[omega-limit-set|ω-극한집합]]의 (1)의 (ii)에 의해 모든 $y \in \omega$에서 $\kappa/2 \le y_1 \le \kappa$이다. 같은 항목의 (7)을 둘째 좌표에 쓰면 모든 $y \in \omega$에서 $y_2 = 0$이다. $\omega$에서 첫 좌표가 가장 작은 점을 $y = (\mu, 0)$이라 하자(하이네–보렐 정리의 (4)). $\omega$는 불변이므로(ω-극한집합의 (3)) 불변집합의 (4)에 의해 $I_y = \mathbb{R}$이고, $\varphi_y(t) = (p(t), 0)$, $\kappa/2 \le p(t) \le \kappa$이며 $p' = p(1 - p/\kappa) \ge 0$이다. $p(-1) \le p(0) = \mu$이고 $\mu$는 가장 작은 값이므로 $p$는 $[-1, 0]$에서 상수 $\mu$이다. 따라서 $\mu(1 - \mu/\kappa) = 0$이고, $0 < \mu$이므로 $\mu = \kappa$이다. 그러면 $\omega = \{(\kappa, 0)\}$이고, 콤팩트 집합에 머무는 해의 ω-극한집합의 (5)에 의해 $\varphi_x(t)$는 $(\kappa, 0)$으로 수렴한다.

**(2)** 곱 꼴의 (4)에 의해, $x_2 = 0$인 $Q$의 평형점은 $x_1 = 0$이거나 $1 - x_1/\kappa = 0$인 것이고, $x_1 = 0$이면 $g_2(x) = -d \ne 0$이므로 $x_2 = 0$이다. $x \in D$가 평형점인 것은 정확히 $mx_1 = d(1 + x_1)$이고 $x_2 = (1 + x_1)(1 - x_1/\kappa)$일 때이다. 첫 식은 $(m - d)x_1 = d$이고, 이런 양수 $x_1$이 있는 것은 정확히 $d < m$일 때이며 그때 $x_1 = \lambda$이다. 둘째 식의 오른쪽이 양수인 것은 정확히 $\lambda < \kappa$일 때이다.

$g_1(0, 0) = 1$이므로 곱 꼴의 (3)의 (iii)에 의해 $(0, 0)$은 불안정이다. $d(1 + \kappa) < m\kappa$이면 $0 < g_2(\kappa, 0)$이므로 같은 이유로 $(\kappa, 0)$은 불안정이다. $m\kappa < d(1 + \kappa)$라 하자. $f$의 편도함수의 행렬은 $(\kappa, 0)$에서
$$
\begin{pmatrix}
-1 & -\dfrac{\kappa}{1 + \kappa} \\
0 & g_2(\kappa, 0)
\end{pmatrix}
$$
이고 $g_2(\kappa, 0) < 0$이므로, 대각합은 음수이고 행렬식은 양수이다. [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)과 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)에 의해 $(\kappa, 0)$은 점근 안정이다.

**(3)** $x^*$에서 $g_1 = g_2 = 0$이므로 $\partial_jf_i(x^*) = x^*_i\,\partial_jg_i(x^*)$이고, $A = [Df(x^*)]$는
$$
\begin{pmatrix}
\lambda\Bigl(-\dfrac{1}{\kappa} + \dfrac{x^*_2}{(1 + \lambda)^2}\Bigr) & -\dfrac{\lambda}{1 + \lambda} \\
\dfrac{mx^*_2}{(1 + \lambda)^2} & 0
\end{pmatrix}
$$
이다. 행렬식은 $\lambda mx^*_2/(1 + \lambda)^3$으로 양수이다. $x^*_2/(1 + \lambda) = 1 - \lambda/\kappa$이므로 대각합은
$$
\begin{aligned}
&\frac{\lambda}{1 + \lambda}\Bigl(-\frac{1 + \lambda}{\kappa} + 1 - \frac{\lambda}{\kappa}\Bigr) \\
&\quad = \frac{\lambda(\kappa - 1 - 2\lambda)}{\kappa(1 + \lambda)} \\
&\quad = \frac{2\lambda(\sigma - \lambda)}{\kappa(1 + \lambda)}
\end{aligned}
$$
이다. $\sigma < \lambda$이면 대각합이 음수이므로 (2)에서와 같이 $x^*$는 점근 안정이다. $\lambda < \sigma$라 하자. $x' = -f(x)$의 $x^*$에서의 행렬은 $-A$이고, 그 대각합은 음수, 행렬식은 $\det A$와 같아 양수이다. 그러므로 $x^*$는 $x' = -f(x)$의 점근 안정인 평형점이다($-f$도 평형점과 점근 안정의 가정을 만족한다). 이때 평면 선형 연립 방정식의 점근 안정 판정의 (1)에 의해 $-A$의 특성다항식의 모든 복소수 근의 실수부는 음수이다. $A$의 특성다항식의 근은 이 근들에 $-1$을 곱한 것이므로 실수부가 양수이고, [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $x^*$는 $x' = f(x)$의 불안정인 평형점이다.

**(4)** $m\kappa \le d(1 + \kappa)$이고 $x \in Q$, $0 < x_1$이라 하자. (1)의 (iii)의 증명에서와 같이 $\omega = \omega_f(x)$는 공집합이 아닌 콤팩트 불변집합이고, (1)의 (i)에 의해 모든 $y \in \omega$에서 $0 \le y_1 \le \kappa$이고 $0 \le y_2$이다. $\omega$에서 둘째 좌표가 가장 큰 점을 $y$라 하고 $M = y_2$라 하자. $I_y = \mathbb{R}$이고 $\varphi_y = (p, q)$의 값은 모두 $\omega$에 든다. $s/(1 + s)$는 $0 \le s$에서 순증가이므로
$$
\begin{aligned}
q' &= q\Bigl(\frac{mp}{1 + p} - d\Bigr) \\
&\le q\Bigl(\frac{m\kappa}{1 + \kappa} - d\Bigr) \le 0
\end{aligned}
$$
이다. 곧 $q$는 단조감소이고 $t \le 0$에서 $M \le q(t)$이며, $M$은 가장 큰 값이므로 $q$는 $(-\infty, 0]$에서 상수 $M$이다. $0 < M$이라 하면 $(-\infty, 0]$에서 $q' = 0$이므로 위의 두 부등식이 모두 등식이고 $p/(1 + p) = \kappa/(1 + \kappa)$, 곧 $p = \kappa$이다. 그러면 $(-\infty, 0]$에서 $p' = 0$인데 첫 식에 의해 $p' = -\kappa M/(1 + \kappa) < 0$이므로 모순이다. 따라서 $M = 0$이고 $\omega$의 모든 점의 둘째 좌표는 $0$이다.

$\varepsilon$이 양수이면 $\{y : |y_2| < \varepsilon\}$은 $\omega$를 품는 열린집합이므로, 콤팩트 집합에 머무는 해의 ω-극한집합의 (3)의 (i)에 의해 어느 시각부터 $v < \varepsilon$이다. 곧 $v(t)$는 $0$으로 수렴하고, (1)의 (iii)에 의해 $\varphi_x(t)$는 $(\kappa, 0)$으로 수렴한다.

**(5)** $\tau = rt$라 하자. [[chain-rule|연쇄 법칙]]에 의해 $z_1'(\tau) = bN'(t)/r$, $z_2'(\tau) = aP'(t)/r^2$이고, $0 \le z_1$이므로 $z$의 값은 $U$에 든다. $N = z_1/b$, $P = rz_2/a$를 두 식에 넣고 차례로 $b/r$과 $a/r^2$을 곱하면
$$
\begin{aligned}
z_1' &= z_1\Bigl(1 - \frac{z_1}{bK}\Bigr) - \frac{z_1z_2}{1 + z_1}, \\
z_2' &= z_2\Bigl(\frac{ea}{br}\cdot\frac{z_1}{1 + z_1} - \frac{\delta}{r}\Bigr)
\end{aligned}
$$
이다. 곱한 수가 $0$이 아니므로 거꾸로도 된다.
:::

## 예시와 반례

:::example[환경 수용력만 바꾸어 보기]
아래의 수는 모두 계산을 보이려고 만든 것입니다. $m = 2$, $d = 1$이면 $\lambda = 1$입니다. 먹이가 있는 $Q$의 점에서 출발한 해를 봅니다.

- $\kappa = 1$이면 $m\kappa = 2 = d(1 + \kappa)$이므로 (4)에 의해 포식자의 수는 $0$으로 갑니다.
- $\kappa = 2$이면 $x^* = (1, 1)$이고 $\sigma = 1/2 < \lambda$이므로 $x^*$는 점근 안정입니다.
- $\kappa = 4$이면 $x^* = (1, 3/2)$이고 $\lambda < \sigma = 3/2$이므로 $x^*$는 불안정입니다.

먹이만 있을 때의 환경 수용력을 키웠더니, 처음에는 포식자가 머물 평형점이 생겼고 더 키우니 그 평형점이 안정을 잃었습니다. $x^*$의 첫 좌표는 $1$로 그대로이고 둘째 좌표만 커졌습니다.
:::

:::example[먹이가 많아도 소용없는 포식자]
$m = d = 1$이면 $m\kappa = \kappa < 1 + \kappa = d(1 + \kappa)$이므로, $\kappa$가 아무리 커도 (4)에 의해 포식자의 수는 $0$으로 갑니다. 포식자의 성장률 $x_1/(1 + x_1) - 1 = -1/(1 + x_1)$이 먹이의 수와 관계없이 음수이기 때문입니다.
:::

:::counterexample[먹이가 없는 해]
(4)에서 $0 < x_1$이라는 가정을 뺄 수 없습니다. $x = (0, 1)$에서 출발한 해는 (1)의 (ii)에 의해 $(0, \exp(-dt))$이고 $(0, 0)$으로 수렴합니다. 포식자가 사라져도 없던 먹이가 생겨나지는 않습니다.
:::

## 확인 질문

:::check[$d(1 + \kappa) < m\kappa$이고 $\kappa < x_1$인 $x \in D$에서 출발하면, 먹이의 수는 언젠가 $\kappa$ 이하가 되는가?]
됩니다. 모든 $0 \le t$에서 $\kappa < u(t)$라 해 봅시다. 포식자의 성장률은 먹이가 많을수록 크므로 언제나 양수 $\gamma = m\kappa/(1 + \kappa) - d$보다 크고, $v(t) \ge x_2\exp(\gamma t)$가 되어 $v$가 유계라는 (1)의 (i)과 어긋납니다. 한 번 $\kappa$ 이하가 되면 그 점에서 다시 출발한다고 보고 (1)의 (i)을 써서 그 뒤로도 $\kappa$ 이하임을 압니다. $x_2 = 0$이면 다릅니다. 그때 $u$는 로지스틱 방정식의 해이고, $\kappa < x_1$이면 늘 $\kappa$보다 큽니다.
:::

:::check[$\lambda = \sigma$이면 (3)의 계산으로 $x^*$의 안정성을 알 수 있는가?]
알 수 없습니다. 이때 행렬의 대각합은 $0$이고 행렬식은 양수이므로 특성다항식은 $X^2 + \det A$이고, 복소수 근은 실수부가 $0$인 두 수입니다. 선형화에 의한 점근 안정 판정과 불안정 판정은 어느 것도 이 경우를 다루지 않습니다.
:::
