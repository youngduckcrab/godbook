---
title: 유한 CW 복합체의 오일러 지표
title_en: The Euler Characteristic of a Finite CW Complex
aliases: [세포를 센 교대합, 피복 공간의 오일러 지표, Euler characteristic of a CW complex, Euler characteristic of a covering]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57M10"]
level: grad
summary: 세포의 개수의 교대합이 어느 체 계수에서나 호몰로지 차원의 교대합과 같다는 것을 보인다. 따라서 이 수는 세포 구조에 달려 있지 않은 호모토피 불변량이다. 곱, 합집합, 유한 피복에서 어떻게 변하는지 셈하고 짝수 차원 구면이 덮을 수 있는 공간을 제한한다.
requires: [field, module, finite-cw-complex, homology-of-skeleta, cellular-homology, singular-homology, homotopy-invariance-of-singular-homology, homotopy-equivalence, euler-characteristic-of-a-complex, abstract-simplicial-complex, geometric-realization, dimension-over-a-field, rank-nullity-over-a-field, covering-map, lifting-criterion, path-lifting, uniqueness-of-lifts, simply-connected-space, locally-path-connected-space, convex-set, hausdorff-space, orbit-space-examples, homology-of-projective-spaces, polygon-quotients-and-their-homology, unit-sphere-in-rn, even-and-odd]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "18 Euler characteristic, and homology approximation, pp. 47–48 (Theorem 18.1, Lemma 18.2, Theorem 18.3, p. 47)"
    checked: original
    note: "(1)은 Theorem 18.1 과 Theorem 18.3 에 해당한다. 출처는 정수 호몰로지의 자유 계수로 진술하고, 이 항목은 체 계수의 차원으로 진술한다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, Application: Euler characteristic via Betti numbers 절, tex/homology/cellular.tex:362–429"
    checked: original
    note: "정의와 (1)의 정수 계수판, 구면·원환면·복소사영공간·클라인 병의 예가 있고, 앞의 셋은 예시 '몇 가지 공간의 오일러 지표'와 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 CW 복합체, 세포, 부분 복합체, 곱의 세포 구조는 [[finite-cw-complex|유한 CW 복합체]]의 것이고, $H_p(X; F)$는 [[singular-homology|특이 호몰로지]]의 것이다. $F$가 [[field|체]]이면 $F$-가군은 $F$ 위의 벡터공간이고 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다.

**오일러 지표.** $X$가 유한 CW 복합체이고 $k$-세포의 개수를 $c_k$라 하자. 세포가 유한 개이므로 $0$이 아닌 $c_k$는 유한 개이다. 정수
$$
\chi(X) = \sum_{k \ge 0} (-1)^k c_k
$$
를 $X$의 **오일러 지표**(Euler characteristic)라 한다. $\chi(\emptyset) = 0$이다.

다음이 성립한다. $X$, $Y$는 유한 CW 복합체이다.

1. (호몰로지와의 관계) $F$가 체이면 모든 $H_p(X; F)$는 유한차원이고, $X$의 모든 세포의 차원보다 큰 $p$에서 영공간이며,
   $$
   \begin{aligned}
   &\chi(X) \\
   &= \sum_{p \ge 0} (-1)^p \dim_F H_p(X; F)
   \end{aligned}
   $$
   이다. 따라서 오른쪽은 $F$에 달려 있지 않고, $\chi(X)$는 공간 $X$에 준 세포 구조에 달려 있지 않다. $X$와 $Y$가 [[homotopy-equivalence|호모토피 동치]]이면 $\chi(X) = \chi(Y)$이다.
2. (단체 복합체) $K$가 단체 복합체이면 $\chi(X_K)$는 [[euler-characteristic-of-a-complex|오일러 지표]] 항목의 $K$의 오일러 지표와 같다.
3. (곱과 합집합) $\chi(X \times Y) = \chi(X)\chi(Y)$이다. $A$, $B$가 $X$의 부분 복합체이면
   $$
   \begin{aligned}
   &\chi(A \cup B) + \chi(A \cap B) \\
   &= \chi(A) + \chi(B)
   \end{aligned}
   $$
   이다.
4. (유한 피복) $d \ge 1$이 정수이고 $E$가 위상공간이며 $p : E \to X$가 모든 섬유의 원소가 $d$개인 [[covering-map|피복 사상]]이라 하자. 그러면 $E$는 하우스도르프 공간이고, $X$의 $k$-세포 하나마다 $k$-세포가 $d$개인 세포 구조를 갖는다. 따라서
   $$
   \chi(E) = d\,\chi(X)
   $$
   이다.
5. (짝수 차원 구면이 덮는 공간) $n \ge 1$이고 $d \ge 1$이며 $X$가 유한 CW 복합체라 하자. 모든 섬유의 원소가 $d$개인 피복 사상 $\mathbb{S}^{2n} \to X$가 있으면 $d$는 $1$이거나 $2$이다. 모든 섬유의 원소가 $d$개인 피복 사상 $\mathbb{R}\mathrm{P}^{2n} \to X$가 있으면 $d = 1$이다.
:::

:::english
Let $X$, $Y$ be finite CW complexes.

**Euler characteristic.** Let $c_k$ be the number of $k$-cells of $X$; only finitely many $c_k$ are nonzero. The integer $\chi(X) = \sum_{k \ge 0} (-1)^k c_k$ is the **Euler characteristic** of $X$, and $\chi(\emptyset) = 0$.

The following hold.

1. (Relation to homology) If $F$ is a field, every $H_p(X; F)$ is finite-dimensional, it is zero for $p$ larger than the dimension of every cell of $X$, and $\chi(X) = \sum_{p \ge 0} (-1)^p \dim_F H_p(X; F)$. So the right-hand side does not depend on $F$, and $\chi(X)$ does not depend on the cell structure given to the space $X$. If $X$ and $Y$ are homotopy equivalent, then $\chi(X) = \chi(Y)$.
2. (Simplicial complexes) If $K$ is a simplicial complex, $\chi(X_K)$ is the Euler characteristic of $K$.
3. (Products and unions) $\chi(X \times Y) = \chi(X)\chi(Y)$. If $A$, $B$ are subcomplexes of $X$, then $\chi(A \cup B) + \chi(A \cap B) = \chi(A) + \chi(B)$.
4. (Finite coverings) Let $d \ge 1$ be an integer, $E$ a topological space, and $p : E \to X$ a covering map all of whose fibres have $d$ elements. Then $E$ is a Hausdorff space and has a cell structure with $d$ cells of dimension $k$ for each $k$-cell of $X$. Hence $\chi(E) = d\,\chi(X)$.
5. (Spaces covered by even-dimensional spheres) Let $n \ge 1$, $d \ge 1$ and let $X$ be a finite CW complex. If there is a covering map $\mathbb{S}^{2n} \to X$ all of whose fibres have $d$ elements, then $d$ is $1$ or $2$. If there is a covering map $\mathbb{R}\mathrm{P}^{2n} \to X$ all of whose fibres have $d$ elements, then $d = 1$.
:::

## 직관

선분이나 원판을 잘게 나누면 세포의 개수는 마음대로 늘어납니다. 그런데 짝수 차원의 개수에서 홀수 차원의 개수를 뺀 것은 변하지 않습니다. 선분 가운데에 점을 하나 찍으면 점이 하나, 선분이 하나 늘어 서로 지워지는 것이 가장 간단한 예입니다.

까닭은 경계 사상에 있습니다. $k$-세포들이 만드는 공간은 경계가 $0$인 부분과 경계로 나가는 부분으로 나뉩니다. 경계로 나간 부분은 한 차원 아래에서 경계인 부분과 차원이 같고, 부호가 반대라 지워집니다. 남는 것은 호몰로지의 차원뿐입니다.

(4)는 세는 일로 보면 당연합니다. 세포는 한 점으로 오그라들 수 있는 공에서 오므로 피복 공간에서 온전한 사본 $d$개로 들립니다. 그래서 세포의 개수가 차원마다 $d$배가 됩니다. 오일러 지표가 $0$이 아닌 공간은 이 등식 때문에 유한 피복의 장수가 크게 제한됩니다. 반대로 원이나 원환면처럼 오일러 지표가 $0$이면 이 등식은 아무것도 제한하지 않습니다.

[[orbit-space-examples|작용으로 얻는 피복의 예]]의 $\mathbb{S}^{2n} \to \mathbb{R}\mathrm{P}^{2n}$은 (5)의 $d = 2$인 경우입니다. 홀수 차원 구면은 [[homology-of-lens-spaces|렌즈공간]]을 얼마든지 많은 장수로 덮습니다.

## 증명

:::idea
(1)은 세포 사슬 복합체에 차원 정리를 차수마다 쓰고 교대로 더한 것이다. (4)는 특성 사상을 들어올린 것이 세포 구조가 됨을 확인한다.
:::

:::hint
$z_k = \dim \operatorname{Ker} d_k$, $b_k = \dim \operatorname{Ran} d_{k+1}$로 두고 $c_k$와 $\dim H_k$를 이것들로 쓰십시오.
:::

:::hint
$\mathbb{B}^k$는 단일연결이고 국소 경로연결이므로 특성 사상마다 들어올림이 정확히 $d$개 있습니다.
:::

:::proof
**(1).** $d_k$를 $C^{\mathrm{cell}}(X; F)$의 경계 사상이라 하자. $\dim_F C^{\mathrm{cell}}_k(X; F) = c_k$이다(세포 호몰로지의 (1)). $z_k = \dim_F \operatorname{Ker} d_k$, $b_k = \dim_F \operatorname{Ran} d_{k+1}$로 두면 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)에 의해 $c_k = z_k + b_{k-1}$이다. 표준 사상 $\operatorname{Ker} d_k \to \operatorname{Ker} d_k/\operatorname{Ran} d_{k+1}$에도 쓰면, [[cellular-homology|세포 호몰로지]]의 (2)에 의해 $\dim_F H_k(X; F) = z_k - b_k$이다. $C^{\mathrm{cell}}_{-1}$은 영공간이므로 $b_{-1} = 0$이고, 세포의 차원이 모두 $M$ 이하이면 $b_M = 0$이며 $k > M$에서 $H_k(X; F)$는 영공간이다. 따라서
$$
\begin{aligned}
\chi(X) &= \sum_{k=0}^{M} (-1)^k(z_k + b_{k-1}) \\
&= \sum_{k=0}^{M} (-1)^k(z_k - b_k) \\
&= \sum_{k=0}^{M} (-1)^k \dim_F H_k(X; F)
\end{aligned}
$$
이다. 둘째 등호에서 $\sum_{k=0}^{M} (-1)^k b_{k-1} = -\sum_{k=0}^{M-1} (-1)^k b_k$를 썼다. $X = \emptyset$이면 모두 $0$이다. 호몰로지는 공간 $X$만으로 정해지므로 세포 구조에 달려 있지 않고, 호모토피 동치인 공간에서 동형이다([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]).

**(2).** 유한 CW 복합체의 (8)에 의해 $X_K$의 $k$-세포는 원소가 $k + 1$개인 $K$의 단체마다 하나이다.

**(3).** $X \times Y$의 $k$-세포는 $i + j = k$인 $i$-세포와 $j$-세포의 쌍이므로(유한 CW 복합체의 (6))
$$
\begin{aligned}
\chi(X \times Y) &= \sum_{i, j} (-1)^{i+j} c_i(X)c_j(Y) \\
&= \chi(X)\chi(Y)
\end{aligned}
$$
이다. 둘째 등식은 차원마다 세포의 개수를 비교하면 된다. $A \cup B$의 세포는 $A$와 $B$ 가운데 한 곳에만 들면 양쪽에서 한 번씩, 둘 다에 들면 양쪽에서 두 번씩 세어진다.

**(4).** *하우스도르프.* $y \ne y'$인 $E$의 점을 잡자. $p(y) \ne p(y')$이면 $X$에서 둘을 가르는 열린집합의 역상이 $y$와 $y'$을 가른다. $p(y) = p(y')$이면 이 점을 품고 고르게 덮인 열린집합 위의 판의 족에서 $y$와 $y'$은 서로 다른 판에 들고([[covering-map|피복 사상]]의 (1)의 (ii)), 두 판은 서로소인 열린집합이다.

*들어올림.* $\Phi_1, \dots, \Phi_N$을 $X$의 특성 사상, $n_j$를 $\mathsf{e}_j$의 차원이라 하자. $\mathbb{B}^{n_j}$는 [[convex-set|볼록]]하므로 [[simply-connected-space|단일연결]]이다. 또 그 점을 중심으로 하는 열린 공과 $\mathbb{B}^{n_j}$의 교집합은 볼록하므로 $\mathbb{B}^{n_j}$는 [[locally-path-connected-space|국소 경로연결]]이다. 따라서 $p(y) = \Phi_j(0)$인 $y \in E$마다 $p \circ \Phi_{j,y} = \Phi_j$이고 $\Phi_{j,y}(0) = y$인 연속함수 $\Phi_{j,y} : \mathbb{B}^{n_j} \to E$가 정확히 하나 있다([[lifting-criterion|들어올림 판정법]]의 (4)). $j$마다 이런 $y$는 $d$개이다.

*세포 구조.* $\Phi_{j,y}$들이 세포 구조임을 보인다. (가) $\Phi_{j,y}(x) = \Phi_{j,y}(x')$이면 $\Phi_j(x) = \Phi_j(x')$이므로 $\mathring{\mathbb{B}}^{n_j}$에서 단사이다. (나) $v \in E$라 하자. $p(v) = \Phi_j(x)$이고 $x \in \mathring{\mathbb{B}}^{n_j}$인 $j$와 $x$가 정확히 하나씩 있다. $v$가 $\Phi_{i,y}(\mathring{\mathbb{B}}^{n_i})$에 들면 $p$를 씌워 $i = j$이고 $v = \Phi_{j,y}(x)$이다. 그런 $y$가 정확히 하나임을 보이면 된다. $(1 - t)x$에서의 $\Phi_j$의 값으로 된 경로는 $v$에서 시작하는 들어올림 $\beta$를 정확히 하나 갖는다([[path-lifting|경로 들어올림]]). $v = \Phi_{j,y}(x)$이면 $t$를 $\Phi_{j,y}((1 - t)x)$로 보내는 것이 그 들어올림이므로 $y = \beta(1)$이다. 거꾸로 $y = \beta(1)$로 두면 $\beta$와 $t$를 $\Phi_{j,y}((1 - t)x)$로 보내는 것은 같은 경로의 들어올림이고 $t = 1$에서 같으므로 일치하며([[uniqueness-of-lifts|들어올림의 유일성]]의 (2)), $t = 0$에서 $v = \Phi_{j,y}(x)$이다. (다) $x \in \mathbb{S}^{n_j-1}$이면 $p(\Phi_{j,y}(x)) = \Phi_j(x)$는 차원이 $n_j$보다 작은 어떤 $\mathsf{e}_i$에 든다. (나)에서 본 것처럼 $\Phi_{j,y}(x)$가 드는 세포는 $\Phi_{i,y'}$의 꼴의 특성 사상에서 오고 차원이 $n_i$이다.

따라서 $E$의 $k$-세포는 $dc_k$개이고 $\chi(E) = d\chi(X)$이다.

**(5).** $\mathbb{S}^{2n}$은 $0$-세포 하나와 $2n$-세포 하나로 된 구조가 있으므로 $\chi(\mathbb{S}^{2n}) = 2$이다. (4)와 (1)에 의해 $2 = d\chi(X)$이므로 $d$는 $2$의 양의 약수이다. $\mathbb{R}\mathrm{P}^{2n}$에는 $0$부터 $2n$까지 차원마다 세포가 하나인 구조가 있으므로([[homology-of-projective-spaces|실사영공간과 복소사영공간의 호몰로지]]의 (2)) $\chi(\mathbb{R}\mathrm{P}^{2n}) = 1$이고 $1 = d\chi(X)$이다.
:::

## 예시와 반례

:::example[몇 가지 공간의 오일러 지표]
$\chi(\mathbb{S}^n) = 1 + (-1)^n$이므로 $n$이 짝수이면 $2$, 홀수이면 $0$입니다. $\chi(\mathbb{C}\mathrm{P}^n) = n + 1$이고, $\chi(\mathbb{R}\mathrm{P}^n)$은 $n$이 짝수이면 $1$, 홀수이면 $0$입니다. 꼭짓점이 하나이고 글자가 $k$개인 낱말로 변을 붙인 다각형([[polygon-quotients-and-their-homology|변을 붙인 다각형과 정해 준 호몰로지]])의 오일러 지표는 $1 - k + 1 = 2 - k$입니다. 원환면은 (3)에 의해 $\chi(\mathbb{S}^1)^2 = 0$입니다.
:::

:::example[다각형으로 만든 공간 사이의 피복]
$g, h \ge 1$이고 $P_g$가 $a_1b_1a_1^{-1}b_1^{-1} \cdots a_gb_ga_g^{-1}b_g^{-1}$로 변을 붙인 공간이라 하면 $\chi(P_g) = 2 - 2g$입니다. 모든 섬유의 원소가 $d$개인 피복 사상 $P_h \to P_g$가 있으면 (4)에 의해 $h - 1 = d(g - 1)$입니다. $g = 2$, $h = 2$이면 $d = 1$일 수밖에 없습니다. 이 등식을 만족하는 $d$에서 피복이 실제로 있는지는 이 정리가 말해 주지 않습니다.
:::

:::counterexample[오일러 지표가 같아도 다른 공간]
$\mathbb{S}^1$과 $\mathbb{S}^1 \times \mathbb{S}^1$의 오일러 지표는 둘 다 $0$이지만 $H_2(\mathbb{S}^1; \mathbb{Q})$는 영공간이고 $H_2(\mathbb{S}^1 \times \mathbb{S}^1; \mathbb{Q})$는 $1$차원이므로 호모토피 동치가 아닙니다. 오일러 지표는 차원들의 교대합 하나만 남긴 것이라 호몰로지보다 적은 것을 압니다.
:::

:::counterexample[피복이 아닌 전사]
$\mathbb{C}\mathrm{P}^1$에서 $[z, w]$를, $(z^2, w^2)$을 그 길이로 나눈 점의 류로 보내는 함수는 연속인 전사이고, 두 점 $[1, 0]$과 $[0, 1]$을 뺀 모든 점에서 섬유의 원소가 둘입니다. 그 두 점 위에서는 하나이고, 이것은 피복 사상이 아닙니다. $\chi(\mathbb{C}\mathrm{P}^1) = 2 \ne 2 \cdot 2$이므로 (4)의 등식도 성립하지 않습니다.
:::

## 확인 질문

:::check[정다면체의 면 세기]
$\mathbb{S}^2$에 꼭짓점 $v$개, 변 $e$개, 면 $f$개로 된 세포 구조가 있으면 $v - e + f$는 얼마입니까?

---

$2$입니다. (1)에 의해 오일러 지표는 세포 구조에 달려 있지 않고, 세포가 둘인 구조에서 $2$입니다. 정육면체에서는 $8 - 12 + 6 = 2$입니다.
:::

:::check[홀수 차원이면]
$n$이 홀수일 때 (4)로 $\mathbb{S}^n$이 유한 CW 복합체를 덮는 피복의 장수를 제한할 수 있습니까?

---

없습니다. $\chi(\mathbb{S}^n) = 0$이므로 $0 = d\chi(X)$에서 $\chi(X) = 0$만 나옵니다. 실제로 $z$를 $z^d$으로 보내는 $\mathbb{S}^1 \to \mathbb{S}^1$은 모든 $d \ge 1$에서 섬유의 원소가 $d$개인 피복 사상입니다.
:::
