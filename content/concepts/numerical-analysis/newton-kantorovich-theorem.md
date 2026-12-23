---
title: 뉴턴–칸토로비치 정리
title_en: The Newton–Kantorovich Theorem
aliases: [칸토로비치 정리, 뉴턴 방법의 반국소 수렴, Kantorovich theorem, semilocal convergence of Newton's method]
kind: theorem
field: numerical-analysis
msc: ["65H10", "47J25"]
level: undergrad
summary: "근이 있다는 것을 가정하지 않고, 시작점에서 셈한 값과 그 둘레에서의 전미분의 립시츠 상수만으로 뉴턴 반복열이 근으로 수렴한다는 것을 유클리드 공간에서 증명한다. 이차함수 하나의 뉴턴 반복열과 걸음마다 견주어, 근이 있는 공의 반지름과 그 공에서 근이 하나뿐이라는 것, 오차의 어림을 함께 얻는다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, power-of-a-real-number, limit-of-sequence, limit-of-sum-and-product, comparison-with-null-sequence, geometric-sequence-limit, limits-preserve-inequalities, continuous-function, sequences-and-continuity, open-set-in-metric-space, open-ball, triangle-inequality, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, complete-metric-space, continuity-preserves-convergence, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convergence-and-completeness-of-rn, convex-set, composition-of-linear-maps, operator-norm, operator-norm-properties, invertible-linear-maps, total-derivative, chain-rule-for-total-derivative, continuously-differentiable-map, two-term-recurrence, bisection-and-order-of-convergence, local-convergence-of-fixed-point-iteration, newton-method, newton-method-in-rn]
proof: full
sources:
  - ref: ferreira-svaiter-kantorovich
    loc: "Theorem 1 (p.2), 2절 (p.3–5), 3절 (p.5–8), 4절 Corollary 10 (p.9), Corollary 11 (p.10)"
    checked: original
    note: "바나흐 공간 사이의 함수에 대한 정리와 증명이다. 이차함수의 뉴턴 반복열을 먼저 분석하고 그것으로 본래의 반복열을 누르는 길, 시작점의 전미분의 역을 합성해 전미분이 항등함수인 경우로 옮기는 것이 이 항목과 같다. 출처는 일차 근사의 오차를 연속선형범함수로 어림하고, 이 항목은 여러 변수의 뉴턴 방법 항목의 (2)를 쓴다. 출처의 정리는 2bL < 1일 때 반지름이 t** 보다 작은 더 큰 닫힌 공에서도 근이 하나라는 것과, 이차 수렴의 상수를 걸음마다 더 작게 잡은 어림도 진술한다. 이 항목은 그 둘을 싣지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]]과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린 공 $B(x, r)$와 닫힌 공 $C(x, r)$는 [[open-ball|열린 공]], 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], 전미분 $DF(x)$는 [[total-derivative|전미분]], $\lVert T \rVert_{\mathrm{op}}$은 [[operator-norm|선형사상의 연산자 노름]], 가역 선형사상은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이고, 뉴턴 반복 함수는 [[newton-method-in-rn|여러 변수의 뉴턴 방법]]의 것이다. 이 항목에서는 수열의 번호를 $0$부터 붙인다. 곧 $x_0$에서 시작하는 뉴턴 반복열은 $F$의 뉴턴 반복 함수 $\nu_F$의 정의역의 원소로 된 $(x_k)_{k \ge 0}$으로서 $0$ 이상인 모든 정수 $k$에서 $x_{k+1} = \nu_F(x_k)$인 것이고, 있으면 하나뿐이다. 적어도 일차, 적어도 이차로 수렴한다는 [[bisection-and-order-of-convergence|이분법과 수렴의 차수]]의 말은 $m$번째 항이 $x_{m-1}$인 수열에 대하여 쓴다.

**가정.** $U$는 $\mathbb{R}^n$의 열린집합이고 $F : U \to \mathbb{R}^n$은 연속미분가능하며, $x_0 \in U$이고 $DF(x_0)$는 가역이다. $A_0 = DF(x_0)^{-1}$로 쓴다. 양수 $L$, $b$가 $2bL \le 1$을 만족하고
$$
\begin{aligned}
t^* &= \frac{1 - \sqrt{1 - 2bL}}{L}, \\
t^{**} &= \frac{1 + \sqrt{1 - 2bL}}{L}
\end{aligned}
$$
로 둘 때, 다음 셋이 성립한다고 하자.

- (가) $C(x_0, t^*) \subseteq U$이다.
- (나) 모든 $x, y \in C(x_0, t^*)$에서 $\lVert A_0 \circ (DF(y) - DF(x)) \rVert_{\mathrm{op}} \le L\lVert y - x \rVert$이다.
- (다) $\lVert A_0 F(x_0) \rVert \le b$이다.

$0 < 2bL \le 1$이므로 $0 < t^* \le \dfrac{1}{L} \le t^{**}$이고, $t^*$와 $t^{**}$는 $\varphi(t) = \dfrac{L}{2}t^2 - t + b$의 근이다.

1. (**뉴턴–칸토로비치 정리**) $x_0$에서 시작하는 $F$의 뉴턴 반복열 $(x_k)_{k \ge 0}$이 정의되고, 모든 항이 $B(x_0, t^*)$에 들며, $F(x^*) = 0_{\mathbb{R}^n}$인 어떤 $x^* \in C(x_0, t^*)$로 수렴한다.
2. (유일성) $C(x_0, t^*)$에서 $F$의 근은 $x^*$뿐이다.
3. (**이차함수와 견준 어림**) $t_0 = 0$이고 $0$ 이상인 모든 정수 $k$에서
   $$
   t_{k+1} = t_k + \frac{\varphi(t_k)}{1 - Lt_k}
   $$
   인 실수열 $(t_k)_{k \ge 0}$이 정확히 하나 정의된다. $(t_k)$는 순증가이고 모든 $k$에서 $0 \le t_k < t^*$이며
   $$
   \begin{aligned}
   \lVert x_{k+1} - x_k \rVert &\le t_{k+1} - t_k, \\
   \lVert x^* - x_k \rVert &\le t^* - t_k \le \frac{t^*}{2^k}
   \end{aligned}
   $$
   이다.
4. (수렴의 차수) $0$ 이상인 모든 정수 $k$에서 $\lVert x^* - x_{k+1} \rVert \le \dfrac{1}{2}\lVert x^* - x_k \rVert$이다. $2bL < 1$이면
   $$
   \begin{aligned}
   &\lVert x^* - x_{k+1} \rVert \\
   &\quad \le \frac{L}{2\sqrt{1 - 2bL}}\,\lVert x^* - x_k \rVert^2
   \end{aligned}
   $$
   이고 $(x_k)$는 $x^*$로 적어도 이차로 수렴한다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open, $F : U \to \mathbb{R}^n$ continuously differentiable, $x_0 \in U$, $DF(x_0)$ invertible and $A_0 = DF(x_0)^{-1}$. Let $L, b > 0$ with $2bL \le 1$ and put $t^* = (1 - \sqrt{1 - 2bL})/L$. Assume that $C(x_0, t^*) \subseteq U$, that $\lVert A_0 \circ (DF(y) - DF(x)) \rVert_{\mathrm{op}} \le L\lVert y - x \rVert$ for $x, y \in C(x_0, t^*)$, and that $\lVert A_0F(x_0) \rVert \le b$.

1. (**Newton–Kantorovich theorem**) The Newton iterates $(x_k)_{k \ge 0}$ from $x_0$ are defined, stay in $B(x_0, t^*)$ and converge to some $x^* \in C(x_0, t^*)$ with $F(x^*) = 0$.
2. $x^*$ is the only root of $F$ in $C(x_0, t^*)$.
3. Let $\varphi(t) = \frac{L}{2}t^2 - t + b$, $t_0 = 0$ and $t_{k+1} = t_k + \varphi(t_k)/(1 - Lt_k)$. This sequence is defined, strictly increasing and stays in $[0, t^*)$; moreover $\lVert x_{k+1} - x_k \rVert \le t_{k+1} - t_k$ and $\lVert x^* - x_k \rVert \le t^* - t_k \le t^*/2^k$.
4. $\lVert x^* - x_{k+1} \rVert \le \frac{1}{2}\lVert x^* - x_k \rVert$. If $2bL < 1$, then $\lVert x^* - x_{k+1} \rVert \le \frac{L}{2\sqrt{1 - 2bL}}\lVert x^* - x_k \rVert^2$ and the convergence is at least quadratic.
:::

## 직관

여러 변수의 뉴턴 방법의 국소 정리는 근 $p$가 있다는 것에서 출발하고, 상수도 $p$에서의 값으로 적혀 있습니다. 근을 아직 모르면 그 상수를 셈할 수 없습니다. 이 정리의 가정은 모두 시작점 $x_0$와 그 둘레에 관한 것입니다. $x_0$에서 $F$와 $DF$를 셈하고, 둘레에서 $DF$가 변하는 빠르기를 어림하면 됩니다. 그러면 근이 있다는 것까지 결론으로 나옵니다.

$b$는 첫 걸음의 길이의 한계입니다. $L$은 $DF$가 변하는 빠르기를 $DF(x_0)$를 단위로 잰 것입니다. $2bL \le 1$은 "첫 걸음이 짧고 휘는 정도가 작다"는 조건입니다. 둘 가운데 하나가 크더라도 다른 하나가 작으면 됩니다.

증명의 중심은 실수 하나를 변수로 하는 이차함수 $\varphi$입니다. $b$와 $L$이 허락하는 것 가운데 가장 느리게 수렴하는 경우를 $\varphi$가 맡습니다. $\varphi$에 $0$에서 시작해 뉴턴 방법을 쓰면 $t_1, t_2, \dots$가 나오고 $t^*$로 다가갑니다. 본래의 반복열은 걸음마다 이 수열보다 길게 걷지 못합니다. 그래서 $t^*$보다 멀리 갈 수 없고, $t_k$가 수렴하므로 $x_k$도 수렴합니다.

$2bL > 1$이면 $\varphi$에 실근이 없습니다. 이 증명이 멈추는 것은 물론이고, 다음 예처럼 결론이 성립하지 않는 $F$도 있습니다.

## 증명

:::idea
$G = A_0 \circ F$로 바꾸면 뉴턴 반복열은 그대로이고 $DG(x_0)$는 항등함수가 됩니다. 그런 다음 "$\lVert x_k - x_0 \rVert \le t_k$이고 $\lVert G(x_k) \rVert \le \varphi(t_k)$"를 귀납으로 보입니다.
:::

:::hint
$\varphi(t_{k+1}) = \frac{L}{2}(t_{k+1} - t_k)^2$입니다. 여러 변수의 뉴턴 방법의 (2)는 $\lVert G(x_{k+1}) \rVert$에 대해 같은 꼴의 부등식을 줍니다.
:::

:::hint
유일성은 근 $y$에 대하여 $\lVert y - x_k \rVert \le t^* - t_k$를 귀납으로 보이면 됩니다.
:::

:::proof
**이차함수의 분석.** $\varphi(t) = \frac{L}{2}(t^* - t)(t^{**} - t)$이고 $Lt^* = 1 - \sqrt{1 - 2bL} \le 1$이다. $0 \le t < t^*$라 하자. $\varphi(t) > 0$이고
$$
\begin{aligned}
1 - Lt &\ge Lt^* - Lt \\
&= L(t^* - t) > 0 \qquad (*)
\end{aligned}
$$
이다. $\nu(t) = t + \frac{\varphi(t)}{1 - Lt}$로 두면 $\nu(t) > t$이다. $\varphi$는 이차 다항함수이므로 모든 실수 $h$에서
$$
\begin{aligned}
\varphi(t + h) &= \varphi(t) - (1 - Lt)h \\
&\quad + \frac{L}{2}h^2 \qquad (**)
\end{aligned}
$$
이다. $h = t^* - t$로 두면 왼쪽은 $0$이므로 $(1 - Lt)(t^* - t) - \varphi(t) = \frac{L}{2}(t^* - t)^2$이고, $1 - Lt$로 나누면
$$
t^* - \nu(t) = \frac{L(t^* - t)^2}{2(1 - Lt)} \qquad (\dagger)
$$
이다. 오른쪽은 양수이고 $(*)$에 의해 $\frac{1}{2}(t^* - t)$ 이하이다. 따라서 $\nu$는 $\{t : 0 \le t < t^*\}$를 자기 안으로 보내고, [[two-term-recurrence|두 항으로 정하는 점화식]]의 (1)에 의해 $(t_k)$가 정확히 하나 있다. $t_k < t_{k+1} < t^*$이고 $t^* - t_{k+1} \le \frac{1}{2}(t^* - t_k)$이므로 귀납으로 $t^* - t_k \le t^*/2^k$이고 $(t_k)$는 $t^*$로 수렴한다. $(**)$에 $t = t_k$, $h = t_{k+1} - t_k$를 넣으면 $\varphi(t_k) = (1 - Lt_k)h$이므로
$$
\varphi(t_{k+1}) = \frac{L}{2}(t_{k+1} - t_k)^2 \qquad (\ddagger)
$$
이다.

**$F$를 바꾸기.** $G = A_0 \circ F : U \to \mathbb{R}^n$으로 두자. $A_0$은 가역이므로 $G$와 $F$의 근은 같고, 여러 변수의 뉴턴 방법의 (5)의 (i)에 의해 두 사상의 뉴턴 반복 함수도 정의역까지 같다. 이것을 $\nu_G$로 쓴다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]에 의해 $DG(x) = A_0 \circ DF(x)$이므로 $DG(x_0)$는 항등함수 $i$이고, (나)는 $C(x_0, t^*)$에서 $\lVert DG(y) - DG(x) \rVert_{\mathrm{op}} \le L\lVert y - x \rVert$라는 말이다.

$0 \le t < t^*$이고 $\lVert x - x_0 \rVert \le t$라 하자. $\lVert DG(x) - i \rVert_{\mathrm{op}} \le Lt < 1$이고 $\lVert i \rVert_{\mathrm{op}} = 1$이므로, 가역 선형사상의 집합과 역의 연속의 (3)에 의해 $DG(x)$는 가역이고
$$
\lVert DG(x)^{-1} \rVert_{\mathrm{op}} \le \frac{1}{1 - Lt} \qquad (\S)
$$
이다.

**반복열이 정의된다는 것.** $B = B(x_0, t^*)$로 두자. $x \in B$이면 $t = \lVert x - x_0 \rVert$로 $(\S)$를 써서 $\nu_G(x)$가 정의된다. $B$ 위에서 $\nu_G(x) \in B$이면 $\nu_G(x)$, 아니면 $x_0$을 값으로 하는 함수를 $g : B \to B$라 하자. 두 항으로 정하는 점화식의 (1)에 의해 $x_{k+1} = g(x_k)$인 $B$의 수열 $(x_k)_{k \ge 0}$이 $x_0$을 첫 항으로 하여 있다. $k$에 대한 귀납으로
$$
\lVert x_k - x_0 \rVert \le t_k, \quad \lVert G(x_k) \rVert \le \varphi(t_k)
$$
를 보인다. $k = 0$이면 첫째는 $0 \le 0$이고 둘째는 $\lVert A_0F(x_0) \rVert \le b = \varphi(0)$이다. $k$에서 성립한다고 하자. $y = \nu_G(x_k)$로 두면 $(\S)$에 의해
$$
\begin{aligned}
\lVert y - x_k \rVert &= \lVert DG(x_k)^{-1}G(x_k) \rVert \\
&\le \frac{\varphi(t_k)}{1 - Lt_k} = t_{k+1} - t_k
\end{aligned}
$$
이다. 따라서 $\lVert y - x_0 \rVert \le t_{k+1} < t^*$이고 $y \in B$이므로 $x_{k+1} = g(x_k) = y$이다. 닫힌 공 $C(x_0, t^*)$는 [[convex-set|볼록]]이고 $G(x_k) + DG(x_k)(x_{k+1} - x_k) = 0_{\mathbb{R}^n}$이므로, 여러 변수의 뉴턴 방법의 (2)와 $(\ddagger)$에 의해
$$
\begin{aligned}
\lVert G(x_{k+1}) \rVert &\le \frac{L}{2}\lVert x_{k+1} - x_k \rVert^2 \\
&\le \frac{L}{2}(t_{k+1} - t_k)^2 \\
&= \varphi(t_{k+1})
\end{aligned}
$$
이다. 귀납이 끝났다. 모든 $k$에서 $x_{k+1} = \nu_G(x_k)$이므로 $(x_k)$는 뉴턴 반복열이고, 모든 항이 $B$에 들며, (3)의 첫째 부등식이 성립한다.

**1과 3의 증명.** $k \le j$이면 삼각부등식과 (3)의 첫째 부등식에 의해 $\lVert x_j - x_k \rVert \le t_j - t_k \le t^* - t_k$이다. 오른쪽은 $0$으로 수렴하므로 $(x_k)$는 [[cauchy-sequence-in-metric-space|코시 수열]]이고, [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (5)에 의해 $C(x_0, t^*)$의 어떤 원소 $x^*$로 수렴한다. $\lVert x^* - x_k \rVert \le \lVert x^* - x_j \rVert + (t^* - t_k)$에서 $j$를 크게 하면 $\lVert x^* - x_k \rVert \le t^* - t_k$이다. $\lVert G(x_k) \rVert \le \varphi(t_k)$이고 $\varphi$는 연속이므로 $\varphi(t_k)$는 $\varphi(t^*) = 0$으로 수렴한다. $G$도 연속이므로 [[continuity-preserves-convergence|연속함수는 수열의 수렴을 보존한다]]의 (1)에 의해 $G(x^*) = 0_{\mathbb{R}^n}$이고 $F(x^*) = 0_{\mathbb{R}^n}$이다.

**2의 증명.** $y \in C(x_0, t^*)$이고 $F(y) = 0_{\mathbb{R}^n}$이라 하자. $G(y) = 0_{\mathbb{R}^n}$이므로 모든 $k$에서
$$
\begin{aligned}
&y - x_{k+1} \\
&\quad = -DG(x_k)^{-1}\bigl(G(y) - G(x_k) \\
&\qquad\quad - DG(x_k)(y - x_k)\bigr)
\end{aligned}
$$
이고, $(\S)$와 여러 변수의 뉴턴 방법의 (2)에 의해
$$
\begin{aligned}
&\lVert y - x_{k+1} \rVert \\
&\quad \le \frac{L}{2(1 - Lt_k)}\lVert y - x_k \rVert^2 \quad (\P)
\end{aligned}
$$
이다. $\lVert y - x_k \rVert \le t^* - t_k$를 귀납으로 보인다. $k = 0$이면 $y \in C(x_0, t^*)$라는 말이다. $k$에서 성립하면 $(\P)$와 $(\dagger)$에 의해 $\lVert y - x_{k+1} \rVert \le \frac{L(t^* - t_k)^2}{2(1 - Lt_k)} = t^* - t_{k+1}$이다. $t^* - t_k$는 $0$으로 수렴하므로 $(x_k)$는 $y$로 수렴하고, $y = x^*$이다.

**4의 증명.** $x^*$는 $C(x_0, t^*)$에 드는 근이므로 $y = x^*$로 $(\P)$를 쓸 수 있다. $\lVert x^* - x_k \rVert \le t^* - t_k$와 $(*)$에 의해
$$
\frac{L\lVert x^* - x_k \rVert}{2(1 - Lt_k)} \le \frac{L(t^* - t_k)}{2(1 - Lt_k)} \le \frac{1}{2}
$$
이므로 첫째 부등식이 나온다. $2bL < 1$이면 $1 - Lt_k \ge 1 - Lt^* = \sqrt{1 - 2bL} > 0$이므로 $(\P)$에서 둘째 부등식이 나온다. 이 부등식과 (1)의 수렴에 의해 적어도 이차로 수렴한다.
:::

## 예시와 반례

:::example[견주는 이차함수 자신]
$n = 1$일 때를 여러 변수의 뉴턴 방법의 (6)과 같이 $\mathbb{R}$ 위의 함수로 봅니다. $F = \varphi$이고 $x_0 = 0$이면 $F'(0) = -1$이고 $F'(y) - F'(x) = L(y - x)$이며 $|F(0)| = b$입니다. 가정이 등호로 성립하고 뉴턴 반복열은 바로 $(t_k)$입니다. 그래서 (3)의 두 어림 $t_{k+1} - t_k$와 $t^* - t_k$는 이 $b$, $L$에 대해 더 줄일 수 없습니다.
:::

:::example[2bL = 1 인 경우]
$F(t) = t^2$, $x_0 = 1$이면 $F'(1) = 2$입니다. $\frac{1}{2}|2y - 2x| = |y - x|$이므로 $L = 1$, $\frac{1}{2}F(1) = \frac{1}{2}$이므로 $b = \frac{1}{2}$로 두면 $2bL = 1$이고 $t^* = t^{**} = 1$입니다. 뉴턴 반복열은 $x_k = 2^{-k}$이고 근 $0$까지의 거리가 매번 정확히 반이 됩니다. (3)의 $t^*/2^k$와 (4)의 $\frac{1}{2}$이 등호로 성립하고, 이차로는 수렴하지 않습니다.
:::

:::counterexample[2bL 이 1 보다 조금 큰 경우]
$\varepsilon > 0$이고 $F(t) = t^2 + \varepsilon$, $x_0 = 1$이면 앞의 예와 같이 $L = 1$이고 $b = \frac{1 + \varepsilon}{2}$입니다. $2bL = 1 + \varepsilon$이고 $F$에는 실근이 없습니다. $\varepsilon$이 아무리 작아도 그렇습니다. 그러므로 조건 $2bL \le 1$의 오른쪽을 $1$보다 큰 상수로 바꾸면 근의 존재가 보장되지 않습니다.
:::

## 확인 질문

:::check[시작점이 근일 때]
$F(x_0) = 0_{\mathbb{R}^n}$이면 (다)의 $b$로 양수를 얼마든지 작게 잡을 수 있습니다. 반복열과 결론은 어떻게 되나요?

---

$\nu_F(x_0) = x_0$이므로 모든 $k$에서 $x_k = x_0$이고 $x^* = x_0$입니다. (1), (3), (4)는 바로 성립합니다. 새로 말해 주는 것은 (2)입니다. $2bL \le 1$이고 (가), (나)가 성립하는 한 $b$를 크게 잡을수록 $t^*$가 커지고, 그 공에 다른 근이 없다는 말이 강해집니다. $b = \frac{1}{2L}$까지 되면 반지름은 $\frac{1}{L}$입니다.
:::

:::check[삼차방정식에서 근이 있는 구간]
$F(t) = t^3 - 3$과 $x_0 = \frac{3}{2}$에서 정리를 써서 근이 있는 구간을 구하세요. $|t - \frac{3}{2}| \le \frac{1}{4}$에서 $|F''(t)| \le \frac{21}{2}$임을 쓰세요.

---

$F'(\frac{3}{2}) = \frac{27}{4}$, $F(\frac{3}{2}) = \frac{3}{8}$이므로 $b = \frac{3}{8} \cdot \frac{4}{27} = \frac{1}{18}$로 둡니다. 평균값 정리에 의해 $|t - \frac{3}{2}| \le \frac{1}{4}$에서 $L = \frac{21}{2} \cdot \frac{4}{27} = \frac{14}{9}$로 둘 수 있습니다. $2bL = \frac{14}{81} < 1$입니다. $t^* = \dfrac{1 - \sqrt{1 - 2bL}}{L} = \dfrac{2b}{1 + \sqrt{1 - 2bL}} \le 2b = \frac{1}{9}$이므로 $C(x_0, t^*)$는 $L$을 셈한 구간 안에 있습니다. 따라서 $\frac{3}{2}$에서 $\frac{1}{9}$보다 멀지 않은 곳에 근 $\sqrt[3]{3}$이 있고 뉴턴 반복열이 그리로 적어도 이차로 수렴합니다. 실제로 $\sqrt[3]{3} = 1.4422\dots$이고 $\frac{3}{2}$과의 차는 약 $0.058$입니다.
:::
