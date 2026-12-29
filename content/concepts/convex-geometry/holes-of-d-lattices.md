---
title: 근 격자 𝔏(Dₙ) 의 빈 곳
title_en: Holes of the Root Lattices 𝔏(Dₙ)
aliases: [바둑판 격자의 구멍, 𝔏(Dₙ) 에서 가장 먼 점, 근 격자 D 의 덮개 반지름, holes of the checkerboard lattice, covering radius of D_n]
kind: theorem
field: convex-geometry
msc: ["52C17", "11H31", "52C07"]
level: undergrad
summary: "근 격자 𝔏(Dₙ) 의 점에서 가장 멀리 있는 점까지의 거리는 1 과 √n/2 가운데 큰 것이다. 차원이 8 이상이면 이 거리가 가장 짧은 벡터의 길이 √2 이상이 되어, 격자 채우기의 빈 곳에 같은 크기의 공을 더 넣을 수 있다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, floor-function, even-and-odd, maximum-of-finite-set, root-lattices-a-and-d, standard-basis, lattice-in-rn]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "4절 Constructions, D_n 의 구멍의 문단, pp.11–12"
    checked: original
    note: "거리가 국소 최대인 점을 구멍이라 하고, D_n 의 구멍을 (1, 0, …, 0) 과 (1/2, …, 1/2) 의 두 종류로 적으며 거리를 1 과 √(n/4) 로 적는다. n 이 크면 D_n 의 채우기에 공을 더 넣을 수 있고 전이가 8 차원에서 일어난다고 적는다. n = 8 이면 D₈ 을 한 벌 더 구멍에 넣어 밀도가 두 배가 되고 그 결과가 E₈ 격자라고 적는다. 확인 질문 '$n = 8$일 때 $\\mathfrak{L}(\\mathrm{D}_8)$의 점마다 $s$만큼 옮긴 곳에도 공을 넣으면 새 공끼리 겹치는가?'와 같은 내용이다. 이 항목은 국소 최대인 점을 모두 찾지 않고, 거리의 최댓값을 구해 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n \ge 2$는 정수이고 $\mathfrak{L}(\mathrm{D}_n)$은 성분의 합이 짝수인 $\mathbb{Z}^n$의 원소로 이루어진 [[root-lattices-a-and-d|근 격자]]이다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이고 $s = \frac{1}{2}(e_1 + \cdots + e_n)$이다. $y \in \mathbb{R}^n$에 대하여 $x \in \mathfrak{L}(\mathrm{D}_n)$에 걸친 $\lVert y - x \rVert$의 최솟값을 $\operatorname{dst}_n(y)$로 쓴다. $\mathfrak{L}(\mathrm{D}_n)$이 [[lattice-in-rn|격자]]이므로 이 최솟값은 있다.

1. (두 점의 거리) $\operatorname{dst}_n(e_1) = 1$이고 $\operatorname{dst}_n(s) = \dfrac{\sqrt{n}}{2}$이다.
2. (가장 먼 점) 모든 $y \in \mathbb{R}^n$에서
   $$
   \operatorname{dst}_n(y) \le \max\Bigl\{1, \frac{\sqrt{n}}{2}\Bigr\}
   $$
   이다. (1)에 의해 이 한계를 갖는 점이 있다.
3. (공을 더 넣기) $\rho = \frac{1}{2}\lambda_1(\mathfrak{L}(\mathrm{D}_n)) = \frac{\sqrt{2}}{2}$라 하자. 모든 $x \in \mathfrak{L}(\mathrm{D}_n)$에서 $B(y, \rho) \cap B(x, \rho) = \emptyset$인 $y \in \mathbb{R}^n$이 있는 것은 정확히 $n \ge 8$일 때이다. $n \ge 8$이면 $y = s$가 그런 점이다.
:::

:::english
$n \ge 2$ is an integer and $\mathfrak{L}(\mathrm{D}_n)$ is the root lattice consisting of the elements of $\mathbb{Z}^n$ with even coordinate sum. $e_1, \dots, e_n$ is the standard basis and $s = \frac{1}{2}(e_1 + \cdots + e_n)$. For $y \in \mathbb{R}^n$ let $\operatorname{dst}_n(y)$ be the minimum of $\lVert y - x \rVert$ over $x \in \mathfrak{L}(\mathrm{D}_n)$, which exists because $\mathfrak{L}(\mathrm{D}_n)$ is a lattice.

1. (Distances of two points) $\operatorname{dst}_n(e_1) = 1$ and $\operatorname{dst}_n(s) = \dfrac{\sqrt{n}}{2}$.
2. (Farthest points) For all $y \in \mathbb{R}^n$,
   $$
   \operatorname{dst}_n(y) \le \max\Bigl\{1, \frac{\sqrt{n}}{2}\Bigr\}.
   $$
   By (1) there is a point attaining this bound.
3. (Adding balls) Let $\rho = \frac{1}{2}\lambda_1(\mathfrak{L}(\mathrm{D}_n)) = \frac{\sqrt{2}}{2}$. There is $y \in \mathbb{R}^n$ with $B(y, \rho) \cap B(x, \rho) = \emptyset$ for all $x \in \mathfrak{L}(\mathrm{D}_n)$ if and only if $n \ge 8$. If $n \ge 8$, then $y = s$ is such a point.
:::

## 직관

$\mathfrak{L}(\mathrm{D}_n)$은 정수점을 바둑판처럼 두 색으로 칠하고 한 색만 남긴 것입니다. 지워진 색의 정수점은 남은 점에서 거리가 $1$입니다. 정육면체의 한가운데는 모든 꼭짓점에서 거리가 $\frac{\sqrt{n}}{2}$이고, 꼭짓점의 절반이 격자점입니다.

두 종류의 빈 곳 가운데 앞의 것은 차원이 커져도 깊이가 그대로이지만 뒤의 것은 점점 깊어집니다. 성분마다 $\frac{1}{2}$씩만 떨어져 있어도 성분이 많으면 거리가 커지기 때문입니다. $4$차원에서 둘의 깊이가 같아지고, $8$차원에서는 한가운데의 거리가 가장 가까운 두 격자점 사이의 거리와 같아집니다. 그러면 그 자리에 같은 크기의 공이 꼭 맞게 들어갑니다. $9$차원부터는 넣고도 틈이 남습니다.

## 증명

:::idea
$y$의 성분을 가장 가까운 정수로 반올림합니다. 성분의 합이 홀수이면 가장 많이 어긋난 성분 하나를 다른 쪽 정수로 바꿉니다.
:::

:::hint
어긋남이 $\tau$인 성분을 다른 쪽으로 반올림하면 거리의 제곱은 $(1 - \tau)^2 - \tau^2$만큼 늘어납니다.
:::

:::proof
**1의 증명.** $x \in \mathfrak{L}(\mathrm{D}_n)$이면 $e_1 - x$는 정수점이고 성분의 합이 홀수이므로 $0$이 아니다. 따라서 $\lVert e_1 - x \rVert \ge 1$이고 $x = 0$에서 등호가 성립한다. $s - x$의 성분은 모두 정수에 $\frac{1}{2}$을 더한 것이어서 절댓값이 $\frac{1}{2}$ 이상이다. 따라서 $\lVert s - x \rVert^2 \ge \frac{n}{4}$이고 $x = 0$에서 등호가 성립한다.

**2의 증명.** $y \in \mathbb{R}^n$이라 하자. 모든 $i$에서 $|y_i - z_i| \le \frac{1}{2}$인 정수 $z_i$를 잡고($z_i = \lfloor y_i + \frac{1}{2} \rfloor$) $z = (z_1, \dots, z_n)$, $\tau_i = |y_i - z_i|$로 둔다. $\tau_1, \dots, \tau_n$의 최댓값을 $\tau$라 하면 $0 \le \tau \le \frac{1}{2}$이고 $\lVert y - z \rVert^2 \le n\tau^2 \le \frac{n}{4}$이다. $z \in \mathfrak{L}(\mathrm{D}_n)$이면 끝났다.

$z$의 성분의 합이 홀수라 하자. $\tau_i = \tau$인 $i$ 하나에서 $z_i$를 $y_i \ge z_i$이면 $z_i + 1$로, 아니면 $z_i - 1$로 바꾼 것을 $z'$이라 하면 $z' \in \mathfrak{L}(\mathrm{D}_n)$이고 $|y_i - z_i'| = 1 - \tau$이다. 따라서
$$
\begin{aligned}
&\lVert y - z' \rVert^2 \\
&\quad = \lVert y - z \rVert^2 - \tau^2 + (1 - \tau)^2 \\
&\quad \le n\tau^2 + 1 - 2\tau
\end{aligned}
$$
이다. $\tau = \frac{1}{2}\theta$, $0 \le \theta \le 1$로 쓰면 오른쪽은 $\frac{n}{4}\theta^2 + (1 - \theta) \le \frac{n}{4}\theta + (1 - \theta)$이고, 이것은 $\frac{n}{4}$과 $1$ 가운데 큰 것을 넘지 않는다. 한계의 값은 $n \le 4$이면 $1 = \operatorname{dst}_n(e_1)$, $n \ge 4$이면 $\frac{\sqrt{n}}{2} = \operatorname{dst}_n(s)$이다.

**3의 증명.** 근 격자의 (3)에 의해 $\lambda_1(\mathfrak{L}(\mathrm{D}_n)) = \sqrt{2}$이다. 두 열린 공 $B(y, \rho)$와 $B(x, \rho)$가 서로소인 것은 정확히 $\lVert y - x \rVert \ge 2\rho = \sqrt{2}$일 때이다. 거리가 더 작으면 두 중심의 가운데 점이 둘에 모두 들고, 그렇지 않으면 삼각부등식에 의해 공통점이 없다. 따라서 문제의 $y$가 있는 것은 정확히 $\operatorname{dst}_n(y) \ge \sqrt{2}$인 $y$가 있을 때이고, (2)에 의해 정확히 $\max\{1, \frac{\sqrt{n}}{2}\} \ge \sqrt{2}$, 곧 $n \ge 8$일 때이다. $n \ge 8$이면 (1)에 의해 $\operatorname{dst}_n(s) = \frac{\sqrt{n}}{2} \ge \sqrt{2}$이다.
:::

## 예시와 반례

:::example[$n = 3$의 두 빈 곳]
$e_1$에서 거리가 $1$인 $\mathfrak{L}(\mathrm{D}_3)$의 점은 $e_1 \pm e_1$, $e_1 \pm e_2$, $e_1 \pm e_3$의 여섯 개이고 정팔면체의 꼭짓점입니다. $s$에서 거리가 $\frac{\sqrt{3}}{2}$인 점은 $0$, $(1, 1, 0)$, $(1, 0, 1)$, $(0, 1, 1)$의 네 개이고 정사면체의 꼭짓점입니다. 공을 쌓을 때 생기는 두 종류의 틈입니다.
:::

:::counterexample[격자 채우기에 공을 더 넣을 수 없으면 가장 조밀한가]
아닙니다. $\mathbb{Z}^2$의 채우기에서 원의 반지름은 $\frac{1}{2}$이고 가장 먼 점도 정수점에서 거리가 $\frac{\sqrt{2}}{2} < 1$이므로 원을 더 넣을 수 없습니다. 그러나 밀도 $\frac{\pi}{4}$는 육각 격자의 $\frac{\pi}{\sqrt{12}}$보다 작습니다. 더 넣을 수 없다는 것은 그 배치를 그대로 두고 하는 말입니다.
:::

## 확인 질문

:::check[$n = 4$에서 $\operatorname{dst}_4$가 가장 큰 점은 어떤 것들이 있는가?]
$1 = \frac{\sqrt{4}}{2}$이므로 $e_1$과 $s$가 모두 가장 먼 점입니다. $e_1$에서 거리가 $1$인 격자점은 $e_1 \pm e_i$의 $8$개이고, $s$에서 거리가 $1$인 격자점은 성분이 $0$이나 $1$이고 합이 짝수인 $8$개입니다.
:::

:::check[$n = 8$일 때 $\mathfrak{L}(\mathrm{D}_8)$의 점마다 $s$만큼 옮긴 곳에도 공을 넣으면 새 공끼리 겹치는가?]
겹치지 않습니다. 새 공의 중심은 $x + s$, $x \in \mathfrak{L}(\mathrm{D}_8)$이고 서로의 차는 $\mathfrak{L}(\mathrm{D}_8)$의 원소이므로 거리가 $\sqrt{2}$ 이상입니다. 새 공과 원래의 공의 중심 사이의 거리도 (1)에 의해 $\sqrt{2}$ 이상입니다. 공의 수가 두 배가 되므로 차지하는 부피의 비율도 두 배가 됩니다.
:::
