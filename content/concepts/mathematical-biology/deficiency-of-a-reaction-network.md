---
title: 반응망의 결손
title_en: Deficiency of a Reaction Network
aliases: [연결류, 반응망의 연결류, 결손 0, deficiency of a reaction network, linkage class, deficiency zero]
kind: theorem
field: mathematical-biology
msc: ["92E20", "15A03", "05C90"]
level: undergrad
proof: full
summary: "복합체의 개수에서 연결류의 개수와 반응 공간의 차원을 뺀 수를 반응망의 결손이라 한다. 결손은 복합체를 벡터로 읽는 선형사상이, 연결류마다 값의 합이 0인 함수의 공간에서 잃어버리는 차원과 같으므로 0 이상인 정수이다. 결손이 0인 것은, 복합체마다 값을 어떻게 정해 주어도 연결류마다 상수를 더하면 일차식의 값으로 만들 수 있다는 것과 같다."
requires: [chemical-reaction-network, set, subset, function, finite-set, number-of-elements-is-unique, graph, walk-and-path-in-a-graph, components-of-a-graph, partition, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, linear-map, linear-combination-and-span, kernel-and-range, subspace, dimension, dimension-of-subspace, rank-nullity-theorem, inner-product-space, standard-inner-product, riesz-representation-theorem, real-number-arithmetic, order-properties-of-reals]
sources:
  - ref: baez-biamonte-stochastic-mechanics
    loc: "1.1절의 토끼와 늑대의 반응망 (pp.10, 14), 18.4절 결손의 설명 (p.184), 20.2절 Y와 ∂ (p.203), Definition 50, 51 (p.204), 20.3절 Theorem 52 (p.205, 증명 pp.205–206), Lemma 53 (p.206), 20.6절 Problem 35, 36 의 답 (p.211), 23.2절 Lemma 61 (pp.236–237)"
    checked: original
    note: "Definition 51 은 결손을 ∂의 상과 Y의 핵의 교집합의 차원으로 정하고, Theorem 52 가 그것이 복합체의 수에서 성분의 수와 반응 공간의 차원을 뺀 수임을 계수–퇴화차수로 보인다. 18.4절은 결손을 뒤의 수로 설명한다. 이 항목도 뒤의 수를 정의로 삼고 (2)에서 앞의 것과 같음을 보인다. Lemma 53 은 변을 하나씩 더하는 귀납으로 차원을 세고, 이 항목의 (1)은 연결류마다 합을 대응시키는 사상의 핵으로 센다. (4)는 Lemma 61 을 두 공간의 합 대신 함수의 값으로 적은 것이며, 직교 여공간 대신 리스 표현 정리로 증명했다. 반례 '종이 하나인 반응망'은 Problem 35 의 답의 반응망(결손 1)과 같은 종류이며, 출처도 같은 종의 배수를 더해 가면 결손이 계속 커진다고 말한다. 예시 '포식자와 먹이의 반응망'은 1.1절의 반응망과 같은 대상이다."
  - ref: yu-craciun-reaction-systems
    loc: "2.2절 Definition 2.7, Example 2.9, 2.10 (p.7)"
    checked: original
    note: "결손을 정점의 수, 연결 성분의 수, 반응 공간의 차원으로 정의한다. 이 항목의 정의와 같다. 두 예의 결손은 0과 1이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 무작위 반응망으로 등식을 확인하고 경계에서 거짓이던 설명 문장 셋을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$(\mathcal{Y}, \mathcal{R})$은 종이 $m$개인 [[chemical-reaction-network|반응망]]이고 $S$는 그 반응 공간이다. 그래프와 변은 [[graph|그래프]], 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 실벡터공간 $\mathbb{R}^{\mathcal{Y}}$와 그 원소 $e_y$($y$에서 $1$이고 다른 복합체에서 $0$인 함수)는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이고, 핵 $\operatorname{Ker}$는 [[kernel-and-range|핵과 상]]의 것이다.

**연결류.** 꼭짓점 집합이 $\mathcal{Y}$이고 변 집합이 $\{\{y, y'\} : (y, y') \in \mathcal{R}\}$인 그래프의 연결 성분을 반응망의 **연결류**(linkage class)라 한다. 곧 화살표의 방향을 잊었을 때 이어지는 복합체의 모임이다.

**반응망의 결손.** 복합체의 개수를 $N = |\mathcal{Y}|$, 연결류의 개수를 $\ell$, 반응 공간의 차원을 $s = \dim S$라 하자. 정수
$$
\delta = N - \ell - s
$$
를 **반응망의 결손**(deficiency)이라 한다.

$\mathbb{R}^{\mathcal{Y}}$에서 $\mathbb{R}^m$으로 가는 선형사상 $Y$를
$$
Yb = \sum_{y \in \mathcal{Y}} b(y)\,y
$$
로 정한다. 모든 $y \in \mathcal{Y}$에서 $Ye_y = y$이다. 또 벡터 $e_{y'} - e_y$ ($(y, y') \in \mathcal{R}$)들이 생성하는 $\mathbb{R}^{\mathcal{Y}}$의 부분공간을 $D$로 쓴다.

다음이 성립한다.

1. (합이 $0$인 함수) $b \in \mathbb{R}^{\mathcal{Y}}$가 $D$에 드는 것은 정확히 모든 연결류 $L$에서 $\sum_{y \in L} b(y) = 0$일 때이다. $\dim D = N - \ell$이다.
2. (반응망의 결손은 핵의 차원) $\{Yb : b \in D\} = S$이고
   $$
   \delta = \dim(\operatorname{Ker} Y \cap D)
   $$
   이다. 특히 $\delta \ge 0$이다.
3. (반응망의 결손이 $0$인 것) $\delta = 0$인 것은 정확히 $b \in D$이고 $Yb = 0$인 $b$가 $0$뿐일 때이다.
4. (값을 맞추기) $\delta = 0$인 것은 정확히 다음이 성립할 때이다: 모든 함수 $g : \mathcal{Y} \to \mathbb{R}$에 대하여 $\mu \in \mathbb{R}^m$이 있어, $y$에서의 값이 $\langle y, \mu \rangle - g(y)$인 함수가 연결류마다 상수이다.
:::

:::english
Let $(\mathcal{Y}, \mathcal{R})$ be a reaction network with $m$ species and let $S$ be its stoichiometric subspace. Graphs, edges and connected components are as in the items on graphs. The real vector space $\mathbb{R}^{\mathcal{Y}}$ and its elements $e_y$ (the function equal to $1$ at $y$ and $0$ at the other complexes) are as in the item on function spaces on a finite set, and $\operatorname{Ker}$ denotes the kernel.

**Linkage classes.** The connected components of the graph with vertex set $\mathcal{Y}$ and edge set $\{\{y, y'\} : (y, y') \in \mathcal{R}\}$ are called the **linkage classes** of the network. They are the groups of complexes that are joined when the directions of the arrows are forgotten.

**Deficiency.** Let $N = |\mathcal{Y}|$ be the number of complexes, $\ell$ the number of linkage classes, and $s = \dim S$ the dimension of the stoichiometric subspace. The integer
$$
\delta = N - \ell - s
$$
is called the **deficiency** of the network.

Define a linear map $Y$ from $\mathbb{R}^{\mathcal{Y}}$ to $\mathbb{R}^m$ by
$$
Yb = \sum_{y \in \mathcal{Y}} b(y)\,y.
$$
Then $Ye_y = y$ for all $y \in \mathcal{Y}$. Let $D$ be the subspace of $\mathbb{R}^{\mathcal{Y}}$ spanned by the vectors $e_{y'} - e_y$ with $(y, y') \in \mathcal{R}$.

The following hold.

1. (Functions with sum $0$) An element $b \in \mathbb{R}^{\mathcal{Y}}$ lies in $D$ if and only if $\sum_{y \in L} b(y) = 0$ for every linkage class $L$. We have $\dim D = N - \ell$.
2. (The deficiency is the dimension of a kernel) We have $\{Yb : b \in D\} = S$ and
   $$
   \delta = \dim(\operatorname{Ker} Y \cap D).
   $$
   In particular $\delta \ge 0$.
3. (Deficiency zero) We have $\delta = 0$ if and only if $b = 0$ is the only $b \in D$ with $Yb = 0$.
4. (Matching values) We have $\delta = 0$ if and only if the following holds: for every function $g : \mathcal{Y} \to \mathbb{R}$ there is $\mu \in \mathbb{R}^m$ such that the function with value $\langle y, \mu \rangle - g(y)$ at $y$ is constant on each linkage class.
:::

## 직관

반응망에는 그림이 두 개 있습니다. 하나는 복합체를 점으로, 반응을 화살표로 그린 그래프입니다. 이 그림에서 점들은 이름일 뿐입니다. 다른 하나는 복합체를 $\mathbb{R}^m$의 실제 벡터로 놓은 그림입니다. 사상 $Y$는 첫째 그림을 둘째 그림으로 옮깁니다.

첫째 그림에서 화살표 $e_{y'} - e_y$들이 만드는 공간 $D$의 차원은 $N - \ell$입니다. 연결된 점 $k$개를 잇는 데 독립인 화살표가 $k - 1$개 필요하기 때문입니다. 둘째 그림에서 같은 화살표들은 $y' - y$가 되고 $S$를 만듭니다. 그래프에서는 독립이던 화살표가 벡터로는 겹칠 수 있습니다. 반응망의 결손은 이렇게 옮기면서 줄어든 차원입니다.

(4)는 이 수가 쓰이는 모양입니다. 복합체마다 원하는 값 $g(y)$가 주어졌을 때, 종마다 수 $\mu_i$를 정해 $y_1\mu_1 + \cdots + y_m\mu_m$이 그 값이 되게 하고 싶습니다. 연결류마다 상수만큼 어긋나는 것은 눈감아 줍니다. 반응망의 결손이 $0$이면 언제나 됩니다. $\mu_i$를 $\ln x_i$로 읽으면 $\langle y, \mu \rangle$는 $\ln(x^y)$이므로, 이것은 단항식 $x^y$들의 값을, 연결류마다 상수배만큼 어긋나는 것을 눈감아 주고 원하는 양수로 맞추는 문제입니다.

반응망의 결손은 비율상수나 화살표의 방향과는 상관이 없습니다. 반응을 거꾸로 돌리거나 거꾸로 가는 반응을 더해도 $N$, $\ell$, $S$는 그대로입니다.

## 증명

:::idea
연결류마다 값의 합을 재는 선형사상의 핵이 $D$이다. 그다음에는 $Y$를 $D$로 제한한 사상에 차원 정리를 쓴다. (4)에서는 반응망의 결손이 $0$일 때 $Y$가 $D$와 $S$ 사이의 일대일 대응이라는 것을 써서, $g$가 정하는 일차식을 $S$로 옮긴다.
:::

:::hint
(1)에서 같은 연결류의 두 복합체 $y$, $z$에 대해 $e_z - e_y$가 $D$에 드는 까닭은 무엇인가? $y$에서 $z$로 가는 걸음을 따라 더해 보라.
:::

:::hint
(4)에서 뒤의 조건으로부터 반응망의 결손이 $0$임을 보일 때는 $b \in \operatorname{Ker} Y \cap D$에 대해 $g = b$로 두어 보라.
:::

:::proof
반응 $(y, y')$에서 $\{y, y'\}$은 변이므로, 연결 그래프와 그래프의 연결 성분의 (3)의 (ii)에 의해 $y$와 $y'$은 같은 연결류에 든다. 연결류 전체의 집합을 $\mathcal{C}$로 쓴다. 같은 항목의 (2)에 의해 $\mathcal{C}$는 $\mathcal{Y}$의 분할이고 $|\mathcal{C}| = \ell$이다.

**(1)** $L \in \mathcal{C}$에서의 값이 $\sum_{y \in L} b(y)$인 함수를 $b$에 대응시키는 사상 $\sigma : \mathbb{R}^{\mathcal{Y}} \to \mathbb{R}^{\mathcal{C}}$는 선형사상이다. $(y, y') \in \mathcal{R}$이면 $y$와 $y'$이 같은 연결류에 들므로 $\sigma(e_{y'} - e_y) = 0$이다. 따라서 $D \subseteq \operatorname{Ker} \sigma$이다.

거꾸로 $b \in \operatorname{Ker} \sigma$라 하자. $y$, $z$가 같은 연결류에 들면 $y$에서 $z$로 가는 걸음 $w : \{0, \dots, k\} \to \mathcal{Y}$가 있고
$$
\begin{aligned}
e_z - e_y &= (e_{w(1)} - e_{w(0)}) + \cdots \\
&\quad + (e_{w(k)} - e_{w(k-1)})
\end{aligned}
$$
이다. 각 항은 어떤 반응 $(v, v')$의 $e_{v'} - e_v$이거나 그것의 $-1$배이므로 $e_z - e_y \in D$이다($k = 0$이면 왼쪽은 $0$이다). 연결류는 유한 개이므로 연결류 $L$마다 원소 $y_L$을 하나씩 잡을 수 있다. $\sum_{y \in L} b(y) = 0$이므로
$$
\begin{aligned}
b &= \sum_{L \in \mathcal{C}} \sum_{y \in L} b(y)\,e_y \\
&= \sum_{L \in \mathcal{C}} \sum_{y \in L} b(y)\,(e_y - e_{y_L}) \in D
\end{aligned}
$$
이다. 따라서 $D = \operatorname{Ker} \sigma$이다.

$\sigma(e_{y_L})$은 $L$에서 $1$이고 다른 연결류에서 $0$인 함수이다. 이 함수들은 $\mathbb{R}^{\mathcal{C}}$를 생성하므로 $\sigma$는 전사이다. 유한집합 위의 함수 공간의 (4)와 [[rank-nullity-theorem|차원 정리]]에 의해 $\dim D = N - \ell$이다.

**(2)** $Y$는 $e_{y'} - e_y$를 $y' - y$로 보내므로 $Y$에 의한 $D$의 상은 $S$이다. $Y$를 $D$로 제한한 선형사상의 핵은 $\operatorname{Ker} Y \cap D$이고 상은 $S$이므로, 차원 정리와 (1)에 의해
$$
\dim(\operatorname{Ker} Y \cap D) + s = N - \ell
$$
이다.

**(3)** (2)에 의해 $\delta = 0$인 것은 정확히 $\operatorname{Ker} Y \cap D$의 차원이 $0$일 때, 곧 $\operatorname{Ker} Y \cap D = \{0\}$일 때이다.

**(4)** 먼저 $\delta = 0$이라 하고 $g : \mathcal{Y} \to \mathbb{R}$를 잡자. (2)와 (3)에 의해 $Y$를 $D$로 제한한 사상은 $D$에서 $S$로의 전단사이다($Yb = Yb'$이면 $b - b' \in \operatorname{Ker} Y \cap D$이다). 그래서 $z \in S$마다 $Yb = z$인 $b \in D$가 정확히 하나 있다. 이 $b$에 대하여
$$
\beta(z) = \sum_{y \in \mathcal{Y}} g(y)\,b(y)
$$
로 정하면 $\beta : S \to \mathbb{R}$는 선형사상이다. $S$는 표준내적을 제한한 유한차원 내적공간이므로 [[riesz-representation-theorem|리스 표현 정리]]의 (1)에 의해 모든 $z \in S$에서 $\beta(z) = \langle z, \mu \rangle$인 $\mu \in S$가 있다. 반응 $(y, y')$에서 $z = y' - y$이면 $b = e_{y'} - e_y$이므로
$$
\langle y' - y, \mu \rangle = g(y') - g(y)
$$
이다. 곧 $y$에서의 값이 $\langle y, \mu \rangle - g(y)$인 함수는 모든 변의 두 끝에서 같은 값을 갖는다. 걸음을 따라가면 이 함수는 연결류마다 상수이다.

거꾸로 뒤의 조건이 성립한다고 하고 $b \in \operatorname{Ker} Y \cap D$라 하자. $g = b$로 두어 $\mu$를 잡고, 연결류 $L$에서 $\langle y, \mu \rangle - b(y)$의 값을 $\theta_L$이라 하자. (1)에 의해
$$
\begin{aligned}
&\sum_{y \in \mathcal{Y}} b(y)\bigl(\langle y, \mu \rangle - b(y)\bigr) \\
&\quad = \sum_{L \in \mathcal{C}} \theta_L \sum_{y \in L} b(y) = 0
\end{aligned}
$$
이다. 한편 $\sum_{y \in \mathcal{Y}} b(y)\langle y, \mu \rangle = \langle Yb, \mu \rangle = 0$이므로 $\sum_{y \in \mathcal{Y}} b(y)^2 = 0$이고, $b = 0$이다. (3)에 의해 $\delta = 0$이다.
:::

## 예시와 반례

:::example[반응망의 결손이 0인 반응망]
$X_1 + X_2 \to X_3$과 $X_3 \to X_1 + X_2$로 이루어진 반응망에서는 $N = 2$, $\ell = 1$, $s = 1$이므로 반응망의 결손은 $2 - 1 - 1 = 0$입니다. $D$는 $e_{X_3} - e_{X_1 + X_2}$의 배수 전체이고, $Y$는 이것을 $0$이 아닌 벡터 $(-1, -1, 1)$로 보냅니다.

복합체가 둘뿐이고 반응이 있는 반응망에서는 늘 이렇게 됩니다. $N = 2$, $\ell = 1$이고 $y' - y \ne 0$이므로 $s = 1$입니다.
:::

:::example[포식자와 먹이의 반응망]
반응이 $X_1 \to 2X_1$, $X_1 + X_2 \to 2X_2$, $X_2 \to 0$인 반응망의 질량작용 방정식은 비율상수를 차례로 $\kappa_1$, $\kappa_2$, $\kappa_3$이라 할 때
$$
\begin{aligned}
x_1' &= \kappa_1x_1 - \kappa_2x_1x_2, \\
x_2' &= \kappa_2x_1x_2 - \kappa_3x_2
\end{aligned}
$$
입니다. 먹이 $X_1$은 저절로 늘고, 포식자 $X_2$는 먹이를 만나면 늘며 저절로 줄어듭니다. 복합체는 $X_1$, $2X_1$, $X_1 + X_2$, $2X_2$, $X_2$, $0$의 여섯이고 연결류는 셋입니다. 반응 벡터 $(1, 0)$, $(-1, 1)$, $(0, -1)$은 $\mathbb{R}^2$를 생성하므로 $s = 2$입니다. 반응망의 결손은 $6 - 3 - 2 = 1$입니다.

그래프에서는 독립인 세 화살표가 벡터로는 겹칩니다. 세 반응 벡터의 합이 $0$이기 때문입니다. 세 화살표를 더한
$$
\begin{aligned}
b &= (e_{2X_1} - e_{X_1}) \\
&\quad + (e_{2X_2} - e_{X_1 + X_2}) \\
&\quad + (e_0 - e_{X_2})
\end{aligned}
$$
은 $D$의 $0$이 아닌 원소인데 $Yb = 0$입니다.
:::

:::counterexample[종이 하나인 반응망]
연결류가 하나라고 해서 반응망의 결손이 작은 것은 아닙니다. 종이 하나이고 복합체가 $0, X, 2X, \dots, kX$이며 반응이 $jX \to (j + 1)X$ ($0 \le j \le k - 1$)라 합시다. $k \ge 1$이면 $N = k + 1$, $\ell = 1$, $s = 1$이므로 반응망의 결손은 $k - 1$입니다. $\mathbb{R}^1$에는 방향이 하나뿐인데 그래프에는 독립인 화살표가 $k$개 있습니다.

$k = 2$에서 (4)가 깨지는 것을 직접 볼 수 있습니다. $g(0) = g(X) = 0$, $g(2X) = 1$이라 하면, $\langle y, \mu \rangle - g(y)$의 세 값은 $0$, $\mu_1$, $2\mu_1 - 1$입니다. 이 셋이 모두 같을 수는 없습니다.
:::

## 확인 질문

:::check[어느 반응에도 나오지 않는 복합체를 $\mathcal{Y}$에 하나 더하면 반응망의 결손은 어떻게 되는가?]
바뀌지 않습니다. $N$이 $1$ 늘고, 그 복합체 혼자 연결류가 되므로 $\ell$도 $1$ 늡니다. 반응이 그대로이므로 $S$도 그대로입니다.
:::

:::check[반응 벡터들이 일차독립이면 반응망의 결손은 얼마인가?]
$0$입니다. 반응이 $r$개이고 반응 벡터들이 일차독립이면 $s = r$입니다. $D$는 벡터 $r$개로 생성되므로 $N - \ell = \dim D \le r$입니다. 따라서 반응망의 결손은 $N - \ell - r \le 0$이고, (2)에 의해 $0$ 이상이므로 $0$입니다. 거꾸로는 아닙니다. 왕복하는 반응망에서는 두 반응 벡터가 서로의 $-1$배이지만 반응망의 결손이 $0$일 수 있습니다.
:::
