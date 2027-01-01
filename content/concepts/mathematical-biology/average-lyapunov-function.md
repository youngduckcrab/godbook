---
title: 평균 랴푸노프 함수와 영속성
title_en: Average Lyapunov Functions and Permanence
aliases: [영속적인 복제자 방정식, 영속성, 평균 리아푸노프 함수, permanence, average Lyapunov function, permanent replicator equation]
kind: theorem
field: mathematical-biology
msc: ["92D25", "37C75", "34D05"]
level: undergrad
proof: full
summary: "모든 종류가 있는 해가 어디서 출발하든 결국 한 양수 이상의 비율로 남는다는 영속성을 정의하고 그 충분조건을 증명한다. 비율의 로그를 양수 무게로 더한 값의 변화율이, 경계의 점마다 어떤 시간 동안의 적분이 양수이면 복제자 방정식은 영속적이다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, finite-sum-of-reals, intermediate-value-theorem, oriented-integral, monotonicity-of-the-integral, linearity-of-the-integral, natural-logarithm, real-power, exponential-function, laws-of-logarithm, limit-at-infinity, matrix, matrix-vector-product, standard-inner-product, open-set-in-metric-space, compact-space, closed-subset-of-compact, heine-borel-in-rn, matrix-game, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, flow-of-an-autonomous-system, derivative-along-solutions, population-equation-in-product-form, replicator-equation, time-averages-of-the-replicator-equation]
sources:
  - ref: hofbauer-schreiber-invasion-graphs
    loc: "2.1절의 영속성의 정의 (p.3), 3절 조건 H (p.6)"
    checked: original
    note: "출처는 성장률이 곱해진 일반적인 방정식을 다루며, 모든 종이 있는 해가 어느 시각부터 경계와 만나지 않는 한 콤팩트 집합에 머물 때 영속적이라고 한다. 이 항목의 정의는 그것을 비율의 집합에 맞추어 적은 것이다. 조건 H 는 평균 랴푸노프 함수의 조건을 에르고딕 측도로 적은 것이고, 이 항목은 측도 대신 경계의 점마다 시간 구간 하나에서의 적분으로 조건을 적는다. 이 항목은 (2)와 (3)을 직접 증명한다."
  - ref: bratus-replicator-systems
    loc: "1.3절 Definition 1.3.1 (p.12)"
    checked: original
    note: "출처의 정의는 안쪽의 출발점을 먼저 정한 다음 양수 δ₀ 가 있다고 적으므로, 글자대로 읽으면 δ₀ 가 해에 따라 달라도 된다. 이 항목의 정의는 모든 안쪽 해에 통하는 δ 하나를 요구한다. 둘이 다르다는 것은 반례 '해에 따라 바닥이 다르면 영속적이 아닙니다'에서 보인다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 $2$ 이상인 자연수이고 $A$는 $n \times n$ 실[[matrix|행렬]]이다. $A$가 정하는 복제자 방정식 $x' = f(x)$, 그 최대 해 $\varphi_x$, $\operatorname{Mix}_n$과 그 안쪽 점은 [[replicator-equation|복제자 방정식]]의 것이고, 경계점과 안쪽 평형점은 [[time-averages-of-the-replicator-equation|복제자 방정식의 시간 평균과 안쪽 평형점]]의 것이다.

**영속적.** 복제자 방정식이 **영속적**(permanent)이라는 것은 정확히 다음을 만족하는 양수 $\delta$가 있을 때이다. $\operatorname{Mix}_n$의 모든 안쪽 점 $x$에 대하여 $0 \le t_0$인 실수 $t_0$이 있어, $t_0 \le t$인 모든 실수 $t$와 모든 $i$에서 $\delta \le \varphi_{x,i}(t)$이다. $\delta$는 $x$와 상관없이 하나이고 $t_0$은 $x$에 따라 달라도 된다. 이 성질을 **영속성**(permanence)이라 한다.

**평균 랴푸노프 함수.** $p \in \mathbb{R}^n$의 좌표가 모두 양수라 하자. $x \in \mathbb{R}^n$에서
$$
\begin{aligned}
G(x) &= \langle p, Ax \rangle \\
&\quad - (p_1 + \cdots + p_n)\langle x, Ax \rangle
\end{aligned}
$$
라 하고, $\operatorname{Mix}_n$의 안쪽 점 $x$에서
$$
L(x) = p_1\ln x_1 + \cdots + p_n\ln x_n
$$
이라 하자. 모든 경계점 $z$에 대하여
$$
0 < \int_0^T G(\varphi_z(t))\,dt
$$
인 양수 $T$가 있을 때, $x$에서의 값이 $\exp(L(x)) = x_1^{p_1} \cdots x_n^{p_n}$인 함수를 이 방정식의 **평균 랴푸노프 함수**(average Lyapunov function)라 한다. $T$는 $z$에 따라 달라도 된다.

다음이 성립한다.

1. (정의에서 바로 나오는 것)
   - (i) $x$가 안쪽 점이면 모든 실수 $t$에서
     $$
     \begin{aligned}
     &L(\varphi_x(t)) \\
     &\quad = L(x) + \int_0^t G(\varphi_x(s))\,ds
     \end{aligned}
     $$
     이다.
   - (ii) 복제자 방정식이 영속적이면 안쪽 평형점이 있다. 그것이 $q$ 하나뿐이면 모든 안쪽 점에서 출발한 해의 시간 평균은 $q$로 수렴한다.
2. (시간을 고르게 잡기) $K$가 $\operatorname{Mix}_n$의 콤팩트 부분집합이고, 모든 $z \in K$에 대하여 $G(\varphi_z(t))$의 $0$부터 $T$까지의 적분이 양수인 양수 $T$가 있다고 하자. 그러면 자연수 $m$과 $K \subseteq O$인 $\mathbb{R}^n$의 열린집합 $O$가 있어, 모든 $x \in \operatorname{Mix}_n \cap O$에 대하여
   $$
   \begin{aligned}
   &\frac{1}{m} \le T \le m, \\
   &\frac{1}{m} < \int_0^T G(\varphi_x(t))\,dt
   \end{aligned}
   $$
   인 실수 $T$가 있다.
3. (영속성의 충분조건) $\exp(L(x))$가 평균 랴푸노프 함수이면 복제자 방정식은 영속적이다.
:::

:::english
Let $n$ be a natural number with $n \ge 2$ and let $A$ be a real $n \times n$ matrix. The replicator equation $x' = f(x)$ determined by $A$, its maximal solutions $\varphi_x$, and $\operatorname{Mix}_n$ with its interior points are those of the entry on the replicator equation, and boundary points and interior equilibrium points are those of the entry on time averages of the replicator equation.

**Permanence.** The replicator equation is called **permanent** exactly when there is a positive $\delta$ with the following property. For every interior point $x$ of $\operatorname{Mix}_n$ there is a real number $t_0$ with $0 \le t_0$ such that $\delta \le \varphi_{x,i}(t)$ for every real $t$ with $t_0 \le t$ and every $i$. The number $\delta$ is one and the same for all $x$, while $t_0$ may depend on $x$. This property is called **permanence**.

**Average Lyapunov functions.** Let $p \in \mathbb{R}^n$ have all coordinates positive. For $x \in \mathbb{R}^n$ put
$$
\begin{aligned}
G(x) &= \langle p, Ax \rangle \\
&\quad - (p_1 + \cdots + p_n)\langle x, Ax \rangle,
\end{aligned}
$$
and for interior points $x$ of $\operatorname{Mix}_n$ put
$$
L(x) = p_1\ln x_1 + \cdots + p_n\ln x_n.
$$
If for every boundary point $z$ there is a positive $T$ with
$$
0 < \int_0^T G(\varphi_z(t))\,dt,
$$
then the function whose value at $x$ is $\exp(L(x)) = x_1^{p_1} \cdots x_n^{p_n}$ is called an **average Lyapunov function** of the equation. The number $T$ may depend on $z$.

The following hold.

1. (Immediate consequences of the definitions)
   - (i) If $x$ is an interior point, then for every real $t$
     $$
     \begin{aligned}
     &L(\varphi_x(t)) \\
     &\quad = L(x) + \int_0^t G(\varphi_x(s))\,ds.
     \end{aligned}
     $$
   - (ii) If the replicator equation is permanent, then there is an interior equilibrium point. If $q$ is the only one, then the time averages of the solution starting at any interior point converge to $q$.
2. (Choosing times uniformly) Let $K$ be a compact subset of $\operatorname{Mix}_n$ and suppose that for every $z \in K$ there is a positive $T$ for which the integral of $G(\varphi_z(t))$ from $0$ to $T$ is positive. Then there are a natural number $m$ and an open set $O$ of $\mathbb{R}^n$ with $K \subseteq O$ such that for every $x \in \operatorname{Mix}_n \cap O$ there is a real number $T$ with
   $$
   \begin{aligned}
   &\frac{1}{m} \le T \le m, \\
   &\frac{1}{m} < \int_0^T G(\varphi_x(t))\,dt.
   \end{aligned}
   $$
3. (A sufficient condition for permanence) If $\exp(L(x))$ is an average Lyapunov function, then the replicator equation is permanent.
:::

## 직관

평형점이 안정인지를 묻는 대신 더 느슨한 것을 물을 수 있습니다. 모든 종류가 처음에 조금씩이라도 있었다면, 오랜 뒤에도 모두 눈에 띄는 비율로 남아 있습니까? 비율이 어떤 점으로 가든 끝없이 오르내리든 상관하지 않습니다. 이것이 영속성입니다. 중요한 것은 바닥 $\delta$가 해에 따라 다르지 않고 모든 해에 하나로 정해진다는 점입니다. 출발할 때 아주 드물던 종류도 결국 $\delta$까지는 올라와야 합니다.

경계 가까이에 있는지를 재는 수로 $x_1^{p_1} \cdots x_n^{p_n}$을 씁니다. 어느 비율이 $0$에 가까우면 이 값도 $0$에 가깝고, 그 로그의 변화율은 $G$입니다. 경계 가까이에서 $G$가 늘 양수라면 해는 곧장 밀려 나올 것입니다. 그러나 그것은 지나친 요구입니다. 경계를 따라 움직이는 동안 $G$가 잠깐 음수여도, 얼마 동안을 통틀어 더한 것이 양수이기만 하면 결국 멀어집니다. 그래서 "평균"이라는 말이 붙습니다.

남는 일은 점마다 다른 시간 $T$를 한꺼번에 다스리는 것입니다. 경계가 콤팩트이므로 시간의 길이와 늘어나는 양에 공통의 한계 $m$을 잡을 수 있습니다. 그러면 경계 가까이에 들어온 해는 길어야 $m$의 시간 안에 되돌아 나오고, 그사이에 $L$이 떨어질 수 있는 양도 정해집니다.

## 증명

:::idea
$G$의 적분이 양수라는 조건은 출발점을 조금 바꾸어도 유지된다. 콤팩트성으로 시간과 늘어나는 양의 한계 $m$을 얻고, 경계 가까이에 들어온 마지막 시각부터 $L$이 얼마나 내려갈 수 있는지를 어림한다.
:::

:::hint
(2)에서 자연수 $m$마다, 결론의 $T$가 있는 점 전체의 집합을 $U_m$이라 하고 그것이 $\operatorname{Mix}_n$에서 열려 있음을 보인다.
:::

:::hint
(3)에서 해가 경계 가까이에 계속 머문다고 하고 $L(\varphi_x(t))$의 상한을 본다.
:::

:::proof
$G$는 좌표의 다항식이므로 연속미분가능하다. $i$번째 성장률이 $g_i(x) = (Ax)_i - \langle x, Ax \rangle$이므로 $G(x) = p_1g_1(x) + \cdots + p_ng_n(x)$이다. $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]]의 (1)의 (ii)에 의해 콤팩트이다. $x \in \operatorname{Mix}_n$이고 $0 \le T$일 때
$$
J_x(T) = \int_0^T G(\varphi_x(t))\,dt
$$
로 쓴다.

**(1)** (i) [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (1)에 의해 $\ln\varphi_{x,i}(t)$는 $\ln x_i$에 $g_i(\varphi_x(s))$의 $0$부터 $t$까지의 적분을 더한 것이다. $p_i$를 곱해 더하면 된다.

(ii) $\delta$를 영속성의 정의의 것이라 하자. $n$은 $2$ 이상이므로 안쪽 점이 있다. 안쪽 점 $x$와 그 $t_0$을 잡자. $\varphi_{x,1}, \dots, \varphi_{x,n}$은 $[0, t_0]$에서 양수인 연속함수이므로 그 구간에서의 최솟값들은 양수이다. 이 최솟값들과 $\delta$ 가운데 가장 작은 것을 $\delta'$이라 하면 $0 \le t$인 모든 $t$와 모든 $i$에서 $\delta' \le \varphi_{x,i}(t)$이다. 복제자 방정식의 시간 평균과 안쪽 평형점의 (2)의 (i), (iii)에서 결론을 얻는다.

**(2)** 자연수 $m$마다 (2)의 결론의 두 조건을 만족하는 $T$가 있는 $x \in \operatorname{Mix}_n$ 전체의 집합을 $U_m$이라 하자. $m \le m'$이면 $\frac{1}{m'} \le \frac{1}{m}$이므로 $U_m \subseteq U_{m'}$이다.

($U_m$은 $\operatorname{Mix}_n$에서 열려 있다) $y \in U_m$이고 $T$가 그 시간이라 하자. $I_y = \mathbb{R}$이므로 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (3)의 (i)에 의해 양수 $\delta$와 $0 \le C_1$인 실수 $C_1$이 있어, $\lVert x - y \rVert < \delta$인 $x \in \operatorname{Mix}_n$과 $0 \le t \le T$에서 $\lVert \varphi_x(t) - \varphi_y(t) \rVert \le C_1\lVert x - y \rVert$이다. $G$는 콤팩트 집합 $\operatorname{Mix}_n$에서 어떤 상수 $C_2$로 립시츠이다. 이것은 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)를 첫째 성분이 $G$이고 나머지 성분이 $0$인 사상에 쓴 것이다. 따라서
$$
|J_x(T) - J_y(T)| \le TC_1C_2\lVert x - y \rVert
$$
이고, $\frac{1}{m} < J_y(T)$이므로 $x$가 $y$에 충분히 가까우면 $\frac{1}{m} < J_x(T)$이다. 곧 양수 $s$가 있어 $\operatorname{Mix}_n \cap B(y, s) \subseteq U_m$이다.

$\mathbb{R}^n$의 열린집합 $W$ 가운데 $\operatorname{Mix}_n \cap W \subseteq U_m$인 것 전체의 합집합을 $O_m$이라 하자. $O_m$은 열린집합이고 방금 보인 것에 의해 $\operatorname{Mix}_n \cap O_m = U_m$이다. 또 $m \le m'$이면 $O_m \subseteq O_{m'}$이다. $z \in K$이면 가정의 $T$에 대하여 $\frac{1}{m} \le T \le m$이고 $\frac{1}{m} < J_z(T)$인 자연수 $m$이 있으므로 $z \in O_m$이다. 그러므로 $O_m$들은 $K$를 덮고, [[compact-space|콤팩트성]]의 (3)에 의해 그 가운데 유한 개가 $K$를 덮는다. 그 번호 가운데 가장 큰 것을 $m$이라 하면($K$가 공집합이면 $m = 1$) $K \subseteq O_m$이고, $O = O_m$이 구하는 것이다.

**(3)** 경계점 전체의 집합을 $K$라 하자. $K$는 $\{x \in \operatorname{Mix}_n : x_i = 0\}$ 꼴의 닫힌집합 $n$개의 합집합이므로 콤팩트이다. (2)의 $m$과 $O$를 잡고 $F = \operatorname{Mix}_n - O$라 하자. [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $F$는 콤팩트이고, $F$의 점은 모두 안쪽 점이다.

(머물 수 없다) 다음을 보이자: 안쪽 점 $x$와 실수 $t_1$에 대하여, $t_1 \le t$인 모든 $t$에서 $\varphi_x(t) \in O$일 수는 없다. 그렇다고 하자. $\ln\varphi_{x,i}(t) \le 0$이므로 $L(\varphi_x(t)) \le 0$이고, $t_1 \le t$인 $t$에서의 $L(\varphi_x(t))$의 상한 $S$가 있다. $S - \frac{1}{m} < L(\varphi_x(t))$이고 $t_1 \le t$인 $t$를 잡고 $y = \varphi_x(t)$라 하자. $y \in O$이므로 (2)의 $T$가 있고, 흐름의 (2)와 (1)의 (i)에 의해
$$
\begin{aligned}
L(\varphi_x(t + T)) &= L(y) + J_y(T) \\
&> S - \frac{1}{m} + \frac{1}{m} = S
\end{aligned}
$$
이므로 모순이다.

따라서 $F$는 공집합이 아니다. $L$은 안쪽 점 전체의 집합에서 연속이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $F$에서 최솟값을 갖는다. 그 최솟값에서 $1$을 뺀 수를 $b$라 하자. 그러면 $L(y) \le b$인 안쪽 점 $y$는 $F$에 들지 않으므로 $O$에 든다. 이것을 (가)라 하자. $C$를 $\operatorname{Mix}_n$에서의 $|G|$의 최댓값이라 하자.

$x$가 안쪽 점이라 하고 $0 \le t$에서 $w(t) = L(\varphi_x(t))$라 하자. $w$는 연속이다. $0 \le t$인 모든 $t$에서 $w(t) < b$이면 (가)에 의해 $\varphi_x(t)$가 계속 $O$에 머물게 되어 모순이므로, $b \le w(t_0)$이고 $0 \le t_0$인 $t_0$이 있다. $t_0 \le t$이면
$$
b - Cm \le w(t)
$$
임을 보이자. 이 부등식을 (나)라 하자. $b \le w(t)$이면 분명하다. $w(t) < b$라 하고 $\tau = \sup\{s \in [t_0, t] : b \le w(s)\}$라 하자. $w$가 연속이므로 $b \le w(\tau)$이고 $\tau < t$이며, $\tau < s \le t$이면 $w(s) < b$이다. 다시 연속에 의해 $w(\tau) = b$이다. (가)에 의해 $\varphi_x(\tau) \in O$이므로 (2)의 $T$가 있어
$$
\begin{aligned}
&w(\tau + T) > b + \frac{1}{m} > b, \\
&T \le m
\end{aligned}
$$
이다. 따라서 $t < \tau + T$이고 $t - \tau < m$이다. 그러므로
$$
\begin{aligned}
w(t) &= w(\tau) + \int_\tau^t G(\varphi_x(s))\,ds \\
&\ge b - C(t - \tau) \ge b - Cm
\end{aligned}
$$
이다.

$t_0 \le t$라 하자. $L(\varphi_x(t))$의 항은 모두 $0$ 이하이므로 모든 $i$에서 $b - Cm \le w(t) \le p_i\ln\varphi_{x,i}(t)$이고
$$
\exp\Bigl(\frac{b - Cm}{p_i}\Bigr) \le \varphi_{x,i}(t)
$$
이다. 왼쪽의 양수 $n$개 가운데 가장 작은 것을 $\delta$라 하자. $b$, $C$, $m$, $p$는 $x$를 고르기 전에 정했으므로 $\delta$는 $x$와 상관이 없다. 따라서 복제자 방정식은 영속적이다.
:::

## 예시와 반례

:::example[종류가 둘일 때]
$n = 2$이고 $\alpha$, $\beta$가 복제자 방정식의 (5)의 것이라 합시다. 경계점은 평형점 $e_1$과 $e_2$뿐이므로 적분은 $T\,G(e_1)$과 $T\,G(e_2)$입니다. $p = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$이면
$$
\begin{aligned}
G(e_1) &= \frac{a_{1,1} + a_{2,1}}{2} - a_{1,1} = -\frac{\alpha}{2}, \\
G(e_2) &= -\frac{\beta}{2}
\end{aligned}
$$
입니다. 따라서 $\alpha < 0$이고 $\beta < 0$이면 (3)에 의해 영속적입니다. 이때 모든 안쪽 해가 안쪽 평형점으로 간다는 것을 이미 알고 있으므로 결론은 새롭지 않지만, (3)은 해를 구하지 않고 경계의 두 점만 보았습니다.
:::

:::counterexample[해에 따라 바닥이 다르면 영속적이 아닙니다]
$A$의 성분이 모두 $0$이면 안쪽 점 $x$에서 출발한 해는 $x$에 머물므로, 그 해의 비율은 늘 자기의 가장 작은 좌표 이상입니다. 그러나 모든 안쪽 점에 통하는 $\delta$는 없습니다. 좌표 하나가 $\delta$보다 작은 안쪽 점에서 출발하면 되기 때문입니다. 이 방정식은 영속적이 아닙니다.
:::

:::counterexample[안쪽 평형점이 있어도 영속적이 아닐 수 있습니다]
(1)의 (ii)의 첫째 결론의 역은 성립하지 않습니다. $A = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}$에는 안쪽 평형점 $\bigl(\frac{2}{3}, \frac{1}{3}\bigr)$이 있지만, 다른 안쪽 점에서 출발한 해는 $e_1$이나 $e_2$로 가므로 한 비율이 $0$으로 갑니다.
:::

## 확인 질문

:::check[영속적인 복제자 방정식에서 모든 안쪽 해가 안쪽 평형점으로 수렴한다고 말할 수 있습니까?]
정의에서는 나오지 않습니다. 영속성은 어느 시각부터는 모든 비율이 바닥 $\delta$ 이상이라는 것만 말합니다. (1)의 (ii)가 주는 것은 안쪽 평형점이 있다는 것과, 그것이 하나뿐일 때 시간 평균이 거기로 간다는 것입니다.
:::

:::check[(3)의 증명에서 $b$를 $F$에서의 $L$의 최솟값 자체가 아니라 $1$을 뺀 수로 잡은 까닭은 무엇입니까?]
마지막으로 $b$ 이상이던 시각 $\tau$에서 $L$의 값이 꼭 $b$인데, 그 점이 $O$에 들어야 (2)의 $T$를 쓸 수 있습니다. $b$가 최솟값 자체라면 그 점이 $F$의 점일 수 있습니다. 조금 낮추면 $L(y) = b$인 점도 $F$에 들지 않습니다.
:::
