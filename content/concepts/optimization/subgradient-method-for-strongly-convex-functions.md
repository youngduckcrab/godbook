---
title: 강볼록함수의 부분기울기법
title_en: Subgradient Method for Strongly Convex Functions
aliases: [강볼록함수의 사영 부분기울기법, subgradient method for strongly convex functions, projected subgradient descent with strong convexity]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: "강볼록함수에 사영 부분기울기법을 쓰면서 걸음의 길이를 걸음의 번호에 반비례하게 줄이면, 값의 차가 걸음 수의 제곱근이 아니라 걸음 수에 반비례하는 양 이하가 됨을 보인다. 마지막 점과 최소점 사이의 거리도 어림하며, 상계에는 시작점이 얼마나 먼지가 들어가지 않는다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, convex-set, convex-function, strongly-convex-function, epigraph-and-closed-convex-function, minimizers-of-closed-convex-functions, convex-functions-are-locally-lipschitz, subgradient, projected-subgradient-method, projection-onto-a-closed-convex-set, telescoping-sum, jensen-inequality, cauchy-schwarz-inequality, compact-metric-closed-and-bounded, bernoulli-inequality]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "3.4.1 Strongly convex and Lipschitz functions, Theorem 3.9 과 증명 p.277"
    checked: original
    note: "걸음, 무게를 준 평균, (1)의 상계가 출처와 같다. 출처는 1 부터 번호를 붙인다. 출처의 정리는 값만 어림하고, 이 항목은 그 증명에서 버린 항을 남겨 마지막 점의 거리도 함께 얻는다."
  - ref: habring-convex-optimization
    loc: "4 Projected subgradient descent, Theorem 4.8 과 각주 3 p.43, 증명 pp.43–44"
    checked: original
    note: "같은 걸음을 1 부터 번호를 붙여 쓴다. 번호 k 의 걸음이 2/(μk)이므로 첫 걸음이 이 항목의 두 배이다. 출처는 (i)의 상계를 L²/(μ(n − 1))로 적지만, 그 증명의 (4.33)을 n(n − 1)/2 로 나누면 2L²/(μ(n − 1))이 나온다. 이 항목의 상수는 증명에서 나오는 것이다. (2)와 같은 차수의 어림이 Theorem 4.8 의 (ii)이다. (3)은 각주 3 의 사실을 부분기울기의 길이로 적은 것이다."
  - ref: chewi-lectures-on-optimization
    loc: "6 의 연습문제 Exercise 6.5 의 마지막 문장 p.56, Exercise 6.6 pp.56–57"
    checked: original
    note: "Exercise 6.6 이 (1)의 상계를 증명하게 한다. 답은 실려 있지 않다. Exercise 6.5 의 마지막 문장은 시작점과 최소점의 거리가 2L/α 이하라는 것이고, (3)과 같은 까닭에서 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. [[projected-subgradient-method|사영 부분기울기법]]의 $D$, $f$, $K$를 생각한다. 곧 $D \subseteq \mathbb{R}^n$은 [[open-set-in-metric-space|열린]] [[convex-set|볼록집합]]이고 $f : D \to \mathbb{R}$는 [[convex-function|볼록함수]]이며, $K \subseteq D$는 공집합이 아니고 $\mathbb{R}^n$에서 닫힌 볼록집합이다. 더하여 $\mu$가 양수이고 제한 $f|_K$가 [[strongly-convex-function|강볼록 함수]]의 뜻으로 $\mu$-강볼록이라 하자. $\partial f(x)$는 $D$ 위의 함수 $f$의 [[subgradient|부분기울기]] 전체의 집합이고, 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 것이다.

$f|_K$의 최소점은 정확히 하나 있다. 그것을 $x_*$로 쓴다. 걸음이
$$
h_k = \frac{2}{\mu(k + 2)} \quad (k = 0, 1, 2, \dots)
$$
인 $K$ 위의 $f$의 사영 부분기울기법의 열이 주어져 있고, 그 점과 부분기울기를 $x_k$, $z_k$라 하자. $N$은 자연수이고 $G$는 양수이며, $0 \le k < N$인 모든 $k$에서 $\lVert z_k \rVert \le G$라 하자. 다음이 성립한다.

1. (값) $\hat{x}_N = \sum_{k=0}^{N-1} \tfrac{2(k + 1)}{N(N + 1)}\,x_k$라 하면 $\hat{x}_N \in K$이고
   $$
   \begin{aligned}
   &f(\hat{x}_N) - f(x_*) + \frac{\mu}{2}\lVert x_N - x_* \rVert^2 \\
   &\quad \le \frac{2G^2}{\mu(N + 1)}
   \end{aligned}
   $$
   이다. 왼쪽의 $f(\hat{x}_N)$을 $\min_{0 \le k < N} f(x_k)$로 바꾸어도 성립한다.
2. (마지막 점) $\lVert x_N - x_* \rVert^2 \le \dfrac{4G^2}{\mu^2(N + 1)}$이다.
3. (부분기울기가 짧으면 유계) $G'$이 $0$ 이상이고, 모든 $x \in K$에서 $\lVert z \rVert \le G'$인 $z \in \partial f(x)$가 있다고 하자. 그러면 모든 $x, y \in K$에서 $\lVert x - y \rVert \le \tfrac{2G'}{\mu}$이고, $K$는 유계이다.

(1)과 (2)의 상계에는 $\lVert x_0 - x_* \rVert$가 들어가지 않는다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product, the norm and the Euclidean metric. Consider $D$, $f$, $K$ as in the projected subgradient method. That is, $D \subseteq \mathbb{R}^n$ is an open convex set, $f : D \to \mathbb{R}$ is a convex function, and $K \subseteq D$ is a nonempty convex set that is closed in $\mathbb{R}^n$. In addition let $\mu$ be positive and let the restriction $f|_K$ be $\mu$-strongly convex. $\partial f(x)$ is the set of all subgradients of the function $f$ on $D$, and minimizers are those of the entry on minimizers of closed convex functions.

$f|_K$ has exactly one minimizer. We write $x_*$ for it. Suppose a sequence of the projected subgradient method for $f$ on $K$ with step sizes
$$
h_k = \frac{2}{\mu(k + 2)} \quad (k = 0, 1, 2, \dots)
$$
is given, and let $x_k$, $z_k$ be its points and subgradients. Let $N$ be a natural number, let $G$ be positive, and suppose that $\lVert z_k \rVert \le G$ for all $k$ with $0 \le k < N$. The following hold.

1. (Values) Let $\hat{x}_N = \sum_{k=0}^{N-1} \tfrac{2(k + 1)}{N(N + 1)}\,x_k$. Then $\hat{x}_N \in K$ and
   $$
   \begin{aligned}
   &f(\hat{x}_N) - f(x_*) + \frac{\mu}{2}\lVert x_N - x_* \rVert^2 \\
   &\quad \le \frac{2G^2}{\mu(N + 1)}.
   \end{aligned}
   $$
   This remains true if $f(\hat{x}_N)$ on the left is replaced by $\min_{0 \le k < N} f(x_k)$.
2. (Last point) $\lVert x_N - x_* \rVert^2 \le \dfrac{4G^2}{\mu^2(N + 1)}$.
3. (Short subgradients force boundedness) Let $G'$ be nonnegative and suppose that for every $x \in K$ there is $z \in \partial f(x)$ with $\lVert z \rVert \le G'$. Then $\lVert x - y \rVert \le \tfrac{2G'}{\mu}$ for all $x, y \in K$, and $K$ is bounded.

The bounds in (1) and (2) do not contain $\lVert x_0 - x_* \rVert$.
:::

## 직관

볼록하기만 한 함수에서는 값의 차가 $1/\sqrt{N}$에 비례하는 양 이하였습니다. 함수가 아래로 휘어 있으면 더 빨라집니다. 최소점에서 멀수록 값이 거리의 제곱만큼 높아지므로, 부분기울기는 최소점 쪽을 더 분명하게 가리킵니다. 한 걸음에 거리의 제곱이 $1 - \mu h_k$배로 줄어드는 몫이 새로 생깁니다.

대신 $h_k^2\lVert z_k \rVert^2$만큼은 여전히 잃습니다. 꺾인 점에서는 부분기울기가 짧아지지 않으므로 이 손실은 걸음을 줄여야만 줄어듭니다. 걸음을 너무 빨리 줄이면 $1 - \mu h_k$가 $1$에 가까워져 앞의 이득이 없어집니다. 둘이 맞는 자리가 $h_k$를 $1/k$에 비례하게 줄이는 것입니다.

평균을 낼 때 뒤의 점일수록 무게를 크게 준 것은 뒤의 점이 더 좋기 때문이라고 읽을 수 있습니다. 증명에서는 이 무게 $k + 1$ 덕분에 이웃한 부등식의 거리 항이 서로 지워집니다.

첫걸음의 길이가 $1/\mu$로 크다는 것도 보아 둡시다. 시작점이 아무리 멀어도 부분기울기의 길이가 $G$ 이하라는 가정만으로 거리가 어림됩니다. 강볼록함수의 값은 멀리 갈수록 가파르게 커지므로, $G$를 정해 두면 시작점이 먼 곳에 있을 수 없습니다. (3)이 그 말을 $K$ 전체에 대하여 적은 것입니다.

## 증명

:::idea
사영 부분기울기법의 한 걸음 부등식에서 부분기울기 부등식 자리에 강볼록일 때의 부등식을 넣는다. $k + 1$을 곱하면 거리의 제곱이 $k(k + 1)$과 $(k + 1)(k + 2)$를 달고 나와, 더할 때 이웃끼리 지워진다.
:::

:::hint
$a_k = \lVert x_k - x_* \rVert^2$으로 두고 $f(x_k) - f(x_*)$를 $a_k$와 $a_{k+1}$로 누르는 부등식을 만든 뒤, $h_k$를 넣어 봅시다. $a_k$의 계수가 $\tfrac{\mu k}{4}$가 됩니다.
:::

:::proof
**최소점.** [[convex-functions-are-locally-lipschitz|볼록함수는 내부에서 국소 립시츠이다]]의 (3)의 (i)에 의해 $f$는 $D$에서 연속이고 $K$는 닫힌집합이므로, [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)에 의해 $\operatorname{epi}(f|_K)$는 닫힌집합이다. 강볼록 함수의 (4)의 (ii)에 의해 $f|_K$의 최소점은 정확히 하나이다.

**강볼록 부등식.** $x \in K$이고 $z \in \partial f(x)$이면 부분기울기의 (2)의 (iii)에 의해 $z \in \partial(f|_K)(x)$이고, 그 항목의 (6)에 의해 모든 $y \in K$에서
$$
\begin{aligned}
f(y) &\ge f(x) + \langle z, y - x \rangle \\
&\quad + \tfrac{\mu}{2}\lVert y - x \rVert^2
\end{aligned}
$$
이다.

**(1).** $a_k = \lVert x_k - x_* \rVert^2$, $\delta_k = f(x_k) - f(x_*)$로 쓴다. $\delta_k \ge 0$이다. $0 \le k < N$이라 하자. [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (3)에 의해 $\operatorname{near}_K$는 $1$-립시츠이고 $x_*$를 움직이지 않으므로
$$
\begin{aligned}
a_{k+1} &\le \lVert x_k - h_kz_k - x_* \rVert^2 \\
&= a_k - 2h_k\langle z_k, x_k - x_* \rangle \\
&\quad + h_k^2\lVert z_k \rVert^2
\end{aligned}
$$
이다. 강볼록 부등식에 $x = x_k$, $z = z_k$, $y = x_*$를 넣으면 $\langle z_k, x_k - x_* \rangle \ge \delta_k + \tfrac{\mu}{2}a_k$이다. $\lVert z_k \rVert \le G$와 함께 넣고 $2h_k$로 나누면
$$
\delta_k \le \frac{1 - \mu h_k}{2h_k}a_k - \frac{1}{2h_k}a_{k+1} + \frac{h_k}{2}G^2
$$
이다. $\tfrac{1}{2h_k} = \tfrac{\mu(k + 2)}{4}$이므로 $a_k$의 계수는 $\tfrac{\mu(k + 2)}{4} - \tfrac{\mu}{2} = \tfrac{\mu k}{4}$이고, $k + 1$을 곱하면
$$
\begin{aligned}
&(k + 1)\delta_k \\
&\quad \le \tfrac{\mu}{4}k(k + 1)a_k \\
&\qquad - \tfrac{\mu}{4}(k + 1)(k + 2)a_{k+1} \\
&\qquad + \tfrac{k + 1}{k + 2} \cdot \tfrac{G^2}{\mu}
\end{aligned}
$$
이다. $\tfrac{k + 1}{k + 2} \le 1$이다. $k = 0, \dots, N - 1$에 대하여 더하면, $c_k = k(k + 1)a_k$에 [[telescoping-sum|망원 합]]의 (2)를 쓰고 $c_0 = 0$이므로
$$
\begin{aligned}
&\sum_{k=0}^{N-1} (k + 1)\delta_k + \tfrac{\mu}{4}N(N + 1)a_N \\
&\quad \le \frac{NG^2}{\mu}
\end{aligned}
$$
이다. $\sum_{k=0}^{N-1} (k + 1) = \tfrac{N(N + 1)}{2}$로 나누면
$$
\begin{aligned}
&\sum_{k=0}^{N-1} \frac{2(k + 1)}{N(N + 1)}\delta_k + \frac{\mu}{2}a_N \\
&\quad \le \frac{2G^2}{\mu(N + 1)}
\end{aligned}
$$
이다. 무게 $\tfrac{2(k + 1)}{N(N + 1)}$은 양수이고 합이 $1$이다. [[jensen-inequality|옌센 부등식]]의 (1), (2)에 의해 $\hat{x}_N \in K$이고 $f(\hat{x}_N) - f(x_*)$는 이 가중평균 이하이다. $\min_{0 \le k < N} f(x_k) - f(x_*)$도 가중평균 이하이다. 따라서 두 부등식이 모두 성립한다.

**(2).** $\hat{x}_N \in K$이므로 $f(\hat{x}_N) - f(x_*) \ge 0$이다. (1)에서 이 항을 버리고 $\tfrac{2}{\mu}$를 곱한다.

**(3).** $x, y \in K$라 하고, 길이가 $G'$ 이하인 $z \in \partial f(x)$와 $w \in \partial f(y)$를 하나씩 잡는다. 이 둘은 $f|_K$의 부분기울기이기도 하므로 부분기울기의 (6)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
\mu\lVert x - y \rVert^2 &\le \langle z - w, x - y \rangle \\
&\le 2G'\lVert x - y \rVert
\end{aligned}
$$
이다. $x \ne y$이면 $\mu\lVert x - y \rVert$로 나누고, $x = y$이면 부등식은 분명하다. $K$는 공집합이 아니므로 한 점에서 거리가 막힌 $K$는 [[compact-metric-closed-and-bounded|유계]]이다.
:::

## 예시와 반례

:::example[절댓값과 제곱의 합]
$\mathbb{R}$에서 $f(x) = |x| + \tfrac{1}{2}x^2$을 $K = [-1, 1]$ 위에서 최소화합시다. $\mu = 1$이고 $x_* = 0$이며, $x > 0$이면 부분기울기는 $1 + x$ 하나이고 $x < 0$이면 $-1 + x$ 하나입니다. $x_0 = 1$에서 시작하면 $h_0 = 1$이고 $x_1 = 1 - 2 = -1$입니다. 이어서 $h_1 = \tfrac{2}{3}$이므로 $x_2 = -1 + \tfrac{4}{3} = \tfrac{1}{3}$입니다. 귀납법으로 $0$ 이상인 모든 정수 $j$에서
$$
\begin{gathered}
x_{2j} = \frac{1}{2j + 1}, \\
x_{2j+1} = -\frac{1}{2j + 1}
\end{gathered}
$$
임을 확인할 수 있습니다. 모든 $k$에서 $f(x_k) \ge |x_k| \ge \tfrac{1}{k + 1}$이므로 지나온 점의 값의 차는 $1/N$보다 빠르게 줄지 않습니다. $G = 2$로 둔 (1)의 상계는 $\tfrac{8}{N + 1}$입니다.
:::

:::counterexample[걸음을 줄이지 않으면]
같은 함수에서 모든 걸음을 $1$로 두면 $x_0 = 1$, $x_1 = -1$, $x_2 = 1$이 되고 점은 두 자리를 오갑니다. $-1$에서 부분기울기는 $-2$이고 $-1 + 2 = 1$이기 때문입니다. 지나온 점의 값은 모두 $\tfrac{3}{2}$이고 최솟값은 $0$입니다. 강볼록이어도 걸음은 줄여야 합니다.
:::

:::counterexample[강볼록의 상수를 크게 잡으면]
$\mathbb{R}$에서 $f(x) = \tfrac{1}{2}x^2$은 $1$-강볼록이지만 $8$-강볼록은 아닙니다. $K = [-1, 1]$이고 $x_0 = 1$이라 하고, $\mu$를 $8$로 잘못 알아 걸음을 $h_k = \tfrac{1}{4(k + 2)}$로 두어 봅시다. $x_{k+1} = \bigl(1 - \tfrac{1}{4(k + 2)}\bigr)x_k$이고, [[bernoulli-inequality|베르누이 부등식]]에 의해 $\bigl(1 - \tfrac{1}{4(k + 2)}\bigr)^4 \ge 1 - \tfrac{1}{k + 2} = \tfrac{k + 1}{k + 2}$입니다. 이것을 곱하면 $x_N^4 \ge \tfrac{1}{N + 1}$이고
$$
f(x_N) \ge \frac{1}{2\sqrt{N + 1}}
$$
입니다. 값의 차는 $1/N$이 아니라 $1/\sqrt{N}$보다 빠르게 줄지 않습니다. 걸음을 너무 짧게 잡은 값입니다.
:::

:::remark[유계인 제약 집합]
$K$가 유계이면 사영 부분기울기법의 (1)의 (ii)에 의해 모든 부분기울기의 길이를 막는 $G$가 있으므로 (1)과 (2)를 모든 $N$에서 쓸 수 있습니다. 거꾸로 (3)에 의해, $K$가 유계가 아니면 $K$의 모든 점에서 통하는 $G$는 없습니다. 그래도 (1)과 (2)는 실제로 만난 $z_0, \dots, z_{N-1}$의 길이만 쓰므로 그대로 성립합니다.
:::

## 확인 질문

:::check[한 걸음 뒤]
$N = 1$일 때 (1)은 무엇을 말합니까?

---

무게는 $\tfrac{2 \cdot 1}{1 \cdot 2} = 1$ 하나이므로 $\hat{x}_1 = x_0$이고, 부등식은 $f(x_0) - f(x_*) + \tfrac{\mu}{2}\lVert x_1 - x_* \rVert^2 \le \tfrac{G^2}{\mu}$입니다. 특히 시작점의 값의 차가 $\tfrac{G^2}{\mu}$ 이하입니다. 아직 옮기지 않은 점의 값까지 막히는 것은 $\lVert z_0 \rVert \le G$라는 가정 때문입니다.
:::

:::check[걸음의 수]
$\mu = 1$이고 부분기울기의 길이가 모두 $3$ 이하입니다. $f(\hat{x}_N) - f(x_*) \le \tfrac{1}{10}$이려면 몇 걸음이면 충분합니까?

---

$\tfrac{2 \cdot 9}{N + 1} \le \tfrac{1}{10}$이면 되므로 $N = 179$이면 충분합니다. 값의 차를 열 배 작게 하려면 이 상계로는 걸음을 약 열 배로 늘리면 됩니다. 볼록하기만 할 때의 상계로는 백 배였습니다.
:::
