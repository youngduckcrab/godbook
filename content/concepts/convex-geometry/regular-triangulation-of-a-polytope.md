---
title: 무게로 만드는 단체 분할
title_en: Triangulation of a Polytope from a Weight
aliases: [다포체의 단체 분할, 구별하는 무게, regular triangulation, coherent triangulation, generic weight, triangulation of a polytope]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B20"]
level: undergrad
summary: "다포체의 꼭짓점마다 무게를 주고, 점마다 그 점을 꼭짓점들의 볼록 결합으로 쓰는 방법 가운데 무게의 평균이 가장 작은 것을 고른다. 고른 방법이 늘 하나뿐이면, 그때 쓰인 꼭짓점들의 집합은 기하적으로 독립이고, 이 집합들이 펼치는 단체는 다포체를 덮으며 서로 면에서만 만난다. 이런 무게는 늘 있다."
requires: [standard-inner-product, matrix, polytope, polyhedron, extreme-point, convex-hull-of-a-set, direction-space-of-a-convex-set, relative-interior-of-a-polytope, geometric-simplex, maximum-at-an-extreme-point, maximum-of-finite-set, well-ordering-principle, number-of-functions, disjoint-union-count, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, polynomial-ring, evaluation-homomorphism, integral-domain, factor-theorem-for-polynomials, abstract-simplicial-complex, compact-metric-closed-and-bounded]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, triangulation 의 정의와 Theorem 5.1.3, p.84–85"
    checked: original
    note: "출처의 Theorem 5.1.3 은 모든 다포체에 triangulation 이 있다는 것이고, 증명은 개요이다. 꼭짓점 v 를 높이 h(v) 로 한 차원 위에 올려 그 볼록 껍질의 패싯 가운데 아래에서 보이는 것들을 원래 공간으로 사영하며, 확인할 것은 'One may check' 라고 적고 높이는 'generically' 고른다고만 한다. 이 항목의 무게는 출처의 높이이고, 한 점 위에서 볼록 껍질의 가장 낮은 점을 찾는 일이 이 항목의 최솟값에 해당한다. 이 항목은 올린 다포체의 면을 쓰지 않고 볼록 계수의 최솟값으로 분할을 정하며, 어떤 무게면 되는지를 ω_t 로 적고 증명을 모두 적는다. 이렇게 얻는 분할을 출처는 regular 또는 coherent 라 부른다. 볼록다각형에서는 모든 분할이 regular 라고 p.85 에 적는다."
  - ref: gallier-convex-sets
    loc: "6.1 절 Proposition 6.8, p.106"
    checked: original
    note: "출처의 진술은 꼭짓점을 새로 넣지 않고 다포체를 단체 복합체로 나눌 수 있다는 것이다. 증명은 꼭짓점의 수에 대한 귀납법의 개요이고, 단체들이 면에서만 만난다는 확인은 생략한다고 밝힌다. 이 항목의 증명은 이와 다른 길이다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "2.1 절, triangulation 의 정의 문단, p.5"
    checked: original
    note: "출처는 다포체의 꼭짓점을 한 차원 위로 올린 것의 볼록 껍질의 아래쪽을 사영해 얻는 분할을 regular 라 한다. 이 항목의 영어 이름 regular triangulation 이 이 뜻이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이고 $d = \dim P$는 [[direction-space-of-a-convex-set|차원]]이다. $m = |\operatorname{ext} P|$라 하고 [[extreme-point|극점]]에 번호를 붙여 $\operatorname{ext} P = \{v_1, \dots, v_m\}$으로 쓴다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]이고 $\operatorname{conv} \emptyset = \emptyset$이다. $\operatorname{relint}$는 [[relative-interior-of-a-polytope|상대 내부]]이고, 기하적 독립과 무게중심 좌표는 [[geometric-simplex|기하적 단체]]의 것이다.

**표현과 받침.** $x \in P$에 대하여
$$
\begin{aligned}
\Lambda(x) = \Bigl\{&\lambda \in \mathbb{R}^m : \\
&\text{모든 } i\text{에서 } \lambda_i \ge 0, \\
&\sum_{i=1}^{m} \lambda_i = 1,\ \sum_{i=1}^{m} \lambda_i v_i = x\Bigr\}
\end{aligned}
$$
로 둔다. 곧 $x$를 극점들의 볼록 결합으로 쓰는 계수 전체의 집합이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군에서의 유한집합 위의 합]]의 것이다. $\lambda \in \Lambda(x)$의 **받침**을 $\operatorname{supp} \lambda = \{v_i : \lambda_i > 0\}$으로 정한다.

**구별하는 무게.** $\omega \in \mathbb{R}^m$이 $P$의 **구별하는 무게**(generic weight)인 것은 정확히, 모든 $x \in P$에서 $\lambda \in \Lambda(x)$에 대한 $\langle \omega, \lambda \rangle = \sum_{i=1}^{m} \omega_i \lambda_i$가 최솟값을 갖고 그 최솟값을 주는 $\lambda$가 하나뿐일 때이다. 이 하나뿐인 원소를 $\lambda(x)$로 쓴다.

**단체 분할.** $\omega$가 $P$의 구별하는 무게일 때
$$
\mathcal{K}_\omega = \{\operatorname{supp} \lambda(x) : x \in P\}
$$
를 $\omega$가 만드는 $P$의 **단체 분할**(triangulation)이라 한다.

자연수 $t$에 대하여 $\omega_t = (t, t^2, \dots, t^m)$으로 둔다. 다음이 성립한다. (2)–(4)와 (6)에서 $\omega$는 $P$의 구별하는 무게이고 $\mathcal{K} = \mathcal{K}_\omega$이다.

1. (무게의 존재)
   - (i) $\omega \in \mathbb{R}^m$이 무엇이든, $x \in P$이면 $\Lambda(x)$는 공집합이 아니고 $\langle \omega, \lambda \rangle$는 $\Lambda(x)$에서 최솟값을 갖는다.
   - (ii) $\omega_t$가 $P$의 구별하는 무게가 아닌 자연수 $t$는 유한 개이다. 따라서 $P$에는 구별하는 무게가 있고, $\omega_t$가 구별하는 무게인 가장 작은 자연수 $t$가 있다.
2. (단체) $A \in \mathcal{K}$이면 $A$는 $\operatorname{ext} P$의 공집합이 아닌 부분집합이고 기하적으로 독립이며 $|A| \le d + 1$이다. $A$의 공집합이 아닌 부분집합은 모두 $\mathcal{K}$에 든다. 모든 $i \in \{1, \dots, m\}$에서 $\{v_i\} \in \mathcal{K}$이다.
3. (점의 자리) $A \in \mathcal{K}$이고 $x \in P$라 하자. $x \in \operatorname{conv} A$인 것은 정확히 $\operatorname{supp} \lambda(x) \subseteq A$일 때이고, 이때 $v_i \in A$에서 $x$의 무게중심 좌표는 $\lambda(x)_i$이다. $x \in \operatorname{relint}(\operatorname{conv} A)$인 것은 정확히 $\operatorname{supp} \lambda(x) = A$일 때이다. 따라서 $P$는 $A \in \mathcal{K}$에 대한 $\operatorname{conv} A$들의 합집합이고, $x \in P$마다 $x \in \operatorname{relint}(\operatorname{conv} A)$인 $A \in \mathcal{K}$가 정확히 하나 있다.
4. (면에서만 만난다) $A, B \in \mathcal{K}$이면 $\operatorname{conv} A \cap \operatorname{conv} B = \operatorname{conv}(A \cap B)$이다. $\operatorname{conv} A \subseteq \operatorname{conv} B$인 것은 정확히 $A \subseteq B$일 때이다.
5. (단체인 경우) $P$가 기하적 단체이면 모든 $\omega \in \mathbb{R}^m$이 $P$의 구별하는 무게이고, $\mathcal{K}_\omega$는 $\operatorname{ext} P$의 공집합이 아닌 부분집합 전체의 집합이다. 특히 $d = 0$이면 $\mathcal{K}_\omega = \{\operatorname{ext} P\}$이다.
6. (단체 복합체로 읽기) $A \in \mathcal{K}$마다 번호의 집합 $\{i : v_i \in A\}$를 만들면, 그 전체의 집합은 꼭짓점 집합이 $\{1, \dots, m\}$인 [[abstract-simplicial-complex|단체 복합체]]이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product. $P \subseteq \mathbb{R}^n$ is a polytope and $d = \dim P$ is its dimension. Let $m = |\operatorname{ext} P|$ and number the extreme points as $\operatorname{ext} P = \{v_1, \dots, v_m\}$. $\operatorname{conv}$ is the convex hull, with $\operatorname{conv} \emptyset = \emptyset$. $\operatorname{relint}$ is the relative interior, and geometric independence and barycentric coordinates are those of the entry on geometric simplices.

**Representations and supports.** For $x \in P$ put
$$
\begin{aligned}
\Lambda(x) = \Bigl\{&\lambda \in \mathbb{R}^m : \lambda_i \ge 0 \text{ for all } i, \\
&\sum_{i=1}^{m} \lambda_i = 1,\ \sum_{i=1}^{m} \lambda_i v_i = x\Bigr\}.
\end{aligned}
$$
That is, it is the set of all coefficients writing $x$ as a convex combination of the extreme points. The sums are those of the entries on sums over a finite set and on sums over a finite set in an abelian group. The **support** of $\lambda \in \Lambda(x)$ is defined to be $\operatorname{supp} \lambda = \{v_i : \lambda_i > 0\}$.

**Generic weights.** A vector $\omega \in \mathbb{R}^m$ is a **generic weight** of $P$ exactly when, for every $x \in P$, the value $\langle \omega, \lambda \rangle = \sum_{i=1}^{m} \omega_i \lambda_i$ for $\lambda \in \Lambda(x)$ has a minimum and only one $\lambda$ gives this minimum. This unique element is written $\lambda(x)$.

**Triangulation.** When $\omega$ is a generic weight of $P$,
$$
\mathcal{K}_\omega = \{\operatorname{supp} \lambda(x) : x \in P\}
$$
is called the **triangulation** of $P$ made by $\omega$.

For a natural number $t$ put $\omega_t = (t, t^2, \dots, t^m)$. The following hold. In (2)–(4) and (6), $\omega$ is a generic weight of $P$ and $\mathcal{K} = \mathcal{K}_\omega$.

1. (Existence of weights)
   - (i) Whatever $\omega \in \mathbb{R}^m$ is, for $x \in P$ the set $\Lambda(x)$ is nonempty and $\langle \omega, \lambda \rangle$ has a minimum on $\Lambda(x)$.
   - (ii) There are only finitely many natural numbers $t$ for which $\omega_t$ is not a generic weight of $P$. Hence $P$ has a generic weight, and there is a smallest natural number $t$ for which $\omega_t$ is a generic weight.
2. (Simplices) If $A \in \mathcal{K}$, then $A$ is a nonempty subset of $\operatorname{ext} P$, is geometrically independent, and $|A| \le d + 1$. All nonempty subsets of $A$ lie in $\mathcal{K}$. For all $i \in \{1, \dots, m\}$ we have $\{v_i\} \in \mathcal{K}$.
3. (Where a point lies) Let $A \in \mathcal{K}$ and $x \in P$. Then $x \in \operatorname{conv} A$ exactly when $\operatorname{supp} \lambda(x) \subseteq A$, and in this case the barycentric coordinate of $x$ at $v_i \in A$ is $\lambda(x)_i$. Moreover $x \in \operatorname{relint}(\operatorname{conv} A)$ exactly when $\operatorname{supp} \lambda(x) = A$. Hence $P$ is the union of the sets $\operatorname{conv} A$ for $A \in \mathcal{K}$, and for each $x \in P$ there is exactly one $A \in \mathcal{K}$ with $x \in \operatorname{relint}(\operatorname{conv} A)$.
4. (Meeting only in faces) If $A, B \in \mathcal{K}$, then $\operatorname{conv} A \cap \operatorname{conv} B = \operatorname{conv}(A \cap B)$. We have $\operatorname{conv} A \subseteq \operatorname{conv} B$ exactly when $A \subseteq B$.
5. (The case of a simplex) If $P$ is a geometric simplex, then every $\omega \in \mathbb{R}^m$ is a generic weight of $P$, and $\mathcal{K}_\omega$ is the set of all nonempty subsets of $\operatorname{ext} P$. In particular, if $d = 0$ then $\mathcal{K}_\omega = \{\operatorname{ext} P\}$.
6. (As a simplicial complex) For each $A \in \mathcal{K}$ form the set of indices $\{i : v_i \in A\}$. The set of all of these is a simplicial complex with vertex set $\{1, \dots, m\}$.
:::

## 직관

정사각형의 한가운데 점은 두 대각선 가운데 어느 것으로도 쓸 수 있습니다. 꼭짓점이 단체의 것보다 많으면 이렇게 한 점을 쓰는 방법이 여럿인 점이 생깁니다. 꼭짓점 $v_i$를 쓰는 데 드는 값을 $\omega_i$로 매기고, 점마다 가장 싼 방법을 고르게 합시다. 가장 싼 방법이 늘 하나뿐이면 점마다 그 방법에 쓰인 꼭짓점의 집합이 정해지고, 같은 집합이 정해진 점끼리 모으면 다포체가 조각으로 나뉩니다.

조각이 단체가 되는 까닭은 이렇습니다. 쓰인 꼭짓점들 사이에 종속 관계가 있으면 그 관계를 따라 계수를 양쪽으로 조금씩 움직일 수 있습니다. 한쪽으로 가면 값이 오르고 다른 쪽으로 가면 내리거나, 어느 쪽으로 가도 값이 그대로입니다. 앞의 경우는 고른 것이 가장 싸지 않았고, 뒤의 경우는 가장 싼 방법이 여럿입니다.

조각들이 어긋나지 않게 만나는 까닭은 교환입니다. 가장 싼 방법 속에 든 몇 꼭짓점의 섞음을 같은 점을 만드는 더 싼 섞음으로 바꿀 수 있다면, 전체도 더 싸집니다. 그래서 가장 싼 방법의 부분은 그 부분이 만드는 점에서도 가장 쌉니다.

## 증명

:::idea
$\Lambda(x)$는 콤팩트 볼록집합이므로 최솟값이 있다. 최솟값을 주는 계수가 둘이면 그 차는 극점들 사이의 종속 관계이므로, 받침이 극소인 종속 관계 $c$ 가운데 $\langle \omega, c \rangle = 0$인 것이 없으면 된다. 이런 관계는 배수를 빼고 유한 개이고, $\langle \omega_t, c \rangle$는 $t$의 $0$이 아닌 다항식이다. (2)–(4)는 계수의 일부를 더 싼 것으로 바꾸는 논법 하나에서 나온다.
:::

:::hint
(1)의 (ii)에서 $\lambda \ne \lambda'$이 모두 최솟값을 주면 $\nu = \tfrac{1}{2}(\lambda + \lambda')$도 최솟값을 줍니다. $\nu$의 계수가 양수인 자리 안에서 종속 관계를 찾아, $\nu$에 그 관계의 작은 배수를 더하고 빼 봅니다.
:::

:::hint
(2)에서 $A = \operatorname{supp} \lambda(x_0)$이고 $b \in \Lambda(y)$의 받침이 $A$에 포함되면, $\lambda(x_0)$에서 $b$를 조금 덜어 내고 그만큼 $\lambda(y)$를 더해 봅니다. 여전히 점 $x_0$을 나타냅니다.
:::

:::hint
(4)는 (3)의 첫 문장을 $A$, $B$, $A \cap B$에 쓰면 됩니다.
:::

:::proof
$i$는 $\{1, \dots, m\}$의 원소이다. $c \in \mathbb{R}^m$이 $\sum_i c_i = 0$이고 $\sum_i c_i v_i = 0$이면 $c$를 관계라 하자. 관계 전체의 집합은 $\mathbb{R}^m$의 부분공간이다. $\lambda \in \Lambda(x)$이고 $c$가 관계이며 $\lambda + c$의 성분이 모두 $0$ 이상이면 $\lambda + c \in \Lambda(x)$이다. 또 $\lambda, \lambda' \in \Lambda(x)$이면 $\lambda - \lambda'$은 관계이다. $\lambda \in \Lambda(x)$이면 $\lambda_i \ge 0$이고 $\sum_i \lambda_i = 1$이므로 $0 \le \lambda_i \le 1$이고 받침은 공집합이 아니다.

**(1)의 (i)의 증명.** 다포체의 (1)의 (ii)에 의해 $P = \operatorname{conv}(\operatorname{ext} P)$이므로, 볼록 껍질의 (3)의 (ii)를 $i$에 $v_i$를 대응시키는 함수에 쓰면 $\Lambda(x) \ne \emptyset$이다. $k \le n$이면 $k$번째 행이 $v_1, \dots, v_m$의 $k$번째 좌표이고 $(n+1)$번째 행의 성분이 모두 $1$인 $(n + 1) \times m$ [[matrix|행렬]]을 $E$라 하고, $g = (x_1, \dots, x_n, 1)$이라 하자. 그러면 $\Lambda(x) = \{\lambda \in \mathbb{R}^m : E\lambda = g,\ \lambda \ge 0\}$이므로 [[polyhedron|다면체]]의 (4)의 (ii)에 의해 $\Lambda(x)$는 다면체이다. $0 \le \lambda_i \le 1$이므로 $\sum_i \lambda_i^2 \le \sum_i \lambda_i = 1$이고, $\Lambda(x)$는 [[compact-metric-closed-and-bounded|유계]]이다. 다포체의 (1)의 (i)에 의해 $\Lambda(x)$는 콤팩트 볼록집합이고, [[maximum-at-an-extreme-point|극점에서의 최댓값]]의 (3)의 (iii)에 의해 $\langle \omega, \lambda \rangle$는 $\Lambda(x)$에서 최솟값을 갖는다.

**(1)의 (ii)의 증명.** $C \subseteq \{1, \dots, m\}$에 대하여 $C$에 들지 않는 모든 $i$에서 $c_i = 0$인 관계 $c$ 전체의 집합을 $R_C$라 하자. $R_C$는 부분공간이고 $R_\emptyset = \{0\}$이다. $R_C \ne \{0\}$이고 $C$의 모든 진부분집합 $C'$에서 $R_{C'} = \{0\}$이면 $C$를 극소라 하자. $\{1, \dots, m\}$의 부분집합은 유한 개이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)) 극소인 $C$도 유한 개이다.

(가) $C$가 극소이면 $C \ne \emptyset$이다. $R_C$의 $0$이 아닌 원소 $c$는 모든 $i \in C$에서 $c_i \ne 0$이다. 그렇지 않으면 $c$는 $C$에서 원소 하나를 뺀 집합 $C'$의 $R_{C'}$에 들기 때문이다. $i_0$이 $C$의 가장 작은 원소라 하자. $c, c' \in R_C$이고 $c_{i_0} = c'_{i_0} = 1$이면 $c - c'$은 $i_0$에서 $0$이므로 $c - c' \in R_{C - \{i_0\}} = \{0\}$이다. 따라서 $c_{i_0} = 1$인 $c \in R_C$가 정확히 하나 있다. 이것을 $c^C$라 하고
$$
p_C = \sum_{i=1}^{m} c^C_i X^i \in \mathbb{R}[X]
$$
로 둔다([[polynomial-ring|다항식환]]). $X^{i_0}$의 계수가 $1$이므로 $p_C \ne 0$이다. $\mathbb{R}$은 정역이므로([[integral-domain|정역]]의 (2)) [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $p_C$의 근은 유한 개이다. 자연수 $t$를 [[evaluation-homomorphism|대입한 값]]은 $p_C(t) = \langle \omega_t, c^C \rangle$이다.

(나) $t$가 자연수이고 극소인 모든 $C$에서 $p_C(t) \ne 0$이면 $\omega_t$가 구별하는 무게임을 보인다. $x \in P$라 하고 $\Lambda(x)$에서 $\langle \omega_t, \lambda \rangle$의 최솟값을 $\mu$라 하자. $\lambda \ne \lambda'$이 모두 $\mu$를 준다고 하자. $\nu = \tfrac{1}{2}(\lambda + \lambda')$은 $\Lambda(x)$의 원소이고 역시 $\mu$를 준다. $S = \{i : \nu_i > 0\}$으로 두면, $i \notin S$에서 $\lambda_i = \lambda'_i = 0$이므로 $\lambda - \lambda'$은 $R_S$의 $0$이 아닌 원소이다. $R_{C} \ne \{0\}$인 $C \subseteq S$ 가운데 원소의 개수가 가장 작은 것을 하나 잡으면 $C$는 극소이다. $c = c^C$라 하자. 모든 $i \in C$에서 $\nu_i > 0$이므로
$$
\varepsilon = \min\Bigl\{\frac{\nu_i}{1 + |c_i|} : i \in C\Bigr\}
$$
은 양수이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1과 5). $i \in C$이면 $\varepsilon |c_i| \le \nu_i$이고 $i \notin C$이면 $c_i = 0$이므로 $\nu + \varepsilon c$와 $\nu - \varepsilon c$의 성분은 모두 $0$ 이상이고, 둘 다 $\Lambda(x)$의 원소이다. 이 둘이 주는 값은 $\mu + \varepsilon p_C(t)$와 $\mu - \varepsilon p_C(t)$이고, $p_C(t) \ne 0$이므로 하나는 $\mu$보다 작다. 이것은 $\mu$가 최솟값이라는 데 어긋난다.

따라서 $\omega_t$가 구별하는 무게가 아닌 자연수 $t$는 극소인 어떤 $C$에 대하여 $p_C$의 근이다. 이런 $t$ 전체의 집합은 유한 개의 유한집합의 합집합에 포함되므로 유한집합이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)을 되풀이해 쓴다). 극소인 $C$가 없으면 이 집합은 공집합이다. 자연수는 무한히 많으므로 $\omega_t$가 구별하는 무게인 $t$가 있고, 그 가운데 가장 작은 것이 있다([[well-ordering-principle|정렬 원리]]의 2).

아래에서 $\omega$는 구별하는 무게이다. $x \in P$에서의 최솟값을 $\mu(x) = \langle \omega, \lambda(x) \rangle$로 쓴다.

**(다) 부분의 교환.** $x_0, y \in P$이고 $b \in \Lambda(y)$이며 $\operatorname{supp} b \subseteq \operatorname{supp} \lambda(x_0)$이면 $b = \lambda(y)$임을 보인다. $\lambda(x_0)_i > 0$인 $i$에 대한 $\lambda(x_0)_i$의 최솟값을 $\varepsilon$이라 하자. $\varepsilon > 0$이다.
$$
\kappa = \lambda(x_0) - \varepsilon b + \varepsilon \lambda(y)
$$
로 두면 $\kappa_i \ge 0$이다. $\lambda(x_0)_i > 0$이면 $b_i \le 1$이므로 $\lambda(x_0)_i - \varepsilon b_i \ge 0$이고, $\lambda(x_0)_i = 0$이면 $b_i = 0$이기 때문이다. $\lambda(y) - b$는 관계이므로 $\kappa \in \Lambda(x_0)$이다. $\langle \omega, \lambda(y) \rangle \le \langle \omega, b \rangle$이므로 $\langle \omega, \kappa \rangle \le \mu(x_0)$이고, $x_0$에서 최솟값을 주는 원소는 하나뿐이므로 $\kappa = \lambda(x_0)$이다. 따라서 $\varepsilon(\lambda(y) - b) = 0$, 곧 $b = \lambda(y)$이다.

**(2)의 증명.** $A = \operatorname{supp} \lambda(x_0)$이고 $x_0 \in P$라 하자. $A$는 공집합이 아니다. $A$가 기하적으로 독립이 아니라 하자. 그러면 $0$이 아닌 관계 $c$로서 $v_i \notin A$인 모든 $i$에서 $c_i = 0$인 것이 있다. $v_i \in A$인 $i$에 대한 $\lambda(x_0)_i(1 + |c_i|)^{-1}$의 최솟값을 $\varepsilon$이라 하면 $\varepsilon > 0$이고, (나)에서처럼 $\lambda(x_0) + \varepsilon c$와 $\lambda(x_0) - \varepsilon c$는 $\Lambda(x_0)$의 원소이다. 두 값 $\mu(x_0) + \varepsilon \langle \omega, c \rangle$와 $\mu(x_0) - \varepsilon \langle \omega, c \rangle$ 가운데 하나는 $\mu(x_0)$ 이하이다. 그 값을 주는 원소는 $\lambda(x_0)$과 다르므로 $\omega$가 구별하는 무게라는 데 어긋난다. 따라서 $A$는 기하적으로 독립이다. $\operatorname{conv} A \subseteq P$이므로 방향공간과 차원의 (5)와 (2)의 (i)에 의해 $|A| - 1 = \dim(\operatorname{conv} A) \le d$이다.

$B \subseteq A$가 공집합이 아니라 하자. $v_i \in B$이면 $b_i = |B|^{-1}$, 아니면 $b_i = 0$으로 두고 $y = \sum_i b_i v_i$라 하면 $y \in P$이고 $b \in \Lambda(y)$이며 $\operatorname{supp} b = B \subseteq A$이다. (다)에 의해 $b = \lambda(y)$이므로 $B \in \mathcal{K}$이다.

$\lambda \in \Lambda(v_i)$이면 극점의 (3)에 의해 $\lambda_j > 0$인 모든 $j$에서 $v_j = v_i$, 곧 $j = i$이다. 따라서 $\operatorname{supp} \lambda(v_i) = \{v_i\}$이다.

**(3)의 증명.** $A = \operatorname{supp} \lambda(x_0)$이라 하자. $x \in \operatorname{conv} A$이면 $x = \sum_{v \in A} s(v)\,v$인 $A$ 위의 볼록 계수 $s$가 있다. $v_i \in A$이면 $b_i = s(v_i)$, 아니면 $b_i = 0$으로 두면 $b \in \Lambda(x)$이고 $\operatorname{supp} b \subseteq A$이므로 (다)에 의해 $b = \lambda(x)$이다. 따라서 $\operatorname{supp} \lambda(x) \subseteq A$이고 $s(v_i) = \lambda(x)_i$이다. 거꾸로 $\operatorname{supp} \lambda(x) \subseteq A$이면 $x = \sum_{v_i \in A} \lambda(x)_i v_i \in \operatorname{conv} A$이다.

극점의 (5)의 (iii)에 의해 $\operatorname{ext}(\operatorname{conv} A) = A$이다. 상대 내부의 (2)에 의해 $x \in \operatorname{relint}(\operatorname{conv} A)$인 것은 정확히 값이 모두 양수인 $A$ 위의 볼록 계수 $s$로 $x = \sum_{v \in A} s(v)\,v$일 때이다. 이런 $s$가 있으면 앞 문단에 의해 $\lambda(x)_i = s(v_i) > 0$이므로 $\operatorname{supp} \lambda(x) = A$이다. 거꾸로 $\operatorname{supp} \lambda(x) = A$이면 $s(v_i) = \lambda(x)_i$로 둔다.

$x \in P$이면 $A = \operatorname{supp} \lambda(x)$는 $\mathcal{K}$의 원소이고, 지금 보인 것에 의해 $x \in \operatorname{relint}(\operatorname{conv} A)$인 $\mathcal{K}$의 원소는 이것 하나이다.

**(4)의 증명.** (3)에 의해 $x \in P$가 $\operatorname{conv} A \cap \operatorname{conv} B$에 드는 것은 정확히 $\operatorname{supp} \lambda(x) \subseteq A \cap B$일 때이다. $A \cap B \ne \emptyset$이면 (2)에 의해 $A \cap B \in \mathcal{K}$이므로, 이것은 (3)에 의해 $x \in \operatorname{conv}(A \cap B)$와 같은 말이다. $A \cap B = \emptyset$이면 받침이 공집합이 아니므로 이런 $x$는 없다.

$A \subseteq B$이면 $\operatorname{conv} A \subseteq \operatorname{conv} B$이다. 거꾸로 $\operatorname{conv} A \subseteq \operatorname{conv} B$라 하고 $\operatorname{relint}(\operatorname{conv} A)$의 점 $x$를 잡으면(상대 내부의 (2)) (3)에 의해 $A = \operatorname{supp} \lambda(x) \subseteq B$이다.

**(5)의 증명.** $P$가 기하적으로 독립인 $A$가 펼치는 기하적 단체이면 극점의 (5)의 (iii)에 의해 $\operatorname{ext} P = A$이다. 기하적 단체의 (2)의 (i)에 의해 모든 $x \in P$에서 $\Lambda(x)$의 원소는 하나뿐이므로 모든 $\omega$가 구별하는 무게이다. $B \subseteq A$가 공집합이 아니면 (2)의 증명의 $b$와 $y$에서 $\Lambda(y) = \{b\}$이므로 $B = \operatorname{supp} \lambda(y) \in \mathcal{K}_\omega$이다. $d = 0$이면 $P$는 한 점 집합이고, 한 점 집합은 기하적으로 독립이다.

**(6)의 증명.** $V = \{1, \dots, m\}$이라 하자. $v_1, \dots, v_m$은 서로 다르므로 $A$를 $\{i : v_i \in A\}$로 보내는 함수는 포함 관계를 지키는, $\operatorname{ext} P$의 부분집합에서 $V$의 부분집합으로의 전단사이다. (2)의 세 문장이 차례로 단체 복합체의 세 조건 (i), (ii), (iii)이 된다.
:::

## 예시와 반례

:::example[정사각형]
$P = [0, 1]^2$의 극점에 $v_1 = (0, 0)$, $v_2 = (1, 0)$, $v_3 = (0, 1)$, $v_4 = (1, 1)$로 번호를 붙입니다. 관계는 $c = (1, -1, -1, 1)$의 배수뿐이고
$$
\begin{aligned}
\langle \omega_t, c \rangle &= t - t^2 - t^3 + t^4 \\
&= t(t - 1)^2(t + 1)
\end{aligned}
$$
입니다. $t = 1$이면 $0$이고, 이때 $\langle \omega_1, \lambda \rangle$는 모든 $\lambda \in \Lambda(x)$에서 $1$이므로 $\omega_1$은 구별하는 무게가 아닙니다. $t = 2$이면 $6$이므로 가장 작은 $t$는 $2$이고 $\omega_2 = (2, 4, 8, 16)$입니다.

$x = (x_1, x_2) \in P$이고 $s = \lambda_4$로 두면 $\lambda = (1 - x_1 - x_2 + s,\ x_1 - s,\ x_2 - s,\ s)$이고 $\langle \omega_2, \lambda \rangle = 2 + 2x_1 + 6x_2 + 6s$입니다. 따라서 $s$를 가장 작게, 곧 $s = \max\{0,\ x_1 + x_2 - 1\}$로 잡은 것이 $\lambda(x)$입니다. $x_1 + x_2 \le 1$이면 $\lambda(x)_4 = 0$이고, $x_1 + x_2 \ge 1$이면 $\lambda(x)_1 = 0$입니다. 그래서 $\mathcal{K}$는 $\{v_1, v_2, v_3\}$과 $\{v_2, v_3, v_4\}$의 공집합이 아닌 부분집합 전체이고, 원소는 $11$개입니다. 두 삼각형은 대각선 $\operatorname{conv}\{v_2, v_3\}$에서 만납니다.
:::

:::example[다른 무게는 다른 대각선을 준다]
같은 정사각형에서 $\omega = (0, 1, 1, 0)$으로 두면 $\langle \omega, \lambda \rangle = x_1 + x_2 - 2s$입니다. 이번에는 $s$를 가장 크게, 곧 $s = \min\{x_1, x_2\}$로 잡아야 합니다. 최솟값을 주는 $s$는 하나이므로 $\omega$는 구별하는 무게이고, $\lambda_2$나 $\lambda_3$이 $0$이 됩니다. 크기가 $3$인 원소는 $\{v_1, v_2, v_4\}$와 $\{v_1, v_3, v_4\}$입니다.
:::

:::counterexample[무게가 모두 같을 때]
$P = [0, 1]^2$이고 $\omega = (1, 1, 1, 1)$이면 가운데 점 $x = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$에서 $\Lambda(x)$의 모든 원소가 최솟값 $1$을 줍니다. 그 가운데 $\bigl(\tfrac{1}{4}, \tfrac{1}{4}, \tfrac{1}{4}, \tfrac{1}{4}\bigr)$의 받침은 네 꼭짓점 전체이고, 이것은 기하적으로 독립이 아닙니다. 최솟값을 주는 원소가 하나뿐이라는 조건이 없으면 (2)의 결론을 얻을 수 없습니다.
:::

:::counterexample[극점의 독립인 부분집합이 모두 들지는 않는다]
앞의 정사각형과 $\omega_2$에서 $\{v_1, v_4\}$는 기하적으로 독립이지만 $\mathcal{K}$에 들지 않습니다. 이 선분의 가운데 점의 받침은 $\{v_2, v_3\}$이기 때문입니다. 선분 $\operatorname{conv}\{v_1, v_4\}$와 $\operatorname{conv}\{v_2, v_3\}$은 가운데 점에서 만나는데 두 집합의 교집합은 공집합이므로, 둘이 함께 $\mathcal{K}$에 들면 (4)에 어긋납니다.
:::

## 확인 질문

:::check[선분의 단체 분할]
$P = \operatorname{conv}\{v_1, v_2\}$이고 $v_1 \ne v_2$입니다. 구별하는 무게는 어떤 것이고 $\mathcal{K}_\omega$는 무엇입니까?

---

$P$는 기하적 단체이므로 (5)에 의해 $\mathbb{R}^2$의 모든 원소가 구별하는 무게이고, $\mathcal{K}_\omega = \{\{v_1\}, \{v_2\}, \{v_1, v_2\}\}$입니다. $\omega = (0, 0)$도 됩니다.
:::

:::check[무게를 고쳐도 변하지 않는 것]
$\omega$가 $P$의 구별하는 무게이고 $\alpha$는 양수, $\beta$는 실수입니다. 모든 $i$에서 $\omega'_i = \alpha\omega_i + \beta$인 $\omega'$도 구별하는 무게입니까? $\mathcal{K}_{\omega'}$은 $\mathcal{K}_\omega$와 같습니까?

---

둘 다 그렇습니다. $\lambda \in \Lambda(x)$이면 $\sum_i \lambda_i = 1$이므로 $\langle \omega', \lambda \rangle = \alpha\langle \omega, \lambda \rangle + \beta$입니다. $\alpha > 0$이므로 두 무게의 최솟값을 주는 원소는 같습니다.
:::
