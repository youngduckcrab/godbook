---
title: 복제자 방정식
title_en: The Replicator Equation
aliases: [복제자 동역학, 리플리케이터 방정식, replicator equation, replicator dynamics]
kind: theorem
field: mathematical-biology
msc: ["92D25", "91A22", "34C05"]
level: undergrad
proof: full
summary: "여러 종류의 비율이 평균보다 높은 이득을 얻는 만큼 늘어나는 방정식을 정의한다. 비율의 합이 1 로 유지되고 없던 종류가 생겨나지 않는다는 것, 평형점의 판정, 두 비율의 비가 변하는 식을 증명하고, 종류가 둘일 때 해가 어디로 가는지를 모두 정한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, derivative, derivative-rules, exponential-function, oriented-integral, limit-at-infinity, matrix, matrix-vector-product, standard-basis, standard-inner-product, compact-space, matrix-game, entropy-of-a-finite-distribution, continuously-differentiable-map, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, first-order-linear-equation, equilibrium-and-stability, autonomous-scalar-equation, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system, population-equation-in-product-form, weighted-am-gm-inequality]
sources:
  - ref: bratus-replicator-systems
    loc: "1.1절 식 (1.5)와 단체 S_n (p.4), 1.2절 독립 복제의 식 (1.6)과 그 계산 (pp.5–6), 식 (1.12) (p.10), 1.3절 Proposition 1.3.5와 그 증명 (pp.13–14)"
    checked: original
    note: "출처는 비율의 벡터를 u 로 쓰고, 해가 단체에 머문다는 것을 증명 없이 적는다. 이 항목은 그것을 (1)에서 증명한다. 식 (1.12)는 모든 좌표가 양수인 평형점에서 Au 의 좌표가 모두 같다는 것이고 (3)의 (iii)에 해당한다. (4)의 도함수는 Proposition 1.3.5 의 증명에 있는 식이고, 이 항목은 거기에 적분 꼴을 더했다. Proposition 1.3.5 는 늘 이득이 낮은 종류의 비율이 0 으로 간다는 것이며, 예시 '늘 뒤지는 종류는 사라집니다'가 그것을 다룬다. 예시 '이득이 상대와 상관없을 때'는 1.2절의 독립 복제와 같은 대상이고, 출처도 두 비율의 비로 가장 큰 계수를 가진 종만 남는다는 것을 보인다(p.6)."
  - ref: baez-pollard-relative-entropy
    loc: "2절 식 (4) (p.4), 3절의 이득이 일차식인 경우 (p.5)"
    checked: original
    note: "출처는 일반적인 적합도에 대한 복제자 방정식을 먼저 세우고, 3절에서 적합도를 행렬로 정하는 경우로 좁힌다. 이 항목의 방정식은 뒤의 것이다."
  - ref: hong-pego-lotka-volterra
    loc: "6절 식 (34) (p.21), 변환 (i), (ii) (p.22)"
    checked: original
    note: "출처의 첨자는 0 부터 시작한다. 변환 (i)은 행렬의 열마다 상수를 더해도 해가 같다는 것을 증명 없이 적은 것이다. 변환 (ii)는 행렬의 오른쪽에 대각성분이 양수인 대각행렬을 곱하는 것이며, 해의 시각이 바뀐다. (2)에서 행렬에 양수를 곱하는 것은 그 대각성분이 모두 같은 경우에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 적분 부등식의 인용을 고치고 예의 선형화를 계산으로 맞추었다. 지휘자가 진술·증명과 반례의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $A$는 $(i, j)$ 성분이 $a_{i,j}$인 $n \times n$ 실[[matrix|행렬]]이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이고, $\operatorname{Mix}_n$과 $\mathbf{1}_n$은 [[matrix-game|행렬 게임]], $x \in \operatorname{Mix}_n$의 지지집합 $\operatorname{supp} x = \{i : 0 < x_i\}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. 모든 $i$에서 $0 < x_i$인 $x \in \operatorname{Mix}_n$을 $\operatorname{Mix}_n$의 **안쪽 점**이라 한다.

**복제자 방정식.** $x \in \mathbb{R}^n$에서의 값의 $i$번째 성분이
$$
f_i(x) = x_i\bigl((Ax)_i - \langle x, Ax \rangle\bigr)
$$
인 함수를 $f : \mathbb{R}^n \to \mathbb{R}^n$이라 하자. $x' = f(x)$를 $A$가 정하는 **복제자 방정식**(replicator equation)이라 한다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고, 이 방정식은 [[population-equation-in-product-form|성장률이 곱해진 방정식]]이며 $i$번째 성장률은 $g_i(x) = (Ax)_i - \langle x, Ax \rangle$이다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점은 평형점과 점근 안정의 것이고, $\varphi_x(t)$의 $i$번째 성분을 $\varphi_{x,i}(t)$로 쓴다. 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다.

$x \in \operatorname{Mix}_n$일 때 $x_i$를 $i$번째 종류의 비율, $(Ax)_i$를 그 종류의 **이득**, $\langle x, Ax \rangle = x_1(Ax)_1 + \cdots + x_n(Ax)_n$을 **평균 이득**으로 읽는다.

다음이 성립한다. $x \in \operatorname{Mix}_n$이다.

1. (비율로 남는다)
   - (i) $\operatorname{Mix}_n$은 불변이고 $I_x = \mathbb{R}$이다.
   - (ii) 모든 실수 $t$에서 $\operatorname{supp} \varphi_x(t) = \operatorname{supp} x$이다. 따라서 $\{1, \dots, n\}$의 부분집합 $J$마다 $\{y \in \operatorname{Mix}_n : \operatorname{supp} y = J\}$와 $\{y \in \operatorname{Mix}_n : \operatorname{supp} y \subseteq J\}$는 불변이다. 특히 $\operatorname{Mix}_n$의 안쪽 점 전체의 집합은 불변이다.
2. (행렬 바꾸기) $\lambda$가 실수, $c \in \mathbb{R}^n$이고 $A'$이 $(i, j)$ 성분이 $\lambda a_{i,j} + c_j$인 $n \times n$ 행렬이라 하자. $A'$이 정하는 복제자 방정식의 $x$에서 출발한 최대 해는 $t \in \mathbb{R}$에서의 값이 $\varphi_x(\lambda t)$인 함수이다. 특히 $\lambda = 1$이면 두 방정식은 $\operatorname{Mix}_n$의 점에서 출발한 해가 같다.
3. (평형점)
   - (i) $x$가 평형점인 것은 정확히 모든 $i \in \operatorname{supp} x$에서 $(Ax)_i = \langle x, Ax \rangle$일 때이고, 또 정확히 $i \in \operatorname{supp} x$인 $(Ax)_i$가 모두 같을 때이다.
   - (ii) $e_1, \dots, e_n$은 모두 평형점이다.
   - (iii) $x$가 안쪽 점이면, $x$가 평형점인 것은 정확히 $Ax = c\,\mathbf{1}_n$인 실수 $c$가 있을 때이다. 이때 $c = \langle x, Ax \rangle$이다.
4. (비의 변화) $j \in \operatorname{supp} x$라 하고 $i \in \{1, \dots, n\}$이라 하자. $t \in \mathbb{R}$에서의 값이 $\rho(t) = \varphi_{x,i}(t)/\varphi_{x,j}(t)$인 함수 $\rho$는 미분가능하고, 모든 실수 $t$에서
   $$
   \rho'(t) = \rho(t)\bigl((A\varphi_x(t))_i - (A\varphi_x(t))_j\bigr)
   $$
   이며
   $$
   \begin{aligned}
   \rho(t) &= \frac{x_i}{x_j}\exp\Bigl(\int_0^t \bigl((A\varphi_x(s))_i \\
   &\qquad - (A\varphi_x(s))_j\bigr)\,ds\Bigr)
   \end{aligned}
   $$
   이다.
5. (종류가 둘일 때) $n = 2$이고
   $$
   \begin{aligned}
   \alpha &= a_{1,1} - a_{2,1}, \\
   \beta &= a_{2,2} - a_{1,2}
   \end{aligned}
   $$
   라 하자. $u = \varphi_{x,1}$은 모든 실수 $t$에서
   $$
   \begin{aligned}
   u'(t) &= u(t)(1 - u(t)) \\
   &\quad \cdot \bigl(\alpha u(t) - \beta(1 - u(t))\bigr)
   \end{aligned}
   $$
   를 만족한다. $x$가 안쪽 점, 곧 $0 < x_1 < 1$이라 하자. $\alpha$와 $\beta$가 모두 양수이거나 모두 음수이면 $p = \frac{\beta}{\alpha + \beta}$로 둔다. 이때 $0 < p < 1$이다.
   - (i) $0 < \alpha$이고 $0 < \beta$이면 $(p, 1 - p)$는 평형점이다. $t$가 $\infty$로 갈 때 $\varphi_x(t)$는 $x_1 < p$이면 $e_2$로, $p < x_1$이면 $e_1$로 수렴한다.
   - (ii) $\alpha < 0$이고 $\beta < 0$이면 $(p, 1 - p)$는 평형점이고, $t$가 $\infty$로 갈 때 $\varphi_x(t)$는 $(p, 1 - p)$로 수렴한다.
   - (iii) $0 \le \alpha$, $\beta \le 0$이고 둘이 모두 $0$인 것은 아니면, $t$가 $\infty$로 갈 때 $\varphi_x(t)$는 $e_1$로 수렴한다.
   - (iv) $\alpha \le 0$, $0 \le \beta$이고 둘이 모두 $0$인 것은 아니면, $t$가 $\infty$로 갈 때 $\varphi_x(t)$는 $e_2$로 수렴한다.
   - (v) $\alpha = \beta = 0$이면 $\operatorname{Mix}_2$의 모든 점이 평형점이다.
:::

:::english
Let $n$ be a natural number and let $A$ be a real $n \times n$ matrix whose $(i, j)$ entry is $a_{i,j}$. $\langle \cdot, \cdot \rangle$ is the standard inner product, $e_1, \dots, e_n$ is the standard basis, $\operatorname{Mix}_n$ and $\mathbf{1}_n$ are those of the entry on matrix games, and the support $\operatorname{supp} x = \{i : 0 < x_i\}$ of $x \in \operatorname{Mix}_n$ is that of the entry on the entropy of a finite distribution. A point $x \in \operatorname{Mix}_n$ with $0 < x_i$ for every $i$ is called an **interior point** of $\operatorname{Mix}_n$.

**The replicator equation.** Let $f : \mathbb{R}^n \to \mathbb{R}^n$ be the function whose value at $x \in \mathbb{R}^n$ has $i$-th component
$$
f_i(x) = x_i\bigl((Ax)_i - \langle x, Ax \rangle\bigr).
$$
We call $x' = f(x)$ the **replicator equation** determined by $A$. The function $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability, and the equation is a population equation in product form whose $i$-th growth rate is $g_i(x) = (Ax)_i - \langle x, Ax \rangle$. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$ and equilibrium points are those of the entry on equilibrium points and asymptotic stability, and the $i$-th component of $\varphi_x(t)$ is written $\varphi_{x,i}(t)$. Invariance is that of the entry on invariant sets of an autonomous system.

For $x \in \operatorname{Mix}_n$ we read $x_i$ as the share of the $i$-th type, $(Ax)_i$ as the **payoff** of that type, and $\langle x, Ax \rangle = x_1(Ax)_1 + \cdots + x_n(Ax)_n$ as the **mean payoff**.

The following hold. Here $x \in \operatorname{Mix}_n$.

1. (Shares remain shares)
   - (i) $\operatorname{Mix}_n$ is invariant and $I_x = \mathbb{R}$.
   - (ii) $\operatorname{supp} \varphi_x(t) = \operatorname{supp} x$ for every real $t$. Hence for every subset $J$ of $\{1, \dots, n\}$ the sets $\{y \in \operatorname{Mix}_n : \operatorname{supp} y = J\}$ and $\{y \in \operatorname{Mix}_n : \operatorname{supp} y \subseteq J\}$ are invariant. In particular the set of all interior points of $\operatorname{Mix}_n$ is invariant.
2. (Changing the matrix) Let $\lambda$ be a real number, $c \in \mathbb{R}^n$, and let $A'$ be the $n \times n$ matrix whose $(i, j)$ entry is $\lambda a_{i,j} + c_j$. The maximal solution starting at $x$ of the replicator equation determined by $A'$ is the function whose value at $t \in \mathbb{R}$ is $\varphi_x(\lambda t)$. In particular, if $\lambda = 1$, the two equations have the same solutions starting at points of $\operatorname{Mix}_n$.
3. (Equilibrium points)
   - (i) $x$ is an equilibrium point exactly when $(Ax)_i = \langle x, Ax \rangle$ for every $i \in \operatorname{supp} x$, and also exactly when the numbers $(Ax)_i$ with $i \in \operatorname{supp} x$ are all equal.
   - (ii) $e_1, \dots, e_n$ are all equilibrium points.
   - (iii) If $x$ is an interior point, then $x$ is an equilibrium point exactly when there is a real number $c$ with $Ax = c\,\mathbf{1}_n$. In that case $c = \langle x, Ax \rangle$.
4. (How ratios change) Let $j \in \operatorname{supp} x$ and $i \in \{1, \dots, n\}$. The function $\rho$ whose value at $t \in \mathbb{R}$ is $\rho(t) = \varphi_{x,i}(t)/\varphi_{x,j}(t)$ is differentiable, and for every real $t$
   $$
   \rho'(t) = \rho(t)\bigl((A\varphi_x(t))_i - (A\varphi_x(t))_j\bigr)
   $$
   and
   $$
   \begin{aligned}
   \rho(t) &= \frac{x_i}{x_j}\exp\Bigl(\int_0^t \bigl((A\varphi_x(s))_i \\
   &\qquad - (A\varphi_x(s))_j\bigr)\,ds\Bigr).
   \end{aligned}
   $$
5. (Two types) Let $n = 2$ and
   $$
   \begin{aligned}
   \alpha &= a_{1,1} - a_{2,1}, \\
   \beta &= a_{2,2} - a_{1,2}.
   \end{aligned}
   $$
   The function $u = \varphi_{x,1}$ satisfies, for every real $t$,
   $$
   \begin{aligned}
   u'(t) &= u(t)(1 - u(t)) \\
   &\quad \cdot \bigl(\alpha u(t) - \beta(1 - u(t))\bigr).
   \end{aligned}
   $$
   Let $x$ be an interior point, that is, $0 < x_1 < 1$. If $\alpha$ and $\beta$ are both positive or both negative, put $p = \frac{\beta}{\alpha + \beta}$. Then $0 < p < 1$.
   - (i) If $0 < \alpha$ and $0 < \beta$, then $(p, 1 - p)$ is an equilibrium point. As $t$ tends to $\infty$, $\varphi_x(t)$ converges to $e_2$ if $x_1 < p$ and to $e_1$ if $p < x_1$.
   - (ii) If $\alpha < 0$ and $\beta < 0$, then $(p, 1 - p)$ is an equilibrium point, and $\varphi_x(t)$ converges to $(p, 1 - p)$ as $t$ tends to $\infty$.
   - (iii) If $0 \le \alpha$, $\beta \le 0$ and they are not both $0$, then $\varphi_x(t)$ converges to $e_1$ as $t$ tends to $\infty$.
   - (iv) If $\alpha \le 0$, $0 \le \beta$ and they are not both $0$, then $\varphi_x(t)$ converges to $e_2$ as $t$ tends to $\infty$.
   - (v) If $\alpha = \beta = 0$, then every point of $\operatorname{Mix}_2$ is an equilibrium point.
:::

## 직관

여러 종류가 섞여 있고 둘씩 만나 이득을 주고받는다고 해 봅시다. $i$번째 종류가 $j$번째 종류를 만나면 $a_{i,j}$를 얻습니다. 지금의 비율이 $x$이면 $i$번째 종류가 얻는 이득의 평균은 $(Ax)_i$이고, 전체의 평균은 $\langle x, Ax \rangle$입니다. 복제자 방정식은 평균보다 많이 얻는 종류의 비율은 늘고 적게 얻는 종류의 비율은 준다고 적은 식입니다. 늘어나는 빠르기는 평균과의 차이에 지금의 비율을 곱한 것입니다.

평균을 빼는 까닭은 비율의 합을 $1$로 지키는 데 있습니다. 모두가 똑같이 많이 얻으면 비율은 변하지 않아야 합니다. 그래서 상대 $j$를 만난 모두에게 똑같이 $c_j$를 더 주어도 비율의 움직임은 그대로입니다. 이것이 (2)이고, 행렬의 대각성분을 모두 $0$으로 만드는 따위의 손질을 마음 놓고 할 수 있게 해 줍니다.

두 종류만 견주면 평균은 아예 사라집니다. 비 $x_i/x_j$의 성장률은 두 이득의 차이뿐입니다. 평형점은 지금 있는 종류들의 이득이 모두 같은 상태입니다. 없는 종류의 이득은 묻지 않습니다. 없는 종류가 더 많이 얻을 수 있는 자리여도, 아무도 들어오지 않으면 그대로 멈춰 있습니다.

종류가 둘이면 해가 가는 모습은 $\alpha$와 $\beta$의 부호로 나뉩니다. $\alpha$는 모두가 첫째 종류일 때 첫째 종류가 둘째보다 더 얻는 양이고, $\beta$는 모두가 둘째 종류일 때 둘째 종류가 첫째보다 더 얻는 양입니다. 둘 다 양수이면 어느 쪽이든 자기가 충분히 많을 때 유리하므로, 처음 비율이 경계값 $p$와 꼭 같지 않은 한 한 종류로 쏠립니다. 둘 다 음수이면 자기가 적을 때 유리하므로 둘이 함께 남습니다.

## 증명

:::idea
좌표의 합과 $1$의 차이가 동차 선형 방정식을 만족하므로, 처음에 $0$이면 늘 $0$이다. 좌표의 부호는 성장률이 곱해진 방정식의 일반 사실에서 나온다. 종류가 둘이면 한 좌표만 남은 한 변수 방정식의 부호를 본다.
:::

:::hint
$f_1(x) + \cdots + f_n(x)$를 계산하고, $x$의 좌표의 합을 $s$로 놓아 묶어 본다.
:::

:::hint
$n = 2$이면 $(Ax)_1 - \langle x, Ax \rangle = x_2\bigl((Ax)_1 - (Ax)_2\bigr)$이다.
:::

:::proof
**(가정의 확인)** $(Ax)_i$와 $\langle x, Ax \rangle$는 좌표 함수의 곱의 상수배를 더한 것이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $g_i$는 연속미분가능하고, 성분이 $g_1, \dots, g_n$인 $g : \mathbb{R}^n \to \mathbb{R}^n$도 그렇다. [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 $g$는 평형점과 점근 안정의 가정을 만족하고, 따라서 성분이 $x_i\,g_i(x)$인 $f$도 그렇다. 아래에서 성장률이 곱해진 방정식의 (1), (4)를 "곱 꼴의 (1)", "곱 꼴의 (4)"라 한다.

**(1)** $x \in \operatorname{Mix}_n$이고 $t \in I_x$에서 $s(t) = \langle \mathbf{1}_n, \varphi_x(t) \rangle$라 하자. 모든 $y \in \mathbb{R}^n$에서
$$
\begin{aligned}
&f_1(y) + \cdots + f_n(y) \\
&\quad = \langle y, Ay \rangle - \langle \mathbf{1}_n, y \rangle\langle y, Ay \rangle \\
&\quad = (1 - \langle \mathbf{1}_n, y \rangle)\langle y, Ay \rangle
\end{aligned}
$$
이므로 $v = 1 - s$는 $I_x$ 위에서
$$
v'(t) = -\langle \varphi_x(t), A\varphi_x(t) \rangle\,v(t)
$$
를 만족한다. 이것은 계수가 연속인 동차 1계 선형 방정식이고 $v(0) = 0$이므로, [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (4)의 (iii)에 의해 $v$는 늘 $0$이다. 곧 $s(t) = 1$이다. 곱 꼴의 (1)에 의해 $x_i = 0$이면 $\varphi_{x,i}$는 늘 $0$이고 $0 < x_i$이면 $\varphi_{x,i}$는 늘 양수이다. 그러므로 모든 $t \in I_x$에서 $\varphi_x(t) \in \operatorname{Mix}_n$이고 $\operatorname{supp} \varphi_x(t) = \operatorname{supp} x$이다. 앞의 것은 $\operatorname{Mix}_n$이 불변이라는 말이다. $\operatorname{Mix}_n$은 행렬 게임의 (1)의 (ii)에 의해 콤팩트이므로 자율 연립 방정식의 불변집합의 (4)에 의해 $I_x = \mathbb{R}$이다. 지지집합이 변하지 않으므로 (ii)의 집합들은 불변이고, 안쪽 점 전체의 집합은 $J = \{1, \dots, n\}$일 때의 첫째 집합이다.

**(2)** $A'$이 정하는 방정식의 오른쪽을 $\tilde{f}$라 하자. $y \in \operatorname{Mix}_n$이면 $A'y = \lambda Ay + \langle c, y \rangle\mathbf{1}_n$이고 $\langle y, \mathbf{1}_n \rangle = 1$이므로
$$
\begin{aligned}
&(A'y)_i - \langle y, A'y \rangle \\
&\quad = \lambda(Ay)_i + \langle c, y \rangle \\
&\qquad - \lambda\langle y, Ay \rangle - \langle c, y \rangle
\end{aligned}
$$
이고, 따라서 $\tilde{f}(y) = \lambda f(y)$이다. $t \in \mathbb{R}$에서 $\psi(t) = \varphi_x(\lambda t)$라 하면 (1)에 의해 $\psi(t) \in \operatorname{Mix}_n$이고 $\psi'(t) = \lambda f(\psi(t)) = \tilde{f}(\psi(t))$이며 $\psi(0) = x$이다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (i)을 $t_1 = 0$으로 쓰면 $\psi$는 $x$에서 출발한 최대 해의 $\mathbb{R}$로의 제한, 곧 그 최대 해이다.

**(3)** (i) 첫째 판정은 곱 꼴의 (4)이다. $i \in \operatorname{supp} x$인 $(Ax)_i$가 모두 $c$와 같으면
$$
\langle x, Ax \rangle = \sum_{i=1}^{n} x_i(Ax)_i = c\sum_{i=1}^{n} x_i = c
$$
이다. $x_i = 0$인 항은 합에 이바지하지 않기 때문이다. 따라서 첫째 판정이 성립한다. 거꾸로 첫째 판정이 성립하면 그 수들은 모두 $\langle x, Ax \rangle$로 같다.

(ii) $\operatorname{supp} e_k = \{k\}$이므로 (i)의 둘째 판정이 성립한다.

(iii) $\operatorname{supp} x = \{1, \dots, n\}$이므로 (i)에서 바로 나온다.

**(4)** (1)에 의해 $\varphi_{x,j}$는 늘 양수이다. 몫의 도함수를 계산하면
$$
\begin{aligned}
\rho' &= \frac{\varphi_{x,i}'\,\varphi_{x,j} - \varphi_{x,i}\,\varphi_{x,j}'}{\varphi_{x,j}^2} \\
&= \rho\bigl(g_i(\varphi_x) - g_j(\varphi_x)\bigr)
\end{aligned}
$$
이고, $g_i(y) - g_j(y) = (Ay)_i - (Ay)_j$이므로 첫째 식을 얻는다. 이것은 계수가 연속인 동차 1계 선형 방정식이고 $\rho(0) = x_i/x_j$이므로, 1계 선형 방정식과 적분인자의 (4)의 (ii)에서 둘째 식을 얻는다.

**(5)** $y \in \operatorname{Mix}_2$이면 $y_2 = 1 - y_1$이고
$$
\begin{aligned}
&(Ay)_1 - \langle y, Ay \rangle \\
&\quad = (1 - y_1)(Ay)_1 - y_2(Ay)_2 \\
&\quad = y_2\bigl((Ay)_1 - (Ay)_2\bigr) \\
&\quad = (1 - y_1)\bigl(\alpha y_1 - \beta(1 - y_1)\bigr)
\end{aligned}
$$
이다. 여기에 $y = \varphi_x(t)$를 넣고 $u(t)$를 곱하면 $u$의 방정식을 얻는다. 실수 $z$에서
$$
\begin{aligned}
\ell(z) &= \alpha z - \beta(1 - z), \\
h(z) &= z(1 - z)\,\ell(z)
\end{aligned}
$$
라 하자. $h$는 다항식이므로 평형점과 점근 안정의 (4)의 (v)에 의해 한 변수 방정식 $z' = h(z)$를 $J = \mathbb{R}$에서 생각할 수 있다. $u$는 $\mathbb{R}$ 위에서 이 방정식의 해이므로, 평형점과 점근 안정의 (4)와 자율 연립 방정식의 흐름의 (8)의 (i)에 의해 $u$는 $x_1$에서 출발한 최대 해이다.

$\ell$은 일차 이하의 식이고 $\ell(0) = -\beta$, $\ell(1) = \alpha$이며, $0 < z < 1$에서 $h(z)$와 $\ell(z)$는 부호가 같다. $h(0) = h(1) = 0$이다. 아래에서는 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (2)의 (iv)와 (4)의 (i)을 쓴다. 이것에 의하면 $0 < h(x_1)$일 때 $u(t)$는 $x_1$보다 큰 $h$의 근 가운데 가장 작은 것으로, $h(x_1) < 0$일 때 $x_1$보다 작은 근 가운데 가장 큰 것으로 수렴한다.

$\alpha$와 $\beta$의 부호가 같으면 $0 < p < 1$이고 $\ell(z) = (\alpha + \beta)(z - p)$이다. $h(p) = 0$이므로 $u$의 방정식을 얻은 계산에 의해 $f_1(p, 1 - p) = 0$이고, $\operatorname{Mix}_2$에서 $f_1 + f_2 = 0$이므로 $(p, 1 - p)$는 평형점이다.

- (i) $0 < z < p$이면 $h(z) < 0$이고 $p < z < 1$이면 $0 < h(z)$이다. 따라서 $x_1 < p$이면 $u(t)$는 $0$으로, $p < x_1$이면 $1$로 수렴한다.
- (ii) $0 < z < p$이면 $0 < h(z)$이고 $p < z < 1$이면 $h(z) < 0$이다. 따라서 $x_1 \ne p$이면 $u(t)$는 $p$로 수렴하고, $x_1 = p$이면 $u$는 상수 $p$이다.
- (iii) $\ell(0)$과 $\ell(1)$은 $0$ 이상이고 적어도 하나가 양수이므로, $0 < z < 1$이면 $\ell(z) = (1 - z)\ell(0) + z\ell(1)$은 양수이다. 따라서 $u(t)$는 $1$로 수렴한다.
- (iv) 같은 식에 의해 $0 < z < 1$에서 $\ell(z) < 0$이므로 $u(t)$는 $0$으로 수렴한다.
- (v) $\ell$이 늘 $0$이므로 $\operatorname{Mix}_2$에서 $f_1 = 0$이고 $f_2 = -f_1 = 0$이다.

실수 $c$가 $0 \le c \le 1$이고 $q = (c, 1 - c)$이면 $\lVert \varphi_x(t) - q \rVert = \sqrt{2}\,|u(t) - c|$이므로, $u(t)$가 $c$로 수렴하는 것과 $\varphi_x(t)$가 $q$로 수렴하는 것은 같다.
:::

## 예시와 반례

:::example[이득이 상대와 상관없을 때]
$A$의 $i$번째 행의 성분이 모두 $b_i$이면 $x \in \operatorname{Mix}_n$에서 $(Ax)_i = b_i$입니다. 비는 (4)에 의해
$$
\frac{\varphi_{x,i}(t)}{\varphi_{x,j}(t)} = \frac{x_i}{x_j}\exp\bigl((b_i - b_j)t\bigr)
$$
로 정해집니다. 만든 수로 $b = (3, 2, 1)$이면 첫째 종류가 처음에 아무리 적어도 $0$만 아니면, 나머지 두 종류의 첫째 종류에 대한 비가 모두 $0$으로 가므로 해는 $e_1$로 수렴합니다.
:::

:::example[늘 뒤지는 종류는 사라집니다]
모든 $k$에서 $a_{i,k} < a_{j,k}$인 $i$, $j$가 있고 $x_i$와 $x_j$가 모두 양수라고 합시다. $a_{j,k} - a_{i,k}$ 가운데 가장 작은 것을 $d$라 하면 $0 < d$이고, 모든 $y \in \operatorname{Mix}_n$에서 $(Ay)_i - (Ay)_j \le -d$입니다. (4)에 의해 $0 \le t$이면
$$
0 < \varphi_{x,i}(t) \le \frac{\varphi_{x,i}(t)}{\varphi_{x,j}(t)} \le \frac{x_i}{x_j}\exp(-dt)
$$
이므로 $i$번째 종류의 비율은 $0$으로 갑니다. $j$번째 종류가 끝까지 남는다는 뜻은 아닙니다. 더 나은 종류가 또 있을 수 있습니다.
:::

:::example[가위바위보에서는 세 비율의 곱이 변하지 않습니다]
$$
A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 0 \end{pmatrix}
$$
이면 모든 $x$에서 $\langle x, Ax \rangle = 0$이고 $(Ax)_1 + (Ax)_2 + (Ax)_3 = 0$입니다. 따라서 세 좌표의 곱 $x_1x_2x_3$을 해를 따라 미분하면 $x_1x_2x_3$에 세 성장률의 합 $0$을 곱한 것이 되어, 곱은 변하지 않습니다. 평형점인 안쪽 점은 (3)의 (iii)에 의해 $\bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$뿐이고 거기서 곱은 $\frac{1}{27}$입니다. [[weighted-am-gm-inequality|산술–기하 평균 부등식]]의 (2)에 의해 안쪽 점에서 곱이 $\frac{1}{27}$이 되는 것은 그 점뿐이므로, 다른 안쪽 점에서 출발한 해는 이 평형점으로도, 한 비율이 $0$인 점으로도 가지 않습니다.
:::

:::counterexample[비율이 아닌 점에서는 행렬을 바꾸면 해가 달라집니다]
(2)는 $\operatorname{Mix}_n$의 점에 대한 말입니다. $n = 1$이고 $A = (0)$이면 방정식은 $x' = 0$입니다. 모든 성분에 $1$을 더한 $A' = (1)$의 방정식은 $x' = x(x - x^2) = x^2(1 - x)$입니다. $\operatorname{Mix}_1 = \{e_1\}$, 곧 $x = 1$에서는 둘 다 멈춰 있지만 $x = 2$에서는 첫째만 멈춰 있습니다.
:::

:::counterexample[평형점이라고 해서 이득이 가장 높은 것은 아닙니다]
$n = 2$이고 $A = \begin{pmatrix} 0 & 0 \\ 1 & 1 \end{pmatrix}$이면 $e_1$은 (3)의 (ii)에 의해 평형점입니다. 그러나 $Ae_1 = (0, 1)$이므로 그 자리에서는 없는 둘째 종류의 이득이 더 높습니다. 여기서 $\alpha = -1$, $\beta = 1$이므로 (5)의 (iv)에 의해, 둘째 종류가 조금이라도 있으면 해는 $e_2$로 갑니다.
:::

## 확인 질문

:::check[$A = \begin{pmatrix} 1 & 5 \\ 2 & 3 \end{pmatrix}$이고 두 종류가 모두 있을 때 비율은 어디로 갑니까?]
$\alpha = 1 - 2 = -1$, $\beta = 3 - 5 = -2$로 둘 다 음수이므로 (5)의 (ii)에 해당합니다. $p = \frac{-2}{-3} = \frac{2}{3}$이고 해는 $\bigl(\frac{2}{3}, \frac{1}{3}\bigr)$로 수렴합니다. 그 점에서 두 이득은 $\frac{2}{3} + \frac{5}{3}$와 $\frac{4}{3} + 1$로 모두 $\frac{7}{3}$입니다.
:::

:::check[대각성분이 $a_{1,1}, \dots, a_{n,n}$인 행렬을, $\operatorname{Mix}_n$에서의 해를 바꾸지 않고 대각성분이 모두 $0$인 행렬로 바꿀 수 있습니까?]
있습니다. (2)에서 $\lambda = 1$, $c_j = -a_{j,j}$로 두면 됩니다. 새 행렬의 $(i, j)$ 성분은 $a_{i,j} - a_{j,j}$입니다. 상대가 $j$일 때의 이득을, $j$가 자기 자신을 만났을 때의 이득과 견준 값입니다.
:::
