---
title: 최댓값의 부분기울기
title_en: Subgradients of a Maximum
aliases: [최댓값의 부분기울기, subdifferential of a maximum, subgradient of a pointwise maximum]
kind: theorem
field: optimization
msc: ["90C25", "52A41"]
level: undergrad
summary: 유한 개의 볼록함수 가운데 가장 큰 값을 주는 함수의 부분기울기는, 그 점에서 최댓값을 주는 함수들의 부분기울기를 모은 집합의 볼록 껍질이다. 미분가능한 함수들의 최댓값이면 그래디언트 유한 개의 볼록 껍질이고, 여기에 영벡터가 드는 점이 최소점이다.
requires: [standard-inner-product, euclidean-metric-on-rn, convex-set, convex-function, subgradient, directional-derivative-and-subgradients, convex-hull-of-a-set, interior-and-closure, minimizers-of-closed-convex-functions, convex-hull-of-compact-set, convex-functions-are-locally-lipschitz, separation-of-a-point-and-a-closed-convex-set, slope-inequalities-for-convex-functions, existence-of-subgradients, heine-borel-in-rn, closed-set, compact-metric-closed-and-bounded]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "6.2 Projected subgradient methods, Lemma 6.15 와 증명 p.48"
    checked: original
    note: "Lemma 6.15 는 (3)의 등식이고 에피그래프가 닫힌집합인 함수로 적는다. 출처는 볼록 껍질이 부분기울기에 포함된다는 쪽만 증명하고, 거꾸로인 쪽은 증명을 생략한다고 적는다. 거꾸로인 쪽을 이 항목은 한쪽 방향 미분계수와 점과 닫힌 볼록집합의 분리로 증명한다."
  - ref: khademi-azarshab-duality-zoo
    loc: "8.3 Supergradients and inexact subproblems, Property 8.6 과 그 다음 문단 p.27"
    checked: original
    note: "Property 8.6 은 유한 개의 아핀 함수의 최솟값인 오목함수에서 부분기울기에 해당하는 집합이 볼록 껍질이라는 것과, 영벡터가 거기에 드는 것이 최대인 점의 판정이라는 것이다. 부호를 바꾸면 (4)의 특수한 경우이다. 다음 문단은 이 함수의 오른쪽 방향 미분계수를 적고, 부호를 바꾸면 (2)의 특수한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 [[convex-set|볼록집합]]이고 $f_1, \dots, f_m : K \to \mathbb{R}$는 [[convex-function|볼록함수]]이며 $f : K \to \mathbb{R}$는
$$
f(x) = \max\{f_1(x), \dots, f_m(x)\}
$$
로 정한 볼록함수이다. $\partial f(p)$는 [[subgradient|부분기울기]] 전체의 집합이고, $f'(p; h)$는 [[directional-derivative-and-subgradients|한쪽 방향 미분계수]]이며, $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]이다. $p \in K$에 대하여
$$
\begin{aligned}
&I(p) = \{i \in \{1, \dots, m\} : \\
&\quad f_i(p) = f(p)\}
\end{aligned}
$$
로 쓴다. 이 집합은 공집합이 아니다. $\bigcup_{i \in I(p)} \partial f_i(p)$는 어떤 $i \in I(p)$에서 $\partial f_i(p)$의 원소인 벡터 전체의 집합이다. 다음이 성립한다.

1. (쉬운 쪽) $p \in K$이면
   $$
   \operatorname{conv}\Bigl(\bigcup_{i \in I(p)} \partial f_i(p)\Bigr) \subseteq \partial f(p)
   $$
   이다. $p$가 내부의 점이라고 가정하지 않는다.
2. (한쪽 방향 미분계수) $p$가 $K$의 [[interior-and-closure|내부]] $\operatorname{Int} K$의 점이면 모든 $h \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &f'(p; h) \\
   &\quad = \max\{f_i'(p; h) : i \in I(p)\}
   \end{aligned}
   $$
   이다.
3. (최댓값의 부분기울기) $p \in \operatorname{Int} K$이면
   $$
   \partial f(p) = \operatorname{conv}\Bigl(\bigcup_{i \in I(p)} \partial f_i(p)\Bigr)
   $$
   이다. 이 집합은 $t_1z_1 + \cdots + t_mz_m$의 꼴인 벡터 전체의 집합이기도 하다. 여기서 $t_1, \dots, t_m$은 $0$ 이상이고 합이 $1$이며 $i \notin I(p)$이면 $t_i = 0$인 실수이고, 모든 $i$에서 $z_i \in \partial f_i(p)$이다.
4. (미분가능한 함수의 최댓값) $p \in \operatorname{Int} K$이고 모든 $i \in I(p)$에서 $f_i$가 $p$에서 미분가능하면
   $$
   \begin{aligned}
   &\partial f(p) \\
   &\quad = \operatorname{conv}\{\operatorname{grad} f_i(p) : i \in I(p)\}
   \end{aligned}
   $$
   이다. $f$가 $p$에서 미분가능한 것은 정확히 이 그래디언트들이 모두 같을 때이다. $p$가 $f$의 [[minimizers-of-closed-convex-functions|최소점]]인 것은 정확히 영벡터가 이 볼록 껍질의 원소일 때이다.
:::

:::english
Let $n$, $m$ be natural numbers and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$ and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ be a convex set, $f_1, \dots, f_m : K \to \mathbb{R}$ convex functions and $f : K \to \mathbb{R}$ the convex function defined by
$$
f(x) = \max\{f_1(x), \dots, f_m(x)\}.
$$
$\partial f(p)$ is the set of all subgradients, $f'(p; h)$ is the one-sided directional derivative and $\operatorname{conv}$ is the convex hull. For $p \in K$ write
$$
\begin{aligned}
&I(p) = \{i \in \{1, \dots, m\} : \\
&\quad f_i(p) = f(p)\}.
\end{aligned}
$$
This set is not empty. $\bigcup_{i \in I(p)} \partial f_i(p)$ is the set of all vectors that are elements of $\partial f_i(p)$ for some $i \in I(p)$. The following hold.

1. (The easy inclusion) If $p \in K$, then
   $$
   \operatorname{conv}\Bigl(\bigcup_{i \in I(p)} \partial f_i(p)\Bigr) \subseteq \partial f(p).
   $$
   It is not assumed that $p$ is an interior point.
2. (One-sided directional derivatives) If $p$ is a point of the interior $\operatorname{Int} K$ of $K$, then for all $h \in \mathbb{R}^n$
   $$
   \begin{aligned}
   &f'(p; h) \\
   &\quad = \max\{f_i'(p; h) : i \in I(p)\}.
   \end{aligned}
   $$
3. (Subgradients of a maximum) If $p \in \operatorname{Int} K$, then
   $$
   \partial f(p) = \operatorname{conv}\Bigl(\bigcup_{i \in I(p)} \partial f_i(p)\Bigr).
   $$
   This set is also the set of all vectors of the form $t_1z_1 + \cdots + t_mz_m$, where $t_1, \dots, t_m$ are nonnegative real numbers with sum $1$ and $t_i = 0$ for $i \notin I(p)$, and $z_i \in \partial f_i(p)$ for all $i$.
4. (Maximum of differentiable functions) If $p \in \operatorname{Int} K$ and $f_i$ is differentiable at $p$ for all $i \in I(p)$, then
   $$
   \begin{aligned}
   &\partial f(p) \\
   &\quad = \operatorname{conv}\{\operatorname{grad} f_i(p) : i \in I(p)\}.
   \end{aligned}
   $$
   The function $f$ is differentiable at $p$ if and only if these gradients are all equal. The point $p$ is a minimizer of $f$ if and only if the zero vector is an element of this convex hull.
:::

## 직관

여러 장의 볼록한 천을 겹쳐 놓고 위에서 내려다보면 가장 높은 천만 보입니다. $p$에서 보이는 천이 하나뿐이면 그 둘레에서도 그 천만 보이므로, 나머지는 부분기울기에 아무 영향이 없습니다. 두 장 이상이 $p$에서 만나면 거기에 모서리가 생깁니다. 만나는 천마다 그것을 받치는 판은 가장 높은 천도 받치고, 그런 판들을 섞은 판도 마찬가지입니다.

정리는 그것이 전부라고 말합니다. 모서리를 받치는 판은 모두 거기서 만나는 천들의 판을 섞어 얻습니다. 그래서 최소점의 판정도 간단해집니다. 매끈한 함수들의 최댓값에서는, 만나는 그래디언트들을 적당한 무게로 섞어 영벡터를 만들 수 있으면 그 자리가 가장 낮은 곳입니다. 어느 방향으로 가든 그 가운데 적어도 하나는 줄어드는 쪽의 기울기를 갖지 않습니다.

## 증명

:::idea
(1)은 부등식을 섞는 계산이다. (3)의 어려운 쪽은 볼록 껍질 $C$가 [[convex-hull-of-compact-set|콤팩트]]라는 것을 쓴다. $C$에 들지 않는 $z$가 있으면 어떤 방향 $h$에서 $\langle z, h \rangle$가 $C$의 모든 원소와 $h$의 내적보다 크다. (2)에 의해 그것은 $f'(p; h)$보다 크다는 뜻이고, 그러면 $z$는 부분기울기가 아니다.
:::

:::hint
$i \notin I(p)$인 $f_i$는 $p$ 가까이에서 최댓값에 끼지 못한다. [[convex-functions-are-locally-lipschitz|볼록함수는 내부에서 연속]]이다.
:::

:::hint
한쪽 방향 미분계수는 차분몫의 하한이다. $I(p)$의 모든 $i$에서 $f_i'(p; h)$에 $\varepsilon$만큼 가까운 차분몫을 주는 같은 $t$를 잡는다.
:::

:::hint
볼록 껍질에 들지 않는 점은 [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]로 가를 수 있다. 볼록 껍질이 닫힌집합인 까닭은 무엇인가?
:::

:::proof
$f$가 볼록인 것은 볼록함수의 (2)의 (ii)이다. $U = \bigcup_{i \in I(p)} \partial f_i(p)$, $C = \operatorname{conv} U$로 둔다.

**(1).** $i \in I(p)$이고 $z \in \partial f_i(p)$이면 모든 $x \in K$에서 $f(x) \ge f_i(x) \ge f_i(p) + \langle z, x - p \rangle = f(p) + \langle z, x - p \rangle$이다. 따라서 $U \subseteq \partial f(p)$이다. 부분기울기의 (1)에 의해 $\partial f(p)$는 볼록이므로 볼록 껍질의 (2)의 (ii)에 의해 $C \subseteq \partial f(p)$이다.

**(2).** $h \in \mathbb{R}^n$이라 하고 $\mu = \max\{f_i'(p; h) : i \in I(p)\}$로 두자. $t > 0$이고 $p + th \in K$일 때 $f_i$와 $f$의 차분몫을 $Q_i(t) = (f_i(p + th) - f_i(p))t^{-1}$, $Q(t) = (f(p + th) - f(p))t^{-1}$으로 쓴다. 한쪽 방향 미분계수의 (1)의 (i)에 의해 $f_i'(p; h)$와 $f'(p; h)$는 이 값들의 하한이다.

$i \in I(p)$이면 $f(p + th) \ge f_i(p + th)$이고 $f(p) = f_i(p)$이므로 $Q(t) \ge Q_i(t) \ge f_i'(p; h)$이다. 하한을 잡으면 $f'(p; h) \ge \mu$이다.

거꾸로 $\varepsilon$을 양수라 하자. 볼록함수의 국소 립시츠의 (3)의 (i)에 의해 $f_1, \dots, f_m$은 모두 $p$에서 연속이다. $i \notin I(p)$이면 $f_i(p) < f(p)$이므로, 양수 $\delta$가 있어 $0 < t < \delta$이면 $p + th \in K$이고 모든 $i \notin I(p)$와 $j \in I(p)$에서 $f_i(p + th) < f_j(p + th)$이다. 이런 $t$에서 $f(p + th)$는 $i \in I(p)$에 대한 $f_i(p + th)$의 최댓값이고, $Q(t)$는 $i \in I(p)$에 대한 $Q_i(t)$의 최댓값이다. $i \in I(p)$마다 $Q_i(t_i) < f_i'(p; h) + \varepsilon$인 $t_i > 0$이 있고, [[slope-inequalities-for-convex-functions|기울기 부등식]]의 (2)에 의해 $Q_i$는 단조증가이므로 $0 < t \le t_i$에서도 그렇다. $\delta$와 모든 $t_i$보다 작은 양수 $t$를 잡으면 $f'(p; h) \le Q(t) < \mu + \varepsilon$이다. $\varepsilon$이 아무 양수이므로 $f'(p; h) \le \mu$이다.

**(3).** $i \in I(p)$이면 [[existence-of-subgradients|부분기울기의 존재]]의 (1)에 의해 $\partial f_i(p)$는 공집합이 아닌 콤팩트 볼록집합이고, [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 닫힌집합이고 유계이다. 유한 개의 합집합 $U$도 닫힌집합이고([[closed-set|닫힌집합]]의 (4)) 유계이므로([[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (1)의 (iii)) 콤팩트이다. 콤팩트 집합의 볼록 껍질의 (1)에 의해 $C$는 콤팩트이고, 따라서 닫힌집합이다.

$z \in \partial f(p)$이고 $z \notin C$라 하자. 점과 닫힌 볼록집합의 분리의 (1)에 의해 모든 $w \in C$에서 $\langle w, h \rangle < \langle z, h \rangle$인 $h \in \mathbb{R}^n$이 있다. (2)에 의해 $f'(p; h) = f_j'(p; h)$인 $j \in I(p)$가 있고, 한쪽 방향 미분계수의 (4)에 의해 $f_j'(p; h) = \langle w, h \rangle$인 $w \in \partial f_j(p) \subseteq C$가 있다. 그러면 $\langle z, h \rangle > f'(p; h)$이고, 이것은 한쪽 방향 미분계수의 (3)에 어긋난다. 그러므로 $\partial f(p) \subseteq C$이고, (1)과 합쳐 등식을 얻는다.

둘째 문장의 벡터 전체의 집합을 $W$라 하자. $t_i \ne 0$인 $i$는 $I(p)$의 원소이므로, 볼록 껍질의 (3)의 (iii)을 볼록집합 $C$에 쓰면 $W \subseteq C$이다. 모든 $i$에서 $\partial f_i(p) \ne \emptyset$이므로, $j \in I(p)$이고 $z_j \in \partial f_j(p)$일 때 $t_j = 1$로 두면 $z_j \in W$이다. 곧 $U \subseteq W$이다. 이제 $W$가 볼록이면 볼록 껍질의 (2)의 (ii)에 의해 $C \subseteq W$이다. $0 \le \lambda \le 1$이고 $t_i$, $z_i$와 $t_i'$, $z_i'$이 $W$의 두 원소를 준다고 하자. $s_i = (1 - \lambda)t_i + \lambda t_i'$으로 두면 $s_i$는 $0$ 이상이고 합이 $1$이며 $i \notin I(p)$이면 $0$이다. $s_i > 0$이면
$$
\begin{aligned}
z_i'' &= s_i^{-1}(1 - \lambda)t_iz_i \\
&\quad + s_i^{-1}\lambda t_i'z_i'
\end{aligned}
$$
는 $\partial f_i(p)$의 두 원소의 볼록 결합이므로 $\partial f_i(p)$의 원소이고, $s_i = 0$이면 $z_i'' = z_i$로 둔다. 두 원소의 볼록 결합은 $s_1z_1'' + \cdots + s_mz_m''$이므로 $W$의 원소이다.

**(4).** $i \in I(p)$이면 부분기울기의 (3)의 (iii)에 의해 $\partial f_i(p) = \{\operatorname{grad} f_i(p)\}$이므로 첫 등식은 (3)이다. 한쪽 방향 미분계수의 (6)에 의해 $f$가 $p$에서 미분가능한 것은 정확히 $\partial f(p)$의 원소가 하나일 때이다. 볼록 껍질은 그래디언트들을 모두 원소로 갖고, 그래디언트들이 모두 같으면 한 점 집합이다(볼록 껍질의 (1)의 (ii), (2)의 (i)). 마지막 문장은 부분기울기의 (2)의 (i)이다.
:::

## 예시와 반례

:::example[세 일차함수의 최댓값]
$\mathbb{R}^2$에서 $f(x) = \max\{x_1, x_2, -x_1 - x_2\}$라 합시다. $0_{\mathbb{R}^2}$에서 세 함수의 값이 모두 $0$이므로 $\partial f(0_{\mathbb{R}^2})$은 $(1, 0)$, $(0, 1)$, $(-1, -1)$의 볼록 껍질, 곧 삼각형입니다. 세 벡터를 $\tfrac{1}{3}$씩 섞으면 영벡터이므로 $0_{\mathbb{R}^2}$은 $f$의 최소점입니다. $(1, 1)$에서는 앞의 두 함수만 최댓값 $1$을 주므로 부분기울기 전체는 $(1, 0)$과 $(0, 1)$을 잇는 선분이고, 영벡터가 들지 않습니다.
:::

:::example[두 포물선이 만나는 점]
$\mathbb{R}$에서 $f(x) = \max\{(x - 1)^2, (x + 1)^2\}$이라 합시다. $0$에서 두 값이 모두 $1$이고 미분계수는 $-2$와 $2$이므로 $\partial f(0) = [-2, 2]$입니다. $0$이 들어 있으므로 $0$은 $f$의 최소점이고 최솟값은 $1$입니다. 두 포물선의 최소점 $1$과 $-1$은 어느 것도 $f$의 최소점이 아닙니다.
:::

:::counterexample[합집합만으로는 부족하다]
$\mathbb{R}$에서 $|x| = \max\{x, -x\}$입니다. $0$에서 두 함수의 부분기울기를 모은 집합은 $\{-1, 1\}$이지만 $\partial|x|(0) = [-1, 1]$입니다. 볼록 껍질을 잡지 않으면 $0$이 최소점이라는 것을 이 집합에서 읽을 수 없습니다.
:::

:::counterexample[최솟값으로 바꾸면 거짓이다]
$\mathbb{R}$에서 $g(x) = \min\{x, -x\} = -|x|$의 $0$에서의 부분기울기는 없습니다. $m$이 부분기울기이면 $x = 1$에서 $m \le -1$이고 $x = -1$에서 $m \ge 1$이어야 하기 때문입니다. 볼록함수들의 최솟값은 볼록이 아닐 수 있고, (3)과 같은 등식을 기대할 수 없습니다.
:::

## 확인 질문

:::check[최댓값에 끼지 못하는 함수]
$\mathbb{R}$에서 $f(x) = \max\{x^2, 3x - 2, x - 5\}$일 때 $\partial f(1)$은 무엇입니까?

---

$[2, 3]$입니다. $1$에서 세 값은 $1$, $1$, $-4$이므로 앞의 두 함수만 최댓값을 줍니다. 두 미분계수는 $2$와 $3$입니다.
:::

:::check[함수가 하나일 때]
$m = 1$이면 (3)은 무엇을 말합니까?

---

$\partial f(p) = \operatorname{conv} \partial f(p)$라는 것이고, $\partial f(p)$가 볼록집합이므로 새로운 내용이 없습니다. $f_1, \dots, f_m$이 모두 같은 함수일 때도 마찬가지입니다.
:::
