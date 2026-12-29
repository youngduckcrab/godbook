---
title: 단체, 정육면체, 교차다포체의 면
title_en: Faces of Simplices, Cubes and Cross-Polytopes
aliases: [단체의 면, d차원 정육면체, 정육면체의 면, 교차다포체, 정팔면체의 일반화, faces of a simplex, d-cube, cross-polytope, cocube]
kind: theorem
field: convex-geometry
msc: ["52B05", "05A15"]
level: undergrad
summary: "세 가지 다포체의 면을 모두 적고 센다. 기하적 단체의 면은 꼭짓점의 부분집합과 일대일이고, 정육면체의 공집합이 아닌 면은 자리마다 0, 1, 별표 가운데 하나를 적은 열과 일대일이며, 교차다포체의 진면은 표준기저 벡터 몇 개를 고르고 부호를 붙인 것과 일대일이다."
requires: [standard-inner-product, standard-basis, binomial-coefficient, polytope, face-of-a-polytope, convex-hull-of-a-set, geometric-simplex, maximum-at-an-extreme-point, extreme-point, direction-space-of-a-convex-set, dimension-of-subspace, number-of-subsets-of-given-size, faces-by-active-inequalities, number-of-functions, counting-by-fibres, facets-of-a-polytope, sum-over-a-finite-set-in-an-abelian-group, absolute-value, linear-independence, image-and-preimage, finite-sum-of-reals]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절 Example 5.1.2, p.82"
    checked: original
    note: "출처는 표준 단체, 정육면체 [−1, 1]^d, 교차다포체를 볼록 껍질과 부등식의 두 꼴로 적는다. 이 항목의 정육면체는 [0, 1]^d 이다. (3)의 교차다포체의 두 표현이 같다는 것은 이 예의 3 에 해당하며, 출처는 부호마다의 부등식으로, 이 항목은 절댓값의 합으로 적는다."
  - ref: gallier-convex-sets
    loc: "4.1 절, n-cube 와 n-cross-polytope 의 정의, p.45–46; 6.1 절 Definition 6.1, p.95"
    checked: original
    note: "Definition 6.1 은 단체의 면을 꼭짓점의 부분집합이 생성하는 단체로 정하고 공집합도 면으로 약속한다. (1)은 선형함수의 최댓값으로 정한 면이 이것과 같다는 것이다. p.45–46 은 성분의 절댓값이 1 이하인 점 전체와, 절댓값의 합이 1 이하인 점 전체를 정의한다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 2 의 Examples 2.4, 2.5, p.27; Lecture 3 의 Example 3.1, p.36"
    checked: original
    note: "Example 2.4 와 2.5 는 단체와 교차다포체의 면의 수를 이항계수로 적으며, (1)과 (3)의 개수와 같다. 출처의 단체는 차원이 d − 1 이다. Example 3.1 은 4차원의 단체, 정육면체, 교차다포체의 면의 수를 (5, 10, 10, 5), (16, 32, 24, 8), (8, 24, 32, 16) 으로 적으며, 예시 '4차원까지의 개수'의 d = 4 인 경우와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $d$는 자연수이고 $\mathbb{R}^n$, $\mathbb{R}^d$에는 [[standard-inner-product|표준내적]]을 준다. $e_1, \dots, e_d$는 [[standard-basis|표준기저]], $C(m, k)$는 [[binomial-coefficient|이항계수]]이다. [[polytope|다포체]]와 [[face-of-a-polytope|면]], 면의 차원은 각 항목의 것이고, $\emptyset$은 차원이 $-1$인 면이다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]이다.

1. (단체) $A \subseteq \mathbb{R}^n$이 [[geometric-simplex|기하적으로 독립]]인 공집합이 아닌 유한집합이고 $P = \operatorname{conv} A$라 하자. $B \subseteq A$를 $\operatorname{conv} B$로 보내는 함수는 $A$의 부분집합 전체의 집합에서 $P$의 면 전체의 집합으로의 전단사이다. $B, B' \subseteq A$이면 $B \subseteq B'$인 것은 정확히 $\operatorname{conv} B \subseteq \operatorname{conv} B'$일 때이고, $\dim \operatorname{conv} B = |B| - 1$이다. 따라서 $-1 \le k \le \dim P$인 정수 $k$마다 $k$차원 면은 $C(\dim P + 1, k + 1)$개이다.
2. (정육면체) $[0, 1]^d$를 모든 $i \in \{1, \dots, d\}$에서 $0 \le x_i \le 1$인 $x \in \mathbb{R}^d$ 전체의 집합이라 하고 **$d$차원 정육면체**($d$-cube)라 한다. $[0, 1]^d$는 $d$차원 다포체이다. $\ast$를 $0$, $1$과 다른 기호라 하고, 함수 $\sigma : \{1, \dots, d\} \to \{0, 1, \ast\}$에 대하여
   $$
   \begin{aligned}
   Q_\sigma = \{&x \in [0, 1]^d : \\
   &\sigma(i) \ne \ast\text{인 모든 } i\text{에서} \\
   &x_i = \sigma(i)\}
   \end{aligned}
   $$
   로 두자. $\sigma$를 $Q_\sigma$로 보내는 함수는 이런 함수 전체의 집합에서 $[0, 1]^d$의 공집합이 아닌 면 전체의 집합으로의 전단사이다. $\dim Q_\sigma$는 $\sigma(i) = \ast$인 $i$의 개수이다. 따라서 $0 \le k \le d$이면 $k$차원 면은 $2^{d-k}\,C(d, k)$개이다.
3. (교차다포체) $S_d = \{e_1, -e_1, \dots, e_d, -e_d\}$로 두고 $\operatorname{conv} S_d$를 **$d$차원 교차다포체**(cross-polytope)라 한다. 이것은 $|x_1| + \cdots + |x_d| \le 1$인 $x \in \mathbb{R}^d$ 전체의 집합과 같고, 꼭짓점 전체의 집합이 $S_d$인 $d$차원 다포체이다. 공집합이 아닌 $I \subseteq \{1, \dots, d\}$와 함수 $\varepsilon : I \to \{1, -1\}$의 순서쌍 $(I, \varepsilon)$에 대하여
   $$
   C_{I, \varepsilon} = \operatorname{conv}\{\varepsilon(i)e_i : i \in I\}
   $$
   로 두자. $(I, \varepsilon)$을 $C_{I, \varepsilon}$으로 보내는 함수는 이런 순서쌍 전체의 집합에서 $\operatorname{conv} S_d$의 진면 전체의 집합으로의 전단사이다. $C_{I, \varepsilon}$은 차원이 $|I| - 1$인 기하적 단체이다. 따라서 $0 \le k \le d - 1$이면 $k$차원 면은 $2^{k+1}\,C(d, k + 1)$개이다.
:::

:::english
$n$, $d$ are natural numbers, and $\mathbb{R}^n$, $\mathbb{R}^d$ carry the standard inner product. $e_1, \dots, e_d$ is the standard basis and $C(m, k)$ is the binomial coefficient. Polytopes, faces and the dimension of a face are those of the respective entries, and $\emptyset$ is a face of dimension $-1$. $\operatorname{conv}$ is the convex hull.

1. (Simplices) Let $A \subseteq \mathbb{R}^n$ be a nonempty finite geometrically independent set and $P = \operatorname{conv} A$. The function sending $B \subseteq A$ to $\operatorname{conv} B$ is a bijection from the set of all subsets of $A$ to the set of all faces of $P$. For $B, B' \subseteq A$, $B \subseteq B'$ holds exactly when $\operatorname{conv} B \subseteq \operatorname{conv} B'$, and $\dim \operatorname{conv} B = |B| - 1$. Hence for each integer $k$ with $-1 \le k \le \dim P$ there are $C(\dim P + 1, k + 1)$ faces of dimension $k$.
2. (Cubes) Let $[0, 1]^d$ be the set of all $x \in \mathbb{R}^d$ with $0 \le x_i \le 1$ for all $i \in \{1, \dots, d\}$; it is called the **$d$-cube**. $[0, 1]^d$ is a $d$-dimensional polytope. Let $\ast$ be a symbol different from $0$ and $1$, and for a function $\sigma : \{1, \dots, d\} \to \{0, 1, \ast\}$ let $Q_\sigma$ be the set of $x \in [0, 1]^d$ with $x_i = \sigma(i)$ for all $i$ with $\sigma(i) \ne \ast$. The function sending $\sigma$ to $Q_\sigma$ is a bijection from the set of all such functions to the set of all nonempty faces of $[0, 1]^d$. $\dim Q_\sigma$ is the number of $i$ with $\sigma(i) = \ast$. Hence for $0 \le k \le d$ there are $2^{d-k}\,C(d, k)$ faces of dimension $k$.
3. (Cross-polytopes) Put $S_d = \{e_1, -e_1, \dots, e_d, -e_d\}$; $\operatorname{conv} S_d$ is called the **$d$-dimensional cross-polytope**. It equals the set of all $x \in \mathbb{R}^d$ with $|x_1| + \cdots + |x_d| \le 1$, and it is a $d$-dimensional polytope whose set of vertices is $S_d$. For a pair $(I, \varepsilon)$ of a nonempty $I \subseteq \{1, \dots, d\}$ and a function $\varepsilon : I \to \{1, -1\}$ let $C_{I, \varepsilon} = \operatorname{conv}\{\varepsilon(i)e_i : i \in I\}$. The function sending $(I, \varepsilon)$ to $C_{I, \varepsilon}$ is a bijection from the set of all such pairs to the set of all proper faces of $\operatorname{conv} S_d$. $C_{I, \varepsilon}$ is a geometric simplex of dimension $|I| - 1$. Hence for $0 \le k \le d - 1$ there are $2^{k+1}\,C(d, k + 1)$ faces of dimension $k$.
:::

## 직관

정육면체의 면을 말로 정하려면 좌표마다 셋 가운데 하나를 고르면 됩니다. $0$ 쪽 벽에 붙거나, $1$ 쪽 벽에 붙거나, 그 방향으로는 자유롭게 움직이거나입니다. 별표는 자유로운 방향이고, 별표의 수가 면의 차원입니다. 보통의 정육면체에서 별표가 없는 열은 꼭짓점 $8$개, 하나인 열은 모서리 $12$개, 둘인 열은 면 $6$개, 셋인 열은 정육면체 자신입니다.

교차다포체는 $2$차원에서는 마름모처럼 놓인 정사각형, $3$차원에서는 정팔면체입니다. 정팔면체의 면은 축 몇 개를 고르고 축마다 양의 쪽인지 음의 쪽인지를 정하면 나옵니다. $e_i$와 $-e_i$는 한 진면에 함께 들지 않습니다. 둘의 가운데 점이 원점이고, 원점은 정팔면체의 한가운데에 있기 때문입니다.

$3$차원의 수를 나란히 적으면 정육면체는 $8, 12, 6$이고 정팔면체는 $6, 12, 8$입니다. 차례를 뒤집으면 같습니다. $4$차원에서도 $16, 32, 24, 8$과 $8, 24, 32, 16$입니다.

## 증명

:::idea
면은 극점들의 볼록 껍질이므로, 어떤 극점들이 한 선형함수의 최댓값을 함께 갖는지만 보면 된다. 단체는 원점과 표준기저가 만드는 단체에서 옮겨 온다. 정육면체에서는 부등식 $2d$개 가운데 무엇이 등호인지를 본다.
:::

:::hint
(1)에서 $\operatorname{conv}\{0, e_1, \dots, e_d\}$의 꼭짓점 몇 개를 고르면, 고른 꼭짓점에서는 같은 값을 갖고 나머지에서는 더 작은 값을 갖는 $\langle a, x \rangle$를 성분이 $1$, $0$, $-1$인 $a$로 만들 수 있습니다. 원점을 골랐는지에 따라 나눕니다.
:::

:::hint
(3)에서 $a \ne 0$이면 $S_d$ 위에서 $\langle a, x \rangle$의 최댓값은 $|a_1|, \dots, |a_d|$ 가운데 가장 큰 수입니다.
:::

:::proof
공집합이 아닌 유한집합 $S \subseteq \mathbb{R}^n$과 $P = \operatorname{conv} S$, $a \in \mathbb{R}^n$에 대하여 다음을 (가)라 하자: $\beta$가 $S$ 위의 $\langle a, x \rangle$의 최댓값이면 $\operatorname{Fc}_P(a) = \operatorname{conv}\{x \in S : \langle a, x \rangle = \beta\}$이다. [[maximum-at-an-extreme-point|극점에서의 최댓값]]의 (2)에 의해 $\beta$는 $P$ 위의 최댓값이다. $F = \operatorname{Fc}_P(a)$라 하면 $F$는 볼록이므로 오른쪽은 $F$에 포함된다. 거꾸로 다포체의 면의 (1)의 (ii)에 의해 $F = \operatorname{conv}(F \cap \operatorname{ext} P)$이고, [[extreme-point|극점]]의 (5)의 (i)에 의해 $\operatorname{ext} P \subseteq S$이므로 $F$는 오른쪽에 포함된다.

**(1)의 증명.** 극점의 (5)의 (iii)에 의해 $\operatorname{ext} P = A$이다. 다포체의 면의 (1)의 (ii)에 의해 $P$의 면은 모두 $B = F \cap A$에 대한 $\operatorname{conv} B$이다.

모든 $B \subseteq A$에서 $\operatorname{conv} B$가 면이고 $\operatorname{conv} B \cap A = B$임을 보인다. $B = \emptyset$이면 $\operatorname{conv} \emptyset = \emptyset$이다. $|A| = 1$이면 남은 것은 $B = A$뿐이고 분명하다. $|A| = p + 1$, $p \ge 1$이라 하고 $A = \{v_0, v_1, \dots, v_p\}$로 적는다. 다포체의 (3)의 (i)과 [[direction-space-of-a-convex-set|방향공간과 차원]]의 (5)에 의해 $v_1 - v_0, \dots, v_p - v_0$이 생성하는 공간의 차원은 $p$이므로, [[dimension-of-subspace|부분공간의 차원]]의 4에 의해 이 열은 일차독립이다. 따라서 $T(u) = v_0 + u_1(v_1 - v_0) + \cdots + u_p(v_p - v_0)$으로 정한 $T : \mathbb{R}^p \to \mathbb{R}^n$은 단사인 아핀 사상이다. $e_0 = 0 \in \mathbb{R}^p$로 두면 $T(e_i) = v_i$이다. $\Delta = \operatorname{conv}\{e_0, e_1, \dots, e_p\}$로 두면 다포체의 (4)의 (i)에 의해 $T(\Delta) = P$이고 $T(\operatorname{conv}\{e_i : i \in J\}) = \operatorname{conv}\{v_i : i \in J\}$이다. 다포체의 면의 (4)에 의해, 공집합이 아닌 $J \subseteq \{0, 1, \dots, p\}$마다 $\operatorname{conv}\{e_i : i \in J\}$가 $\Delta$의 면이고 이 면에 드는 $e_k$는 $k \in J$인 것뿐임을 보이면 된다. $a \in \mathbb{R}^p$를 다음과 같이 정한다.

- $0 \notin J$이면 $i \in J$에서 $a_i = 1$, $i \notin J$에서 $a_i = 0$이다. $\langle a, e_i \rangle$는 $i \in J$이면 $1$이고 $i \notin J$이면($i = 0$일 때도) $0$이다.
- $0 \in J$이면 $i \in J$, $i \ge 1$에서 $a_i = 0$, $i \notin J$에서 $a_i = -1$이다. $\langle a, e_i \rangle$는 $i \in J$이면($i = 0$일 때도) $0$이고 $i \notin J$이면 $-1$이다.

두 경우 모두 (가)에 의해 $\operatorname{Fc}_\Delta(a) = \operatorname{conv}\{e_i : i \in J\}$이고, $k \notin J$이면 $\langle a, e_k \rangle$가 최댓값보다 작으므로 $e_k$는 이 면에 들지 않는다.

따라서 $B$를 $\operatorname{conv} B$로 보내는 함수는 면 전체로의 전사이고, $\operatorname{conv} B \cap A = B$이므로 단사이며 포함 관계를 두 방향으로 지킨다. $B \ne \emptyset$이면 $B$는 기하적 단체의 (2)의 (ii)에 의해 기하적으로 독립이므로 $\dim \operatorname{conv} B = |B| - 1$이고, $B = \emptyset$이면 양쪽이 $-1$이다. $|A| = \dim P + 1$이므로 개수는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)이다.

**(2)의 증명.** $[0, 1]^d$는 $2d$개의 부등식 $\langle -e_i, x \rangle \le 0$, $\langle e_i, x \rangle \le 1$로 정해지고 유계이며 공집합이 아니므로 다포체이다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (1)과 (2)에 의해 공집합이 아닌 면은 정확히, 이 부등식 몇 개를 등식으로 바꾼 공집합이 아닌 집합이다. 같은 $i$의 두 부등식을 모두 등식으로 바꾸면 $x_i = 0$이고 $x_i = 1$이어야 하므로 공집합이다. 그렇지 않으면 등식으로 바꾼 것이 $i$마다 많아야 하나이고, 그 집합은 $x_i = 0$, $x_i = 1$, 조건 없음에 따라 $\sigma(i)$를 $0$, $1$, $\ast$로 둔 $Q_\sigma$이다. 거꾸로 모든 $Q_\sigma$는 이렇게 얻어지고, $\sigma(i) = \ast$인 자리에 $0$을, 나머지 자리에 $\sigma(i)$를 놓은 점을 품으므로 공집합이 아니다.

$Q_\sigma$의 점의 $i$번째 성분이 갖는 값 전체는 $\sigma(i)$가 $0$, $1$, $\ast$일 때 차례로 $\{0\}$, $\{1\}$, $0$ 이상 $1$ 이하인 실수 전체이다. 이 셋은 서로 다르므로 $Q_\sigma$에서 $\sigma$가 정해진다. $M = \{i : \sigma(i) = \ast\}$로 두자. $Q_\sigma$의 두 점의 차는 $M$ 밖의 성분이 $0$이고, $i \in M$이면 $e_i$는 $Q_\sigma$의 두 점의 차이다. 따라서 $\operatorname{Dir} Q_\sigma$는 $i \in M$인 $e_i$들이 생성하는 공간이고 $\dim Q_\sigma = |M|$이다. 모든 $\sigma(i) = \ast$이면 $\dim [0, 1]^d = d$이다.

$|M| = k$인 $\sigma$를 센다. $M$은 $C(d, k)$개이고, $M$마다 $M$ 밖의 $d - k$개의 자리에 $0$이나 $1$을 놓는 방법은 [[number-of-functions|함수의 개수]]의 (3)에 의해 $2^{d-k}$가지이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $k$차원 면은 $2^{d-k}\,C(d, k)$개이다.

**(3)의 증명.** $K = \{x \in \mathbb{R}^d : |x_1| + \cdots + |x_d| \le 1\}$로 두자. $S_d \subseteq K$이고 절댓값의 삼각부등식에 의해 $K$는 볼록이므로 $\operatorname{conv} S_d \subseteq K$이다. 거꾸로 $x \in K$이면 $x_i \ge 0$일 때 $\delta_i = 1$, $x_i < 0$일 때 $\delta_i = -1$로 두고 $\rho = 1 - |x_1| - \cdots - |x_d| \ge 0$이라 할 때
$$
x = \sum_{i=1}^{d} |x_i|\,\delta_i e_i + \frac{\rho}{2}\,e_1 + \frac{\rho}{2}\,(-e_1)
$$
이다. 계수는 $0$ 이상이고 합이 $1$이므로 볼록 껍질의 (3)의 (i)에 의해 $x \in \operatorname{conv} S_d$이다. $i$마다 $e_i - (-e_i) = 2e_i$가 방향공간에 들므로 차원은 $d$이다.

$P = \operatorname{conv} S_d$라 하고 $a \in \mathbb{R}^d$, $a \ne 0$이라 하자. $\langle a, \pm e_i \rangle = \pm a_i$이므로 $S_d$ 위의 최댓값은 $\beta = \max\{|a_1|, \dots, |a_d|\} > 0$이다. $I = \{i : |a_i| = \beta\}$로 두고 $i \in I$에서 $\varepsilon(i)$를 $a_i$의 부호라 하자. $\beta > 0$이므로 최댓값을 갖는 $S_d$의 점은 $i \in I$인 $\varepsilon(i)e_i$뿐이고, (가)에 의해 $\operatorname{Fc}_P(a) = C_{I, \varepsilon}$이다. $\operatorname{Fc}_P(0) = P$이므로 $P$의 진면은 모두 $C_{I, \varepsilon}$ 꼴이다.

거꾸로 $(I, \varepsilon)$이 주어지면 $i \in I$에서 $a_i = \varepsilon(i)$, $i \notin I$에서 $a_i = 0$으로 둔다. $\beta = 1$이고 앞의 계산에 의해 $\operatorname{Fc}_P(a) = C_{I, \varepsilon}$이다. $i \in I$이면 $-\varepsilon(i)e_i$에서의 값은 $-1$이므로 이 면은 $P$가 아니고, 공집합도 아니므로 진면이다. 또 $C_{I, \varepsilon} \cap S_d = \{\varepsilon(i)e_i : i \in I\}$이므로 $C_{I, \varepsilon}$에서 $I$와 $\varepsilon$이 정해진다. 따라서 주어진 함수는 전단사이다.

$c : I \to \mathbb{R}$가 $\sum_{i \in I} c(i)\varepsilon(i)e_i = 0$을 만족하면 표준기저가 일차독립이므로 $c = 0$이다. 따라서 $\{\varepsilon(i)e_i : i \in I\}$는 기하적으로 독립이고 원소가 $|I|$개이므로, $C_{I, \varepsilon}$은 방향공간과 차원의 (5)에 의해 차원이 $|I| - 1$인 기하적 단체이다. 차원이 $0$인 면은 $|I| = 1$인 것이므로 $P$의 꼭짓점 전체의 집합은 $S_d$이다. $|I| = k + 1$인 $I$는 $C(d, k + 1)$개이고 $I$마다 $\varepsilon$은 $2^{k+1}$개이므로, 섬유로 나누어 세기의 (3)에 의해 $k$차원 면은 $2^{k+1}\,C(d, k + 1)$개이다. $k \le d - 1$이면 $k$차원 면은 $P$가 아니므로 진면이다.
:::

## 예시와 반례

:::example[4차원까지의 개수]
차원이 $0, 1, \dots, d - 1$인 면의 수를 차례로 적으면 다음과 같습니다.

- 단체: $d = 1$이면 $2$, $d = 2$이면 $3, 3$, $d = 3$이면 $4, 6, 4$, $d = 4$이면 $5, 10, 10, 5$입니다.
- 정육면체: $d = 1$이면 $2$, $d = 2$이면 $4, 4$, $d = 3$이면 $8, 12, 6$, $d = 4$이면 $16, 32, 24, 8$입니다.
- 교차다포체: $d = 1$이면 $2$, $d = 2$이면 $4, 4$, $d = 3$이면 $6, 12, 8$, $d = 4$이면 $8, 24, 32, 16$입니다.

$d = 1$이면 셋이 모두 선분입니다. $d = 2$이면 정육면체와 교차다포체는 둘 다 사각형이고, $d = 3$부터 셋의 개수가 서로 다릅니다.
:::

:::example[정사각뿔의 면]
$P = \operatorname{conv}\{(0, 0, 0), (1, 0, 0), (0, 1, 0), (1, 1, 0), (0, 0, 1)\}$은 (1번) $-x_1 \le 0$, (2번) $-x_2 \le 0$, (3번) $-x_3 \le 0$, (4번) $x_1 + x_3 \le 1$, (5번) $x_2 + x_3 \le 1$의 해집합입니다. 부등식 하나씩을 등식으로 바꾸면 패싯 다섯이 나옵니다. [[facets-of-a-polytope|패싯]]의 (3)에 의해 모서리는 두 패싯의 교집합으로 나옵니다. 열 짝 가운데 $\{1, 4\}$는 $x_1 = 0$, $x_3 = 1$이 되어 꼭짓점 $(0, 0, 1)$ 하나만 남고, $\{2, 5\}$도 같은 꼭짓점만 남깁니다. 나머지 여덟 짝은 모서리를 하나씩 줍니다. 꼭짓점, 모서리, 패싯의 수는 $5, 8, 5$입니다.
:::

:::counterexample[꼭짓점의 부분집합이 면을 주지 않는 경우]
단체가 아닌 다포체에서는 (1)의 대응이 성립하지 않을 수 있습니다. $[0, 1]^2$에서 꼭짓점 $(0, 0)$과 $(1, 1)$의 볼록 껍질은 면이 아닙니다. (2)에 의해 $[0, 1]^2$의 $1$차원 면은 $(0, \ast)$, $(1, \ast)$, $(\ast, 0)$, $(\ast, 1)$이 정하는 넷뿐이고, 그 가운데 두 점을 모두 품는 것은 없습니다. 교차다포체에서는 $e_1$과 $-e_1$을 함께 품는 진면이 없습니다.
:::

:::counterexample[교차다포체 자신은 목록에 없다]
(3)의 개수를 $k = d$에 쓰면 $2^{d+1}\,C(d, d + 1) = 0$이지만 $d$차원 면은 다포체 자신 하나가 있습니다. (3)의 대응은 진면만 다룹니다. (2)에서는 $\sigma(i)$가 모두 $\ast$인 함수가 정육면체 자신에 대응하므로 $k = d$일 때도 $2^0\,C(d, d) = 1$로 맞습니다.
:::

## 확인 질문

:::check[정육면체의 면의 총수]
$[0, 1]^d$의 면은 공집합을 넣어 모두 몇 개입니까?

---

$3^d + 1$개입니다. (2)에 의해 공집합이 아닌 면은 $\{1, \dots, d\}$에서 $\{0, 1, \ast\}$로의 함수와 일대일이고 그런 함수는 $3^d$개입니다. $d = 3$이면 $8 + 12 + 6 + 1 = 27$로 맞습니다.
:::

:::check[교차다포체의 두 꼭짓점]
$d \ge 2$입니다. $d$차원 교차다포체의 서로 다른 두 꼭짓점을 잇는 선분 가운데 모서리가 아닌 것은 몇 개입니까?

---

$d$개입니다. 꼭짓점의 쌍은 $C(2d, 2) = d(2d - 1)$개이고, 모서리는 (3)에 의해 $2^2\,C(d, 2) = 2d(d - 1)$개입니다. 차는 $d$이고, 모서리가 아닌 것은 $\operatorname{conv}\{e_i, -e_i\}$들입니다.
:::
