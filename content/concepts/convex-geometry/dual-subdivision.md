---
title: 쌍대 분할
title_en: Dual Subdivision
aliases: [열대 다항식의 쌍대 분할, 정칙 분할, 뉴턴 분할, dual subdivision, regular subdivision, Newton subdivision]
kind: theorem
field: convex-geometry
msc: ["52B20", "14T15"]
level: undergrad
summary: 최솟값을 주는 지수들의 볼록 껍질을 모으면 지수 전체의 볼록 껍질을 빈틈없이 덮고 서로 면에서만 만난다. 이 조각들은 열대 다항식의 칸과 순서를 뒤집어 하나씩 짝지어지고, 짝끼리는 차원의 합이 공간의 차원이다.
requires: [tropical-polynomial-in-several-variables, cells-of-a-tropical-polynomial, polytope, face-of-a-polytope, convex-hull-of-a-set, direction-space-of-a-convex-set, half-space, linear-program, dual-linear-program, strong-duality-theorem, complementary-slackness, relative-interior-of-a-polytope, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, counting-and-volume, interior-and-closure, closed-set, standard-inner-product, norm-in-inner-product-space, sum-over-a-finite-set]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "3 절, Proposition 3.5, p.11"
    checked: original
    note: "출처는 평면의 열대 곡선이 지수들의 볼록 껍질의 정칙 분할과 쌍대이고 대응하는 변이 수직이라고 적는다. 이 항목은 분할을 최솟값을 주는 지수의 볼록 껍질로 정하고, 덮는다는 것은 선형계획법의 쌍대성으로, 면에서 만난다는 것은 두 점의 차가 정하는 초평면으로 보인다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "3 절, p.7"
    checked: original
    note: "출처는 지수에 계수의 높이를 준 점들의 볼록 껍질의 아래쪽 면을 내려 정칙 분할을 정한다. 이 항목의 정의는 높이를 쓰지 않고 최솟값을 주는 지수로 적는다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.4 절, p.6–8"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 평면 곡선의 경우를 다루고, 분할을 Newton subdivision 이라 부른다(p.7)."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.2 절, p.7–8, Proposition 2.5, p.8"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 평면 곡선의 경우에 점마다 최댓값을 주는 지수의 볼록 껍질로 분할의 조각을 정한다. 이 항목의 정의와 같은 꼴이다. Proposition 2.5 는 조각들이 뉴턴 다각형을 덮는다는 것과 차원, 수직, 포함 관계와 면을 적는다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3 절 Curves, p.7"
    checked: original
    note: "출처는 계수를 높이로 준 점들의 볼록 껍질의 아래쪽 면을 내려 평면의 경우의 분할을 정한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 노름을 준다. $F$는 지수 집합이 $A$, 계수가 $(c_a)_{a \in A}$인 [[tropical-polynomial-in-several-variables|여러 변수의 열대 다항식]]이고 $A(x) = A_F(x)$이다. $\sigma(x)$는 [[cells-of-a-tropical-polynomial|열대 다항식의 칸]], $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\dim$은 볼록집합의 [[direction-space-of-a-convex-set|차원]]이고, 면과 $\operatorname{Fc}$는 [[face-of-a-polytope|다포체의 면]], 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다.

**쌍대 분할.** $P = \operatorname{conv} A$라 하고
$$
\mathcal{S} = \{\operatorname{conv} A(x) : x \in \mathbb{R}^n\}
$$
로 둔다. $P$와 $\mathcal{S}$의 원소는 [[polytope|다포체]]이다. $\mathcal{S}$를 $F$의 **쌍대 분할**(dual subdivision) 또는 계수 $(c_a)$가 만드는 $P$의 **정칙 분할**(regular subdivision)이라 한다. 다음이 성립한다. $x, y \in \mathbb{R}^n$이다.

1. (덮는다) $\mathcal{S}$는 유한집합이고 그 원소들의 합집합은 $P$이다.
2. (면에서만 만난다) $\operatorname{conv} A(x) \cap \operatorname{conv} A(y) = \operatorname{conv}(A(x) \cap A(y))$이다. 이것은 공집합이거나, $\operatorname{conv} A(x)$의 면이면서 $\operatorname{conv} A(y)$의 면이다. 공집합이 아니면 $\mathcal{S}$의 원소이다.
3. (면은 이웃한 점에서 나온다) $x$마다 실수 $\varepsilon > 0$이 있어, $\lVert w \rVert < \varepsilon$인 모든 $w \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\operatorname{Fc}_{\operatorname{conv} A(x)}(-w) \\
   &\quad = \operatorname{conv} A(x + w)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{conv} A(x)$의 공집합이 아닌 면은 모두 $\mathcal{S}$의 원소이다.
4. (칸과의 짝) $\operatorname{conv} A(x) \subseteq \operatorname{conv} A(y)$인 것은 정확히 $A(x) \subseteq A(y)$일 때이고, 이것은 정확히 $\sigma(y) \subseteq \sigma(x)$일 때이다. 따라서 $\sigma(x)$에 $\operatorname{conv} A(x)$를 대응시키는 것은 $F$의 칸 전체의 집합에서 $\mathcal{S}$로의 전단사이고 포함 관계를 뒤집는다. 또 $\dim \sigma(x) + \dim \operatorname{conv} A(x) = n$이다.
5. (부피) $\dim P = n$이라 하고, $Q_1, \dots, Q_N$을 차원이 $n$인 $\mathcal{S}$의 원소 전부를 한 번씩 적은 것이라 하자. 그러면 $N \ge 1$이고 $P = Q_1 \cup \cdots \cup Q_N$이다. $i \ne j$이면 $Q_i \cap Q_j$는 공집합이거나 차원이 $n - 1$ 이하인 다포체이고 부피가 $0$이다. 따라서
   $$
   \operatorname{vol}(P) = \sum_{i=1}^{N} \operatorname{vol}(Q_i)
   $$
   이다.
:::

:::english
$n$ is a natural number, and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and its norm. $F$ is a tropical polynomial in $n$ variables with exponent set $A$ and coefficients $(c_a)_{a \in A}$, and $A(x) = A_F(x)$. $\sigma(x)$ is a cell of the tropical polynomial, $\operatorname{conv}$ is the convex hull, $\dim$ is the dimension of a convex set, faces and $\operatorname{Fc}$ are those of the entry on faces of a polytope, and the volume $\operatorname{vol}$ is that of Jordan measurable sets.

**Dual subdivision.** Let $P = \operatorname{conv} A$ and put
$$
\mathcal{S} = \{\operatorname{conv} A(x) : x \in \mathbb{R}^n\}.
$$
$P$ and the elements of $\mathcal{S}$ are polytopes. $\mathcal{S}$ is called the **dual subdivision** of $F$, or the **regular subdivision** of $P$ made by the coefficients $(c_a)$. The following hold. Here $x, y \in \mathbb{R}^n$.

1. (They cover) $\mathcal{S}$ is a finite set, and the union of its elements is $P$.
2. (They meet only in faces) $\operatorname{conv} A(x) \cap \operatorname{conv} A(y) = \operatorname{conv}(A(x) \cap A(y))$. This set is empty, or it is a face of $\operatorname{conv} A(x)$ and also a face of $\operatorname{conv} A(y)$. If it is not empty, it is an element of $\mathcal{S}$.
3. (Faces come from nearby points) For each $x$ there is a real number $\varepsilon > 0$ such that for all $w \in \mathbb{R}^n$ with $\lVert w \rVert < \varepsilon$
   $$
   \begin{aligned}
   &\operatorname{Fc}_{\operatorname{conv} A(x)}(-w) \\
   &\quad = \operatorname{conv} A(x + w).
   \end{aligned}
   $$
   Hence every nonempty face of $\operatorname{conv} A(x)$ is an element of $\mathcal{S}$.
4. (Pairing with the cells) $\operatorname{conv} A(x) \subseteq \operatorname{conv} A(y)$ exactly when $A(x) \subseteq A(y)$, and this holds exactly when $\sigma(y) \subseteq \sigma(x)$. Hence assigning $\operatorname{conv} A(x)$ to $\sigma(x)$ is a bijection from the set of all cells of $F$ to $\mathcal{S}$, and it reverses inclusions. Moreover $\dim \sigma(x) + \dim \operatorname{conv} A(x) = n$.
5. (Volume) Let $\dim P = n$, and let $Q_1, \dots, Q_N$ be all the elements of $\mathcal{S}$ of dimension $n$, each listed once. Then $N \ge 1$ and $P = Q_1 \cup \cdots \cup Q_N$. If $i \ne j$, then $Q_i \cap Q_j$ is empty or a polytope of dimension at most $n - 1$, and it has content zero. Hence
   $$
   \operatorname{vol}(P) = \sum_{i=1}^{N} \operatorname{vol}(Q_i).
   $$
:::

## 직관

지수 $a \in A$를 바닥에 찍고, 그 자리에 높이가 $c_a$인 말뚝을 세웁니다. 아래에서 평평한 판을 들어 올려 말뚝 끝에 닿게 하면, 판의 기울기를 정할 때마다 처음 닿는 말뚝이 정해집니다. 기울기가 $-x$인 판이 처음 닿는 말뚝의 자리가 $A(x)$입니다. 판의 기울기를 이리저리 바꾸면 닿는 말뚝들의 볼록 껍질이 바닥을 조각조각 덮습니다. 이것이 쌍대 분할입니다.

같은 $A(x)$가 두 그림을 만듭니다. $x$가 사는 공간에서는 $A(x)$가 같은 점들이 칸을 이루고, 지수가 사는 공간에서는 $A(x)$가 조각이 됩니다. 칸이 커지면 조각은 작아집니다. 평면에서 보면 구역은 꼭짓점과, 구역의 경계는 변과, 경계끼리 만나는 점은 다각형과 짝을 이룹니다. 움직일 수 있는 방향이 조각의 방향에 모두 수직이므로 경계선과 짝지어진 변은 서로 수직입니다.

극점에만 무게를 주어 단체로 나누는 [[regular-triangulation-of-a-polytope|정칙 단체 분할]]과 닮았지만 같지 않습니다. 여기서는 극점이 아닌 지수도 무게를 갖고, 조각이 사각형처럼 단체가 아닐 수 있습니다.

## 증명

:::idea
(1)은 선형계획법입니다. $p$를 지수들의 볼록 결합으로 쓰는 방법 가운데 $\sum c_a \lambda_a$가 가장 작은 것을 고르면, 쌍대 문제의 최적해가 바로 $p \in \operatorname{conv} A(x)$인 $x$를 줍니다. (2)는 $y - x$ 방향의 초평면 하나가 두 조각을 가른다는 것을 봅니다.
:::

:::hint
$a \in A(x)$이면 $\langle a, y - x \rangle \ge F(y) - F(x)$입니다. $a \in A(y)$이면 부등호는 어느 쪽입니까? 등호는 언제 성립합니까?
:::

:::hint
(5)에서 차원이 낮은 조각들은 부피가 $0$이므로 $P$의 내부의 어떤 작은 공도 덮지 못합니다.
:::

:::proof
여러 변수의 열대 다항식의 항을 "다항식의 (1)", 열대 다항식의 칸의 항을 "칸의 (1)"처럼 적는다. $A$와 $A(x)$는 공집합이 아닌 유한집합이므로 $P$와 $\operatorname{conv} A(x)$는 다포체이다.

**(가) 가르는 초평면.** $x, y \in \mathbb{R}^n$이고 $\beta = F(y) - F(x)$라 하자. 다항식의 (1)의 (ii)에 의해 $a \in A(x)$이면 $\langle a, y - x \rangle \ge \beta$이고 등호는 정확히 $a \in A(y)$일 때이다. $x$와 $y$를 바꾸어 쓰면 $a \in A(y)$일 때 $\langle a, y - x \rangle \le \beta$이고 등호는 정확히 $a \in A(x)$일 때이다.

**(나) 유한집합의 볼록 껍질에서 최대.** $B \subseteq \mathbb{R}^n$이 공집합이 아닌 유한집합이고 $u \in \mathbb{R}^n$이며 $\gamma = \max_{a \in B} \langle u, a \rangle$, $B' = \{a \in B : \langle u, a \rangle = \gamma\}$이면 $\operatorname{Fc}_{\operatorname{conv} B}(u) = \operatorname{conv} B'$이고 이것은 $\langle u, p \rangle = \gamma$인 $p \in \operatorname{conv} B$ 전체이다. $\operatorname{conv} B$의 점 $p$를 $B$ 위의 볼록 계수 $\lambda$로 $p = \sum_{a \in B} \lambda(a)a$로 쓰면([[convex-hull-of-a-set|볼록 껍질]]의 (1)의 (i))
$$
\begin{aligned}
&\gamma - \langle u, p \rangle \\
&\quad = \sum_{a \in B} \lambda(a)(\gamma - \langle u, a \rangle) \ge 0
\end{aligned}
$$
이고, 등호가 성립하는 것은 정확히 $\lambda(a) > 0$인 모든 $a$가 $B'$에 들 때이다. $B' \ne \emptyset$이므로 최댓값은 $\gamma$이고, 그것을 갖는 점은 $\operatorname{conv} B'$의 점들이다.

**(1)의 증명.** $A$의 부분집합은 유한 개이므로 $\mathcal{S}$는 유한집합이다. $A(x) \subseteq A$이므로 합집합은 $P$에 포함된다. $p \in P$라 하자. $A = \{a_1, \dots, a_k\}$로 번호를 붙이고, 길이 $k$인 벡터 $\lambda$에 관한 다음 문제를 생각한다.
$$
\begin{aligned}
&\text{최대화} && -\sum_{j=1}^{k} c_{a_j} \lambda_j \\
&\text{조건} && \sum_{j=1}^{k} \lambda_j a_j = p, \\
& && \sum_{j=1}^{k} \lambda_j = 1,\ \lambda \ge 0
\end{aligned}
$$
조건의 등식은 $\lambda$에 관한 일차방정식 $n + 1$개이므로 이것은 등식 꼴의 [[linear-program|선형계획 문제]]이다. $p \in \operatorname{conv} A$이므로 가능하고, 가능한 $\lambda$에서 목적함수의 값은 $-c_{a_j}$들의 최댓값 이하이므로 위로 유계이다. [[strong-duality-theorem|강 쌍대성]]의 (1)에 의해 이 문제와 [[dual-linear-program|쌍대 문제]]에 최적해가 있다. 쌍대 문제의 변수를 앞의 $n$개의 등식에 대한 $x \in \mathbb{R}^n$과 마지막 등식에 대한 실수 $\mu$로 적으면, 그 조건은 모든 $j$에서 $\langle a_j, x \rangle + \mu \ge -c_{a_j}$, 곧 $c_{a_j} + \langle a_j, x \rangle \ge -\mu$라는 것이다. 최적해 $\lambda$와 $(x, \mu)$를 잡으면 [[complementary-slackness|상보 여유 조건]]의 (1)의 (iii)에 의해 $\lambda_j > 0$인 $j$에서 $c_{a_j} + \langle a_j, x \rangle = -\mu$이다. $\lambda_j$의 합이 $1$이므로 그런 $j$가 있고, 따라서 $F(x) = -\mu$이고 $\lambda_j > 0$인 $a_j$는 모두 $A(x)$에 든다. 그러므로 $p = \sum_j \lambda_j a_j \in \operatorname{conv} A(x)$이다.

**(2)의 증명.** (가)의 $\beta$를 쓴다. $\langle x - y, a \rangle$의 $A(x)$에서의 최댓값은 $-\beta$ 이하이고, 그 값이 $-\beta$인 $a \in A(x)$ 전체는 $A(x) \cap A(y)$이다. $\langle y - x, a \rangle$의 $A(y)$에서의 최댓값은 $\beta$ 이하이고, 그 값이 $\beta$인 $a \in A(y)$ 전체도 $A(x) \cap A(y)$이다.

$p \in \operatorname{conv} A(x) \cap \operatorname{conv} A(y)$이면 앞의 두 부등식에서 $\langle p, y - x \rangle \ge \beta$이고 $\langle p, y - x \rangle \le \beta$이므로 등호가 성립한다. $p$를 $A(x)$ 위의 볼록 계수 $\lambda$로 쓰면 $\sum_{a \in A(x)} \lambda(a)(\langle a, y - x \rangle - \beta) = 0$이고 각 항이 $0$ 이상이므로, $\lambda(a) > 0$인 $a$는 모두 $A(x) \cap A(y)$에 든다. 곧 $p \in \operatorname{conv}(A(x) \cap A(y))$이다. 거꾸로의 포함은 볼록 껍질의 (2)의 (v)이다.

$A(x) \cap A(y) \ne \emptyset$이면 위의 두 최댓값은 $-\beta$와 $\beta$이고, (나)에 의해 이 교집합은 $\operatorname{Fc}_{\operatorname{conv} A(x)}(x - y)$이면서 $\operatorname{Fc}_{\operatorname{conv} A(y)}(y - x)$이다. 마지막 문장은 (3)에서 나온다. (3)의 증명은 (2)를 쓰지 않는다.

**(3)의 증명.** 다항식의 (3)의 $\varepsilon$을 잡고 $\lVert w \rVert < \varepsilon$이라 하자. $A(x + w)$는 $a \in A(x)$ 가운데 $\langle a, w \rangle$가 가장 작은 것, 곧 $\langle -w, a \rangle$가 가장 큰 것 전체이다. (나)를 $B = A(x)$와 $u = -w$에 쓰면 구하는 등식이다. $G$가 $\operatorname{conv} A(x)$의 공집합이 아닌 면이면 $G = \operatorname{Fc}_{\operatorname{conv} A(x)}(u)$인 $u \in \mathbb{R}^n$이 있다. 실수 $s > 0$에 대하여 $\operatorname{Fc}_{\operatorname{conv} A(x)}(su) = \operatorname{Fc}_{\operatorname{conv} A(x)}(u)$이므로, $\lVert su \rVert < \varepsilon$인 $s > 0$을 잡고 $w = -su$로 두면 $G = \operatorname{conv} A(x + w) \in \mathcal{S}$이다.

**(4)의 증명.** $A(x) \subseteq A(y)$이면 $\operatorname{conv} A(x) \subseteq \operatorname{conv} A(y)$이다. 거꾸로 $\operatorname{conv} A(x) \subseteq \operatorname{conv} A(y)$라 하고 $a \in A(x)$라 하자. (가)에 의해 $\langle a, y - x \rangle \ge \beta$이다. 또 $a \in \operatorname{conv} A(y)$이고 $A(y)$의 원소에서 $\langle \cdot, y - x \rangle$가 $\beta$ 이하이므로 (나)에 의해 $\langle a, y - x \rangle \le \beta$이다. 따라서 등호가 성립하고 (가)에 의해 $a \in A(y)$이다. $A(x) \subseteq A(y)$인 것은 정확히 $y \in \sigma(x)$일 때이고, 칸의 (1)의 (ii)에 의해 이것은 $\sigma(y) \subseteq \sigma(x)$와 같다. 그러므로 $\sigma(x) = \sigma(y)$, $A(x) = A(y)$, $\operatorname{conv} A(x) = \operatorname{conv} A(y)$는 서로 같은 말이고, 적은 대응은 잘 정해진 전단사이다. 차원의 등식은 칸의 (4)의 (ii)이다.

**(5)의 증명.** $U = Q_1 \cup \cdots \cup Q_N$($N = 0$이면 $U = \emptyset$)이라 하고, $Z$를 차원이 $n$보다 작은 $\mathcal{S}$의 원소들의 합집합이라 하자. (1)에 의해 $P = U \cup Z$이다. 차원이 $n$보다 작은 다포체는 부피가 $0$인 집합이고([[counting-and-volume|격자점의 개수와 부피]]의 (2)의 (i)과 조르당 가측 집합의 (3)), 그런 집합 유한 개의 합집합도 부피가 $0$이므로([[set-of-content-zero|부피가 0 인 집합]]의 (2)의 (ii)) $Z$의 부분집합인 열린집합은 $\emptyset$뿐이다(부피가 0 인 집합의 (5)). 다포체는 닫힌집합이므로 $U$는 [[closed-set|닫힌집합]]이다. $\operatorname{Int} P - U$는 [[interior-and-closure|열린집합]]이고 $Z$에 포함되므로 $\emptyset$이다. 곧 $\operatorname{Int} P \subseteq U$이다.

$\dim P = n$이므로 $\operatorname{Int} P = \operatorname{relint} P \ne \emptyset$이다([[relative-interior-of-a-polytope|상대 내부]]의 (2)와 (3)). $q \in \operatorname{Int} P$를 잡고 $p \in P$라 하자. 상대 내부의 (5)의 (i)에 의해 $0 < \varepsilon \le 1$이면 $(1 - \varepsilon)p + \varepsilon q \in \operatorname{Int} P \subseteq U$이다. $\varepsilon$을 줄이면 이 점은 $p$에 얼마든지 가까워지고 $U$는 닫혀 있으므로 $p \in U$이다. 따라서 $P = U$이고, $P \ne \emptyset$이므로 $N \ge 1$이다.

$i \ne j$이고 $Q_i = \operatorname{conv} A(x)$, $Q_j = \operatorname{conv} A(y)$라 하자. $A(x) \ne A(y)$이므로 $x \ne y$이다. (2)에 의해 $Q_i \cap Q_j = \operatorname{conv}(A(x) \cap A(y))$이고, (2)의 증명에서 보았듯이 이것은 [[half-space|초평면]] $\{p : \langle y - x, p \rangle = \beta\}$에 포함된다. 공집합이 아니면 방향공간의 (3)에 의해 차원이 $n$보다 작고 부피가 $0$이다. 공집합의 부피도 $0$이다. 마지막 등식은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)이다.
:::

## 예시와 반례

:::example[단위 정사각형을 나누는 두 방법]
$A = \{(0, 0), (1, 0), (0, 1), (1, 1)\}$이고 앞의 세 계수가 $0$, $c_{(1,1)} = 1$이라 합시다. $F(x) = \min\{0,\ x_1,\ x_2,\ 1 + x_1 + x_2\}$입니다. $x = (0, 0)$에서는 앞의 세 지수가, $x = (-1, -1)$에서는 뒤의 세 지수가 최솟값 $0$과 $-1$을 줍니다. 두 삼각형의 넓이의 합이 $\frac{1}{2} + \frac{1}{2} = 1$이므로 (5)에 의해 2차원 조각은 이 둘뿐입니다. $c_{(1,1)} = -1$로 바꾸면 다른 대각선으로 나뉩니다.
:::

:::example[나뉘지 않는 경우]
같은 $A$에서 계수가 모두 $0$이면 $A(0, 0) = A$입니다. 조각은 정사각형 전체와 그 네 변, 네 꼭짓점입니다. 2차원 조각이 단체가 아닙니다. 네 말뚝의 끝이 한 평면에 있기 때문입니다.
:::

:::counterexample[선분과 그 안쪽 점을 함께 조각으로 둔 모임]
한 변수에서 $A = \{0, 1, 2\}$라 합시다. $[0, 1]$과 $[1, 2]$로 나누는 분할은 $2c_1 < c_0 + c_2$이면 나옵니다. 그런데 $[0, 2]$ 하나와 함께 $\{1\}$을 조각으로 갖는 모임은 어떤 계수로도 나오지 않습니다. $\{1\}$과 $[0, 2]$의 교집합은 $\{1\}$인데 이것은 $[0, 2]$의 면이 아니므로 (2)에 어긋납니다.
:::

## 확인 질문

:::check[모든 계수에 $\langle a, u \rangle$를 더하면($u \in \mathbb{R}^n$는 하나로 고정) 쌍대 분할은 어떻게 됩니까?]
그대로입니다. 새 다항식의 값은 $F(x + u)$이고, $x$에서 최솟값을 주는 지수는 $A(x + u)$입니다. $x$가 $\mathbb{R}^n$ 전체를 움직이면 $x + u$도 그러므로 $\mathcal{S}$는 같습니다.
:::

:::check[$A$의 원소 가운데 $P$의 꼭짓점인 $a$는 언제나 어떤 $x$에서 $A(x) = \{a\}$입니까?]
그렇습니다. (1)에 의해 $a \in \operatorname{conv} A(x)$인 $x$가 있습니다. $a$는 $P$의 극점이므로 $\operatorname{conv} A(x)$의 극점이고, 극점은 면이므로 (3)에 의해 $\{a\} = \operatorname{conv} A(x')$인 $x'$이 있습니다. 그러면 $A(x') = \{a\}$입니다. 꼭짓점이 아닌 지수는 그렇지 않을 수 있습니다.
:::
