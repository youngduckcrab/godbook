---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, 연습문제 7.2.13, trench_real_analysis.tex:34236–34238 — 문제 '포물선과 직선 사이의 영역'과 '가로로 자른 영역 위의 적분'과 같은 발상(포물선과 직선 사이의 영역 위의 적분을 반복 적분으로 구하고, 자르는 방향을 바꾸어 본다). 출처의 영역은 y = x² 와 y = 2x 사이이다"
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, 연습문제 7.3.4 (a), trench_real_analysis.tex:36201–36206 — 문제 '폐포와 내부의 부피가 같은 집합'과 같은 물음을 다룬다(출처는 '폐포가 조르당 가측이면 S 도 그런가'를 묻는다)"
added: 2026-12-03
---

:::exercise[포물선과 직선 사이의 영역]
$$
\begin{aligned}
W = \{&\varphi(s, t) : -1 \le s \le 2, \\
&s^2 \le t \le s + 2\}
\end{aligned}
$$
로 두자. $W$가 $\mathbb{R}^2$의 콤팩트 부분집합이고 조르당 가측임을 보이고, $\operatorname{vol}(W)$와, $x$에서의 값이 $x_1$인 함수 $W \to \mathbb{R}$의 적분을 구하여라.
:::

:::solution
$\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)(아래에서 "영역 (5)")를 $a = -1$, $b = 2$, $g_0(s) = s^2$, $h_0(s) = s + 2$에 쓴다. [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1), [[continuous-function|연속함수]]의 (4), (5)와 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 $g_0$, $h_0 : [-1, 2] \to \mathbb{R}$는 연속이다. $[-1, 2]$의 $s$에서
$$
h_0(s) - g_0(s) = (s + 1)(2 - s)
$$
이고 $s + 1 \ge 0$, $2 - s \ge 0$이므로 $g_0(s) \le h_0(s)$이며, 등호는 정확히 $s = -1$이거나 $s = 2$일 때 성립한다. $W$는 영역 (5)의 $W_0$이므로 $\mathbb{R}^2$의 콤팩트 부분집합이고 조르당 가측이다.

**부피.** 영역 (5)와 [[antiderivative-and-integral-of-power|거듭제곱의 적분]]의 (3), [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{vol}(W) &= \int_{-1}^{2} (s + 2 - s^2)\,ds \\
&= \frac{4 - 1}{2} + 2 \cdot 3 - \frac{8 + 1}{3} \\
&= \frac{9}{2}
\end{aligned}
$$
이다.

**적분.** $F(x) = x_1$로 정한 $F : W \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (5)에 의해 연속이다. $-1 < s < 2$이면 $g_0(s) < h_0(s)$이고, $t$에서의 값이 $F(\varphi(s, t)) = s$인 상수함수의 적분은 거듭제곱의 적분의 (3)($n = 0$)과 적분의 선형성의 (4)에 의해
$$
\begin{aligned}
G_0(s) &= \int_{s^2}^{s + 2} s\,dt \\
&= s(s + 2 - s^2)
\end{aligned}
$$
이다. $s = -1$, $s = 2$에서는 $G_0(s) = 0$이고, 이때 $s + 2 - s^2 = 0$이므로 같은 식이 맞는다. 영역 (5)에 의해 $F$는 리만 적분가능하고
$$
\begin{aligned}
\int_W F &= \int_{-1}^{2} (s^2 + 2s - s^3)\,ds \\
&= \frac{8 + 1}{3} + \frac{2(4 - 1)}{2} - \frac{16 - 1}{4} \\
&= 3 + 3 - \frac{15}{4} = \frac{9}{4}
\end{aligned}
$$
이다. $\int_W F$를 $\operatorname{vol}(W)$로 나눈 값은 $\tfrac{1}{2}$이다.
:::

:::exercise[부피가 0 인 것을 내부로 말하기]
$S \subseteq \mathbb{R}^n$이 조르당 가측이면, $\operatorname{vol}(S) = 0$인 것은 정확히 $\operatorname{Int} S = \emptyset$일 때임을 보여라. 따라서 조르당 가측인 $S$에서 $\operatorname{vol}(S) > 0$인 것은 정확히 $\operatorname{Int} S \ne \emptyset$일 때이다.
:::

:::solution
내부 $\operatorname{Int}$는 [[interior-and-closure|내부와 폐포]]의 것이고, $\mathbb{R}^n$에는 유클리드 거리의 거리위상을 준다.

$\operatorname{vol}(S) = 0$이라 하자. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 $S$는 부피가 $0$인 집합이고, [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 $\operatorname{Int} S = \emptyset$이다.

거꾸로 $\operatorname{Int} S = \emptyset$이라 하자. 조르당 가측 집합과 부피의 (3)에 의해 $\emptyset$은 조르당 가측이고 $\operatorname{vol}(\emptyset) = 0$이다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (5)에 의해
$$
\operatorname{vol}(S) = \operatorname{vol}(\operatorname{Int} S) = 0
$$
이다.

$\operatorname{vol}(S) \ge 0$이므로(조르당 가측 집합과 부피의 (6)을 $\emptyset \subseteq S$에 쓴다) $\operatorname{vol}(S) > 0$인 것은 정확히 $\operatorname{vol}(S) \ne 0$일 때이고, 앞의 동치에 의해 정확히 $\operatorname{Int} S \ne \emptyset$일 때이다.
:::

:::exercise[대칭차의 부피]
$S, T \subseteq \mathbb{R}^n$이 조르당 가측이고 $S \mathbin{\triangle} T = (S - T) \cup (T - S)$라 하자. $S \mathbin{\triangle} T$가 조르당 가측이고
$$
\begin{aligned}
&\operatorname{vol}(S \mathbin{\triangle} T) \\
&\quad = \operatorname{vol}(S) + \operatorname{vol}(T) \\
&\qquad - 2\operatorname{vol}(S \cap T)
\end{aligned}
$$
임을 보여라. 또 $\operatorname{vol}(S \mathbin{\triangle} T) = 0$이면 $\operatorname{vol}(S) = \operatorname{vol}(T) = \operatorname{vol}(S \cap T)$임을 보여라.
:::

:::solution
[[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 $S - T$, $T - S$, $S \cap T$와 $S \mathbin{\triangle} T$는 조르당 가측이다. $x \in S - T$이면 $x \notin T$이므로 $x \notin T - S$이다. 따라서 $(S - T) \cap (T - S) = \emptyset$이고, 이것은 [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (ii)에 의해 부피가 $0$이다. 조르당 가측 집합의 연산의 (4)를 $N = 2$, $S_1 = S - T$, $S_2 = T - S$에 쓰면 등호가 성립하여
$$
\begin{aligned}
&\operatorname{vol}(S \mathbin{\triangle} T) \\
&\quad = \operatorname{vol}(S - T) + \operatorname{vol}(T - S)
\end{aligned}
$$
이다. 같은 항목의 (3)에 의해 $\operatorname{vol}(S - T) = \operatorname{vol}(S) - \operatorname{vol}(S \cap T)$이고 $\operatorname{vol}(T - S) = \operatorname{vol}(T) - \operatorname{vol}(T \cap S)$이다. $T \cap S = S \cap T$이므로 둘을 더하면 첫째 등식을 얻는다.

$\operatorname{vol}(S \mathbin{\triangle} T) = 0$이라 하자. $a = \operatorname{vol}(S) - \operatorname{vol}(S \cap T)$, $b = \operatorname{vol}(T) - \operatorname{vol}(S \cap T)$로 두면 위에서 $a + b = 0$이다. $S \cap T \subseteq S$이고 $S \cap T \subseteq T$이므로 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (6)에 의해 $a \ge 0$, $b \ge 0$이다. 따라서 $a = b = 0$이고 $\operatorname{vol}(S) = \operatorname{vol}(T) = \operatorname{vol}(S \cap T)$이다.
:::

:::exercise[가로로 자른 영역 위의 적분]
$$
\begin{aligned}
V = \{&\varphi(u, v) : 0 \le v \le 1, \\
&v^2 \le u \le v + 1\}
\end{aligned}
$$
로 두자. 점의 둘째 좌표가 $[0, 1]$에 있고 첫째 좌표가 두 함수 사이에 있으므로, [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)를 $V$에 그대로 쓸 수는 없다. 좌표를 맞바꾸는 사상 $\tau_{1,2}$를 써서 $V$가 조르당 가측임을 보이고, $\operatorname{vol}(V)$와, $y$에서의 값이 $y_1$인 함수 $V \to \mathbb{R}$의 적분을 구하여라.
:::

:::solution
$\tau = \tau_{1,2} : \mathbb{R}^2 \to \mathbb{R}^2$는 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 것이고, $\varphi(s, t)$를 $\varphi(t, s)$로 보낸다. 같은 항목의 (3)의 (i)에 의해 $\tau \circ \tau$는 항등함수이다.

**$V$를 영역으로 쓰기.** 두 그래프 사이의 영역의 (5)(아래에서 "영역 (5)")를 $a = 0$, $b = 1$, $g_0(t) = t^2$, $h_0(t) = t + 1$에 쓴다. [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1), [[continuous-function|연속함수]]의 (4)와 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 $g_0$, $h_0$은 연속이다. $0 \le t \le 1$이면 $t^2 \le t < t + 1$이므로 모든 $t \in [0, 1]$에서 $g_0(t) < h_0(t)$이다. 영역 (5)의
$$
\begin{aligned}
W_0 = \{&\varphi(t, s) : 0 \le t \le 1, \\
&t^2 \le s \le t + 1\}
\end{aligned}
$$
은 콤팩트이고 조르당 가측이며, $\tau(W_0) = V$이다.

**부피.** 영역 (5)와 [[antiderivative-and-integral-of-power|거듭제곱의 적분]]의 (3), [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\operatorname{vol}(W_0) = \int_0^1 (1 + t - t^2)\,dt = 1 + \tfrac{1}{2} - \tfrac{1}{3} = \tfrac{7}{6}$이다. 두 그래프 사이의 영역의 (4)의 (i)에 의해 $V = \tau(W_0)$는 조르당 가측이고 $\operatorname{vol}(V) = \tfrac{7}{6}$이다.

**적분.** $f(y) = y_1$로 정한 $f : V \to \mathbb{R}$에 대하여 $f \circ \tau : W_0 \to \mathbb{R}$의 $x$에서의 값은 $x_2$이다. 이 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (5)에 의해 연속이므로, 영역 (5)에 의해 리만 적분가능하다. $t \in [0, 1]$에서 $g_0(t) < h_0(t)$이고, 거듭제곱의 적분의 (3)($n = 1$)에 의해
$$
\begin{aligned}
G_0(t) &= \int_{t^2}^{t + 1} s\,ds \\
&= \frac{(t + 1)^2 - t^4}{2} \\
&= \frac{1 + 2t + t^2 - t^4}{2}
\end{aligned}
$$
이다. 영역 (5)와 적분의 선형성의 (4), 거듭제곱의 적분의 (3)에 의해
$$
\begin{aligned}
\int_{W_0} f \circ \tau &= \int_0^1 G_0(t)\,dt \\
&= \frac{1}{2}\Bigl(1 + 1 + \frac{1}{3} - \frac{1}{5}\Bigr) \\
&= \frac{16}{15}
\end{aligned}
$$
이다. 두 그래프 사이의 영역의 (4)의 (ii)에 의해 $f$는 $V = \tau(W_0)$ 위에서 리만 적분가능하고 $\int_V f = \int_{W_0} f \circ \tau = \tfrac{16}{15}$이다.
:::

:::exercise[폐포와 내부의 부피가 같은 집합]
$S \subseteq \mathbb{R}^n$에 대하여 $\overline{S}$와 $\operatorname{Int} S$가 조르당 가측이고 $\operatorname{vol}(\overline{S}) = \operatorname{vol}(\operatorname{Int} S)$라 하자. $S$가 조르당 가측이고 $\operatorname{vol}(S)$가 이 공통값임을 보여라.
:::

:::solution
폐포와 내부는 [[interior-and-closure|내부와 폐포]]의 것이고, $\mathbb{R}^n$에는 유클리드 거리의 거리위상을 준다.

내부와 폐포의 (1)에 의해 $\operatorname{Int} S \subseteq S \subseteq \overline{S}$이다. [[boundary-closure-and-cluster-points|경계와 폐포]]의 (3)에 의해 $\partial S = \overline{S} - \operatorname{Int} S$이다. $\operatorname{Int} S \subseteq \overline{S}$이고 둘 다 조르당 가측이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)와 (3)에 의해 $\partial S$는 조르당 가측이고
$$
\begin{aligned}
\operatorname{vol}(\partial S) &= \operatorname{vol}(\overline{S}) - \operatorname{vol}(\operatorname{Int} S) \\
&= 0
\end{aligned}
$$
이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 $\partial S$는 부피가 $0$인 집합이다. 또 같은 항목의 (1)의 (ii)에 의해 $\overline{S}$는 유계이고 $S \subseteq \overline{S}$이므로 $S$도 유계이다. 같은 항목의 (5)에 의해 $S$는 조르당 가측이다.

$\operatorname{Int} S \subseteq S \subseteq \overline{S}$이므로 조르당 가측 집합과 부피의 (6)에 의해 $\operatorname{vol}(\operatorname{Int} S) \le \operatorname{vol}(S) \le \operatorname{vol}(\overline{S})$이고, 양 끝이 같으므로 $\operatorname{vol}(S)$는 그 공통값이다.
:::

:::exercise[유리수 좌표의 점의 내부]
[[jordan-measurable-set-examples|조르당 가측 집합의 예]]의 (5)의 집합
$$
\begin{aligned}
E = \{&x \in \mathbb{R}^2 : 0 \le x_1 \le 1, \\
&0 \le x_2 \le 1, \\
&x_1 \in \mathbb{Q},\ x_2 \in \mathbb{Q}\}
\end{aligned}
$$
에 대하여 $\operatorname{Int} E = \emptyset$임을 보여라. 이것으로, 문제 2에서 "$S$가 조르당 가측"이라는 가정을 빼고 "$S$가 부피가 $0$인 집합인 것은 정확히 $\operatorname{Int} S = \emptyset$일 때"라고 하면 거짓이 됨을 보여라.
:::

:::solution
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$와 그 거리위상을 주고, 내부는 [[interior-and-closure|내부와 폐포]]의 것이다.

$x \in \operatorname{Int} E$인 점 $x$가 있다고 하자. 내부와 폐포의 (1)에 의해 $\operatorname{Int} E$는 열린집합이고 $\operatorname{Int} E \subseteq E$이다. [[topology-examples]]의 (4)에 의해 $\operatorname{Int} E$는 $(\mathbb{R}^2, d)$에서 열린집합이므로, [[open-set-in-metric-space]]의 열린집합의 정의에 의해 $B(x, r) \subseteq \operatorname{Int} E$인 실수 $r > 0$이 있다($B(x, r)$는 [[open-ball|열린 공]]의 것). [[dense-subsets-of-the-reals|실수의 조밀한 부분집합]]의 (2)와 (1)에 의해 $x_1 < w < x_1 + r$인 무리수 $w$가 있다. $y = (w, x_2)$로 두면 유클리드 거리의 (3)의 (ii)에 의해
$$
d(x, y) \le |w - x_1| + 0 < r
$$
이므로 $y \in B(x, r) \subseteq E$이다. 그런데 $y_1 = w$는 유리수가 아니므로 $y \notin E$이다. 이 모순으로 $\operatorname{Int} E = \emptyset$이다.

한편 조르당 가측 집합의 예의 (5)에 의해 $E$는 부피가 $0$인 집합이 아니다. 따라서 $E$는 $\operatorname{Int} E = \emptyset$이지만 부피가 $0$인 집합이 아니고, 조르당 가측이라는 가정을 뺀 문장은 거짓이다. 문제 2의 증명에서 이 가정은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (5)를 쓰는 곳에 쓰였다.
:::
