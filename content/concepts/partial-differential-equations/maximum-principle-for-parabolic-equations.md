---
title: 포물형 방정식의 약한 최대 원리
title_en: Weak Maximum Principle for Parabolic Equations
aliases: [포물형 최대 원리, 포물형 방정식의 비교 원리, 유계 영역의 열방정식의 최대 원리, parabolic maximum principle, parabolic comparison principle, weak maximum principle]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "35K10", "35B51"]
level: grad
summary: "유계 열린집합 위에서 확산과 이동이 있는 방정식의 해는 처음 시각이나 옆 경계에서 최댓값을 갖는다. 확산 계수 행렬은 양의 준정부호이기만 하면 되고 계수의 연속도 필요 없다. 0차항이 위로 유계이면 비교 원리와 유일성이 따라 나온다."
requires: [euclidean-metric-on-rn, continuous-map, interior-and-closure, boundary, partial-derivative, second-partial-derivatives, hessian-matrix, second-derivative-test-in-rn, local-extremum-and-partial-derivatives, positive-definite-matrix, self-adjoint-map, spectral-theorem, orthogonal-matrix, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, derivative, vector-fields-and-forms, finite-sum-of-reals, exponential-function, laws-of-exponential-function, heat-equation-in-n-variables, maximum-principle-for-the-heat-equation]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Maximum Principle 절의 Theorem [Weak Maximum Principle] (heat.tex:967–973)과 그 증명 (heat.tex:975–1038), 이어지는 유일성의 따름정리와 증명 (heat.tex:1040–1060)"
    checked: original
    note: "출처의 정리는 a_ij 가 단위행렬이고 b = 0, c = 0 인 열방정식의 경우이고, (1)의 특별한 경우이다. 출처는 u 에 ε‖x‖² 을 더해 엄격한 부등식을 만들고, t = T 에서 이계 편도함수가 없을 수 있으므로 T 보다 작은 T′ 까지의 원기둥에서 최대점을 본다. 이 항목은 ε‖x‖² 을 더하는 대신 εt 를 뺀다. 그러면 확산 계수가 0 이어도 같은 증명이 된다. 출처의 따름정리는 처음 값과 경계값이 정해진 문제의 해가 하나뿐이라는 것이고 (3)의 둘째 문장의 특별한 경우이다. 일반 계수의 진술과 (2)–(4)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 준다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$($x \in \mathbb{R}^n$)로 쓰고 $\partial_t = \partial_{n+1}$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 폐포 $\overline{\Omega}$와 경계 $\partial\Omega$는 [[interior-and-closure|내부와 폐포]]와 [[boundary|경계]], 이계 편도함수와 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이다. 양의 준정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다.

$\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이고 $T > 0$이다.
$$
\Gamma_T = (\overline{\Omega} \times \{0\}) \cup (\partial\Omega \times [0, T])
$$
를 원기둥 $\overline{\Omega} \times [0, T]$의 포물 경계라 한다([[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]). 함수 $u : \overline{\Omega} \times [0, T] \to \mathbb{R}$가 **허용된다**는 것을 이 항목에서 다음 뜻으로 쓴다. $u$는 연속이고, $\Omega \times (0, T)$의 모든 점에서 $\partial_t u$가 있으며, $0 < t < T$인 모든 $t$에서 $x$에서의 값이 $u(x, t)$인 함수 $\Omega \to \mathbb{R}$는 두 번 연속미분가능하다. $\partial_t u$의 연속은 요구하지 않고, $t = T$에서는 방정식도 미분도 요구하지 않는다.

$a_{ij}$, $b_j$, $c$($i, j \in \{1, \dots, n\}$)는 $\Omega \times (0, T)$에서 $\mathbb{R}$로의 함수이고, 모든 점에서 행렬 $(a_{ij}(x, t))$는 대칭이고 양의 준정부호이다. 이 함수들이 연속이거나 유계라고 가정하지 않는다. 허용되는 $u$에 대하여 $\Omega \times (0, T)$에서
$$
\begin{aligned}
\mathsf{P}u &= \partial_t u - \sum_{i,j=1}^{n} a_{ij}\,\partial_i\partial_j u \\
&\quad - \sum_{j=1}^{n} b_j\,\partial_j u - cu
\end{aligned}
$$
로 쓴다. $\mathsf{P}$는 이 항목 안의 이름이다. $(a_{ij})$가 단위행렬이고 $b_j = 0$, $c = 0$이면 $\mathsf{P}u = \partial_t u - \operatorname{lap} u$이다($\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고 $x$에 대한 것이다). 아래에서 $u$, $v$는 허용되는 함수이다.

1. (**약한 최대 원리**) $c = 0$이라 하자. $\Omega \times (0, T)$에서 $\mathsf{P}u \le 0$이면 $\overline{\Omega} \times [0, T]$ 위의 $u$의 최댓값은 $\Gamma_T$의 점에서도 얻는다. $\mathsf{P}u \ge 0$이면 최솟값이 그렇다.
2. ($0$차항이 있을 때) $c \le 0$이고 $\mathsf{P}u \le 0$이며, $0$ 이상인 실수 $m$이 $\Gamma_T$에서 $u \le m$을 만족하면, $\overline{\Omega} \times [0, T]$에서 $u \le m$이다.
3. (**비교와 유일성**) 실수 $\kappa_0$이 있어 $c \le \kappa_0$이라 하자. $\mathsf{P}u \le \mathsf{P}v$이고 $\Gamma_T$에서 $u \le v$이면, $\overline{\Omega} \times [0, T]$에서 $u \le v$이다. 따라서 $\mathsf{P}u = \mathsf{P}v$이고 $\Gamma_T$에서 $u = v$이면 $u = v$이다.
4. (크기의 어림) $c \le 0$이고, $0$ 이상인 실수 $\beta$, $M$이 $\Gamma_T$에서 $|u| \le \beta$, $\Omega \times (0, T)$에서 $|\mathsf{P}u| \le M$을 만족하면, $\overline{\Omega} \times [0, T]$에서
   $$
   |u(x, t)| \le \beta + Mt
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set, let $T > 0$, and let $\Gamma_T = (\overline{\Omega} \times \{0\}) \cup (\partial\Omega \times [0, T])$ be the parabolic boundary of $\overline{\Omega} \times [0, T]$. In this item a function $u : \overline{\Omega} \times [0, T] \to \mathbb{R}$ is called **admissible** if it is continuous, if $\partial_t u$ exists at every point of $\Omega \times (0, T)$, and if $u(\cdot, t)$ is twice continuously differentiable on $\Omega$ for every $0 < t < T$. Continuity of $\partial_t u$ is not required, and nothing is required at $t = T$.

Let $a_{ij}$, $b_j$, $c$ be real functions on $\Omega \times (0, T)$ such that the matrix $(a_{ij}(x, t))$ is symmetric and positive semidefinite at every point. They are not assumed to be continuous or bounded. For admissible $u$ put $\mathsf{P}u = \partial_t u - \sum a_{ij}\partial_i\partial_j u - \sum b_j\partial_j u - cu$. Let $u$, $v$ be admissible.

1. (**Weak maximum principle**) Let $c = 0$. If $\mathsf{P}u \le 0$, then the maximum of $u$ over $\overline{\Omega} \times [0, T]$ is attained at a point of $\Gamma_T$. If $\mathsf{P}u \ge 0$, the same holds for the minimum.
2. (With a zeroth-order term) If $c \le 0$, $\mathsf{P}u \le 0$, and $u \le m$ on $\Gamma_T$ for a real $m \ge 0$, then $u \le m$ everywhere.
3. (**Comparison and uniqueness**) Suppose $c \le \kappa_0$ for some real $\kappa_0$. If $\mathsf{P}u \le \mathsf{P}v$ and $u \le v$ on $\Gamma_T$, then $u \le v$ everywhere. Hence $\mathsf{P}u = \mathsf{P}v$ and $u = v$ on $\Gamma_T$ imply $u = v$.
4. (Bound) If $c \le 0$, $|u| \le \beta$ on $\Gamma_T$ and $|\mathsf{P}u| \le M$, where $\beta, M \ge 0$, then $|u(x, t)| \le \beta + Mt$ everywhere.
:::

## 직관

열은 뜨거운 곳에서 찬 곳으로 흐릅니다. 어느 순간 물체 안쪽의 한 점이 그때까지의 가장 높은 온도에 이르렀다고 합시다. 그 점의 둘레는 모두 그 점보다 뜨겁지 않으므로 퍼지는 것만으로는 온도가 더 오르지 않습니다. 물질이 옮겨 가는 효과 $\sum b_j\partial_j u$도 그 점에서는 사라집니다. 꼭대기에서는 기울기가 $0$이기 때문입니다. 그래서 새로운 최고 기록은 처음 시각의 온도나 물체의 겉면에서 들어와야 합니다.

식에서 하는 일도 이것뿐입니다. 최대점 한 곳에서 $\partial_t u \ge 0$, $\operatorname{grad} u = 0$, 헤세 행렬이 음의 준정부호라는 세 사실을 씁니다. 계수의 값은 그 한 점에서만 필요하므로 계수가 연속인지는 묻지 않습니다. 확산 계수의 행렬이 영행렬이어도 됩니다. 그때 방정식은 옮겨 가기만 하는 1계 방정식이고, 최대 원리는 그대로 성립합니다.

$0$차항 $cu$는 온도에 비례해 열을 더하거나 뺍니다. $c \le 0$이면 양의 온도를 낮추는 쪽으로만 일하므로 (2)가 성립합니다. $m \ge 0$이라는 조건이 붙는 까닭은 음의 온도에서는 같은 항이 온도를 올리기 때문입니다. $c$가 양수이면 최대 원리는 성립하지 않을 수 있지만, $c$가 위로 유계이면 $e^{-\kappa_0t}$를 곱해 $c \le 0$인 경우로 옮길 수 있습니다. 비교와 유일성은 이 곱하기에 영향을 받지 않습니다.

구간 위의 열방정식에서는 [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]로 같은 것을 보았습니다. 이 항목은 영역의 모양과 계수를 넓힌 것입니다.

## 증명

:::idea
(2)를 먼저 보이고 나머지를 거기로 옮깁니다. 결론이 틀리면 $u - \varepsilon t$가 포물 경계 밖의 점에서 $m$보다 큰 최댓값을 갖습니다. 그 점에서 방정식의 각 항의 부호를 봅니다.
:::

:::hint
$t = T$에서는 미분이 없습니다. $u > m$인 점이 있으면 시각이 $T$보다 작은 점으로 옮기고, 그 시각까지의 원기둥만 보세요.
:::

:::hint
$A$가 양의 준정부호, $H$가 음의 준정부호인 대칭행렬이면 $\sum a_{ij}h_{ij} \le 0$입니다. $A$를 고유벡터로 나누어 적어 보세요.
:::

:::proof
**두 행렬의 성분끼리의 합.** $A = (a_{ij})$가 대칭이고 양의 준정부호, $H = (h_{ij})$가 대칭이고 음의 준정부호인 $n \times n$ 행렬이면
$$
\sum_{i,j=1}^{n} a_{ij}h_{ij} \le 0
$$
이다. [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $A = QDQ^T$이고 $Q$는 [[orthogonal-matrix|직교행렬]], $D = \operatorname{diag}(\mu_1, \dots, \mu_n)$이며 $\mu_k$는 $A$의 고윳값이다. 양의 정부호 행렬의 (3)의 (ii)에 의해 $\mu_k \ge 0$이다. $Q$의 $k$번째 열을 $q_k$라 하면 $a_{ij} = \sum_k \mu_k(q_k)_i(q_k)_j$이므로 위의 합은 $\sum_k \mu_k\langle Hq_k, q_k\rangle$이고, 각 항은 $0$ 이하이다.

**2의 증명.** 어떤 점에서 $u > m$이라 하자. $\Gamma_T$에서는 $u \le m$이므로 그 점 $(\bar{x}, \bar{t})$는 $\bar{x} \in \Omega$, $0 < \bar{t} \le T$를 만족한다. $\bar{t} = T$이면 $u$가 연속이므로 $T$보다 조금 작은 시각에서도 $u(\bar{x}, t) > m$이다. 따라서 $0 < \bar{t} < T$라 해도 된다. $u(\bar{x}, \bar{t}) - \varepsilon\bar{t} > m$인 $\varepsilon > 0$을 잡고 $w(x, t) = u(x, t) - \varepsilon t$라 하자.

$\overline{\Omega} \times [0, \bar{t}]$는 $\mathbb{R}^{n+1}$의 유계 닫힌집합이므로 콤팩트이고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]), 연속함수 $w$는 그 위의 어떤 점 $(x_0, t_0)$에서 최댓값을 갖는다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]의 (2)). $w(x_0, t_0) \ge w(\bar{x}, \bar{t}) > m$이고 $\Gamma_T$에서는 $w \le u \le m$이므로 $(x_0, t_0) \notin \Gamma_T$이다. 곧 $x_0 \in \Omega$이고 $0 < t_0 \le \bar{t} < T$이다. 이 점에서 다음이 성립한다.

- $0 < s < t_0$이면 $w(x_0, s) \le w(x_0, t_0)$이므로 $\dfrac{u(x_0, t_0) - u(x_0, s)}{t_0 - s} \ge \varepsilon$이다. $s$를 $t_0$으로 보내면 $\partial_t u(x_0, t_0) \ge \varepsilon$이다.
- $x$에서의 값이 $u(x, t_0)$인 함수는 $\Omega$에서 두 번 연속미분가능하고 $x_0$에서 최댓값을 갖는다. 따라서 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (1)과 [[second-derivative-test-in-rn|ℝⁿ 의 이계 판정법]]의 (3)에 의해 모든 $j$에서 $\partial_j u(x_0, t_0) = 0$이고, [[hessian-matrix|헤세 행렬]] $(\partial_i\partial_j u(x_0, t_0))$은 대칭이고 음의 준정부호이다.
- $u(x_0, t_0) \ge w(x_0, t_0) > m \ge 0$이고 $c(x_0, t_0) \le 0$이므로 $-c(x_0, t_0)u(x_0, t_0) \ge 0$이다.

첫머리의 부등식과 함께 $\mathsf{P}u(x_0, t_0) \ge \varepsilon > 0$이다. 이것은 $\mathsf{P}u \le 0$에 어긋난다.

**1의 증명.** $\Gamma_T$는 공집합이 아닌 콤팩트 집합이므로 $u$는 $\Gamma_T$의 어떤 점에서 $\Gamma_T$ 위의 최댓값 $M_0$을 갖는다. $c = 0$이면 $\mathsf{P}(u - M_0) = \mathsf{P}u \le 0$이고 $\Gamma_T$에서 $u - M_0 \le 0$이므로, (2)를 $u - M_0$과 $m = 0$에 쓰면 어디서나 $u \le M_0$이다. $\mathsf{P}u \ge 0$이면 $-u$에 같은 결론을 쓴다.

**3의 증명.** $z = u - v$는 허용되는 함수이고 $\mathsf{P}z = \mathsf{P}u - \mathsf{P}v \le 0$이며 $\Gamma_T$에서 $z \le 0$이다. $w(x, t) = e^{-\kappa_0t}z(x, t)$로 두면 $\partial_t w = e^{-\kappa_0t}(\partial_t z - \kappa_0z)$이고 $x$에 대한 편도함수에는 $e^{-\kappa_0t}$가 곱해질 뿐이므로
$$
\begin{aligned}
&\partial_t w - \sum_{i,j} a_{ij}\partial_i\partial_j w - \sum_j b_j\partial_j w \\
&\quad - (c - \kappa_0)w = e^{-\kappa_0t}\,\mathsf{P}z \le 0
\end{aligned}
$$
이다. 왼쪽은 $c$를 $c - \kappa_0 \le 0$으로 바꾼 연산자이고 $\Gamma_T$에서 $w \le 0$이므로, (2)를 $m = 0$으로 쓰면 $w \le 0$, 곧 $u \le v$이다. 뒤의 문장은 $u$와 $v$를 바꾸어 한 번 더 쓴 것이다.

**4의 증명.** $w(x, t) = u(x, t) - Mt$로 두면 $c \le 0$이므로
$$
\mathsf{P}w = \mathsf{P}u - M + cMt \le 0
$$
이고, $\Gamma_T$에서 $w \le u \le \beta$이다. (2)에 의해 $w \le \beta$, 곧 $u \le \beta + Mt$이다. $-u$도 같은 가정을 만족하므로 $-u \le \beta + Mt$이다.
:::

## 예시와 반례

:::example[겉면이 얼음에 닿은 물체가 식는 빠르기]
$\Omega$가 공 $B(0, R)$에 포함되고, 허용되는 $u$가 $\partial_t u = \operatorname{lap} u$를 만족하며 $\partial\Omega$에서 $0$이고 $0 \le u(x, 0) \le 1$이라 합시다. 영역의 모양을 몰라도 식는 빠르기를 어림할 수 있습니다.
$$
v(x, t) = e^{-nt/R^2}\,\frac{2R^2 - \lVert x \rVert^2}{R^2}
$$
로 두면 $\lVert x \rVert \le R$에서 $\partial_t v = -\frac{n}{R^2}v$이고 $\operatorname{lap} v = -\frac{2n}{R^2}e^{-nt/R^2}$입니다. 괄호의 분수가 $2$ 이하이므로
$$
\begin{aligned}
&\partial_t v - \operatorname{lap} v \\
&\ = \frac{n}{R^2}e^{-nt/R^2} \\
&\quad \cdot \Bigl(2 - \frac{2R^2 - \lVert x \rVert^2}{R^2}\Bigr) \ge 0
\end{aligned}
$$
입니다. $t = 0$에서 $v \ge 1$이고 $\partial\Omega$에서 $v \ge 0$이므로 (3)에 의해 $u \le v$이고, $0$과 비교하면 $u \ge 0$입니다. 따라서
$$
0 \le u(x, t) \le 2e^{-nt/R^2}
$$
입니다. 비교할 함수를 하나 찾기만 하면 해의 식 없이 어림이 나옵니다.
:::

:::example[확산이 없는 방정식]
$n = 1$, $\Omega = (0, 1)$이고 $a_{11} = 0$, $b_1 = 1$, $c = 0$이라 합시다. $g : [0, \infty) \to \mathbb{R}$가 두 번 연속미분가능할 때 $u(x, t) = g(x + t)$는 $\partial_t u - \partial_1 u = 0$을 만족합니다. 점 $(x, t)$에서의 값은 직선을 따라 거슬러 가서 만나는 포물 경계의 점, 곧 $x + t \le 1$이면 $(x + t, 0)$, 아니면 $(1, x + t - 1)$에서의 값과 같습니다. 최댓값이 포물 경계에서 나온다는 것이 눈에 보입니다. 양의 준정부호라고만 가정한 덕분에 이 경우도 정리에 듭니다.
:::

:::counterexample[양의 0차항이 있으면 안쪽에서 커질 수 있다]
$n = 1$, $\Omega = (0, \pi)$이고 $a_{11} = 1$, $b_1 = 0$, $c = 2$라 합시다. $u(x, t) = e^t\sin x$는 $\partial_t u = \partial_1\partial_1 u + 2u$를 만족하고 포물 경계에서 $u \le 1$입니다. 그런데 $u(\frac{\pi}{2}, T) = e^T > 1$입니다. (2)의 가정 $c \le 0$을 그냥 뺄 수는 없습니다. $c$가 유계이므로 (3)은 그대로 성립하고, 포물 경계의 값이 해를 하나로 정한다는 결론도 살아 있습니다.
:::

:::counterexample[윗면의 값까지 주면 해가 없을 수 있다]
최댓값이 포물 경계에서 나온다는 것은 윗면 $t = T$의 값이 나머지 값으로 이미 정해진다는 뜻이기도 합니다. $n = 1$, $\Omega = (0, \pi)$에서 열방정식을 만족하고 포물 경계에서 $0$인 허용되는 함수는 영함수뿐입니다. 윗면에서 $\sin x$가 되라는 조건을 더하면 만족하는 함수가 없습니다. 열방정식에서는 원기둥의 경계 전체에 값을 마음대로 줄 수 없습니다.
:::

## 확인 질문

:::check[u 가 연산자 ∂ₜ − lap 에 대한 (1)의 가정을 만족하고 Ω 의 한 점에서 처음 온도보다 높아졌다면, 무엇을 말할 수 있는가?]
옆 경계의 어느 시각, 어느 점에서 그보다 낮지 않은 온도가 있었습니다. $u(\bar{x}, \bar{t}) > \max_x u(x, 0)$이면, (1)을 원기둥 $\overline{\Omega} \times [0, \bar{t}]$에 썼을 때 최댓값을 주는 포물 경계의 점은 $t = 0$인 면에 있을 수 없기 때문입니다. 시각 $\bar{t}$까지만 보았으므로 그 일은 $\bar{t}$ 이전에 일어났습니다.
:::

:::check[(3)에서 c 가 위로 유계라는 가정은 증명의 어디에 쓰이는가? c 가 아래로 유계가 아니어도 되는가?]
$c - \kappa_0 \le 0$이 되도록 상수 $\kappa_0$을 잡는 데에만 쓰입니다. $c$가 아래로 유계가 아니어도 됩니다. 예를 들어 $c(x, t) = -\frac{1}{t}$이면 $\kappa_0 = 0$으로 됩니다.
:::
