---
title: 열린집합 위의 매개변수 적분
title_en: Parameter Integrals over Open Sets
aliases: [국소적으로 지배된다, 적분 기호 안의 미분, 적분과 미분의 교환, 매개변수 적분의 연속, 매개변수 적분의 미분, differentiation under the integral sign, locally dominated, Leibniz rule, parameter integral]
kind: theorem
field: real-analysis
msc: ["26B15", "26B05"]
level: grad
summary: 매개변수와 적분 변수에 대하여 연속인 핵에 연속이 아니어도 되는 무게를 곱해 열린집합 위에서 적분한다. 매개변수의 점마다 그 둘레에서 피적분함수를 누르는 적분가능한 함수가 하나 있으면 적분은 매개변수의 연속함수이다. 편도함수도 그렇게 눌리면 적분 기호 안에서 미분할 수 있고, 이것을 편도함수의 목록 전체에 되풀이할 수 있다.
requires: [integral-on-an-open-set, properties-of-integral-over-jordan-sets, metric-space, metric-space-examples, open-set-in-metric-space, euclidean-metric-on-rn, continuous-map, continuity-in-metric-spaces, compact-space, interval, derivative, continuously-differentiable, mean-value-theorem, partial-derivative, partial-differential-equation, iterated-integrals-on-open-sets, gaussian-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.1절 Differentiation under the integral, Theorem 9.1.1 과 증명 (p.65–66), Exercise 9.1.2, Exercise 9.1.5 (p.68), Exercise 9.1.6, Exercise 9.1.7 (p.69), Exercise 9.1.8 (p.70)"
    checked: original
    note: "출처의 정리는 닫힌 직사각형에서 연속이고 첫째 변수의 편도함수도 연속인 함수를 닫힌구간 위에서 적분하는 경우이다. 증명은 고른 연속과 평균값 정리로 차분몫이 고르게 수렴함을 보인다. 이 항목의 (4)는 적분하는 곳을 열린집합으로, 고른 연속을 국소적인 지배로 바꾼 것이다. Exercise 9.1.5 는 매개변수가 ℝⁿ 의 열린집합을 움직이는 꼴이고, Exercise 9.1.8 은 유계인 열린구간 위에서 f 와 편도함수가 유계이고 연속인 꼴이다. Exercise 9.1.2 는 연속인 h 와 연속미분가능하고 콤팩트한 받침을 가진 g 로 h(y)g(x − y)를 적분한 함수가 미분가능하다는 것이며, 예시 '뛰는 함수를 매끄럽게 하기'와 같이 미분을 핵 쪽으로 옮긴다. Exercise 9.1.6 과 9.1.7 은 미분과 적분을 바꿀 수 없는 반례이고, 이 항목의 반례와 함수는 다르다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Cauchy Problem 절, One Dimensional Heat (Diffusion) Equation 소절, heat.tex:145–157; Higher Dimensional Heat Equation 소절, heat.tex:442–452; Laplace Equation 장, 반공간의 푸아송 적분이 조화라는 증명, laplace.tex:2230–2257"
    checked: original
    note: "이 정리가 편미분방정식에서 쓰이는 모습이다. 출처는 핵 K(x − y, t)와 그 편도함수에 f(y)를 곱한 것을 t 가 0 에서 떨어져 있을 때 C|f(y)|로 누르고, 적분과 미분을 바꾸는 근거로 다른 책을 든다. laplace.tex:2230–2257 도 반공간의 푸아송 핵의 편도함수를 x 가 유계이고 x_n 이 양수 a 와 b 사이일 때 하나의 적분가능한 함수로 누르고 같은 바꾸기를 한다. 이 항목의 (3)은 그런 바꾸기를 편도함수의 목록 전체에 대하여 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$은 자연수이고 $U$는 $\mathbb{R}^m$의 [[open-set-in-metric-space|열린집합]]이다(공집합이어도 된다). $\mathbb{R}^m$과 그 부분집합에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $U$에서 상자마다 적분가능, 절대적분가능, $\int_U f$, $U$에서 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $(X, d)$는 [[metric-space|거리공간]]이고 $X \times U$에는 [[metric-space-examples|최대 거리]]를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

$k : X \times U \to \mathbb{R}$는 연속이고 $w : U \to \mathbb{R}$는 $U$에서 상자마다 적분가능하다고 하자. $w$는 연속이 아니어도 된다. $x \in X$마다 $y$에서의 값이 $k(x, y)w(y)$인 함수 $U \to \mathbb{R}$를 $k_xw$로 쓴다. $k_xw$는 $U$에서 상자마다 적분가능하다.

**국소적인 지배.** $X$의 모든 점 $p$에 대하여 양수 $r$와, 상자마다 적분가능하고 $0 \le v$이며 $\int_U v < \infty$인 함수 $v : U \to \mathbb{R}$가 있어, $d(x, p) < r$인 모든 $x \in X$와 모든 $y \in U$에서
$$
|k(x, y)w(y)| \le v(y)
$$
일 때, $kw$가 $X$에서 **국소적으로 지배된다**(locally dominated)고 한다. $r$와 $v$는 $p$에 따라 달라도 된다.

다음이 성립한다.

1. (연속) $kw$가 $X$에서 국소적으로 지배되면, 모든 $x \in X$에서 $k_xw$는 절대적분가능하고
   $$
   F(x) = \int_U k(x, y)w(y)\,dy
   $$
   로 정한 $F : X \to \mathbb{R}$는 연속이다.
2. (편미분) $X = G$가 $\mathbb{R}^n$의 열린집합이고 $j \in \{1, \dots, n\}$이라 하자. 모든 $(x, y) \in G \times U$에서 $k(\cdot, y)$의 $x$에서의 $j$번째 [[partial-derivative|편도함수]] $k_j(x, y)$가 있고, $k_j : G \times U \to \mathbb{R}$는 연속이며, $k_jw$는 $G$에서 국소적으로 지배되고, 모든 $x \in G$에서 $k_xw$는 절대적분가능하다고 하자. 그러면 $G$의 모든 점 $x$에서 $\partial_jF(x)$가 있고
   $$
   \partial_jF(x) = \int_U k_j(x, y)w(y)\,dy
   $$
   이며, $\partial_jF : G \to \mathbb{R}$는 연속이다.
3. (편도함수의 목록) $X = G$가 $\mathbb{R}^n$의 열린집합이고 $\mathcal{A}$가 [[partial-differential-equation|편도함수의 목록]]이라 하자. 모든 $\alpha \in \mathcal{A}$와 $y \in U$에서 $\partial_\alpha(k(\cdot, y))$가 $G$에서 있고, $(x, y)$에서의 값이 $\partial_\alpha(k(\cdot, y))(x)$인 함수 $k_\alpha : G \times U \to \mathbb{R}$가 연속이며, $k_\alpha w$가 $G$에서 국소적으로 지배된다고 하자. 그러면 $F$는 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 갖고, 모든 $\alpha \in \mathcal{A}$와 $x \in G$에서
   $$
   \partial_\alpha F(x) = \int_U k_\alpha(x, y)w(y)\,dy
   $$
   이다. $L$이 목록 $\mathcal{A}$와 계수 $c_\alpha$를 갖는 $G$ 위의 선형 미분 연산자이면
   $$
   \begin{aligned}
   &LF(x) \\
   &\ = \int_U \bigl(L(k(\cdot, y))\bigr)(x)\,w(y)\,dy
   \end{aligned}
   $$
   이다. 특히 모든 $y \in U$에서 $L(k(\cdot, y)) = 0$이면 $LF = 0$이다. $\mathcal{A} = \mathcal{A}^{\le r}$이면 $F$는 $r$번 연속미분가능하다.
4. (구간) $X = I$가 [[interval|구간]]이라 하자. 모든 $y \in U$에서 $k(\cdot, y) : I \to \mathbb{R}$가 [[derivative|미분가능한 함수]]이고, $(x, y)$에서의 값이 그 도함수의 $x$에서의 값인 $k' : I \times U \to \mathbb{R}$가 연속이며, $k'w$는 $I$에서 국소적으로 지배되고, 모든 $x \in I$에서 $k_xw$는 절대적분가능하다고 하자. 그러면 $F$는 $I$에서 [[continuously-differentiable|연속미분가능]]하고
   $$
   F'(x) = \int_U k'(x, y)w(y)\,dy
   $$
   이다. $x$가 $I$의 끝점이면 미분계수는 $I$ 안에서만 잡은 것이다.
5. (빼도 되는 부분) $N$이 $U$에서 뺄 수 있는 집합이면, $U$에서 상자마다 적분가능한 $w$는 $U - N$에서도 그러하므로, $k$가 $X \times (U - N)$에서만 정해져 있고 거기서 연속일 때도 $U$를 $U - N$으로 바꾼 (1)–(4)를 쓸 수 있다. 이때 $x \in X$이고 $g : U \to \mathbb{R}$가 $U$에서 상자마다 적분가능하며 $U - N$의 모든 점 $y$에서 $g(y) = k(x, y)w(y)$이면, $k_xw$가 $U - N$에서 절대적분가능할 때 $g$는 $U$에서 절대적분가능하고 $\int_U g = \int_{U - N} k_xw$이다.
:::

:::english
Let $m$ be a natural number and $U$ an open subset of $\mathbb{R}^m$ (possibly empty). Give $\mathbb{R}^m$ and its subsets the Euclidean metric. Integrability on every box in $U$, absolute integrability, $\int_U f$ and negligible relatively closed subsets of $U$ are as in the entry on the integral on an open set. Let $(X, d)$ be a metric space and give $X \times U$ the max metric.

Let $k : X \times U \to \mathbb{R}$ be continuous and let $w : U \to \mathbb{R}$ be integrable on every box in $U$; $w$ need not be continuous. For $x \in X$ write $k_xw$ for the function $U \to \mathbb{R}$ with value $k(x, y)w(y)$ at $y$. It is integrable on every box in $U$.

**Local domination.** We say that $kw$ is **locally dominated** on $X$ if for every $p \in X$ there are a positive number $r$ and a function $v : U \to \mathbb{R}$, integrable on every box, with $0 \le v$ and $\int_U v < \infty$, such that
$$
|k(x, y)w(y)| \le v(y)
$$
for all $x \in X$ with $d(x, p) < r$ and all $y \in U$. Both $r$ and $v$ may depend on $p$.

The following hold.

1. (Continuity) If $kw$ is locally dominated on $X$, then $k_xw$ is absolutely integrable for every $x \in X$, and the function $F : X \to \mathbb{R}$ given by
   $$
   F(x) = \int_U k(x, y)w(y)\,dy
   $$
   is continuous.
2. (Partial derivatives) Let $X = G$ be an open subset of $\mathbb{R}^n$ and $j \in \{1, \dots, n\}$. Suppose that the $j$-th partial derivative $k_j(x, y)$ of $k(\cdot, y)$ at $x$ exists for all $(x, y) \in G \times U$, that $k_j : G \times U \to \mathbb{R}$ is continuous, that $k_jw$ is locally dominated on $G$, and that $k_xw$ is absolutely integrable for every $x \in G$. Then $\partial_jF(x)$ exists at every $x \in G$,
   $$
   \partial_jF(x) = \int_U k_j(x, y)w(y)\,dy,
   $$
   and $\partial_jF : G \to \mathbb{R}$ is continuous.
3. (Lists of partial derivatives) Let $X = G$ be an open subset of $\mathbb{R}^n$ and $\mathcal{A}$ a list of partial derivatives. Suppose that for all $\alpha \in \mathcal{A}$ and $y \in U$ the derivative $\partial_\alpha(k(\cdot, y))$ exists on $G$, that the function $k_\alpha : G \times U \to \mathbb{R}$ with value $\partial_\alpha(k(\cdot, y))(x)$ at $(x, y)$ is continuous, and that $k_\alpha w$ is locally dominated on $G$. Then $F$ has the partial derivatives in $\mathcal{A}$ continuously on $G$, and
   $$
   \partial_\alpha F(x) = \int_U k_\alpha(x, y)w(y)\,dy
   $$
   for all $\alpha \in \mathcal{A}$ and $x \in G$. If $L$ is a linear differential operator on $G$ with list $\mathcal{A}$ and coefficients $c_\alpha$, then
   $$
   \begin{aligned}
   &LF(x) \\
   &\ = \int_U \bigl(L(k(\cdot, y))\bigr)(x)\,w(y)\,dy.
   \end{aligned}
   $$
   In particular, if $L(k(\cdot, y)) = 0$ for all $y \in U$, then $LF = 0$. If $\mathcal{A} = \mathcal{A}^{\le r}$, then $F$ is $r$ times continuously differentiable.
4. (Intervals) Let $X = I$ be an interval. Suppose that $k(\cdot, y) : I \to \mathbb{R}$ is differentiable for every $y \in U$, that the function $k' : I \times U \to \mathbb{R}$ whose value at $(x, y)$ is its derivative at $x$ is continuous, that $k'w$ is locally dominated on $I$, and that $k_xw$ is absolutely integrable for every $x \in I$. Then $F$ is continuously differentiable on $I$ and
   $$
   F'(x) = \int_U k'(x, y)w(y)\,dy.
   $$
   At an endpoint $x$ of $I$ the derivative is taken within $I$.
5. (Negligible parts) If $N$ is a negligible relatively closed subset of $U$, then a function $w$ that is integrable on every box in $U$ is so in $U - N$. Hence (1)–(4) may be used with $U - N$ in place of $U$ when $k$ is defined and continuous only on $X \times (U - N)$. If moreover $x \in X$, $g : U \to \mathbb{R}$ is integrable on every box in $U$, and $g(y) = k(x, y)w(y)$ for all $y \in U - N$, then absolute integrability of $k_xw$ on $U - N$ implies that of $g$ on $U$, and $\int_U g = \int_{U - N} k_xw$.
:::

## 직관

편미분방정식의 해는 흔히 $\int k(x, y)w(y)\,dy$ 꼴로 나옵니다. $k$는 방정식이 정하는 매끄러운 핵이고 $w$는 주어진 자료입니다. 이 식이 정말로 해인지 확인하려면 $x$로 미분한 것을 적분 안으로 넣어야 합니다. 자료 $w$는 미분할 수 없어도 됩니다. $x$는 $k$에만 들어 있기 때문입니다.

적분하는 곳이 콤팩트라면 고른 연속만으로 충분합니다. 열린집합에서는 두 가지가 더 생길 수 있습니다. $U$가 유계가 아니어서 먼 곳에 질량이 남을 수 있고, $U$의 경계 가까이에서 피적분함수가 커질 수 있습니다. $x$가 움직일 때 질량이 이런 곳으로 달아나면 적분의 극한이 어긋납니다. 한 함수 $v$가 $p$ 둘레의 모든 $x$에서 피적분함수를 누르면 달아날 수 없습니다. $v$의 적분이 유한하므로, 큰 콤팩트 집합 $E$를 잡으면 그 밖의 몫이 모든 $x$에서 한꺼번에 작기 때문입니다. $E$ 위에서는 콤팩트 논법이 그대로 통합니다.

미분은 새로운 일이 아니라 연속의 한 경우입니다. 차분몫을 $h$와 $y$의 함수로 보고 $h = 0$에서는 도함수의 값을 주면 연속함수가 됩니다. 평균값 정리에 의해 차분몫은 도함수의 어느 값과 같으므로, 도함수를 누르는 함수가 차분몫도 누릅니다. 그러면 (1)을 $h = 0$에서 쓰면 됩니다.

## 증명

:::idea
(1)은 $E$ 밖과 안을 나누는 $\varepsilon/3$ 논법입니다. (4)는 차분몫을 매개변수 $h$의 연속인 핵으로 보고 (1)을 씁니다. (2)는 좌표 방향의 직선 위에서 (4)를 쓴 것이고, (3)은 (2)를 번호 열의 길이만큼 되풀이한 것입니다.
:::

:::hint
$U$의 정해진 소진열 가운데 하나를 $E$로 잡아 $\int_U v - \int_E v$를 작게 하세요. $v - |k_xw|$도 $0$ 이상이라는 것을 쓰면 $E$ 밖의 몫이 모든 $x$에서 함께 작습니다.
:::

:::hint
$E$의 점마다 그 점의 둘레와 $p$의 둘레를 함께 잡아 $|k(x, y) - k(p, y)|$를 작게 하고, 유한 개로 $E$를 덮으세요.
:::

:::hint
차분몫 $h^{-1}(k(p + h, y) - k(p, y))$에 $h = 0$일 때의 값 $k'(p, y)$를 주면 연속입니다. 평균값 정리로 확인하세요.
:::

:::proof
[[integral-on-an-open-set|열린집합 위의 적분]]을 "적분"으로 줄여 쓴다. $x \in X$이면 $y$에서의 값이 $k(x, y)$인 함수는 연속이므로 적분 (2)의 (ii), (iv)에 의해 $k_xw$는 상자마다 적분가능하다. $U = \emptyset$이면 모든 적분이 $0$이고 모두 성립하므로 $U \ne \emptyset$이라 하자.

**1의 증명.** $p \in X$와 $\varepsilon > 0$을 잡고, $r$와 $v$를 국소적인 지배의 것이라 하자. $d(x, p) < r$이면 $|k_xw| \le v$이므로 적분 (4)의 (iii)에 의해 $k_xw$는 절대적분가능하다. $p$가 아무 점이므로 $F$가 정해진다.

(바깥) 적분 (3)의 (i)에 의해, 정해진 소진열의 한 항 $E = E_M(U)$가 있어 $\int_U v - \int_E v \le \varepsilon/3$이다. $d(x, p) < r$이라 하자. $v - |k_xw|$는 상자마다 적분가능하고 $0$ 이상이므로 $\int_E (v - |k_xw|) \le \int_U (v - |k_xw|)$이다. 세 적분이 모두 실수이므로 선형성(적분 (4)의 (ii)와 [[properties-of-integral-over-jordan-sets|집합 위의 적분의 성질]]의 (1))으로 옮겨 쓰고 적분 (3)의 (ii)를 쓰면
$$
\begin{aligned}
&\Bigl|\int_U k_xw - \int_E k_xw\Bigr| \\
&\quad \le \int_U |k_xw| - \int_E |k_xw| \\
&\quad \le \int_U v - \int_E v \le \frac{\varepsilon}{3}
\end{aligned}
$$
이다.

(안) 적분 (2)의 (i)에 의해 $w$는 $E$에서 유계이다. $E$에서 $|w| \le \beta$인 $\beta \ge 0$을 잡고 $\eta = \varepsilon\bigl(3(\beta\operatorname{vol}(E) + 1)\bigr)^{-1}$로 둔다. 양수 $\rho \le r$가 있어, $d(x, p) < \rho$인 모든 $x \in X$와 모든 $y \in E$에서 $|k(x, y) - k(p, y)| \le \eta$임을 보인다. 이것을 (가)라 부른다. $U$에 포함되는 $\mathbb{R}^m$의 열린집합 $V$ 가운데, 양수 $\rho_V$가 있어 $d(x, p) < \rho_V$인 모든 $x \in X$와 모든 $y \in V$에서 $|k(x, y) - k(p, y)| \le \eta$인 것 전체의 집합족을 $\mathcal{V}$라 하자. $y_0 \in U$라 하자. $k$가 $(p, y_0)$에서 연속이므로 양수 $\delta$가 있어 $d(x, p) < \delta$, $y \in U$, $\lVert y - y_0 \rVert < \delta$이면 $|k(x, y) - k(p, y_0)| < \eta/2$이다. $\delta$를 줄여 $B(y_0, \delta) \subseteq U$라 해도 된다. 이 부등식을 $x$와 $p$에 쓰면 $y \in B(y_0, \delta)$에서 $|k(x, y) - k(p, y)| < \eta$이므로 $B(y_0, \delta) \in \mathcal{V}$이다. 따라서 $\mathcal{V}$는 $U$를 덮는다. $E$는 콤팩트이므로 [[compact-space|콤팩트 공간]]의 (3)에 의해 $E$는 $\mathcal{V}$의 유한 개의 원소로 덮인다. 그 유한 개의 $V$마다 $\rho_V$를 하나씩 잡고, 그것들과 $r$ 가운데 가장 작은 것을 $\rho$라 하면 (가)가 성립한다.

$d(x, p) < \rho$이면 $E$에서 $|k_xw - k_pw| \le \eta\beta$이므로, 집합 위의 적분의 성질의 (1)–(3)에 의해
$$
\begin{aligned}
&\Bigl|\int_E k_xw - \int_E k_pw\Bigr| \\
&\quad \le \eta\beta\operatorname{vol}(E) \le \frac{\varepsilon}{3}
\end{aligned}
$$
이다. 바깥의 어림을 $x$와 $p$에 쓰고 합하면 $|F(x) - F(p)| \le \varepsilon$이다. [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $F$는 $p$에서 연속이다.

**4의 증명.** $p \in I$라 하고, $k'w$의 국소적인 지배의 $r$와 $v$를 $p$에서 잡는다. $X_0 = \{h \in \mathbb{R} : |h| < r,\ p + h \in I\}$로 두고, $y \in U$에 대하여 $q(0, y) = k'(p, y)$로, $0 \ne h \in X_0$이면
$$
q(h, y) = \frac{k(p + h, y) - k(p, y)}{h}
$$
로 정해 함수 $q : X_0 \times U \to \mathbb{R}$를 만든다. $h \ne 0$이면 $p$와 $p + h$를 두 끝으로 하는 닫힌구간은 $I$에 포함되고, $k(\cdot, y)$는 그 위에서 미분가능하므로 연속이다. [[mean-value-theorem|평균값 정리]]에 의해 두 점 사이의 점 $\xi$가 있어 $q(h, y) = k'(\xi, y)$이다. $h = 0$이면 $\xi = p$로 둔다. 어느 경우에도
$$
\begin{gathered}
q(h, y) = k'(\xi, y), \\
|\xi - p| \le |h| < r
\end{gathered}
$$
이다. 이것을 (나)라 부른다. $\xi$는 $h$와 $y$에 따라 달라도 된다.

$q$는 연속이다. $h_0 \ne 0$인 점 $(h_0, y_0)$의 둘레에서는 $h \ne 0$이므로 $q$는 연속함수의 차와 몫이다. 점 $(0, y_0)$에서는 $\varepsilon > 0$에 대하여 $k'$의 연속으로 양수 $\delta$를 잡아, $|x - p| < \delta$, $\lVert y - y_0 \rVert < \delta$인 $I \times U$의 점 $(x, y)$에서 $|k'(x, y) - k'(p, y_0)| < \varepsilon$이게 한다. $|h| < \delta$, $\lVert y - y_0 \rVert < \delta$이면 (나)에 의해 $|q(h, y) - q(0, y_0)| < \varepsilon$이다.

(나)에 의해 $X_0 \times U$의 모든 점에서 $|q(h, y)w(y)| \le v(y)$이므로 $qw$는 $X_0$에서 국소적으로 지배된다. (1)에 의해 $h$에서의 값이 $\int_U q_hw$인 함수 $X_0 \to \mathbb{R}$는 $0$에서 연속이다. $h \ne 0$이면 $k_{p+h}w$와 $k_pw$가 절대적분가능하므로 적분 (4)의 (ii)에 의해
$$
\int_U q_hw = \frac{F(p + h) - F(p)}{h}
$$
이다. 따라서 $F$는 $p$에서 미분가능하고 $F'(p) = \int_U q_0w = \int_U k'(p, y)w(y)\,dy$이다. 오른쪽은 $k'$에 (1)을 쓰면 $p$의 연속함수이므로 $F$는 연속미분가능하다.

**2의 증명.** $p \in G$라 하고 $B(p, \rho) \subseteq G$인 $\rho > 0$을 잡는다. $I = (-\rho, \rho)$로 두고 $\bar{k}(t, y) = k(p + te_j, y)$로 정한다. $\lVert (p + te_j) - (p + se_j) \rVert = |t - s|$이므로 $(t, y)$를 $(p + te_j, y)$로 보내는 사상 $I \times U \to G \times U$는 연속이고, $\bar{k}$는 연속이다. [[partial-derivative|편도함수]]의 (2)에 의해 $\bar{k}(\cdot, y)$는 미분가능하고 그 도함수의 $t$에서의 값은 $k_j(p + te_j, y)$이다. 이것은 $I \times U$에서 연속이다. $t_0 \in I$이면 $k_jw$를 $p + t_0e_j$의 둘레에서 누르는 $r$와 $v$가 $t_0$의 둘레에서도 누르므로 $\bar{k}'w$는 $I$에서 국소적으로 지배된다. (4)에 의해 $t$에서의 값이 $F(p + te_j)$인 함수는 $0$에서 미분가능하고 그 미분계수는 $\int_U k_j(p, y)w(y)\,dy$이다. 이것이 $\partial_jF(p)$이다. 연속은 $k_j$에 (1)을 쓴 것이다.

**3의 증명.** $\alpha \in \mathcal{A}$마다 (1)에 의해 $F_\alpha(x) = \int_U k_\alpha(x, y)w(y)\,dy$로 정한 $F_\alpha : G \to \mathbb{R}$가 있고 연속이다. $\alpha$의 길이 $s$에 대한 귀납법으로, $\partial_\alpha F$가 $G$에서 있고 $F_\alpha$와 같음을 보인다. $s = 0$이면 $\alpha = \emptyset$이고 $F_\emptyset = F$이다. $s \ge 1$이고 $\alpha = (i_1, \dots, i_s)$라 하자. $\alpha$의 꼬리 $\alpha' = (i_2, \dots, i_s)$는 $\mathcal{A}$의 원소이고 길이가 $s - 1$이므로 $\partial_{\alpha'}F = F_{\alpha'}$이다. $\partial_\alpha$의 정의에 의해, $\partial_{\alpha'}g$가 $G$에서 있는 함수 $g$에서 $\partial_\alpha g$가 $G$에서 있는 것은 정확히 $\partial_{i_1}(\partial_{\alpha'}g)$가 $G$의 모든 점에서 있을 때이고 그때 둘은 같다. 이것을 $g = k(\cdot, y)$에 쓰면 $k_\alpha(x, y)$는 $k_{\alpha'}(\cdot, y)$의 $x$에서의 $i_1$번째 편도함수이다. $k_{\alpha'}$, $k_\alpha$는 연속이고 $k_\alpha w$는 국소적으로 지배되며, (1)에 의해 $y$에서의 값이 $k_{\alpha'}(x, y)w(y)$인 함수는 절대적분가능하다. $k_{\alpha'}$에 (2)를 쓰면 $\partial_{i_1}F_{\alpha'}$이 $G$의 모든 점에서 있고 $F_\alpha$와 같다. 위의 사실을 $g = F$에 쓰면 $\partial_\alpha F = F_\alpha$이다.

$L$의 식은 유한 개의 등식 $c_\alpha(x)\partial_\alpha F(x) = \int_U c_\alpha(x)k_\alpha(x, y)w(y)\,dy$를 더한 것이다(적분 (4)의 (ii)). 마지막 문장은 [[partial-differential-equation|편미분방정식과 해]]의 (1)의 (iii)이다.

**5의 증명.** 적분 (6)의 (ii)에 의해 $w$는 $U - N$에서 상자마다 적분가능하고, $U - N$은 열린집합이므로 (1)–(4)를 쓸 수 있다. 뒤의 문장도 $g$에 적분 (6)의 (ii)를 쓴 것이다.
:::

## 예시와 반례

:::example[뛰는 함수를 매끄럽게 하기]
$U = X = \mathbb{R}$, $k(x, y) = \exp(-(x - y)^2)$이고 $w$는 $0 \le y \le 1$에서 $1$, 다른 곳에서 $0$이라 합시다. $w$는 두 점에서 뜁니다. $F(x) = \int_0^1 \exp(-(x - y)^2)\,dy$입니다.

$k(\cdot, y)$의 $r$계 도함수는 $x - y$의 다항식에 $\exp(-(x - y)^2)$을 곱한 것이어서 유계입니다. 그 절댓값의 상계를 $\beta_r$라 하면 $|k_\alpha w| \le \beta_r|w|$이고 $\int |w| = 1$이므로 (3)을 모든 차수에서 쓸 수 있습니다. 따라서 $F$는 몇 번이든 미분할 수 있습니다. 첫째 도함수는
$$
\begin{aligned}
F'(x) &= -\int_0^1 2(x - y)e^{-(x - y)^2}\,dy \\
&= e^{-x^2} - e^{-(x - 1)^2}
\end{aligned}
$$
입니다. $x < 1/2$에서 늘고 $x > 1/2$에서 줍니다. 뛰는 함수를 미분한 것이 아니라 핵을 미분한 것입니다.
:::

:::counterexample[질량이 먼 곳으로 달아나는 적분]
$U = \mathbb{R}^2$, $X = \mathbb{R}$, $w = 1$이고 $k(x, y) = x^2\exp(-x^2\lVert y \rVert^2)$이라 합시다. $k$는 연속이고 $k(0, y) = 0$이므로 $F(0) = 0$입니다. $x \ne 0$이면 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)와 [[gaussian-integral|가우스 적분]]의 (5)에 의해
$$
\begin{aligned}
F(x) &= x^2\Bigl(\int_{\mathbb{R}} e^{-x^2t^2}\,dt\Bigr)^2 \\
&= x^2 \cdot \frac{\pi}{x^2} = \pi
\end{aligned}
$$
입니다. 모든 $x$에서 피적분함수는 절대적분가능하지만 $F$는 $0$에서 연속이 아닙니다. 따라서 (1)에 의해 $0$의 둘레에서 $k$를 누르는 적분가능한 함수는 없습니다. $x$가 $0$에 가까워지면 피적분함수는 낮고 넓게 퍼져, 어느 콤팩트 집합 위의 적분도 $0$으로 가지만 전체의 적분은 줄지 않습니다.
:::

## 확인 질문

:::check[지배하는 함수를 $X$ 전체에서 하나로 잡으라고 하지 않고 점마다 따로 잡게 한 까닭은 무엇인가?]
그래야 쓸 수 있는 경우가 많아집니다. $X = U = (0, \infty)$이고 $k(x, y) = \exp(-xy)$, $w = 1$이라 합시다. 모든 $x > 0$에 대한 $k(x, y)$의 상한은 $1$이고 이것은 $(0, \infty)$에서 적분이 유한하지 않습니다. 그러나 $p > 0$이면 $|x - p| < p/2$인 $x$에서 $k(x, y) \le \exp(-py/2)$이고 오른쪽의 적분은 $2/p$입니다. 그러므로 (1)을 쓸 수 있습니다. 실제로 $F(x) = 1/x$는 연속이지만 유계는 아닙니다.
:::

:::check[(2)의 가정만으로 $F$가 연속이라고 할 수 있는가?]
없습니다. (2)는 $j$번째 방향만 봅니다. $n = 2$, $U = \mathbb{R}^2$, $w = 1$이고 $k((x_1, x_2), y) = x_2^2\exp(-x_2^2\lVert y \rVert^2)$이라 합시다. $k$는 $x_1$에 따르지 않으므로 $k_1 = 0$이고 (2)의 가정이 $j = 1$에서 모두 성립합니다. 그러나 위의 반례에 의해 $F$는 $x_2 \ne 0$이면 $\pi$, $x_2 = 0$이면 $0$입니다. $F$의 연속은 $kw$ 자신의 지배에서 나옵니다. (3)에서는 $\emptyset \in \mathcal{A}$이므로 이 가정이 들어 있습니다.
:::
