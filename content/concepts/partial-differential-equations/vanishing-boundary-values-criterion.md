---
title: 경계에서 0 인 연속함수
title_en: Continuous Functions Vanishing on the Boundary
aliases: [𝐇¹₀ 에 드는 연속함수, 구간에서의 𝐇¹₀, criterion for membership in H¹₀]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "35J25"]
level: undergrad
summary: "유계 열린집합의 폐포에서 연속이고 경계의 모든 점에서 값이 0 인 함수가 𝐇¹ 의 원소를 주면, 그 원소는 𝐇¹₀ 에 든다. 경계의 모양에는 아무 가정도 없다. 구간에서는 거꾸로도 성립하여, 𝐇¹₀ 의 원소는 양 끝의 값이 0 인 연속함수가 주는 것들이다."
requires: [open-set-in-metric-space, interior-and-closure, boundary, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, integral-on-an-open-set, weak-derivatives-of-classical-functions, sobolev-functions-on-an-interval, chain-rule-in-h1, attained-limits-in-closed-convex-sets]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Trace Operators 절의 Appendix, 명제 sob_w0_trad2 (sobolev.tex:4831–4840)와 증명 (sobolev.tex:4842–5101)"
    checked: original
    note: "출처의 명제는 유계이고 경계가 고르게 C^k 급인 열린집합에서, k − 1 번까지의 도함수가 폐포까지 연속인 H^k 의 함수가 H^k₀ 에 드는 것과 그 도함수들이 경계에서 0 인 것이 같다는 것이다. k = 1 이면 연속인 H¹ 의 함수가 H¹₀ 에 드는 것과 경계에서 0 인 것이 같다. (1)의 증명에서 작은 값을 0 으로 깎는 방법은 출처가 소개한 둘째 증명의 것이다. 이 항목의 (1)은 경계에 관한 조건 없이 한 방향만 진술한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 [[open-set-in-metric-space|열린집합]]이고, $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다. $\Omega$가 유계이므로 $\overline{\Omega}$와 $\partial\Omega$는 콤팩트이다. $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다. 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]], $j$번째 직선 조건은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 것이다. $w : \overline{\Omega} \to \mathbb{R}$에 대하여 $w$를 $\Omega$로 제한한 함수가 주는 원소도 $J_\Omega w$로 쓴다.

1. (경계값이 $0$인 연속함수) $w : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\partial\Omega$의 모든 점에서 $w = 0$이며 $J_\Omega w \in \mathbf{H}^1(\Omega)$이면 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이다.
2. (미분할 수 있는 함수) $w : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\partial\Omega$의 모든 점에서 $w = 0$이라 하자.
   - (i) $w$가 $\Omega$에서 연속미분가능하고 모든 $j$에서 $\partial_jw \in \mathcal{R}^2(\Omega)$이면, $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$이다. 모든 $\partial_jw$가 $\Omega$에서 유계이면 뒤의 가정은 저절로 성립한다.
   - (ii) $N$이 $\Omega$에서 뺄 수 있는 집합이고 모든 $j$에서 $j$번째 직선 조건을 만족하며, $w$가 $\Omega - N$에서 연속미분가능하고 모든 $\partial_jw$가 $\Omega - N$에서 유계이면, (i)과 같은 결론이 성립한다.
3. (구간) $n = 1$이고 $a < b$, $\Omega = (a, b)$라 하자. $u \in \mathbf{H}^1(\Omega)$를 주는 연속함수를 $f : [a, b] \to \mathbb{R}$라 하면([[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)), $u \in \mathbf{H}^1_0(\Omega)$인 것은 정확히 $f(a) = f(b) = 0$일 때이다.
4. (구면에서 꺾인 함수) $w : \Omega \to \mathbb{R}$가 연속이고 $\Omega$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이며, $p \in \mathbb{R}^n$이고 $r > 0$이라 하자. $w$가 $\{x \in \Omega : \lVert x - p \rVert \ne r\}$에서 연속미분가능하고 거기서 모든 $\partial_jw$가 유계이면, $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be bounded and open; then $\overline{\Omega}$ and $\partial\Omega$ are compact. For $w : \overline{\Omega} \to \mathbb{R}$ we also write $J_\Omega w$ for the element given by the restriction of $w$ to $\Omega$.

1. (Continuous functions with boundary values $0$) If $w : \overline{\Omega} \to \mathbb{R}$ is continuous, $w = 0$ at every point of $\partial\Omega$, and $J_\Omega w \in \mathbf{H}^1(\Omega)$, then $J_\Omega w \in \mathbf{H}^1_0(\Omega)$.
2. (Differentiable functions) Let $w : \overline{\Omega} \to \mathbb{R}$ be continuous with $w = 0$ at every point of $\partial\Omega$.
   - (i) If $w$ is continuously differentiable in $\Omega$ and $\partial_jw \in \mathcal{R}^2(\Omega)$ for every $j$, then $J_\Omega w \in \mathbf{H}^1_0(\Omega)$ and $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$. If all $\partial_jw$ are bounded on $\Omega$, the last assumption holds automatically.
   - (ii) Let $N$ be negligible and relatively closed in $\Omega$ and satisfy the $j$-th line condition for every $j$. If $w$ is continuously differentiable on $\Omega - N$ and all $\partial_jw$ are bounded on $\Omega - N$, the conclusion of (i) holds.
3. (Intervals) Let $n = 1$, $a < b$ and $\Omega = (a, b)$. If $f : [a, b] \to \mathbb{R}$ is the continuous function giving $u \in \mathbf{H}^1(\Omega)$, then $u \in \mathbf{H}^1_0(\Omega)$ exactly when $f(a) = f(b) = 0$.
4. (Functions with a kink on a sphere) Let $w : \Omega \to \mathbb{R}$ be continuous and zero outside some compact subset of $\Omega$, and let $p \in \mathbb{R}^n$, $r > 0$. If $w$ is continuously differentiable on $\{x \in \Omega : \lVert x - p \rVert \ne r\}$ with all $\partial_jw$ bounded there, then $J_\Omega w \in \mathbf{H}^1_0(\Omega)$ and $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$.
:::

## 직관

$\mathbf{H}^1_0(\Omega)$의 정의는 시험함수로 어림할 수 있느냐를 묻기 때문에, 구체적인 함수가 거기에 드는지 바로 알기 어렵습니다. 이 정리는 그 원소를 주는 함수가 폐포까지 연속이면 눈으로 보는 대로라고 말합니다. $\mathbf{H}^1(\Omega)$의 원소를 주고 경계에서 값이 $0$이면 됩니다.

까닭은 이렇습니다. 그래프에서 높이가 $-\delta$와 $\delta$ 사이인 부분을 납작하게 $0$으로 눌러 봅니다. 경계 가까이에서는 높이가 원래 작으므로 모두 $0$이 되고, 남는 것은 안쪽의 콤팩트 집합 위에만 있습니다. 누르는 동안 기울기는 커지지 않습니다. $\delta$를 줄이면 원래의 함수로 돌아옵니다.

경계가 얼마나 거친지는 전혀 쓰지 않습니다. 대신 (1)은 한쪽 방향만 말합니다. 일반 영역에서 거꾸로의 말이 참인지는 경계의 모양에 달려 있습니다. (3)의 구간에서는 양쪽이 다 성립합니다.

## 증명

:::idea
작은 값을 $0$으로 누르는 함수 $\theta$를 합성하면 콤팩트 집합 밖에서 $0$인 $\mathbf{H}^1$의 원소가 되고, 도함수의 노름은 늘지 않습니다. 노름이 유계인 채로 $\mathbf{L}^2$에서 수렴하므로 극한은 닫힌 부분공간에 남습니다.
:::

:::hint
$|t| \le \delta$에서 $0$이고 $0 \le \theta' \le 1$인 연속미분가능한 $\theta$로 $|\theta(t) - t| \le 2\delta$인 것을 [[chain-rule-in-h1|약한 도함수의 연쇄법칙]]의 (4)의 함수로 만들어 보세요.
:::

:::proof
**1의 증명.** $\delta > 0$이라 하고 약한 도함수의 연쇄법칙의 (4)의 (i)의 $\theta_\delta$로 $\vartheta(t) = \theta_\delta(t) - \theta_\delta(-t)$를 만든다. $\vartheta$는 연속미분가능하고 $\vartheta'$은 립시츠 연속이며 $0 \le \vartheta' \le 1$이고, $|t| \le \delta$이면 $\vartheta(t) = 0$이며 모든 $t$에서 $|\vartheta(t) - t| \le 2\delta$이다. 따라서 $|\vartheta(t)| \le |t|$이다.

$u = J_\Omega w$, $w_\delta = \vartheta \circ w$라 하자. 그 항목의 (1)과 (2)에 의해 $J_\Omega w_\delta = \vartheta(u) \in \mathbf{H}^1(\Omega)$이고
$$
\begin{gathered}
\lVert J_\Omega w_\delta \rVert \le \lVert u \rVert, \\
\lVert J_\Omega w_\delta \rVert_{\mathbf{H}^1} \le \lVert u \rVert_{\mathbf{H}^1}
\end{gathered}
$$
이다. $K_\delta = \{x \in \overline{\Omega} : |w(x)| \ge \delta\}$는 콤팩트 집합 $\overline{\Omega}$의 닫힌 부분집합이므로 콤팩트이고, $\partial\Omega$에서 $w = 0$이므로 $K_\delta \subseteq \Omega$이다. $K_\delta$ 밖에서 $w_\delta = 0$이므로 공간 𝐇¹₀(Ω) 의 (1)의 (ii)에 의해 $J_\Omega w_\delta \in \mathbf{H}^1_0(\Omega)$이다. $\Omega$를 포함하는 닫힌 상자 $Q$를 잡으면 $\lVert J_\Omega w_\delta - u \rVert \le 2\delta\operatorname{vol}(Q)^{1/2}$이다.

$\delta$는 아무 양수이므로 [[attained-limits-in-closed-convex-sets|닫힌 볼록집합에서 극한을 얻기]]의 (1)을 힐베르트 공간 $\mathbf{H}^1_0(\Omega)$와 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$에 쓸 수 있고, $u \in \mathbf{H}^1_0(\Omega)$이다.

**2의 증명.** $w$는 콤팩트 집합 $\overline{\Omega}$에서 연속이므로 유계이고, 열린집합에서 제곱적분가능한 함수의 (4)의 (ii)에 의해 $w \in \mathcal{R}^2(\Omega)$이다. (i)에서는 이미 아는 함수의 약한 도함수의 (1)의 (i)에 의해, (ii)에서는 그 항목의 (2)의 (i)에 의해 $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$이다. ($\partial_jw$는 $\Omega - N$에서 유계인 연속함수이고 $\Omega$가 유계이므로 $\mathcal{R}^2(\Omega - N)$의 원소이다.) 따라서 $J_\Omega w \in \mathbf{H}^1(\Omega)$이고 (1)을 쓴다.

**3의 증명.** $f(a) = f(b) = 0$이면 (1)을 $w = f$에 쓴다. 거꾸로를 보자. $u$에 $f(a)$를 짝짓는 함수 $\mathbf{H}^1(\Omega) \to \mathbb{R}$는 선형이고, 구간 위의 소볼레프 공간의 (2)에 의해 $|f(a)| \le C\lVert u \rVert_{\mathbf{H}^1}$인 상수 $C$가 있으므로 연속이다. $\varphi \in C_c^\infty(\Omega)$가 주는 원소에서 이 값은 $0$이므로 $\mathbf{H}^1_0(\Omega)$ 전체에서 $0$이다. $f(b)$도 같다.

**4의 증명.** 이미 아는 함수의 약한 도함수의 (2)의 (ii)에 의해 $N = \{x \in \Omega : \lVert x - p \rVert = r\}$는 그 항목의 (2)의 (i)의 가정을 만족하므로 $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$이고 $J_\Omega w \in \mathbf{H}^1(\Omega)$이다. 공간 𝐇¹₀(Ω) 의 (1)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[공, 상자, 고리에서 식으로 준 함수]
다음 함수는 모두 (2)의 (i)에 의해 $\mathbf{H}^1_0(\Omega)$의 원소를 줍니다. 편도함수가 모두 유계입니다.

- $\Omega = B(0, 1)$: $w(x) = 1 - \lVert x \rVert^2$.
- $\Omega = \{x : 0 < x_j < \ell_j\}$: $w(x) = \sin(\pi x_1/\ell_1)\cdots\sin(\pi x_n/\ell_n)$.
- $n = 2$, $\Omega = \{x : 1 < \lVert x \rVert < 2\}$: $w(x) = (\lVert x \rVert - 1)(2 - \lVert x \rVert)$.
:::

:::example[꼭짓점이 하나인 천막]
$\Omega = B(0, 1)$에서 $w(x) = 1 - \lVert x \rVert$는 $0$에서만 미분할 수 없습니다. $N = \{0\}$은 (2)의 (ii)의 가정을 만족하고 $0 < \lVert x \rVert < 1$에서 $\partial_jw(x) = -x_j/\lVert x \rVert$는 유계이므로 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$입니다.
:::

:::counterexample[경계에서 0 이지만 𝐇¹ 에 들지 않는 함수]
$\Omega = (-1, 1)$이고 $w(t) = \sqrt{1 - t^2}$라 합니다. $w$는 $[-1, 1]$에서 연속이고 양 끝에서 $0$입니다. 그러나 $w'(t)^2 = t^2/(1 - t^2)$의 $(-1, 1)$ 위의 적분은 $\infty$이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (ii)에 의해 $J_\Omega w \notin \mathbf{H}^1(\Omega)$입니다. (1)에서 $J_\Omega w \in \mathbf{H}^1(\Omega)$라는 가정은 뺄 수 없습니다.
:::

:::counterexample[한쪽 끝에서만 0 이면 모자라다]
$\Omega = (0, 1)$이고 $f(t) = t$이면 $J_\Omega f \in \mathbf{H}^1(\Omega)$이지만 $f(1) = 1$이므로 (3)에 의해 $J_\Omega f \notin \mathbf{H}^1_0(\Omega)$입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 Ω 가 유계라는 것은 어디에 쓰였는가?]
두 곳입니다. $\overline{\Omega}$가 콤팩트여서 $K_\delta$가 콤팩트이고, $\Omega$가 상자에 포함되어서 $2\delta$ 이하인 차이의 $\mathbf{L}^2$ 노름이 $\delta$와 함께 $0$으로 갑니다.
:::

:::check[(3)에서 f 의 끝점의 값을 읽어도 되는 까닭은 무엇인가?]
한 변수에서는 $\mathbf{H}^1$의 원소마다 그것을 주는 연속함수 $f : [a, b] \to \mathbb{R}$가 정확히 하나 있고, $f(a)$가 $\mathbf{H}^1$의 노름에 대하여 연속이기 때문입니다. $\mathbf{L}^2$의 원소에서는 점의 값을 읽을 수 없습니다.
:::
