---
title: 평면 다이어그램의 면 번호
title_en: Face Numberings of Planar Diagrams
aliases: [알렉산더 번호, 면에 번호 붙이기, 교차점마다 보존되는 함수, Alexander numbering, region numbering, winding number of a region]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K14"]
level: undergrad
summary: 평면 다이어그램에서는 성분을 몇 개 고르면, 고른 성분의 변을 왼쪽에서 오른쪽으로 건널 때 1 커지고 다른 변을 건널 때 그대로인 정수를 면마다 줄 수 있다. 증명은 그림 대신 유리수체 위의 차원을 센다. 같은 셈에서 면의 개수의 위 한계와, 평면인 것이 이런 번호가 늘 있는 것과 같다는 판정을 얻는다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, symmetric-group, orbits-of-a-permutation, transposition-changes-orbit-count, graph, walk-and-path-in-a-graph, components-of-a-graph, prime-number, well-ordering-principle, even-and-odd, field, rational-numbers-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, link-diagram, link-diagram-examples, faces-of-a-diagram, planar-diagram]
proof: full
sources:
  - ref: boden-virtual-knot-groups
    loc: "3절, p. 8 (Figure 8); 5절, Definition 5.1, p. 15; pp. 16–17 (Figure 11)"
    checked: original
    note: "출처는 변마다 정수를 주어 교차점마다 그림 8의 관계를 만족하게 한 것을 'Alexander numbering' 이라 하고, 고전적인 매듭의 그림에는 언제나 그런 번호가 있다는 것을 감는 수를 쓰는 표준적인 논법이라고만 적으며 알렉산더에게 돌린다. 변의 번호는 그 변의 오른쪽에 있는 영역의 번호로 읽는다. 16쪽은 이 번호가 카터 곡면의 원판에 번호를 주는 것과 같다고 설명하고, 변의 오른쪽 원판의 번호가 왼쪽 원판의 번호보다 1 크다고 적는다. 그림 8과 그림 11의 관계 λ_d = λ_a = λ_b + 1 을 오른쪽 영역의 번호로 읽으면 왼쪽이 1 크게 되어 이 문장과 방향이 반대이다. 이 항목은 16쪽의 문장대로 오른쪽이 1 크게 한다. 출처의 감는 수와 호몰로지의 논법 대신 차원을 세어 증명했고, 성분의 일부만 고르는 꼴까지 함께 적는다. (4)의 뒷부분에서 X 가 성분 전체일 때가 고전적인 그림에는 언제나 번호가 있다는 출처의 말에 해당하고, (5)의 (iii)은 출처의 그림의 관계를 모서리의 말로 옮긴 것에 해당한다. 출처의 정의는 법 p 의 번호도 함께 다룬다."
  - ref: boden-virtual-knot-groups
    loc: "1절, Figure 2 와 Definition 1.1, p. 4; 5절, p. 16; Table 2, p. 38; p. 41 의 그림"
    checked: original
    note: "출처는 매듭의 가우스 다이어그램에 번호가 있는 것이 모든 현의 지표가 0 인 것과 같다고 적고 확인을 연습으로 남긴다. 4쪽의 가상 세잎매듭은 지표가 1 과 −1 인 현을 가지므로 이 기준으로도 번호가 없다. 반례 '면 번호가 없는 가상 세잎매듭'은 같은 결론을 면으로 얻는다. 4쪽에서는 지표가 모두 0 인 것이 평면이기 위한 충분조건이 아니라고 적는다. 41쪽의 그림은 번호가 있는 매듭의 가우스 다이어그램들을 늘어놓고, 그 가운데 4.99 와 4.105 는 표 2(38쪽)에서 가상 종수가 1 이다. '번호가 있지만 평면이 아닌 다이어그램'은 성분이 셋인 다이어그램으로 같은 일을 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램 $D = (C, \varepsilon, \nu, k)$, 통과의 집합 $P_C$와 통과 $c_o$, $c_u$는 [[link-diagram|연환 다이어그램]]의 것이다. 끝과 모서리의 집합 $K_C$, 면 치환 $\varphi_D$와 면의 집합 $\operatorname{Orb}(\varphi_D)$, 모서리가 든 면 $\operatorname{fa}(x)$, 변 $p$의 오른쪽 면 $\operatorname{fr}(p)$와 왼쪽 면 $\operatorname{fl}(p)$, 조각과 그 개수 $\operatorname{pc}(D)$, 면이 놓인 조각은 [[faces-of-a-diagram|다이어그램의 면]]의 것이고, 평면은 [[planar-diagram|평면 다이어그램]]의 뜻이다. 통과 $q$로 들어오는 변은 $\nu^{-1}(q)$이고 $q$에서 나가는 변은 $q$이다.

**보존.** 함수 $g : P_C \to \mathbb{Z}$가 모든 $c \in C$에서
$$
\begin{aligned}
&g(\nu^{-1}(c_o)) + g(\nu^{-1}(c_u)) \\
&\quad = g(c_o) + g(c_u)
\end{aligned}
$$
를 만족하면 $g$가 **교차점마다 보존된다**고 한다. 들어오는 두 변의 값의 합과 나가는 두 변의 값의 합이 같다는 뜻이다.

**면 번호.** 함수 $g : P_C \to \mathbb{Z}$에 대하여, 모든 $p \in P_C$에서
$$
f(\operatorname{fr}(p)) - f(\operatorname{fl}(p)) = g(p)
$$
인 함수 $f : \operatorname{Orb}(\varphi_D) \to \mathbb{Z}$를 $g$의 **면 번호**라 한다. $X \subseteq \operatorname{Orb}(\nu)$, 곧 $X$가 교차점 없는 원이 아닌 성분 몇 개의 집합이라 하자. 통과 $p$가 $X$의 한 성분에 들면 $g_X(p) = 1$, 아니면 $g_X(p) = 0$으로 두고, $g_X$의 면 번호를 $X$의 면 번호라 한다. $X = \operatorname{Orb}(\nu)$일 때는 $D$의 **면 번호**(face numbering)라 한다. 이때 $g_X$의 값은 모두 $1$이다.

다음이 성립한다.

1. (있으면 보존된다) 면 번호를 갖는 함수 $g : P_C \to \mathbb{Z}$는 교차점마다 보존된다. 모든 $X \subseteq \operatorname{Orb}(\nu)$에서 $g_X$는 교차점마다 보존된다.
2. (얼마나 하나뿐인가) $f$가 $g$의 면 번호라 하자. 함수 $f' : \operatorname{Orb}(\varphi_D) \to \mathbb{Z}$가 $g$의 면 번호인 것은 정확히 조각마다 그 조각에 놓인 모든 면에서 $f' - f$의 값이 같을 때이다. 따라서 조각마다 거기 놓인 면 하나와 정수 하나를 정해 두면, 그 면에서 그 값을 갖는 $g$의 면 번호가 꼭 하나 있다.
3. (면의 개수) 모든 다이어그램에서 $|\operatorname{Orb}(\varphi_D)| \le |C| + 2\operatorname{pc}(D)$이다.
4. (평면의 판정) $D$가 평면인 것은 정확히 교차점마다 보존되는 모든 함수 $g : P_C \to \mathbb{Z}$가 면 번호를 가질 때이다. 특히 $D$가 평면이면 모든 $X \subseteq \operatorname{Orb}(\nu)$에 대하여 $X$의 면 번호가 있다.
5. (교차점을 지날 때) $X \subseteq \operatorname{Orb}(\nu)$이고 $f$가 $X$의 면 번호라 하자. $D$는 평면이 아니어도 된다. $c \in C$이면 다음이 성립한다.
   - (i) $f(\operatorname{fr}(c_u)) = f(\operatorname{fr}(\nu^{-1}(c_u))) - \varepsilon_c\, g_X(c_o)$이다.
   - (ii) $f(\operatorname{fr}(c_o)) = f(\operatorname{fr}(\nu^{-1}(c_o))) + \varepsilon_c\, g_X(c_u)$이다.
   - (iii) $X = \operatorname{Orb}(\nu)$이고 $m = f(\operatorname{fa}(c, 0))$이면, 모서리 $(c, 0)$, $(c, 1)$, $(c, 2)$, $(c, 3)$이 든 면의 번호는 차례로 $m$, $m - \varepsilon_c$, $m - 1 - \varepsilon_c$, $m - 1$이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차와 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. A function $g : P_C \to \mathbb{Z}$ is conserved at crossings if $g(\nu^{-1}(c_o)) + g(\nu^{-1}(c_u)) = g(c_o) + g(c_u)$ for every $c \in C$. A face numbering of $g$ is a function $f$ from the set of faces to $\mathbb{Z}$ with $f(\operatorname{fr}(p)) - f(\operatorname{fl}(p)) = g(p)$ for every $p \in P_C$. For $X \subseteq \operatorname{Orb}(\nu)$ let $g_X(p)$ be $1$ if the pass $p$ lies on a component in $X$ and $0$ otherwise; a face numbering of $X$ is one of $g_X$, and a face numbering of $D$ is the case $X = \operatorname{Orb}(\nu)$.

1. If $g$ has a face numbering, then $g$ is conserved at crossings. Every $g_X$ is conserved at crossings.
2. If $f$ is a face numbering of $g$, then $f'$ is a face numbering of $g$ if and only if $f' - f$ is constant on the faces of each piece. Hence, once a face of each piece and an integer for it are prescribed, $g$ has exactly one face numbering with these values.
3. Every diagram satisfies $|\operatorname{Orb}(\varphi_D)| \le |C| + 2\operatorname{pc}(D)$.
4. $D$ is planar if and only if every $g : P_C \to \mathbb{Z}$ conserved at crossings has a face numbering. In particular, if $D$ is planar, then every $X \subseteq \operatorname{Orb}(\nu)$ has a face numbering.
5. Let $f$ be a face numbering of $X$, with $D$ not necessarily planar, and let $c \in C$. Then (i) $f(\operatorname{fr}(c_u)) = f(\operatorname{fr}(\nu^{-1}(c_u))) - \varepsilon_c\, g_X(c_o)$; (ii) $f(\operatorname{fr}(c_o)) = f(\operatorname{fr}(\nu^{-1}(c_o))) + \varepsilon_c\, g_X(c_u)$; (iii) if $X = \operatorname{Orb}(\nu)$ and $m = f(\operatorname{fa}(c,0))$, the faces of the corners $(c,0)$, $(c,1)$, $(c,2)$, $(c,3)$ have the numbers $m$, $m - \varepsilon_c$, $m - 1 - \varepsilon_c$, $m - 1$.
:::

## 직관

방향이 있는 끈을 종이에 그려 놓고, 끈을 강이 아니라 계단의 모서리라고 생각해 봅시다. 끈을 왼쪽에서 오른쪽으로 건너면 한 단 올라가고, 오른쪽에서 왼쪽으로 건너면 한 단 내려갑니다. 이 규칙으로 종이의 구역마다 높이를 줄 수 있을까요? 걱정되는 것은 한 바퀴 돌아 제자리에 왔을 때 높이가 달라지는 것입니다.

교차점 하나의 둘레를 작게 도는 것은 안전합니다. 네 변을 차례로 건너는데, 들어오는 변 둘은 한 방향으로, 나가는 변 둘은 반대 방향으로 건너게 되어 올라간 만큼 내려옵니다. 보존의 조건이 말하는 것이 이것입니다. 종이 위에서는 어떤 고리도 이런 작은 둘레들로 쪼갤 수 있으므로 높이가 잘 정해집니다. 그림으로는 이렇게 믿을 수 있지만, 이 사이트는 고리를 쪼개는 일을 증명하지 않았습니다.

그래서 대신 셉니다. 높이를 유리수로 주는 방법은 면의 개수만큼 자유롭습니다. 조각마다 전체를 똑같이 올리는 것은 변을 건널 때의 차에 드러나지 않으므로, 차로 나타나는 자유는 (면의 개수) − (조각의 개수)입니다. 한편 변에 수를 주되 교차점마다 보존되게 하는 자유는 $2|C|$에서 조건의 개수를 뺀 것입니다. 조건은 교차점마다 하나이지만 조각마다 하나씩은 나머지에서 저절로 나오므로, 이 자유는 $|C|$ + (조각의 개수)입니다. 앞의 것은 언제나 뒤의 것 안에 들어 있고, 두 수가 같은 것이 바로 평면의 등식입니다. 그러면 보존되는 것은 모두 높이의 차로 나타납니다.

이 셈은 평면인지를 다른 눈으로 보게 합니다. 평면이 아니라는 것은, 변마다 오르내리는 양을 교차점마다 보존되게 정했는데도 멀리 돌아오면 높이가 어긋나는 경우가 있다는 뜻입니다.

(5)는 끈을 따라 걸으면서 오른쪽 면의 번호를 읽을 때 생기는 일입니다. 교차점에서 고른 성분의 다른 가닥을 건너면 번호가 $1$만큼 바뀌고, 커지는지 작아지는지는 부호와 위아래로 정해집니다.

## 증명

:::idea
면에 유리수를 주는 공간에서 변에 유리수를 주는 공간으로 가는 "차"의 사상 $\partial$와, 변에 준 수에서 교차점마다 들어오는 합과 나가는 합의 차를 재는 사상 $\delta$를 생각한다. $\delta\partial = 0$이다. $\partial$의 핵은 조각마다 상수인 함수이고 $\delta$의 계수는 $|C| - \operatorname{pc}(D)$이다. [[rank-nullity-over-a-field|차원 정리]]로 $\partial$의 상과 $\delta$의 핵의 차원을 견주면 부등식과 판정이 함께 나온다. 유리수 번호는 조각마다 한 면의 값을 $0$으로 맞추면 정수가 된다.
:::

:::hint
교차점 $c$의 네 모서리가 든 면의 값을 $x_0, x_1, x_2, x_3$이라 하고, $c$에 닿는 네 변에서 (오른쪽) − (왼쪽)을 이 네 수로 적어 보세요.
:::

:::hint
$\delta$의 상을 알려면 변 하나에서만 $1$이고 나머지에서 $0$인 함수를 넣어 봅니다.
:::

:::hint
정수가 된다는 것은 "번호가 정수인가 아닌가"라는 두 값짜리 함수에 다이어그램의 면의 (4)의 (ii)를 써서 보입니다.
:::

:::proof
$C = \emptyset$이면 $P_C$와 면의 집합이 공집합이고 조각도 없다. $D$는 평면이고, (1), (2), (4), (5)는 확인할 것이 없으며 (3)은 $0 \le 0$이다. 아래에서 $C \ne \emptyset$이라 하자.

**교차점의 등식.** $f$가 면의 집합에서 $\mathbb{Q}$로의 함수라 하고 $c \in C$에 대하여 $x_i = f(\operatorname{fa}(c, i))$($i = 0, 1, 2, 3$)로 둔다. $a = \nu^{-1}(c_o)$, $b = \nu^{-1}(c_u)$라 하자. 변 $p$에 대하여 $\partial f(p) = f(\operatorname{fr}(p)) - f(\operatorname{fl}(p))$로 쓰면, [[faces-of-a-diagram|다이어그램의 면]]의 (3)의 표에서 다음을 얻는다.

| 값 | $\varepsilon_c = 1$ | $\varepsilon_c = -1$ |
|---|---|---|
| $\partial f(a)$ | $x_3 - x_2$ | $x_1 - x_0$ |
| $\partial f(b)$ | $x_0 - x_3$ | $x_0 - x_3$ |
| $\partial f(c_o)$ | $x_0 - x_1$ | $x_2 - x_3$ |
| $\partial f(c_u)$ | $x_1 - x_2$ | $x_1 - x_2$ |

$\varepsilon_c = 1$이면 $\partial f(a) + \partial f(b)$와 $\partial f(c_o) + \partial f(c_u)$가 모두 $x_0 - x_2$이고, $\varepsilon_c = -1$이면 둘 다 $x_1 - x_3$이다. 따라서 언제나
$$
\begin{aligned}
&\partial f(a) + \partial f(b) \\
&\quad = \partial f(c_o) + \partial f(c_u) \qquad (\ast)
\end{aligned}
$$
이다.

**(1)** $f$가 $g$의 면 번호이면 $\partial f = g$이므로 ($\ast$)가 $g$의 보존이다. $\nu^{-1}(c_o)$와 $c_o$는 $\nu$의 같은 궤도에 있고 $\nu^{-1}(c_u)$와 $c_u$도 그러므로, $g_X(\nu^{-1}(c_o)) = g_X(c_o)$이고 $g_X(\nu^{-1}(c_u)) = g_X(c_u)$이다. 따라서 $g_X$는 교차점마다 보존된다.

**(2)** $f$가 $g$의 면 번호이고 $h = f' - f$라 하자. $\partial f' - \partial f = \partial h$이므로, $f'$이 $g$의 면 번호인 것은 정확히 모든 $p$에서 $h(\operatorname{fr}(p)) = h(\operatorname{fl}(p))$일 때이다. 이 조건이 성립하면 다이어그램의 면의 (4)의 (ii)에 의해 $h$는 같은 조각에 놓인 모든 면에서 값이 같다. 거꾸로 $h$가 그렇다면, 같은 항목의 (4)의 (i)에 의해 $\operatorname{fr}(p)$와 $\operatorname{fl}(p)$가 같은 조각에 놓여 있으므로 조건이 성립한다. 마지막 말에서, 조각마다 면 $A$와 정수 $t$가 정해져 있으면 $f$에 그 조각의 면에서 $t - f(A)$를 더한 것이 바라는 면 번호이다. 그런 두 면 번호의 차는 조각마다 값이 같고 정해 둔 면에서 $0$이므로 차는 $0$이다.

**세 공간과 두 사상.** $n = |C|$, $s = \operatorname{pc}(D)$, $m = |\operatorname{Orb}(\varphi_D)|$라 하자. $n \ge 1$이고, 다이어그램의 면의 (1)과 (4)에 의해 $m \ge 1$, $s \ge 1$이다. $|P_C| = 2n$이다. 면에 $1, \dots, m$, 통과에 $1, \dots, 2n$, 교차점에 $1, \dots, n$의 번호를 하나씩 붙여 둔다. 이 번호에 따라, 면의 집합에서 [[rational-numbers-field|유리수체]] $\mathbb{Q}$로의 함수를 $\mathbb{Q}^m$의 원소로, $P_C$에서 $\mathbb{Q}$로의 함수를 $\mathbb{Q}^{2n}$의 원소로, $C$에서 $\mathbb{Q}$로의 함수를 $\mathbb{Q}^n$의 원소로 본다([[vector-space-over-a-field|체 위의 벡터공간]]의 (3)). 두 함수 $\partial : \mathbb{Q}^m \to \mathbb{Q}^{2n}$과 $\delta : \mathbb{Q}^{2n} \to \mathbb{Q}^n$을
$$
\begin{aligned}
\partial f(p) &= f(\operatorname{fr}(p)) - f(\operatorname{fl}(p)), \\
\delta g(c) &= g(\nu^{-1}(c_o)) + g(\nu^{-1}(c_u)) \\
&\quad - g(c_o) - g(c_u)
\end{aligned}
$$
로 정한다. 두 식은 각각 $f$와 $g$의 값의 합과 차이므로 $\partial$와 $\delta$는 합과 유리수배를 지킨다. 곧 $\mathbb{Q}$ 위의 [[linear-maps-over-a-field|선형사상]]이다. ($\ast$)에 의해 모든 $f$에서 $\delta(\partial f) = 0$이고
$$
\operatorname{Ran} \partial \subseteq \operatorname{Ker} \delta
$$
이다. 정숫값 함수 $g$가 교차점마다 보존되는 것은 정확히 $g \in \operatorname{Ker} \delta$일 때이다.

**$\partial$의 핵.** 조각을 $C_1, \dots, C_s$라 하고, $\chi_j \in \mathbb{Q}^m$을 $C_j$에 놓인 면에서 $1$, 나머지 면에서 $0$인 함수라 하자. $\operatorname{fr}(p)$와 $\operatorname{fl}(p)$는 같은 조각에 놓여 있으므로 $\chi_j \in \operatorname{Ker} \partial$이다. $f \in \operatorname{Ker} \partial$이면 모든 $p$에서 $f(\operatorname{fr}(p)) = f(\operatorname{fl}(p))$이므로 다이어그램의 면의 (4)의 (ii)에 의해 $f$는 $C_j$에 놓인 면에서 한 값 $t_j$를 갖고, 면은 저마다 꼭 한 조각에 놓이므로 $f = \sum_{j=1}^{s} t_j\chi_j$이다. 조각마다 거기 놓인 면이 있으므로 $\sum_{j=1}^{s} t_j\chi_j$의 그 면에서의 값은 $t_j$이고, 따라서 $t_1, \dots, t_s$는 $f$에서 하나로 정해진다. [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)에 의해 $\chi_1, \dots, \chi_s$는 $\operatorname{Ker} \partial$의 기저이다. 곧 $\dim_{\mathbb{Q}} \operatorname{Ker} \partial = s$이고, 차원 정리의 (2)의 (i)에 의해
$$
\dim_{\mathbb{Q}} \operatorname{Ran} \partial = m - s
$$
이다.

**$\delta$의 상.** $c \in C$에 대하여 $e_c \in \mathbb{Q}^n$을 $c$에서 $1$, 나머지 교차점에서 $0$인 함수, $p \in P_C$에 대하여 $1_p \in \mathbb{Q}^{2n}$을 $p$에서 $1$, 나머지 통과에서 $0$인 함수라 하자. $p$의 교차점을 $c$, $\nu(p)$의 교차점을 $d$라 하면
$$
\delta(1_p) = e_d - e_c
$$
이다. $\delta g(c')$의 식에서 $g(p)$는 $c' = d$일 때 들어오는 변의 값으로 한 번 더해지고, $c' = c$일 때 나가는 변의 값으로 한 번 빼지며, 다른 곳에는 나오지 않기 때문이다. $c = d$이면 두 쪽 모두 $0$이다.

조각마다 거기 든 교차점 가운데 번호가 가장 작은 것을 그 조각의 대표라 하고, 교차점 $c$가 든 조각의 대표를 $r(c)$라 하자. 대표가 아닌 교차점 $c$마다 $w_c = e_c - e_{r(c)}$로 둔다. 대표는 $s$개이므로 $w_c$는 $n - s$개이다. $w_c$들을 $c$의 번호 순서로 늘어놓은 열이 $\operatorname{Ran} \delta$의 기저임을 보인다.

- (상은 $w_c$들로 생성되는 공간에 든다) $1_p$들은 $\mathbb{Q}^{2n}$의 표준기저이므로 선형사상 항목의 (2)에 의해 $\operatorname{Ran} \delta$는 $\delta(1_p)$들로 생성된다. $p$의 교차점 $c$와 $\nu(p)$의 교차점 $d$는 같은 조각에 있으므로 $r(c) = r(d)$이고 $\delta(1_p) = (e_d - e_{r(d)}) - (e_c - e_{r(c)})$이다. 대표 $c$에서는 $e_c - e_{r(c)} = 0$이므로 이것은 $w$들의 일차결합이다.
- ($w_c$는 상에 든다) 그래프 $G_D$에서 인접한 두 교차점 $c$, $d$에 대하여, 한쪽의 통과 $p$로서 $\nu(p)$가 다른 쪽의 통과인 것이 있으므로 $e_d - e_c$는 $\delta(1_p)$이거나 $-\delta(1_p)$이고, 따라서 $\operatorname{Ran} \delta$에 든다. $r(c)$에서 $c$로 가는 걸음 $c_0 = r(c), c_1, \dots, c_l = c$를 잡으면 $e_c - e_{r(c)}$는 $e_{c_i} - e_{c_{i-1}}$($1 \le i \le l$)을 모두 더한 것이므로 부분공간 $\operatorname{Ran} \delta$에 든다.
- (일차독립) $w_c$들의 일차결합이 $0$이라 하자. 대표가 아닌 $c$에서의 값을 보면, $w_c$만 거기서 $0$이 아닌 값 $1$을 가지므로 $w_c$의 계수가 $0$이다.

따라서 $\dim_{\mathbb{Q}} \operatorname{Ran} \delta = n - s$이고, 차원 정리에 의해
$$
\begin{aligned}
\dim_{\mathbb{Q}} \operatorname{Ker} \delta &= 2n - (n - s) \\
&= n + s
\end{aligned}
$$
이다.

**(3)** $\operatorname{Ran} \partial$의 기저는 $\operatorname{Ker} \delta$에 든 길이 $m - s$인 일차독립인 열이므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해 $m - s \le n + s$, 곧 $m \le n + 2s$이다.

**평면이라는 것과 $\operatorname{Ran} \partial = \operatorname{Ker} \delta$는 같다.** 두 공간이 같으면 차원이 같아 $m - s = n + s$, 곧 $m = n + 2s$이다. 거꾸로 $m = n + 2s$라 하자. $\operatorname{Ran} \partial$의 기저는 $\operatorname{Ker} \delta$ 안의 길이 $n + s$인 일차독립인 열이다. 이 열이 $\operatorname{Ker} \delta$를 생성하지 않는다면 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (ii)에 의해 $\operatorname{Ker} \delta$에 길이 $n + s + 1$인 일차독립인 열이 있게 되어 차원이 $n + s$라는 것과 어긋난다. 따라서 $\operatorname{Ran} \partial = \operatorname{Ker} \delta$이다.

**(4)** $D$가 평면이고 $g : P_C \to \mathbb{Z}$가 교차점마다 보존된다고 하자. $g \in \operatorname{Ker} \delta = \operatorname{Ran} \partial$이므로 $\partial f_1 = g$인 유리숫값 함수 $f_1$이 있다. 조각마다 거기 놓인 면 가운데 번호가 가장 작은 것을 $A_j$라 하고, $C_j$에 놓인 면에서 $f = f_1 - f_1(A_j)$로 $f$를 정한다. $f - f_1$은 $\chi_j$들의 일차결합이므로 $\partial f = \partial f_1 = g$이고 $f(A_j) = 0$이다. 면 $A$에 대하여 $f(A)$가 정수이면 $h(A) = 1$, 아니면 $h(A) = 0$으로 두자. 모든 $p$에서 $f(\operatorname{fr}(p)) - f(\operatorname{fl}(p)) = g(p)$가 정수이므로 두 값은 함께 정수이거나 함께 정수가 아니다. 곧 $h(\operatorname{fr}(p)) = h(\operatorname{fl}(p))$이다. 다이어그램의 면의 (4)의 (ii)에 의해 $h$는 $C_j$에 놓인 모든 면에서 $h(A_j) = 1$과 같다. 따라서 $f$의 값은 모두 정수이고 $f$는 $g$의 면 번호이다.

거꾸로 교차점마다 보존되는 모든 정숫값 함수가 면 번호를 갖는다고 하자. $g \in \operatorname{Ker} \delta$이면 유리수체 항목의 (3)에 의해 $dg$의 값이 모두 정수인 자연수 $d$가 있다. $dg \in \operatorname{Ker} \delta$이므로 $dg$는 교차점마다 보존되고, 가정에 의해 $\partial f = dg$인 $f$가 있으며 $\partial(d^{-1}f) = g$이다. 따라서 $\operatorname{Ker} \delta \subseteq \operatorname{Ran} \partial$이고 $\operatorname{Ran} \partial = \operatorname{Ker} \delta$이므로 $D$는 평면이다.

$X$에 관한 말은 (1)에서 $g_X$가 교차점마다 보존된다는 것과 함께 쓰면 나온다.

**(5)** $f$가 $X$의 면 번호이면 $\partial f = g_X$이다. 위의 기호 $a$, $b$, $x_i$를 쓰고, (1)의 증명에서 본 $g_X(a) = g_X(c_o)$, $g_X(b) = g_X(c_u)$를 쓴다.

(i) $\operatorname{fr}(c_u) = \operatorname{fa}(c, 1)$, $\operatorname{fr}(b) = \operatorname{fa}(c, 0)$이므로 두 번호의 차는 $x_1 - x_0$이다. 교차점의 등식의 표에서 이것은 $\varepsilon_c = 1$이면 $-\partial f(c_o) = -g_X(c_o)$이고, $\varepsilon_c = -1$이면 $\partial f(a) = g_X(c_o)$이다.

(ii) $\varepsilon_c = 1$이면 $\operatorname{fr}(c_o) = \operatorname{fa}(c, 0)$, $\operatorname{fr}(a) = \operatorname{fa}(c, 3)$이고 차는 $x_0 - x_3 = \partial f(b) = g_X(c_u)$이다. $\varepsilon_c = -1$이면 $\operatorname{fr}(c_o) = \operatorname{fa}(c, 2)$, $\operatorname{fr}(a) = \operatorname{fa}(c, 1)$이고 차는 $x_2 - x_1 = -\partial f(c_u) = -g_X(c_u)$이다.

(iii) $g_X$의 값이 모두 $1$이다. 두 부호 모두에서 $x_0 - x_3 = \partial f(b) = 1$이고 $x_1 - x_2 = \partial f(c_u) = 1$이다. (i)의 증명에서 $x_1 - x_0 = -\varepsilon_c$이다. $x_0 = m$이므로 $x_1 = m - \varepsilon_c$, $x_2 = m - \varepsilon_c - 1$, $x_3 = m - 1$이다.
:::

## 예시와 반례

:::example[오른손 세잎매듭의 면 번호]
오른손 세잎매듭의 다이어그램은 평면이고 성분이 하나이므로 면 번호가 있습니다. 면 $\{(1, 0), (2, 0), (3, 0)\}$의 번호를 $2$로 정하면 나머지는 (5)의 (iii)에서 $m = 2$, $\varepsilon_c = 1$로 두어 바로 나옵니다.

| 면 | 번호 |
|---|---|
| $\{(1, 0), (2, 0), (3, 0)\}$ | $2$ |
| $\{(1, 1), (2, 3)\}$, $\{(2, 1), (3, 3)\}$, $\{(3, 1), (1, 3)\}$ | $1$ |
| $\{(1, 2), (2, 2), (3, 2)\}$ | $0$ |

변 $1_o$는 $1_o$에서 $2_u$로 갑니다. 오른쪽 면은 $(2, 0)$이 든 면, 왼쪽 면은 $(1, 1)$이 든 면이고 번호의 차는 $2 - 1 = 1$입니다. 그림에서는 꽃잎 셋이 $1$이고, 가운데의 세모와 바깥 가운데 하나가 $2$, 다른 하나가 $0$입니다. 끈이 세모의 둘레를 두 바퀴 돌기 때문에 세모와 바깥의 번호가 $2$만큼 다릅니다.
:::

:::example[8자 매듭의 면 번호]
8자 매듭의 다이어그램 O1− U2− O3+ U4+ O2− U1− O4+ U3+에서는 부호가 섞여 있습니다. 면 여섯의 번호를 다음과 같이 줄 수 있습니다.

| 면 | 번호 |
|---|---|
| $\{(1, 3), (2, 3)\}$ | $0$ |
| $\{(1, 0), (3, 2), (2, 2)\}$, $\{(1, 2), (2, 0), (4, 2)\}$ | $1$ |
| $\{(1, 1), (4, 3), (3, 1)\}$, $\{(2, 1), (3, 3), (4, 1)\}$ | $2$ |
| $\{(3, 0), (4, 0)\}$ | $3$ |

부호가 $-1$인 교차점 1에서는 모서리 $0, 1, 2, 3$의 번호가 $1, 2, 1, 0$이고, 부호가 $1$인 교차점 3에서는 $3, 2, 1, 2$입니다. (5)의 (iii)의 $m$, $m - \varepsilon_c$, $m - 1 - \varepsilon_c$, $m - 1$과 맞습니다.
:::

:::example[호프 연환에서 성분 하나만 고르기]
호프 연환 (O1+ U2+)(O2+ U1+)에서 $X$를 앞의 성분 $\{1_o, 2_u\}$ 하나로 잡습니다. 면은 넷이고, 면 $\{(1, 0), (2, 0)\}$과 $\{(1, 3), (2, 1)\}$에 $1$을, $\{(1, 1), (2, 3)\}$과 $\{(1, 2), (2, 2)\}$에 $0$을 주면 $X$의 면 번호입니다. 변 $1_o$와 $2_u$의 오른쪽 면은 번호가 $1$이고 왼쪽 면은 $0$입니다. 뒤의 성분의 변 $2_o$는 오른쪽 면이 $\{(1, 0), (2, 0)\}$, 왼쪽 면이 $\{(1, 3), (2, 1)\}$이라 두 번호가 같습니다. 그림에서 뒤의 성분을 지워 버리고 보면, 앞의 원이 나누는 안쪽과 바깥에 $1$과 $0$이 하나씩 붙은 것입니다.
:::

:::counterexample[면 번호가 없는 가상 세잎매듭]
가상 세잎매듭 O1+ O2+ U1+ U2+의 면은 $\{(1, 3), (2, 1)\}$과 나머지 여섯 모서리의 둘입니다. 변 $1_o$의 오른쪽 면은 $(2, 3)$이 든 면, 왼쪽 면은 $(1, 1)$이 든 면이고 둘은 같은 면입니다. 면 번호 $f$가 있다면 이 변에서 $0 = 1$이 되어야 하므로 면 번호는 없습니다. $g_X$는 (1)에 의해 교차점마다 보존되므로, 이것은 (4)에서 평면이라는 가정을 빼면 면 번호가 없을 수 있음을 보여 줍니다.
:::

:::counterexample[번호가 있지만 평면이 아닌 다이어그램]
(O1+ U2+)(O2+ U3+)(O3+ U1+)은 교차점이 셋, 성분이 셋, 조각이 하나인 다이어그램입니다. 면은 다음 셋이고, 옆에 적은 수가 $D$의 면 번호입니다.

- $\{(1, 0), (2, 0), (3, 0)\}$: $2$
- $(c, 1)$, $(c, 3)$ 꼴의 여섯 모서리: $1$
- $\{(1, 2), (2, 2), (3, 2)\}$: $0$

어느 교차점에서나 모서리 $0, 1, 2, 3$의 번호가 $2, 1, 0, 1$이고, 모든 변에서 오른쪽 번호가 왼쪽 번호보다 $1$ 큽니다. 그런데 $3 \ne 3 + 2$이므로 이 다이어그램은 평면이 아닙니다. $D$의 면 번호가 있다는 것만으로 평면이라고 결론지을 수 없습니다.

(4)에 의해, 교차점마다 보존되지만 면 번호가 없는 함수가 있어야 합니다. 성분 $\{1_o, 2_u\}$ 하나를 $X$로 잡은 $g_X$가 그렇습니다. 변 $1_o$와 변 $2_o$는 둘 다 오른쪽에 첫째 면, 왼쪽에 둘째 면을 두는데, $g_X(1_o) = 1$이고 $g_X(2_o) = 0$이므로 두 면의 번호의 차가 $1$이면서 $0$이어야 합니다.
:::

## 확인 질문

:::check[고리 하나의 면 번호]
O1+ U1+에서 모서리 $(1, 1)$이 든 면의 번호를 $0$으로 하는 면 번호를 구해 보세요.

**답.** 면은 $\{(1, 0)\}$, $\{(1, 1), (1, 3)\}$, $\{(1, 2)\}$입니다. (5)의 (iii)에서 $m - 1 = 0$이므로 $m = 1$이고, $(1, 0)$이 든 면은 $1$, $(1, 2)$가 든 면은 $m - 2 = -1$입니다. (2)에 의해 이것 하나뿐입니다.
:::

:::check[방향을 뒤집으면]
$f$가 $g$의 면 번호이면 $-f$는 어떤 함수의 면 번호인가요? $f + 5$는 어떤가요?

**답.** $-f$에서는 오른쪽과 왼쪽의 차가 모두 부호만 바뀌므로 $-g$의 면 번호입니다. $f + 5$에서는 차가 그대로이므로 다시 $g$의 면 번호입니다. 뒤의 것은 (2)에서 모든 조각에 같은 정수 $5$를 더한 경우입니다.
:::

:::check[떨어져 있는 두 다이어그램]
조각이 둘인 평면 다이어그램에서 한 면의 번호를 정하면 면 번호가 하나로 정해지나요?

**답.** 아닙니다. (2)에 의해 정해지는 것은 그 면이 놓인 조각의 면들뿐이고, 다른 조각의 면들에는 아무 정수나 똑같이 더할 수 있습니다. 조각마다 한 면씩, 모두 두 면의 번호를 정해야 하나로 정해집니다.
:::
