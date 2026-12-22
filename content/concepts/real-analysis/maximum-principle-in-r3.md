---
title: ℝ³ 의 조화함수의 최대 원리
title_en: The Maximum Principle for Harmonic Functions in Three-Dimensional Space
aliases: [공간의 조화함수의 최대 원리, 최소 원리, ℝ³ 의 유계 조화함수는 상수, maximum principle in space, minimum principle, bounded harmonic functions on three-space are constant]
kind: theorem
field: real-analysis
msc: ["31B05"]
level: undergrad
summary: "공간의 조화함수는 안쪽의 점에서 둘레보다 크거나 같을 때 그 둘레에서 상수이다. 콤팩트 집합에서는 최댓값과 최솟값을 경계의 점에서 갖고, 경계의 값이 안의 값을 정한다. 공간 전체에서 유계인 조화함수는 상수이다."
requires: [set-operations, real-number-arithmetic, order-properties-of-reals, absolute-value, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, open-ball, closed-set, interior-and-closure, boundary, compact-space, compact-metric-closed-and-bounded, connected-space, continuous-map, euclidean-metric-on-rn, heine-borel-in-rn, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, definition-of-pi, integral-in-spherical-coordinates, parametrized-region, divergence-theorem-on-familiar-regions, maximum-principle-for-harmonic-functions, harmonic-function-in-rn, uniqueness-for-the-dirichlet-problem, mean-value-property-in-r3]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Exercise 10.6.6 (p.133)"
    checked: original
    note: "평면의 연결 열린집합 위의 조화함수가 최댓값을 가지면 상수임을 평균값 성질로 보이게 하는 연습문제이다. (2)는 이것을 공간으로 옮긴 것이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.1.2 소절 Identity and the maximum principle, Theorem 7.1.11 과 그 증명, Exercise 7.1.11 (p.170); 7.1.1 소절, Exercise 7.1.9 와 그 각주 (p.168); 7.2.1 소절, Proposition 7.2.1 (p.171); 7.2.2 소절, Exercise 7.2.12 (p.178); 7.2.3 소절, Exercise 7.2.24 (p.182)"
    checked: original
    note: "Theorem 7.1.11 은 평면의 최대 원리를 정칙함수의 열린 사상 정리로 증명한다. Exercise 7.2.12 는 같은 것을 평균값 성질로 바로 보이게 한다. (3)은 Exercise 7.1.11 과 같은 종류의 진술로, 그 연습문제는 유계인 연결 열린집합의 폐포에서 연속이고 안에서 조화인 함수가 경계에서 최댓값과 최솟값을 갖는다고 한다. (3)의 (ii)는 공간에서 하는 Proposition 7.2.1 과 같은 종류의 진술이다. Exercise 7.1.9 는 평면 전체에서 음이 아닌 조화함수가 상수임을 묻고, 각주는 유계인 함수에 대한 증명으로 E. Nelson 의 논문(Proc. Amer. Math. Soc. 12 (1961), 995)을 가리킨다. 각주는 그 증명의 내용을 적지 않는다. Exercise 7.2.24 는 Exercise 7.1.9 와 같은 진술을 하르나크 부등식으로 보이게 한다. (4)는 공간에서 유계인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $B(p, \delta)$는 [[open-ball|열린 공]], 내부 $\operatorname{Int} G$는 [[interior-and-closure|내부와 폐포]], $\partial G$는 집합 $G$의 [[boundary|경계]]이다.

1. (공 위에서) $U \subseteq \mathbb{R}^3$이 열린집합이고 $u$가 $U$ 위의 조화함수이며 $p \in U$이고 $\delta$가 $B(p, \delta) \subseteq U$인 양수라 하자. $B(p, \delta)$의 모든 점 $x$에서 $u(x) \le u(p)$이면, $B(p, \delta)$의 모든 점 $x$에서 $u(x) = u(p)$이다. 부등호를 $u(x) \ge u(p)$로 바꾸어도 같다.
2. (최대·최소 원리) $U \subseteq \mathbb{R}^3$이 열린집합이면서 [[connected-space|연결 부분집합]]이고 $u$가 $U$ 위의 조화함수라 하자. $u$가 $U$의 어느 점에서 $U$ 위의 최댓값이나 최솟값을 가지면 $u$는 상수이다.
3. (콤팩트 집합에서) $G \subseteq \mathbb{R}^3$이 공집합이 아닌 [[compact-space|콤팩트]] 집합이고, $u : G \to \mathbb{R}$가 연속이며 $u$를 $\operatorname{Int} G$로 제한한 함수가 조화함수라 하자.
   - (i) $\partial G$의 점 $x_1$, $x_2$가 있어 $G$의 모든 점 $x$에서 $u(x_1) \le u(x) \le u(x_2)$이다.
   - (ii) $w : G \to \mathbb{R}$도 연속이고 $\operatorname{Int} G$에서 조화이며 $\partial G$의 모든 점에서 $u = w$이면, $G$의 모든 점에서 $u = w$이다.
4. (공간 전체에서 유계이면 상수) $u$가 $\mathbb{R}^3$ 위의 조화함수이고, 실수 $\beta$가 있어 모든 $x \in \mathbb{R}^3$에서 $|u(x)| \le \beta$이면, $u$는 상수이다.
:::

:::english
1. (On a ball) Let $U \subseteq \mathbb{R}^3$ be open, $u$ harmonic on $U$, $p \in U$ and $\delta > 0$ with $B(p, \delta) \subseteq U$. If $u(x) \le u(p)$ for every $x \in B(p, \delta)$, then $u(x) = u(p)$ for every $x \in B(p, \delta)$. The same holds with $u(x) \ge u(p)$ in place of $u(x) \le u(p)$.
2. (Maximum and minimum principle) Let $U \subseteq \mathbb{R}^3$ be open and connected and let $u$ be harmonic on $U$. If $u$ attains its maximum or its minimum over $U$ at some point of $U$, then $u$ is constant.
3. (On a compact set) Let $G \subseteq \mathbb{R}^3$ be nonempty and compact, let $u : G \to \mathbb{R}$ be continuous, and let the restriction of $u$ to $\operatorname{Int} G$ be harmonic. (i) There are points $x_1, x_2 \in \partial G$ with $u(x_1) \le u(x) \le u(x_2)$ for every $x \in G$. (ii) If $w : G \to \mathbb{R}$ is also continuous and harmonic on $\operatorname{Int} G$, and $u = w$ at every point of $\partial G$, then $u = w$ at every point of $G$.
4. (Bounded on all of space implies constant) If $u$ is harmonic on $\mathbb{R}^3$ and there is a real $\beta$ with $|u(x)| \le \beta$ for all $x \in \mathbb{R}^3$, then $u$ is constant.
:::

## 직관

평균은 가장 큰 값을 넘을 수 없고, 평균이 가장 큰 값과 같으려면 모든 값이 같아야 합니다. 조화함수의 값은 둘레의 평균이므로([[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]), 둘레보다 크거나 같은 점이 있으면 그 둘레에서는 상수일 수밖에 없습니다. 온도가 변하지 않는 방에서 가장 뜨거운 점이 벽이 아니라 방 한가운데 있다면 방 전체의 온도가 같다는 말입니다.

(2)는 이 말을 공에서 공으로 이어 갑니다. 최댓값을 갖는 점들의 집합은 한 점을 넣으면 그 둘레도 넣으므로 열린집합이고, 연속함수가 정하는 집합이라 닫혀 있기도 합니다. 연결된 영역에서 그런 집합은 전체뿐입니다. 평면의 [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]와 같은 논법입니다.

(4)는 평균을 아주 큰 공에서 냅니다. 두 점을 중심으로 하는 반지름 $R$의 공 둘은 $R$이 클수록 대부분 겹칩니다. 겹치지 않는 부분은 껍질처럼 얇아서 부피의 비가 $R^{-1}$만큼 작습니다. $u$가 유계이면 그 얇은 부분은 평균을 거의 바꾸지 못하므로 두 점의 값이 같습니다.

## 증명

:::idea
(1)은 $u(p) - u$의 공 위의 적분이 $0$이라는 것에서 나온다. (3)은 최댓값을 갖는 점의 집합이 경계와 만나지 않으면 유계이면서 열린집합이고 닫힌집합이 된다는 것을, (4)는 두 큰 공의 대칭차의 부피를 쓴다.
:::

:::hint
- (1): $0$ 이상인 연속함수의 적분이 $0$이면 무엇을 말할 수 있는가?
- (3): 최댓값을 갖는 점 가운데 첫째 좌표가 가장 큰 점을 본다.
- (4): $C(x, R - d) \subseteq C(x, R) \cap C(y, R)$이다. 여기서 $d = \lVert x - y \rVert$이다.
:::

:::proof
**1의 증명.** $0 < \rho < \delta$라 하자. $C(p, \rho) \subseteq B(p, \delta) \subseteq U$이므로 ℝ³ 의 평균값 성질의 (3)에 의해 $\int_{C(p,\rho)} u = \frac{4}{3}\pi\rho^3u(p)$이고, 공의 부피는 $\frac{4}{3}\pi\rho^3$이므로([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (3))
$$
\int_{C(p,\rho)} (u(p) - u) = 0
$$
이다. 피적분함수는 연속이고 $0$ 이상이다. $C(p, \rho)$는 입방체 $b_{p,\rho}$가 매개하는 영역이므로([[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (ii)) [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 $C(p, \rho)$에서 $u = u(p)$이다. $B(p, \delta)$의 점 $x$마다 $\lVert x - p \rVert \le \rho < \delta$인 양수 $\rho$가 있으므로 $B(p, \delta)$에서 $u = u(p)$이다. 부등호를 바꾼 것은 조화함수 $-u$에 쓴 것이다.

**2의 증명.** $u$가 $p \in U$에서 최댓값을 갖는다고 하고 $K = \{x \in U : u(x) = u(p)\}$라 하자. $u$가 연속이므로 $K$는 $U$에서 닫힌집합이다. $x \in K$이면 $B(x, \delta) \subseteq U$인 양수 $\delta$가 있고, 그 공에서 $u \le u(p) = u(x)$이므로 (1)에 의해 $B(x, \delta) \subseteq K$이다. 따라서 $K$는 열린집합이다. $p \in K$이므로 [[connected-space|연결공간]]의 (1)과 (3)에 의해 $K = U$이다. 최솟값은 $-u$에 쓴다.

**3의 증명.** (i) $G$가 콤팩트이고 공집합이 아니므로 $u$는 최댓값 $\mu$를 갖는다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)). $K = \{x \in G : u(x) = \mu\}$라 하자. $K$는 공집합이 아니고, 콤팩트 집합 $G$의 닫힌 부분집합이므로 $\mathbb{R}^3$의 닫힌집합이고 유계이다. $K \cap \partial G = \emptyset$이라고 가정하자. $x \in K$이면 $x \notin \partial G$이고 $x \in G$이므로 $G$에 포함되는 $x$의 근방이 있다(경계의 (2)). 곧 $x \in \operatorname{Int} G$이고, $B(x, \delta) \subseteq \operatorname{Int} G$인 양수 $\delta$가 있다. 그 공에서 $u \le \mu = u(x)$이므로 (1)에 의해 $B(x, \delta) \subseteq K$이다. 그런데 $K$는 공집합이 아닌 콤팩트 집합이므로 첫째 좌표가 가장 큰 점 $x \in K$가 있고, 이 $x$의 $\delta$에 대하여 $x + \frac{1}{2}\delta e_1 \in B(x, \delta) \subseteq K$의 첫째 좌표가 더 크므로 모순이다. 따라서 $K \cap \partial G$의 점 $x_2$가 있다. $-u$에 같은 논법을 써서 $x_1$을 얻는다.

(ii) $u - w$에 (i)을 쓴다. $\partial G$에서 $u - w = 0$이므로 $G$의 모든 점에서 $0 \le u - w \le 0$이다.

**4의 증명.** $x, y \in \mathbb{R}^3$이 서로 다른 점이고 $d = \lVert x - y \rVert$, $R > d$라 하자. $A = C(x, R)$, $A' = C(y, R)$로 쓰면 두 공은 조르당 가측이고 부피가 $\frac{4}{3}\pi R^3$이다. ℝ³ 의 평균값 성질의 (3)과, $A$를 $A \cap A'$과 $A - A'$으로, $A'$을 $A \cap A'$과 $A' - A$로 나누는 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (4)에 의해
$$
\begin{aligned}
&\frac{4}{3}\pi R^3\,(u(x) - u(y)) \\
&\quad = \int_{A - A'} u - \int_{A' - A} u
\end{aligned}
$$
이다. 삼각부등식에 의해 $C(x, R - d) \subseteq A \cap A'$이므로, [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (3)에 의해
$$
\begin{aligned}
&\operatorname{vol}(A - A') \\
&\quad = \operatorname{vol}(A) - \operatorname{vol}(A \cap A') \\
&\quad \le \frac{4}{3}\pi\bigl(R^3 - (R - d)^3\bigr)
\end{aligned}
$$
이고 $\operatorname{vol}(A' - A)$도 그렇다. $d < R$이므로
$$
\begin{aligned}
R^3 - (R - d)^3 &= 3R^2d - 3Rd^2 + d^3 \\
&\le 3R^2d
\end{aligned}
$$
이다. $|u| \le \beta$이므로 두 적분의 절댓값은 저마다 $\beta \cdot \frac{4}{3}\pi \cdot 3R^2d$ 이하이고(조르당 가측 집합 위의 적분의 성질의 (2)), 따라서
$$
|u(x) - u(y)| \le \frac{6\beta d}{R}
$$
이다. $R$은 $d$보다 큰 아무 실수나 될 수 있으므로 $u(x) = u(y)$이다.
:::

## 예시와 반례

:::example[단위 공 위의 이차식의 최댓값과 최솟값]
$u(x) = x_1^2 + x_2^2 - 2x_3^2$은 조화함수입니다. $C(0, 1)$에서 최댓값과 최솟값을 구하려면 (3)에 의해 구면만 보면 됩니다. $\lVert x \rVert = 1$이면 $u(x) = 1 - 3x_3^2$이므로 최댓값은 $x_3 = 0$인 적도에서 $1$, 최솟값은 $x_3 = \pm 1$인 두 극에서 $-2$입니다. 중심의 값 $0$은 그 사이에 있습니다.
:::

:::counterexample[공간 전체에서 조화이지만 유계가 아닌 함수]
$u(x) = x_1$은 $\mathbb{R}^3$ 위의 조화함수이고 상수가 아닙니다. $x_1$이 얼마든지 커지므로 (4)의 가정을 만족하지 않습니다. $\mathbb{R}^3$ 위의 상수가 아닌 조화함수는 모두 유계가 아닙니다.
:::

:::counterexample[공 밖에서만 조화인 유계 함수]
$G = \{x \in \mathbb{R}^3 : 1 \le \lVert x \rVert\}$에서 $u(x) = 1 - \lVert x \rVert^{-1}$이라 합시다. $u$는 $\mathbb{R}^3 - \{0\}$에서 조화이고 $G$에서 $0 \le u < 1$이지만 상수가 아닙니다. (4)는 공간 전체에서 조화일 것을 요구합니다. 또 $\partial G$에서 $u = 0$인데 안쪽에서는 $u > 0$이므로 (3)의 결론도 성립하지 않습니다. $G$는 닫혀 있지만 유계가 아니어서 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[(3)의 결론은 두 번 연속미분가능한 모든 함수에서 성립하는가?]
아닙니다. $C(0, 1)$에서 $u(x) = -\lVert x \rVert^2$은 중심에서 최댓값 $0$을 갖고 구면에서는 $-1$입니다. 라플라시안이 $-6$이라 조화함수가 아닙니다. (1)의 증명은 공 위의 평균이 중심의 값과 같다는 것을 쓰는데, 이 함수의 평균은 중심의 값보다 작습니다.
:::

:::check[(2)에서 U 가 연결이 아니면 어떻게 되는가?]
$U$가 서로소인 두 공의 합집합이고 한 공에서 $u(x) = 1$, 다른 공에서 $u(x) = 0$이면 $u$는 조화함수이고 최댓값 $1$을 갖지만 상수가 아닙니다. 최댓값을 갖는 점의 집합이 한 공 전체이고, 이것은 $U$에서 열린집합이면서 닫힌집합입니다. (1)은 이때에도 성립합니다.
:::
