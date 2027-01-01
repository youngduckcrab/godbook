---
title: 복제자 방정식과 로트카–볼테라 방정식
title_en: The Replicator Equation and the Lotka–Volterra Equations
aliases: [복제자 방정식과 로트카-볼테라 방정식의 대응, 비율과 비의 좌표 바꾸기, equivalence of replicator and Lotka-Volterra equations]
kind: theorem
field: mathematical-biology
msc: ["92D25", "91A22", "37C15"]
level: undergrad
proof: full
summary: "종류가 n 인 복제자 방정식에서 마지막 종류에 대한 비를 좌표로 삼으면, 해에 따라 시각을 알맞게 다시 재어 종이 하나 적은 로트카–볼테라 방정식의 해를 얻는다는 것을 증명한다. 궤도와 평형점과 수렴이 서로 옮겨지고, 모든 로트카–볼테라 방정식이 이렇게 나온다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, upper-bound-and-supremum, finite-sum-of-reals, injective-surjective-bijective, inverse-function, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, limit-at-infinity, exponential-function, oriented-integral, natural-logarithm, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, inverse-of-strictly-monotone-function, derivative-of-inverse-function, extreme-value-theorem, matrix, matrix-vector-product, continuity-of-maps-into-rn, matrix-game, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, population-equation-in-product-form, competitive-lotka-volterra-classification, replicator-equation]
sources:
  - ref: hong-pego-lotka-volterra
    loc: "6절 식 (34), (35) (p.21), 식 (36)과 변환 (i), 대응에 대한 설명 (p.22)"
    checked: original
    note: "출처는 대응을 잘 알려진 것으로 적고 해에 따라 달라지는 비선형 시각 바꿈을 거친다고만 한다. 출처의 첨자 0 이 이 항목의 n 에 해당하고, 식 (35)가 (1)의 역함수이다. 출처의 로트카–볼테라 방정식은 성장률이 a − Bp 꼴이므로 상호작용 행렬의 부호가 이 항목과 반대이며, 식 (36)은 (4)의 행렬에 해당한다. (2)와 (3)의 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 적분 부등식의 인용을 고치고 예의 선형화를 계산으로 맞추었다. 지휘자가 진술·증명과 반례의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 $2$ 이상인 자연수이고 $A$는 $(i, j)$ 성분이 $a_{i,j}$인 $n \times n$ 실[[matrix|행렬]]이다. $A$가 정하는 복제자 방정식 $x' = f(x)$와 그 최대 해 $\varphi_x$, $\operatorname{Mix}_n$은 [[replicator-equation|복제자 방정식]]의 것이다. $x \in \operatorname{Mix}_n$이면 그 항목의 (1)에 의해 $\varphi_x$는 $\mathbb{R}$에서 정의된다. 평형점과 수렴은 [[equilibrium-and-stability|평형점과 점근 안정]], 궤도는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이다.

**로트카–볼테라 방정식.** $r \in \mathbb{R}^{n-1}$이고 $B$가 $(i, j)$ 성분이 $b_{i,j}$인 $(n-1) \times (n-1)$ 실행렬이라 하자. $y \in \mathbb{R}^{n-1}$에서의 값의 $i$번째 성분이
$$
h_i(y) = y_i\bigl(r_i + (By)_i\bigr)
$$
인 함수를 $h : \mathbb{R}^{n-1} \to \mathbb{R}^{n-1}$이라 하자. $y' = h(y)$를 $r$와 $B$가 정하는 $n - 1$종의 **로트카–볼테라 방정식**(Lotka–Volterra equations)이라 한다. $h$는 평형점과 점근 안정의 가정을 만족한다. $y$에서 출발한 그 최대 해를 $\theta_y : J_y \to \mathbb{R}^{n-1}$로 쓴다.

**$A$에서 나오는 로트카–볼테라 방정식.** 아래 (1)–(3)에서 $r$와 $B$는 $i, j \in \{1, \dots, n-1\}$에서
$$
\begin{aligned}
r_i &= a_{i,n} - a_{n,n}, \\
b_{i,j} &= a_{i,j} - a_{n,j}
\end{aligned}
$$
로 정한 것이다.
$$
\begin{aligned}
M &= \{x \in \operatorname{Mix}_n : 0 < x_n\}, \\
Y &= \{y \in \mathbb{R}^{n-1} : \text{모든 } i \text{에서 } 0 \le y_i\}
\end{aligned}
$$
라 하고, $x \in M$에서의 값이
$$
\Psi(x) = \Bigl(\frac{x_1}{x_n}, \dots, \frac{x_{n-1}}{x_n}\Bigr)
$$
인 함수를 $\Psi : M \to Y$라 하자.

다음이 성립한다.

1. (좌표 바꾸기) $M$은 $x' = f(x)$에 대하여, $Y$는 $y' = h(y)$에 대하여 불변이다. $\Psi : M \to Y$는 전단사이고, 역함수의 $y \in Y$에서의 값은
   $$
   \begin{aligned}
   \Psi^{-1}(y) &= \frac{1}{1 + y_1 + \cdots + y_{n-1}} \\
   &\quad \cdot (y_1, \dots, y_{n-1}, 1)
   \end{aligned}
   $$
   이다. $\Psi$와 $\Psi^{-1}$은 연속이다.
2. (해의 대응) $x \in M$이고 $y = \Psi(x)$라 하자. $t \in \mathbb{R}$에서의 값이
   $$
   \tau(t) = \int_0^t \varphi_{x,n}(s)\,ds
   $$
   인 함수 $\tau$는 순증가이고 연속미분가능하며 $\tau(\mathbb{R}) = J_y$이다. 모든 실수 $t$에서
   $$
   \Psi(\varphi_x(t)) = \theta_y(\tau(t))
   $$
   이다. 따라서 $x$의 궤도의 $\Psi$에 의한 상은 $y$의 궤도이다. 또 $\tau : \mathbb{R} \to J_y$의 역함수 $\kappa$의 $s \in J_y$에서의 값은
   $$
   \begin{aligned}
   \kappa(s) &= \int_0^s \bigl(1 + \theta_{y,1}(w) + \cdots \\
   &\qquad + \theta_{y,n-1}(w)\bigr)\,dw
   \end{aligned}
   $$
   이다. 여기서 $\theta_{y,i}$는 $\theta_y$의 $i$번째 성분이다.
3. (평형점과 수렴) $x$, $q \in M$이라 하자.
   - (i) $q$가 복제자 방정식의 평형점인 것은 정확히 $\Psi(q)$가 $y' = h(y)$의 평형점일 때이다.
   - (ii) $t$가 $\infty$로 갈 때 $\varphi_x(t)$가 $q$로 수렴하는 것은 정확히 $s$가 $\infty$로 갈 때 $\theta_{\Psi(x)}(s)$가 $\Psi(q)$로 수렴할 때이다.
4. (거꾸로 가기)
   - (i) 모든 $r \in \mathbb{R}^{n-1}$과 $(n-1) \times (n-1)$ 실행렬 $B$는 위와 같이 어떤 $A$에서 나온다. 마지막 행의 성분이 모두 $0$이고, $i, j < n$에서 $a_{i,j} = b_{i,j}$, $a_{i,n} = r_i$인 $A$가 그렇다.
   - (ii) $n \times n$ 실행렬 $A$와 $A'$에서 나오는 $r$와 $B$가 같은 것은 정확히 $c \in \mathbb{R}^n$이 있어 모든 $i, j \in \{1, \dots, n\}$에서 $a'_{i,j} = a_{i,j} + c_j$일 때이다. 여기서 $a'_{i,j}$는 $A'$의 $(i, j)$ 성분이다.
:::

:::english
Let $n$ be a natural number with $n \ge 2$ and let $A$ be a real $n \times n$ matrix whose $(i, j)$ entry is $a_{i,j}$. The replicator equation $x' = f(x)$ determined by $A$, its maximal solutions $\varphi_x$ and $\operatorname{Mix}_n$ are those of the entry on the replicator equation. If $x \in \operatorname{Mix}_n$, then $\varphi_x$ is defined on $\mathbb{R}$ by (1) of that entry. Equilibrium points and convergence are those of the entry on equilibrium points and asymptotic stability, and orbits are those of the entry on orbits and periodic solutions.

**The Lotka–Volterra equations.** Let $r \in \mathbb{R}^{n-1}$ and let $B$ be a real $(n-1) \times (n-1)$ matrix whose $(i, j)$ entry is $b_{i,j}$. Let $h : \mathbb{R}^{n-1} \to \mathbb{R}^{n-1}$ be the function whose value at $y \in \mathbb{R}^{n-1}$ has $i$-th component
$$
h_i(y) = y_i\bigl(r_i + (By)_i\bigr).
$$
We call $y' = h(y)$ the **Lotka–Volterra equations** for $n - 1$ species determined by $r$ and $B$. The function $h$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability. Its maximal solution starting at $y$ is written $\theta_y : J_y \to \mathbb{R}^{n-1}$.

**The Lotka–Volterra equations arising from $A$.** In (1)–(3) below, $r$ and $B$ are given for $i, j \in \{1, \dots, n-1\}$ by
$$
\begin{aligned}
r_i &= a_{i,n} - a_{n,n}, \\
b_{i,j} &= a_{i,j} - a_{n,j}.
\end{aligned}
$$
Put
$$
\begin{aligned}
M &= \{x \in \operatorname{Mix}_n : 0 < x_n\}, \\
Y &= \{y \in \mathbb{R}^{n-1} : 0 \le y_i \text{ for every } i\},
\end{aligned}
$$
and let $\Psi : M \to Y$ be the function whose value at $x \in M$ is
$$
\Psi(x) = \Bigl(\frac{x_1}{x_n}, \dots, \frac{x_{n-1}}{x_n}\Bigr).
$$

The following hold.

1. (Changing coordinates) $M$ is invariant for $x' = f(x)$ and $Y$ is invariant for $y' = h(y)$. The function $\Psi : M \to Y$ is bijective, and the value of its inverse at $y \in Y$ is
   $$
   \begin{aligned}
   \Psi^{-1}(y) &= \frac{1}{1 + y_1 + \cdots + y_{n-1}} \\
   &\quad \cdot (y_1, \dots, y_{n-1}, 1).
   \end{aligned}
   $$
   Both $\Psi$ and $\Psi^{-1}$ are continuous.
2. (Solutions correspond) Let $x \in M$ and $y = \Psi(x)$. The function $\tau$ whose value at $t \in \mathbb{R}$ is
   $$
   \tau(t) = \int_0^t \varphi_{x,n}(s)\,ds
   $$
   is strictly increasing and continuously differentiable, and $\tau(\mathbb{R}) = J_y$. For every real $t$
   $$
   \Psi(\varphi_x(t)) = \theta_y(\tau(t)).
   $$
   Hence the image of the orbit of $x$ under $\Psi$ is the orbit of $y$. Moreover, the value at $s \in J_y$ of the inverse $\kappa$ of $\tau : \mathbb{R} \to J_y$ is
   $$
   \begin{aligned}
   \kappa(s) &= \int_0^s \bigl(1 + \theta_{y,1}(w) + \cdots \\
   &\qquad + \theta_{y,n-1}(w)\bigr)\,dw.
   \end{aligned}
   $$
   Here $\theta_{y,i}$ is the $i$-th component of $\theta_y$.
3. (Equilibrium points and convergence) Let $x$, $q \in M$.
   - (i) $q$ is an equilibrium point of the replicator equation exactly when $\Psi(q)$ is an equilibrium point of $y' = h(y)$.
   - (ii) $\varphi_x(t)$ converges to $q$ as $t$ tends to $\infty$ exactly when $\theta_{\Psi(x)}(s)$ converges to $\Psi(q)$ as $s$ tends to $\infty$.
4. (Going back)
   - (i) Every $r \in \mathbb{R}^{n-1}$ and every real $(n-1) \times (n-1)$ matrix $B$ arise in this way from some $A$. The matrix $A$ whose last row has all entries $0$ and for which $a_{i,j} = b_{i,j}$ and $a_{i,n} = r_i$ for $i, j < n$ is such a matrix.
   - (ii) The same $r$ and $B$ arise from real $n \times n$ matrices $A$ and $A'$ exactly when there is $c \in \mathbb{R}^n$ with $a'_{i,j} = a_{i,j} + c_j$ for all $i, j \in \{1, \dots, n\}$. Here $a'_{i,j}$ is the $(i, j)$ entry of $A'$.
:::

## 직관

비율은 합이 $1$로 묶여 있어서 좌표가 하나 남습니다. 마지막 종류를 잣대로 삼아 "마지막 종류 하나에 대하여 $i$번째 종류가 몇인가"를 적으면 묶인 데가 없는 $n - 1$개의 수가 됩니다. 이것이 $y_i = x_i/x_n$입니다.

비의 성장률은 두 이득의 차이였습니다. 그 차이는 $x_1, \dots, x_n$의 일차식이고, $x_n$으로 묶으면 괄호 안은 $y$의 일차식이 됩니다.
$$
y_i' = x_n\,y_i\bigl(r_i + (By)_i\bigr)
$$
앞에 남은 $x_n$만 없으면 종이 $n - 1$인 로트카–볼테라 방정식입니다. $x_n$은 양수이므로 해가 지나가는 길은 바꾸지 않고 지나가는 빠르기만 바꿉니다. 시계를 $x_n$의 빠르기로 가게 하면 그 인수가 사라집니다. 그 시계가 $\tau$입니다.

시계가 가리키는 수의 범위는 어느 해를 따라가는지에 따라 다릅니다. 복제자 방정식의 해는 모든 시각에서 있지만, 마지막 종류의 비율이 빠르게 $0$으로 가면 시계가 어떤 수를 넘지 못합니다. 이때 로트카–볼테라 방정식의 해는 그 시각까지만 있습니다. 종의 수가 유한한 시각에 한없이 커지는 해가 비율로는 아무 탈 없이 이어지는 것입니다.

## 증명

:::idea
비의 변화를 적고 $x_n$을 묶어 낸 뒤, $x_n$을 적분한 것을 새 시각으로 삼는다. 새 시각이 로트카–볼테라 방정식의 최대 구간을 다 채운다는 것은 역함수의 도함수가 해의 식으로 쓰인다는 데서 나온다.
:::

:::hint
$j = n$으로 두고 복제자 방정식의 (4)를 쓴다.
:::

:::hint
$x \in M$이고 $y = \Psi(x)$이면 $\frac{1}{x_n} = 1 + y_1 + \cdots + y_{n-1}$이다. $\tau$의 역함수의 도함수가 이것이다.
:::

:::hint
$\tau(\mathbb{R})$의 상한이 $J_y$의 원소라면, 그 점까지의 구간에서 $\kappa$의 도함수가 유계이다. $\kappa$의 값이 모든 실수라는 것과 견준다.
:::

:::proof
$y \in \mathbb{R}^{n-1}$에서 $\sigma(y) = 1 + y_1 + \cdots + y_{n-1}$로 쓴다.

**(가정의 확인)** $h$는 성분이 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다.

**(1)** $x \in M$이면 복제자 방정식의 (1)에 의해 모든 실수 $t$에서 $\varphi_x(t) \in \operatorname{Mix}_n$이고 $\varphi_x(t)$의 지지집합은 $n$을 품으므로 $\varphi_x(t) \in M$이다. 곧 $M$은 불변이다. $y' = h(y)$는 [[population-equation-in-product-form|성장률이 곱해진 방정식]]이므로 그 (1)에 의해 $Y$는 불변이다.

$x \in M$이면 $x_1 + \cdots + x_n = 1$이므로 $\sigma(\Psi(x)) = 1/x_n$이다. $y \in Y$이면 $1 \le \sigma(y)$이고, $\frac{1}{\sigma(y)}(y_1, \dots, y_{n-1}, 1)$은 좌표가 $0$ 이상이고 합이 $1$이며 마지막 좌표가 양수이므로 $M$의 점이다. 이 점을 $\Xi(y)$라 하면 $\Psi(\Xi(y)) = y$이고, $x \in M$에서
$$
\begin{aligned}
\Xi(\Psi(x)) &= x_n\Bigl(\frac{x_1}{x_n}, \dots, \frac{x_{n-1}}{x_n}, 1\Bigr) \\
&= x
\end{aligned}
$$
이다. 따라서 $\Psi$는 전단사이고 $\Xi$가 그 역함수이다. 두 함수의 성분은 분모가 $0$이 아닌 연속함수의 몫이므로 $\Psi$와 $\Psi^{-1}$은 연속이다.

**(2)** (새 시각의 식) $\varphi_{x,n}$은 $\mathbb{R}$에서 연속이고 양수이므로, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\tau$는 연속미분가능하고 $\tau' = \varphi_{x,n}$이며 순증가이다. $\tau(0) = 0$이다. $T = \tau(\mathbb{R})$라 하면 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2), (4)에 의해 $T$는 $0$을 품는 구간이고 $\tau : \mathbb{R} \to T$의 역함수 $\kappa : T \to \mathbb{R}$가 있다. [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $\kappa$는 연속미분가능하고, $s \in T$에서
$$
\kappa'(s) = \frac{1}{\varphi_{x,n}(\kappa(s))}
$$
이다.

(해가 된다) $t \in \mathbb{R}$에서 $\eta(t) = \Psi(\varphi_x(t))$라 하자. $i < n$이면 복제자 방정식의 (4)를 $j = n$으로 써서
$$
\begin{aligned}
\eta_i'(t) &= \eta_i(t)\bigl((A\varphi_x(t))_i \\
&\quad - (A\varphi_x(t))_n\bigr)
\end{aligned}
$$
를 얻는다. 그런데 $z \in M$이고 $v = \Psi(z)$이면
$$
\begin{aligned}
&(Az)_i - (Az)_n \\
&\quad = \sum_{j=1}^{n} (a_{i,j} - a_{n,j})z_j \\
&\quad = z_n\Bigl(r_i + \sum_{j=1}^{n-1} b_{i,j}v_j\Bigr)
\end{aligned}
$$
이므로 $\eta'(t) = \varphi_{x,n}(t)\,h(\eta(t))$이다. $s \in T$에서 $\gamma(s) = \eta(\kappa(s))$라 하면 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
\gamma'(s) &= \kappa'(s)\,\varphi_{x,n}(\kappa(s))\,h(\gamma(s)) \\
&= h(\gamma(s))
\end{aligned}
$$
이고 $\gamma(0) = \eta(0) = y$이다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (i)을 $t_1 = 0$으로 쓰면 $T \subseteq J_y$이고 모든 $s \in T$에서 $\gamma(s) = \theta_y(s)$이다. $s = \tau(t)$를 넣으면 $\Psi(\varphi_x(t)) = \theta_y(\tau(t))$를 얻는다.

($T = J_y$) $z = \varphi_x(\kappa(s))$에 $\sigma(\Psi(z)) = 1/z_n$을 쓰면 $s \in T$에서
$$
\kappa'(s) = \sigma(\theta_y(s))
$$
이다. $T \ne J_y$라 하고 $J_y - T$의 원소 $b$를 잡자. $T$와 $J_y$는 $0$을 품는 구간이므로, $0 < b$이면 $T$의 모든 원소는 $b$보다 작고, $b < 0$이면 $T$의 모든 원소는 $b$보다 크다. 앞의 경우에 $\sigma(\theta_y(s))$는 닫힌구간 $[0, b]$에서 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 그 구간에서 어떤 실수 $C$ 이하이다. $\kappa$는 연속미분가능하고 $\kappa(0) = 0$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]에 의해 $0 \le s$인 모든 $s \in T$에서
$$
\begin{aligned}
\kappa(s) &= \int_0^s \sigma(\theta_y(w))\,dw \\
&\le Cb
\end{aligned}
$$
이고, $s < 0$이면 $\kappa(s) < 0$이므로 $\kappa$의 값은 위로 유계이다. 이것은 $\kappa(T) = \mathbb{R}$에 모순이다. $b < 0$이면 $[b, 0]$에서 같은 논법으로 $\kappa$의 값이 아래로 유계가 되어 모순이다. 따라서 $T = J_y$이고, $\kappa' = \sigma \circ \theta_y$와 $\kappa(0) = 0$에서 $\kappa$의 식을 얻는다. $\tau$가 $\mathbb{R}$를 $J_y$ 전체로 보내므로 $x$의 궤도의 상은 $y$의 궤도이다.

**(3)** (i) [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (i)에 의해 평형점인 것은 정확히 궤도가 한 점일 때이다. $\Psi$는 단사이고 (2)에 의해 $q$의 궤도의 상이 $\Psi(q)$의 궤도이므로, 둘 가운데 하나가 한 점이면 다른 하나도 그렇다.

(ii) $y = \Psi(x)$라 하자. $\varphi_x(t)$가 $q$로 수렴한다고 하자. $\varphi_{x,n}(t)$는 양수 $q_n$으로 수렴하므로 $0 \le t_0$인 $t_0$이 있어 $t_0 \le t$이면 $\frac{1}{2}q_n \le \varphi_{x,n}(t)$이다. 따라서
$$
\tau(t) \ge \tau(t_0) + \frac{1}{2}q_n(t - t_0)
$$
이고 $J_y = \tau(\mathbb{R})$는 위로 유계가 아니다. 실수 $K$에 대하여 $\tau(K) < s$이면 $K < \kappa(s)$이므로, $s$가 $\infty$로 갈 때 $\varphi_x(\kappa(s))$는 $q$로 수렴하고, $\Psi$가 연속이므로 $\theta_y(s) = \Psi(\varphi_x(\kappa(s)))$는 $\Psi(q)$로 수렴한다.

거꾸로 $\theta_y(s)$가 $\Psi(q)$로 수렴한다고 하자. 수렴의 정의에 의해 $J_y$는 위로 유계가 아니므로, 모든 실수 $K$에 대하여 $\max\{K, 0\}$은 $J_y$의 원소이고, $\kappa(\max\{K, 0\}) < t$이면 $K < \tau(t)$이다. 따라서 $t$가 $\infty$로 갈 때 $\theta_y(\tau(t))$는 $\Psi(q)$로 수렴하고, $\Psi^{-1}$이 연속이므로 $\varphi_x(t) = \Psi^{-1}(\theta_y(\tau(t)))$는 $q$로 수렴한다.

**(4)** (i) 마지막 행이 $0$이면 $a_{i,n} - a_{n,n} = a_{i,n} = r_i$이고 $a_{i,j} - a_{n,j} = a_{i,j} = b_{i,j}$이다.

(ii) $d_{i,j} = a'_{i,j} - a_{i,j}$라 하자. 두 행렬에서 나오는 $r$와 $B$가 같은 것은 정확히 모든 $i < n$과 $j \le n$에서 $a'_{i,j} - a'_{n,j} = a_{i,j} - a_{n,j}$, 곧 $d_{i,j} = d_{n,j}$일 때이다. 이것은 $c_j = d_{n,j}$로 두었을 때 모든 $i$, $j$에서 $d_{i,j} = c_j$라는 말이다. 거꾸로 그런 $c$가 있으면 $d_{i,j} = c_j = d_{n,j}$이다.
:::

## 예시와 반례

:::example[두 종이 경쟁하는 방정식을 비율로 옮기기]
[[competitive-lotka-volterra-classification|경쟁 모형의 네 가지 결말]]의 방정식에서 만든 수 $a = b = \frac{1}{2}$, $\rho = 1$을 잡으면 $r = (1, 1)$, $B = \begin{pmatrix} -1 & -\frac{1}{2} \\ -\frac{1}{2} & -1 \end{pmatrix}$입니다. (4)의 (i)이 주는 행렬은
$$
A = \begin{pmatrix} -1 & -\frac{1}{2} & 1 \\ -\frac{1}{2} & -1 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$
입니다. 그 항목의 (4)에 의해 두 종이 모두 있는 해는 $\bigl(\frac{2}{3}, \frac{2}{3}\bigr)$으로 수렴합니다. $\Psi^{-1}$로 옮기면 $\frac{3}{7}\bigl(\frac{2}{3}, \frac{2}{3}, 1\bigr) = \bigl(\frac{2}{7}, \frac{2}{7}, \frac{3}{7}\bigr)$이고, (3)의 (ii)에 의해 이 복제자 방정식에서 세 종류가 모두 있는 해는 모두 이 점으로 수렴합니다.
:::

:::example[유한한 시각에 끝나는 해]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이면 $r_1 = 0$, $b_{1,1} = 1$이므로 로트카–볼테라 방정식은 $y' = y^2$입니다. $y = 1$에서 출발한 해는 $\theta_y(s) = \frac{1}{1 - s}$이고 $J_y$는 $1$보다 작은 실수 전체입니다. 복제자 방정식에서는 $x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$에서 출발한 해가 모든 시각에서 있습니다. (2)에 의하면
$$
\kappa(s) = s - \ln(1 - s)
$$
이고, $s$가 $1$에 가까워지면 이 값은 한없이 커집니다. 복제자 방정식의 (5)의 (iii)에 의해 이 해는 $e_1$로 가는데, $e_1$은 둘째 좌표가 $0$이라 $M$의 점이 아닙니다.
:::

:::counterexample[시각을 바꾸지 않으면 해가 맞지 않습니다]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 로트카–볼테라 방정식은 $y' = y$이고 $y = 1$에서 출발한 해의 도함수는 시각 $0$에서 $1$입니다. $x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$에서 출발한 복제자 방정식의 해를 $\Psi$로 옮기면, $x_2$가 곱해지므로 도함수는 시각 $0$에서 $\frac{1}{2}$입니다. 두 해는 같은 길을 다른 빠르기로 지나갑니다.
:::

## 확인 질문

:::check[$n = 2$일 때 $r_1$과 $b_{1,1}$을 복제자 방정식의 (5)의 $\alpha$, $\beta$로 적어 보세요. 로트카–볼테라 방정식의 양수인 평형점은 언제 있습니까?]
$r_1 = a_{1,2} - a_{2,2} = -\beta$이고 $b_{1,1} = a_{1,1} - a_{2,1} = \alpha$이므로 방정식은 $y' = y(-\beta + \alpha y)$입니다. $\alpha \ne 0$이면 $y = \frac{\beta}{\alpha}$가 양수일 때, 곧 $\alpha$와 $\beta$의 부호가 같을 때 양수인 평형점이 하나 있습니다. $\Psi^{-1}$로 옮기면 첫째 좌표가 $\frac{\beta}{\alpha + \beta} = p$입니다. $\alpha = 0$이면 $\beta = 0$일 때만 양수인 평형점이 있고, 그때는 모든 양수가 평형점입니다.
:::

:::check[$e_n$과 $e_1$은 $\Psi$로 어디에 대응합니까?]
$e_n$의 마지막 좌표는 $1$이고 나머지는 $0$이므로 $\Psi(e_n) = 0$입니다. 로트카–볼테라 방정식에서 종이 하나도 없는 평형점입니다. $e_1$은 마지막 좌표가 $0$이므로 $M$의 점이 아니고 대응하는 점이 없습니다. $e_1$을 보려면 번호를 바꾸어 다른 종류를 잣대로 삼으면 됩니다.
:::
