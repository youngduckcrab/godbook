---
title: 화학 반응망과 질량작용 방정식
title_en: Chemical Reaction Networks and Mass-Action Equations
aliases: [화학 반응망, 반응망, 복합체, 질량작용 방정식, 비율상수, 반응 공간, 화학량론 적합류, chemical reaction network, mass-action kinetics, rate equation, stoichiometric subspace, stoichiometric compatibility class]
kind: definition
field: mathematical-biology
msc: ["92E20", "34C11", "80A30"]
level: undergrad
summary: "몇 가지 종과, 종을 몇 개씩 모은 복합체, 복합체를 다른 복합체로 바꾸는 반응으로 반응망을 정하고, 반응마다 재료의 양의 곱에 비례하는 속도를 주어 질량작용 방정식을 만든다. 양수에서 출발한 해는 양수로 남고, 해는 반응 벡터가 생성한 공간의 방향으로만 움직인다. 모든 종의 양에 양수를 곱해 더한 값이 보존되면 0 이상인 점에서 출발한 해는 모든 뒤 시각에서 있다."
requires: [set, subset, function, finite-set, power-of-a-real-number, finite-product-of-reals, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, interval, real-function-space, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, multiset, linear-combination-and-span, dimension, dimension-of-subspace, standard-inner-product, orthogonal-complement, natural-logarithm, laws-of-logarithm, exponential-function, derivative-and-monotonicity, derivative-rules, extreme-value-theorem, continuity-of-maps-into-rn, open-set-in-metric-space, closed-set-and-limits, interior-and-closure, compact-space, heine-borel-in-rn, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system]
sources:
  - ref: yu-craciun-reaction-systems
    loc: "1절 식 (3)과 그래프 (V, E) (p.3), 식 (4), 식 (5), 적합류와 앞쪽 불변 (p.4)"
    checked: original
    note: "질량작용 방정식은 식 (4), 반응 공간은 식 (5)이다. 출처의 복합체는 성분이 0 이상인 실수인 벡터이고, 이 항목은 0 이상인 정수로 좁혀 방정식이 다항식이 되게 했다. 출처의 적합류는 양수인 점만 모은 것이며, 이 항목은 0 이상인 점까지 넣고 양수인 점의 집합을 양의 부분이라 부른다. 해가 적합류에 머문다는 것은 출처가 다른 문헌을 인용해 적으며, 이 항목은 (2)와 (3)에서 그것을 직접 증명한다."
  - ref: baez-biamonte-stochastic-mechanics
    loc: "2.1절 Rate equations: the general recipe (pp.19–20), 2.6절 Problem 2 (p.25)와 그 답 (p.28), 18.4절 (pp.183–184), 20.1절 Definition 47 (p.201), Definition 48 과 방정식 (p.202)"
    checked: original
    note: "2.1절은 전이 하나가 방정식에 더하는 항의 식을 준다. 18.4절은 해가 적합류에 머무는 것을 일차 보존 법칙(linear conservation law)으로 설명한다. 출처의 반응망은 같은 두 복합체를 잇는 반응을 여럿 허용하지만, 이 항목은 순서쌍마다 반응을 많아야 하나로 둔다. 비율상수를 더하면 방정식은 같다. 예시 '늘고 부딪치는 한 종'의 방정식은 Problem 2 가 반응망으로 나타내 보라고 하는 방정식이고, 두 반응은 p.28 의 답과 같다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 무작위 반응망으로 등식을 확인하고 경계에서 거짓이던 설명 문장 셋을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$m$은 자연수이다. $\mathbb{R}^m$과 그 표준내적 $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]의 것이고, $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다. 유한집합 위의 벡터의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]], 직교 여공간 $S^\perp$는 [[orthogonal-complement|직교 여공간]]의 것이다. 모든 성분이 $0$ 이상인 $x \in \mathbb{R}^m$ 전체의 집합을 $[0, \infty)^m$, 모든 성분이 양수인 $x$ 전체의 집합을 $(0, \infty)^m$으로 쓴다. $x \in (0, \infty)^m$이면 $\ln x = (\ln x_1, \dots, \ln x_m) \in \mathbb{R}^m$으로 쓴다. 해 $\varphi_x : I_x \to \mathbb{R}^m$과 평형점은 [[equilibrium-and-stability|평형점과 점근 안정]], 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다.

**반응망.** $\mathcal{Y}$가 공집합이 아닌 유한집합이고 그 원소가 모두 성분이 $\mathbb{Z}_{\ge 0}$에 드는 $\mathbb{R}^m$의 벡터라 하자. 또
$$
\mathcal{R} \subseteq \{(y, y') \in \mathcal{Y} \times \mathcal{Y} : y \ne y'\}
$$
이라 하자. 이때 $(\mathcal{Y}, \mathcal{R})$을 종이 $m$개인 **화학 반응망**(chemical reaction network), 줄여서 **반응망**이라 한다. $1, \dots, m$을 **종**(species), $\mathcal{Y}$의 원소를 **복합체**(complex), $\mathcal{R}$의 원소를 **반응**(reaction)이라 한다. $(y, y') \in \mathcal{R}$인 것을 $y \to y'$으로도 쓴다. 종의 이름이 $X_1, \dots, X_m$이면 복합체 $y$를 $y_1X_1 + \cdots + y_mX_m$으로 적고 계수가 $0$인 항은 뺀다. 영벡터인 복합체는 $0$으로 적는다. $\mathcal{R} = \emptyset$이어도 된다.

**질량작용 방정식.** 반응마다 양수를 하나씩 대응시키는 함수 $\kappa : \mathcal{R} \to (0, \infty)$를 반응망의 **비율상수**(rate constants)라 하고, $(y, y')$에서의 값을 $\kappa_{y \to y'}$으로 쓴다. $x \in \mathbb{R}^m$과 $y \in \mathcal{Y}$에 대하여
$$
x^y = x_1^{y_1}x_2^{y_2} \cdots x_m^{y_m}
$$
으로 쓴다. [[power-of-a-real-number|실수의 거듭제곱]]에서처럼 $0^0 = 1$이다. 함수 $f : \mathbb{R}^m \to \mathbb{R}^m$을
$$
f(x) = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y\,(y' - y)
$$
로 정할 때, $x' = f(x)$를 반응망 $(\mathcal{Y}, \mathcal{R})$과 비율상수 $\kappa$의 **질량작용 방정식**(mass-action equation)이라 한다. 그 평형점 가운데 $(0, \infty)^m$에 드는 것을 **양의 평형점**이라 한다.

**반응 공간과 적합류.** 벡터 $y' - y$ ($(y, y') \in \mathcal{R}$)들이 생성하는 $\mathbb{R}^m$의 부분공간을 반응망의 **반응 공간**(stoichiometric subspace)이라 하고 $S$로 쓴다. $\mathcal{R} = \emptyset$이면 $S = \{0\}$이다. $x \in [0, \infty)^m$일 때
$$
(x + S) \cap [0, \infty)^m
$$
을 $x$의 **화학량론 적합류**(stoichiometric compatibility class), 줄여서 **적합류**라 하고, $(x + S) \cap (0, \infty)^m$을 그 적합류의 **양의 부분**이라 한다. 여기서 $x + S = \{x + z : z \in S\}$이다.

다음이 성립한다.

1. (다항식과 양수) $f$는 연속미분가능하고 평형점과 점근 안정의 가정을 만족한다. $y \in \mathcal{Y}$라 하자. $x \in [0, \infty)^m$이면 $x^y \ge 0$이다. $x \in (0, \infty)^m$이면 $x^y > 0$이고
   $$
   \ln(x^y) = \langle y, \ln x \rangle
   $$
   이다.
2. (양수는 양수로 남는다) $(0, \infty)^m$과 $[0, \infty)^m$은 앞쪽 불변이다.
3. (적합류에 머문다)
   - (i) $u \in S^\perp$인 것은 정확히 모든 $(y, y') \in \mathcal{R}$에서 $\langle y' - y, u \rangle = 0$일 때이다. $u \in S^\perp$이면 모든 $x \in \mathbb{R}^m$과 $t \in I_x$에서 $\langle u, \varphi_x(t) \rangle = \langle u, x \rangle$이다.
   - (ii) 모든 $x \in \mathbb{R}^m$과 $t \in I_x$에서 $\varphi_x(t) - x \in S$이다.
   - (iii) $x + S$는 $\mathbb{R}^m$의 닫힌집합이다. $x \in [0, \infty)^m$의 적합류와 그 양의 부분은 앞쪽 불변이다.
4. (콤팩트한 적합류) 모든 성분이 양수인 $w \in S^\perp$가 있다고 하자. 그러면 모든 $x \in [0, \infty)^m$에서 $x$의 적합류는 콤팩트이고, $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.
:::

:::english
Let $m$ be a natural number. The space $\mathbb{R}^m$ carries the standard inner product $\langle \cdot, \cdot \rangle$, and $\mathbb{Z}_{\ge 0}$ is the set of integers at least $0$. Sums of vectors over a finite set and the orthogonal complement $S^\perp$ are as in the items on those notions. We write $[0, \infty)^m$ for the set of $x \in \mathbb{R}^m$ with all components at least $0$, and $(0, \infty)^m$ for the set of $x$ with all components positive. For $x \in (0, \infty)^m$ we write $\ln x = (\ln x_1, \dots, \ln x_m) \in \mathbb{R}^m$. The solutions $\varphi_x : I_x \to \mathbb{R}^m$, equilibrium points and forward invariance are as in the items on equilibria and on invariant sets.

**Reaction network.** Let $\mathcal{Y}$ be a nonempty finite set of vectors of $\mathbb{R}^m$ with all components in $\mathbb{Z}_{\ge 0}$, and let
$$
\mathcal{R} \subseteq \{(y, y') \in \mathcal{Y} \times \mathcal{Y} : y \ne y'\}.
$$
Then $(\mathcal{Y}, \mathcal{R})$ is called a **chemical reaction network** with $m$ species, or a **reaction network** for short. The numbers $1, \dots, m$ are the **species**, the elements of $\mathcal{Y}$ the **complexes**, and the elements of $\mathcal{R}$ the **reactions**. We also write $y \to y'$ for $(y, y') \in \mathcal{R}$. If the species are named $X_1, \dots, X_m$, the complex $y$ is written $y_1X_1 + \cdots + y_mX_m$, omitting terms with coefficient $0$. The zero vector as a complex is written $0$. The set $\mathcal{R}$ may be empty.

**Mass-action equation.** A function $\kappa : \mathcal{R} \to (0, \infty)$, giving each reaction a positive number, is called a choice of **rate constants**, and its value at $(y, y')$ is written $\kappa_{y \to y'}$. For $x \in \mathbb{R}^m$ and $y \in \mathcal{Y}$ we write
$$
x^y = x_1^{y_1}x_2^{y_2} \cdots x_m^{y_m},
$$
with $0^0 = 1$ as usual for powers of real numbers. Define $f : \mathbb{R}^m \to \mathbb{R}^m$ by
$$
f(x) = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y\,(y' - y).
$$
Then $x' = f(x)$ is called the **mass-action equation** of the network $(\mathcal{Y}, \mathcal{R})$ with rate constants $\kappa$. Its equilibrium points lying in $(0, \infty)^m$ are called **positive equilibrium points**.

**Stoichiometric subspace and compatibility classes.** The subspace of $\mathbb{R}^m$ spanned by the vectors $y' - y$ with $(y, y') \in \mathcal{R}$ is called the **stoichiometric subspace** and is written $S$. If $\mathcal{R} = \emptyset$, then $S = \{0\}$. For $x \in [0, \infty)^m$ the set
$$
(x + S) \cap [0, \infty)^m
$$
is called the **stoichiometric compatibility class** of $x$, and $(x + S) \cap (0, \infty)^m$ is called its **positive part**. Here $x + S = \{x + z : z \in S\}$.

The following hold.

1. (Polynomials and positivity) The map $f$ is continuously differentiable and satisfies the assumption of the item on equilibria. Let $y \in \mathcal{Y}$. If $x \in [0, \infty)^m$, then $x^y \ge 0$. If $x \in (0, \infty)^m$, then $x^y > 0$ and
   $$
   \ln(x^y) = \langle y, \ln x \rangle.
   $$
2. (Positive stays positive) The sets $(0, \infty)^m$ and $[0, \infty)^m$ are forward invariant.
3. (Solutions stay in compatibility classes)
   - (i) We have $u \in S^\perp$ if and only if $\langle y' - y, u \rangle = 0$ for all $(y, y') \in \mathcal{R}$. If $u \in S^\perp$, then $\langle u, \varphi_x(t) \rangle = \langle u, x \rangle$ for all $x \in \mathbb{R}^m$ and $t \in I_x$.
   - (ii) For all $x \in \mathbb{R}^m$ and $t \in I_x$ we have $\varphi_x(t) - x \in S$.
   - (iii) The set $x + S$ is closed in $\mathbb{R}^m$. The compatibility class of $x \in [0, \infty)^m$ and its positive part are forward invariant.
4. (Compact compatibility classes) Suppose there is $w \in S^\perp$ with all components positive. Then for every $x \in [0, \infty)^m$ the compatibility class of $x$ is compact, and every real $t$ with $0 \le t$ lies in $I_x$.
:::

## 직관

그릇 속에 물질 $X_1, \dots, X_m$이 섞여 있다고 해 봅시다. 반응 $X_1 + X_2 \to X_3$은 $X_1$과 $X_2$가 하나씩 만나 $X_3$ 하나로 바뀌는 일입니다. 고루 섞여 있다면 둘이 만나는 횟수는 두 양의 곱 $x_1x_2$에 비례한다고 볼 만합니다. 재료 $y$에 대해 이 곱을 적은 것이 $x^y$이고, 비례상수가 $\kappa_{y \to y'}$입니다. 반응이 한 번 일어나면 상태는 벡터 $y' - y$만큼 바뀝니다. 반응마다 속도와 바뀌는 양을 곱해 모두 더하면 $f(x)$가 됩니다.

(2)가 성립하는 까닭은 없는 물질은 쓸 수 없기 때문입니다. 어떤 반응이 $X_i$를 줄이려면 재료에 $X_i$가 들어 있어야 하고, 그러면 속도에 $x_i$가 곱해져 있습니다. 그래서 다른 양이 그대로라면 $x_i$가 $0$에 가까워질 때 줄어드는 속도도 $0$에 가까워집니다.

(3)은 모든 반응이 상태를 $S$의 방향으로만 밀기 때문입니다. $S$에 수직인 벡터 $u$는 보존되는 양 $u_1x_1 + \cdots + u_mx_m$을 줍니다. 원자의 개수처럼 반응이 바꾸지 못하는 양입니다. 처음 상태가 정해지면 해는 그 적합류를 벗어나지 못합니다. 그래서 평형점이 몇 개인지를 물을 때에도 적합류마다 따로 물어야 합니다.

종은 화학 물질이 아니어도 됩니다. 생물의 종이나 사람의 무리를 놓고 "둘이 만나면 하나가 바뀐다"고 적으면 같은 모양의 방정식이 나옵니다. 여기서 다루는 것은 이렇게 적은 방정식의 성질입니다.

## 증명

:::idea
$f$의 $i$번째 성분을 더하는 항과 빼는 항으로 나누면 빼는 항에는 모두 $x_i$가 곱해져 있다. 그래서 처음으로 벽에 닿는 시각이 있을 수 없다. 해가 $S$의 방향으로만 움직인다는 것은 $S^\perp$의 벡터와의 내적을 미분해 본다.
:::

:::hint
반응 $y \to y'$이 $i$번째 종을 줄이면 $y_i' < y_i$이다. 이때 $y_i$는 얼마 이상인가? $x^y$에서 $x_i$를 하나 떼어 내 보라.
:::

:::hint
$\varphi_i' \ge -M\varphi_i$이면 $\varphi_i(t)\exp(Mt)$의 도함수의 부호는 무엇인가?
:::

:::proof
$\varphi_x(t)$의 $i$번째 성분을 $\varphi_i(t)$로 쓴다($x$는 그때마다 정해져 있다).

**(1)** $f$의 성분은 좌표 함수의 곱과 상수배의 유한 합이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 가정을 만족한다. 실수의 거듭제곱의 (6)의 (i)에 의해 $x_i \ge 0$이면 $x_i^{y_i} \ge 0$이고 $x_i > 0$이면 $x_i^{y_i} > 0$이므로, 그 곱인 $x^y$도 그렇다. $x \in (0, \infty)^m$이면 [[laws-of-logarithm|로그의 성질]]의 (1), (3)에 의해 $\ln(x^y) = y_1\ln x_1 + \cdots + y_m\ln x_m = \langle y, \ln x \rangle$이다.

**(2)** $i \in \{1, \dots, m\}$이라 하고, $y_i' < y_i$인 반응 $(y, y')$ 전체의 집합을 $\mathcal{R}_i$라 하자. $(y, y') \in \mathcal{R}_i$이면 $0 \le y_i' < y_i$이므로 $y_i \ge 1$이다. 따라서 $y$의 $i$번째 성분에서 $1$을 뺀 벡터를 $\hat{y}$라 하면 그 성분은 모두 $\mathbb{Z}_{\ge 0}$에 들고, 모든 $z \in \mathbb{R}^m$에서 $z^y = z_i\,z^{\hat{y}}$이다. 그러므로
$$
\begin{aligned}
a(z) &= \sum_{(y, y') \in \mathcal{R} - \mathcal{R}_i} \kappa_{y \to y'}\,z^y\,(y_i' - y_i), \\
h(z) &= \sum_{(y, y') \in \mathcal{R}_i} \kappa_{y \to y'}\,z^{\hat{y}}\,(y_i - y_i')
\end{aligned}
$$
라 두면 모든 $z \in \mathbb{R}^m$에서
$$
f_i(z) = a(z) - z_i\,h(z)
$$
이다. $a$와 $h$는 연속이고, $z \in [0, \infty)^m$이면 $a(z) \ge 0$이다.

$x \in (0, \infty)^m$이고, $0 \le t$이며 $\varphi_x(t) \notin (0, \infty)^m$인 $t \in I_x$가 있다고 하자. 그런 $t$ 전체의 하한을 $\tau$라 하면 $0 \le \tau$이고 $\tau \in I_x$이다. $\varphi_x(\tau)$의 모든 성분이 양수이면 연속이므로 $\tau$에 가까운 모든 $t \in I_x$에서도 그렇고, 이것은 $\tau$가 하한이라는 데 어긋난다. 따라서 $\varphi_i(\tau) \le 0$인 $i$가 있다. $\varphi_x(0) = x$이므로 $0 < \tau$이다. $0 \le t < \tau$이면 $\varphi_x(t) \in (0, \infty)^m$이므로, 연속에 의해 $0 \le t \le \tau$인 모든 $t$에서 $\varphi_x(t) \in [0, \infty)^m$이다.

이 $i$로 위의 $a$와 $h$를 만든다. $t$에서의 값이 $h(\varphi_x(t))$인 함수는 $[0, \tau]$에서 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 어떤 실수 $M$ 이하이다. $0 \le t \le \tau$에서 $a(\varphi_x(t)) \ge 0$이고 $\varphi_i(t) \ge 0$이므로
$$
\begin{aligned}
\varphi_i'(t) &= a(\varphi_x(t)) - \varphi_i(t)\,h(\varphi_x(t)) \\
&\ge -M\varphi_i(t)
\end{aligned}
$$
이다. 따라서 $t$에서의 값이 $\varphi_i(t)\exp(Mt)$인 함수의 도함수 $(\varphi_i'(t) + M\varphi_i(t))\exp(Mt)$는 $[0, \tau]$에서 $0$ 이상이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 이 함수는 단조증가이다. 그러면 $\varphi_i(\tau)\exp(M\tau) \ge x_i > 0$이어서 $\varphi_i(\tau) \le 0$에 어긋난다. 그러므로 $(0, \infty)^m$은 앞쪽 불변이다.

$[0, \infty)^m$은 닫힌집합이고, $x \in [0, \infty)^m$이면 모든 성분에 $1/k$을 더한 점은 $(0, \infty)^m$에 들며 $k$가 커질 때 $x$로 수렴한다. 따라서 $[0, \infty)^m$은 $(0, \infty)^m$의 폐포이고, 자율 연립 방정식의 불변집합의 (3)에 의해 앞쪽 불변이다.

**(3)** (i) $S$는 벡터 $y' - y$들이 생성하므로 첫 문장은 직교 여공간의 (1)이다($\mathcal{R} = \emptyset$이면 $S^\perp = \mathbb{R}^m$이고 조건도 늘 참이다). $u \in S^\perp$이면 모든 $z \in \mathbb{R}^m$에서
$$
\begin{aligned}
&\langle u, f(z) \rangle \\
&\quad = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,z^y\,\langle u, y' - y \rangle = 0
\end{aligned}
$$
이다. $t$에서의 값이 $\langle u, \varphi_x(t) \rangle$인 함수는 미분가능하고 그 도함수는 $\langle u, f(\varphi_x(t)) \rangle = 0$이므로 도함수와 증가·감소의 (1)에 의해 상수함수이고, $0$에서의 값은 $\langle u, x \rangle$이다.

(ii) (i)에 의해 $\varphi_x(t) - x$는 $S^\perp$의 모든 원소와 직교하므로 $(S^\perp)^\perp$에 든다. $S$는 유한차원이므로 직교 여공간의 (5)에 의해 $(S^\perp)^\perp = S$이다.

(iii) $(S^\perp)^\perp = S$이므로 $z \in x + S$인 것은 정확히 모든 $u \in S^\perp$에서 $\langle u, z \rangle = \langle u, x \rangle$일 때이다. $u$마다 이 식을 만족하는 $z$의 집합은 닫힌집합이고, $x + S$는 이 집합들의 교집합이므로 닫힌집합이다. $z \in x + S$이면 (ii)에 의해 $\varphi_z(t) \in z + S = x + S$이므로 $x + S$는 앞쪽 불변이다. (2)와 자율 연립 방정식의 불변집합의 (2)의 (i)에 의해, 이것과 $[0, \infty)^m$, $(0, \infty)^m$의 교집합도 각각 앞쪽 불변이다.

**(4)** $x$의 적합류를 $P$라 하고 $C = \langle w, x \rangle$라 하자. $z \in P$이면 $z - x \in S$이므로 $w_1z_1 + \cdots + w_mz_m = C$이다. 각 항이 $0$ 이상이므로 모든 $i$에서 $0 \le z_i \le C/w_i$이다. 따라서 $P$는 유계이다. $P$는 닫힌집합 $x + S$와 $[0, \infty)^m$의 교집합이므로 닫혀 있고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. (3)의 (iii)에 의해 $P$는 앞쪽 불변이므로, 자율 연립 방정식의 불변집합의 (4)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.
:::

## 예시와 반례

:::example[두 물질이 합쳐지고 갈라지는 반응망]
종이 셋이고 반응이 $X_1 + X_2 \to X_3$과 $X_3 \to X_1 + X_2$인 반응망을 봅시다. 복합체는 $(1, 1, 0)$과 $(0, 0, 1)$입니다. 비율상수를 차례로 $2$와 $1$이라 하면
$$
\begin{aligned}
x_1' &= -2x_1x_2 + x_3, \\
x_2' &= -2x_1x_2 + x_3, \\
x_3' &= 2x_1x_2 - x_3
\end{aligned}
$$
입니다. 반응 공간 $S$는 $(-1, -1, 1)$이 생성하는 직선이고, $S^\perp$는 $u_3 = u_1 + u_2$인 벡터 전체입니다. $(1, 0, 1)$과 $(0, 1, 1)$이 주는 보존량은 $x_1 + x_3$과 $x_2 + x_3$입니다. 첫째와 둘째 물질이 들어 있는 개수를 센 것입니다. $(1, 1, 2) \in S^\perp$는 모든 성분이 양수이므로 (4)에 의해 적합류는 콤팩트이고 해는 $0 \le t$인 모든 $t$에서 있습니다.
:::

:::example[늘고 부딪치는 한 종]
종이 하나이고 반응이 $X \to 2X$와 $2X \to X$이며 비율상수가 $\kappa_1$, $\kappa_2$라 합시다. 첫 반응은 상태를 $1$만큼, 둘째 반응은 $-1$만큼 바꾸므로
$$
x' = \kappa_1x - \kappa_2x^2
$$
입니다. 이것은 성장률이 $\kappa_1$이고 수용력이 $\kappa_1/\kappa_2$인 로지스틱 방정식입니다. $S = \mathbb{R}^1$이므로 적합류는 모두 $[0, \infty)$이고 콤팩트가 아닙니다. 그래도 $x > \kappa_1/\kappa_2$에서 $x' < 0$이므로 $0$ 이상에서 출발한 해는 유계이고 모든 $0 \le t$에서 있습니다. (4)의 조건은 충분조건일 뿐입니다.
:::

:::counterexample[질량작용이 아닌 다항식]
성분이 다항식이기만 하면 (2)가 성립하는 것은 아닙니다. $\mathbb{R}^2$에서 $x_1' = -x_2$, $x_2' = 0$이라 합시다. $(1, 1)$에서 출발한 해는 $(1 - t, 1)$이고 $t > 1$이면 첫 성분이 음수입니다. 첫째 식에서 빼는 항 $x_2$에 $x_1$이 곱해져 있지 않기 때문입니다. (2)에 의해 이 방정식은 어떤 반응망의 질량작용 방정식도 아닙니다.
:::

:::counterexample[유한한 시각에 끝나는 해]
(4)의 가정을 그냥 뺄 수는 없습니다. 종이 하나이고 반응이 $2X \to 3X$ 하나이며 비율상수가 $1$이면 $x' = x^2$이고, $1$에서 출발한 해는 $1/(1 - t)$이며 $I_1 = (-\infty, 1)$입니다. 여기서 $S = \mathbb{R}^1$이고 $S^\perp = \{0\}$이므로 모든 성분이 양수인 벡터가 $S^\perp$에 없습니다.
:::

## 확인 질문

:::check[복합체 $0$이 든 반응 $0 \to X_1$과 $X_1 \to 0$은 방정식에 어떤 항을 주는가?]
$y = 0$이면 $x^y = 1$이므로 $0 \to X_1$은 $x_1'$에 상수 $\kappa_{0 \to X_1}$을 더합니다. 밖에서 일정한 빠르기로 들어오는 것입니다. $X_1 \to 0$은 $-\kappa_{X_1 \to 0}\,x_1$을 더합니다. 양에 비례해 빠져나가는 것입니다.
:::

:::check[$S = \{0\}$인 반응망은 어떤 것인가?]
반응 $(y, y')$에서는 $y \ne y'$이므로 $y' - y \ne 0$입니다. 따라서 $S = \{0\}$이면 반응이 하나도 없습니다. 이때 $f = 0$이고 모든 점이 평형점이며, $x$의 적합류는 $\{x\}$입니다.
:::
