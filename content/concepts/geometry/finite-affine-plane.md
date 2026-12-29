---
title: 유한 아핀평면
title_en: Finite Affine Planes
aliases: [아핀평면, 유한한 아핀평면, 평행류, finite affine plane, affine plane of order n, parallel class]
kind: definition
field: geometry
msc: ["51E15", "05B05"]
level: undergrad
summary: 점이 n²개이고 직선마다 점이 n개이며 서로 다른 두 점을 지나는 직선이 정확히 하나인 구조를 위수 n인 유한 아핀평면이라 한다. 평행선의 성질이 저절로 성립하고, 직선은 n+1개의 평행류로 나뉜다.
proof: full
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, injective-surjective-bijective, image-of-finite-set, well-ordering-principle, integer-cancellation, equivalence-relation, equivalence-class, equivalence-classes-form-a-partition, counting-by-fibres, double-counting, field, finite-projective-plane, block-design]
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절, Proposition 17.8 앞의 문단, p.181; 18.3절 Symmetric Designs and Projective Planes, p.196"
    checked: original
    note: "p.181 은 아핀평면을 세 공리로 정한다. 두 점을 지나는 직선은 하나이고, 직선 밖의 점을 지나 그 직선과 만나지 않는 직선은 하나이고, 어느 셋도 한 직선에 있지 않은 네 점이 있다는 것이다. 그리고 유한하면 직선마다 점의 개수 k 가 같고 평행한 직선 k 개씩 k + 1 개의 묶음으로 나뉘며 점이 k² 개라는 것을 증명 없이 적는다. 이 항목은 개수를 정의로 삼고 둘째와 셋째 공리를 (3)과 (6)으로 증명한다. p.196 은 위수 k 인 아핀평면을 설계 S(2, k, k²) 로 볼 수 있다고 적는다. (1)이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, Example 1.2, p.7–8; Example 1.4, p.8"
    checked: original
    note: "Example 1.2 는 점이 아홉 개이고 블록이 열두 개인 위수 3 인 아핀평면이고, Example 1.4 는 𝔽_q 위의 2차원 벡터공간의 점과 직선이 위수 q 인 아핀평면이라는 것이다. (5)이다. '점이 아홉 개인 평면'은 (5)의 식에서 얻은 것이고, Example 1.2 의 평면과 매개변수가 같다. Example 1.2 는 2-(9, 3, 1) 설계가 동형을 빼면 하나라고 적는다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Definition A.0.1 p.A-1, 평행류의 문단과 Example A.0.1 p.A-2, 그물과의 관계 p.A-5"
    checked: original
    note: "두 점을 지나는 직선이 하나이고, 직선 밖의 점을 지나 그 직선과 만나지 않는 직선이 하나이며, 한 직선에 있지 않은 세 점이 있다는 공리로 아핀평면을 정한다. 위수 n 이면 직선이 n + 1 개의 평행류로 나뉜다고 적고((4)), Example A.0.1 은 유한체 위의 ax + by = c 꼴의 직선으로 위수 q 인 평면을 얻는다((5)). 위수 2 인 평면의 여섯 직선도 적혀 있고 예시 '점이 네 개인 평면'과 이름만 다르다. 서로 다른 평행류의 두 직선이 한 점에서 만난다는 것은 p.A-5 에 있다((2))."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합, 부분집합, 교집합과 차집합은 [[set|집합]], [[subset|부분집합]], [[set-operations|집합 연산]]의 것이고, 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**유한 아핀평면.** $n$이 $2$ 이상인 자연수라 하자. 유한집합 $X$와, $X$의 부분집합을 원소로 하는 집합 $\mathcal{L}$의 쌍 $(X, \mathcal{L})$이 다음 세 조건을 만족할 때 **위수 $n$인 유한 아핀평면**(finite affine plane of order $n$)이라 한다.

- (가) $|X| = n^2$이다.
- (나) 모든 $L \in \mathcal{L}$에서 $|L| = n$이다.
- (다) 서로 다른 $x, y \in X$마다, $x \in L$이고 $y \in L$인 $L \in \mathcal{L}$이 정확히 하나 있다.

$X$의 원소를 **점**, $\mathcal{L}$의 원소를 **직선**이라 하고, $x \in L$일 때 $L$이 $x$를 지난다고 한다.

**평행.** $L, M \in \mathcal{L}$이 $L = M$이거나 $L \cap M = \emptyset$일 때 $L$과 $M$이 **평행하다**(parallel)고 하고 $L \parallel M$으로 쓴다.

$(X, \mathcal{L})$이 위수 $n$인 유한 아핀평면이라 하자. 다음이 성립한다.

1. (설계) $n \ge 2$가 정수이고 $X$가 유한집합이며 $\mathcal{L}$이 $X$의 부분집합을 원소로 하는 집합일 때, $(X, \mathcal{L})$이 위수 $n$인 유한 아핀평면인 것은 정확히 $(X, \mathcal{L})$이 [[block-design|블록 설계]]의 뜻에서 $2$-$(n^2, n, 1)$ 설계일 때이다. 한 점을 지나는 직선은 $n + 1$개이고, 직선은 모두 $n^2 + n$개이다.
2. (두 직선) 서로 다른 두 직선은 만나지 않거나 정확히 한 점에서 만난다. 따라서 두 직선이 평행하지 않은 것은 정확히 두 직선의 교집합이 원소를 정확히 하나 가질 때이다.
3. (평행선) $L \in \mathcal{L}$이고 $x \in X$이면, $x$를 지나고 $L$과 평행한 직선이 정확히 하나 있다.
4. (평행류) $\parallel$은 $\mathcal{L}$ 위의 [[equivalence-relation|동치관계]]이다. 그 [[equivalence-class|동치류]]를 **평행류**(parallel class)라 한다. 평행류는 $n + 1$개이고, 평행류마다 직선이 $n$개 있으며, 평행류 하나를 고르면 $X$의 모든 점은 그 평행류의 직선 정확히 하나 위에 있다.
5. (유한체 위의 평면) $F$가 원소가 $q$개인 유한한 [[field|체]]라 하자. $c \in F$마다 $\{(c, y) : y \in F\}$를, $m, b \in F$마다 $\{(x, mx + b) : x \in F\}$를 직선으로 하면, $F^2$은 이 직선들과 함께 위수 $q$인 유한 아핀평면이다. 이 직선들은 모두 서로 다르다. 평행류는 앞의 꼴의 직선 전체와, $m \in F$마다 그 $m$을 **기울기**로 하는 뒤의 꼴의 직선 전체이다.
6. (네 점) 서로 다른 네 점으로서, 그 가운데 서로 다른 어느 세 점도 한 직선에 함께 속하지 않는 것이 있다.
:::

:::english
Let $n \ge 2$ be a natural number. A pair $(X, \mathcal{L})$ of a finite set $X$ and a set $\mathcal{L}$ of subsets of $X$ is a **finite affine plane of order $n$** if

- (A) $|X| = n^2$;
- (B) $|L| = n$ for every $L \in \mathcal{L}$;
- (C) for all distinct $x, y \in X$ there is exactly one $L \in \mathcal{L}$ with $x \in L$ and $y \in L$.

Elements of $X$ are called **points** and elements of $\mathcal{L}$ are called **lines**. Two lines $L, M \in \mathcal{L}$ are **parallel**, written $L \parallel M$, if $L = M$ or $L \cap M = \emptyset$.

Let $(X, \mathcal{L})$ be a finite affine plane of order $n$. The following hold.

1. (Designs) For an integer $n \ge 2$, a finite set $X$ and a set $\mathcal{L}$ of subsets of $X$, the pair $(X, \mathcal{L})$ is a finite affine plane of order $n$ if and only if it is a $2$-$(n^2, n, 1)$ design. There are $n + 1$ lines through each point and $n^2 + n$ lines in all.
2. (Two lines) Two distinct lines are disjoint or meet in exactly one point. Hence two lines are not parallel if and only if their intersection has exactly one element.
3. (Parallels) If $L \in \mathcal{L}$ and $x \in X$, there is exactly one line through $x$ parallel to $L$.
4. (Parallel classes) The relation $\parallel$ is an equivalence relation on $\mathcal{L}$. Its equivalence classes are called **parallel classes**. There are $n + 1$ parallel classes, each contains $n$ lines, and for each parallel class every point of $X$ lies on exactly one line of that class.
5. (Planes over finite fields) Let $F$ be a finite field with $q$ elements. With the lines $\{(c, y) : y \in F\}$ for $c \in F$ and $\{(x, mx + b) : x \in F\}$ for $m, b \in F$, the set $F^2$ is a finite affine plane of order $q$. These lines are pairwise distinct. The parallel classes are the set of all lines of the first form and, for each $m \in F$, the set of all lines of the second form with **slope** $m$.
6. (Four points) There are four distinct points such that no three distinct ones among them belong to a common line.
:::

## 직관

중학교에서 배운 평면에서는 두 점을 지나는 직선이 하나이고, 직선 밖의 점을 지나는 평행선도 하나입니다. 유한 아핀평면은 점이 유한 개뿐인 세계에서 같은 규칙을 지키는 구조입니다. 정의에는 평행선에 관한 말이 없습니다. 점의 개수를 $n^2$으로 맞춘 것이 그 일을 대신합니다.

한 점 $x$에서 둘러보면 나머지 $n^2 - 1$개의 점이 $x$를 지나는 직선에 $n - 1$개씩 나뉘어 있으므로 직선은 $n + 1$개입니다. 이제 $x$를 지나지 않는 직선 $L$을 봅시다. $L$에는 점이 $n$개뿐이고, $x$를 지나는 직선 하나는 $L$의 점을 많아야 하나 만납니다. $x$를 지나는 직선 $n + 1$개 가운데 $n$개가 $L$과 만나고 꼭 하나가 남습니다. 남은 하나가 평행선입니다.

[[finite-projective-plane|유한 사영평면]]과는 여기에서 갈립니다. 사영평면의 직선은 점이 하나 더 많은 $n + 1$개여서 남는 직선이 없고, 어느 두 직선이나 만납니다.

평행한 직선끼리 모으면 평면이 줄무늬처럼 나뉩니다. 한 평행류의 직선 $n$개는 점 $n^2$개를 $n$개씩 겹치지 않게 덮습니다. 이런 줄무늬가 방향마다 하나씩, 모두 $n + 1$가지 있습니다.

## 증명

:::idea
(1)은 매개변수를 맞추어 보는 것이다. 평행선은 점 $x$를 지나는 직선 가운데 $L$과 만나는 것을 $L$의 점으로 세어 얻고, 추이성은 평행선이 하나뿐이라는 것에서 나온다.
:::

:::hint
$x \notin L$일 때 $L$의 점 $y$에 $x$와 $y$를 지나는 직선을 대응시키세요. 이 직선들은 서로 다릅니까?
:::

:::hint
$L \parallel M$이고 $M \parallel N$인데 $L$과 $N$이 한 점 $x$에서만 만난다면, $x$를 지나고 $M$과 평행한 직선은 몇 개입니까?
:::

:::proof
정수의 계산에는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다.

**(1)의 증명.** $n \ge 2$이면 $n^2 > n \ge 2$이므로 $v = n^2$, $k = n$, $\lambda = 1$은 블록 설계의 매개변수의 조건 $v > k \ge 2$, $\lambda \ge 1$을 만족한다. 블록 설계의 (7)에 의해 $(X, \mathcal{L})$이 $2$-$(n^2, n, 1)$ 설계라는 것은 (가), (나), (다)가 성립한다는 것과 같다. 한 점을 지나는 직선의 개수를 $r$, 직선의 개수를 $b$라 하면 블록 설계의 (1)과 (2)에 의해 $r(n - 1) = n^2 - 1$이고 $bn = n^2r$이다. $n^2 - 1 = (n + 1)(n - 1)$이고 $n - 1 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]에 의해 $r = n + 1$이고 $b = n(n + 1) = n^2 + n$이다.

**(2)의 증명.** 서로 다른 두 직선이 두 점을 함께 지나면 (다)에 어긋난다. 따라서 교집합의 원소는 많아야 하나이다. 두 직선이 평행하지 않으면 서로 다르고 교집합이 공집합이 아니므로 교집합은 원소를 정확히 하나 갖는다. 거꾸로 교집합의 원소가 정확히 하나이면, $|L| = n \ge 2$이므로 두 직선은 같지 않고 교집합도 공집합이 아니므로 평행하지 않다.

**(3)의 증명.** $x \in L$이면 $L$은 $x$를 지나고 $L$과 평행하다. $x$를 지나는 다른 직선은 $L$과 $x$에서 만나므로 평행하지 않다. $x \notin L$이라 하자. $y \in L$을 $x$와 $y$를 지나는 하나뿐인 직선으로 보내는 함수를 생각한다. $y, y' \in L$이 서로 다르고 같은 직선으로 가면 그 직선과 $L$은 모두 $y$와 $y'$을 지나므로 같고, $x \in L$이 되어 모순이다. 따라서 이 함수는 단사이고, 그 상은 $x$를 지나고 $L$과 만나는 직선 전체이다. [[image-of-finite-set|유한집합의 상]]의 2에 의해 그런 직선은 $n$개이다. $x$를 지나는 직선은 (1)에 의해 $n + 1$개이므로 $L$과 만나지 않는 것은 정확히 하나이다. $x$를 지나는 직선은 $L$과 다르므로, 이것이 $x$를 지나고 $L$과 평행한 하나뿐인 직선이다.

**(4)의 증명.** 반사성과 대칭성은 정의에서 바로 나온다. $L \parallel M$이고 $M \parallel N$이라 하자. $L \cap N = \emptyset$이면 $L \parallel N$이다. $x \in L \cap N$이면 $L$과 $N$은 모두 $x$를 지나고 $M$과 평행하므로 (3)에 의해 $L = N$이다. 따라서 $\parallel$은 동치관계이다.

$\mathcal{C}$가 평행류이고 $M \in \mathcal{C}$라 하자. $\mathcal{C}$의 원소는 $M$과 평행한 직선이므로, (3)에 의해 $X$의 모든 점은 $\mathcal{C}$의 직선 정확히 하나 위에 있다. 점을 그 직선으로 보내는 함수 $X \to \mathcal{C}$의 $L \in \mathcal{C}$ 위의 섬유는 $L$이고 원소가 $n$개이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $n^2 = |\mathcal{C}| \cdot n$이고 $|\mathcal{C}| = n$이다. [[equivalence-classes-form-a-partition|동치류는 집합을 분할한다]]에 의해 직선마다 그것이 속하는 평행류가 정확히 하나이다. 평행류가 $s$개라 하고 직선을 그 평행류로 보내는 함수에 같은 (3)을 쓰면 $n^2 + n = sn$이므로 $s = n + 1$이다.

**(5)의 증명.** $F$가 체이므로 $0 \ne 1$이고 $q \ge 2$이다. $F^2 = F \times F$의 원소는 [[double-counting|두 가지로 세기]]의 (4)에 의해 $q^2$개이다. $y$를 $(c, y)$로, $x$를 $(x, mx + b)$로 보내는 함수는 단사이므로 직선마다 점이 $q$개이다. $(x_1, y_1) \ne (x_2, y_2)$라 하자. $x_1 = x_2$이면 $y_1 \ne y_2$이다. 뒤의 꼴의 직선은 첫 좌표가 $x_1$인 점을 하나만 가지므로 두 점을 함께 지나지 않고, 앞의 꼴 가운데 두 점을 지나는 것은 $c = x_1$인 것 하나이다. $x_1 \ne x_2$이면 앞의 꼴은 두 점을 함께 지나지 않는다. 뒤의 꼴이 두 점을 지나는 것은 정확히 $y_1 = mx_1 + b$이고 $y_2 = mx_2 + b$일 때, 곧
$$
\begin{aligned}
m &= (y_1 - y_2)(x_1 - x_2)^{-1}, \\
b &= y_1 - mx_1
\end{aligned}
$$
일 때이므로 그런 직선은 하나이다. 따라서 (가), (나), (다)가 성립한다.

$c \ne c'$이면 $\{(c, y) : y \in F\}$와 $\{(c', y) : y \in F\}$는 만나지 않는다. $m = m'$이고 $b \ne b'$이면 기울기 $m$인 두 직선은 만나지 않는다. 앞의 꼴의 직선은 뒤의 꼴의 직선과 첫 좌표가 $c$인 한 점에서 만난다. $m \ne m'$이면 $mx + b = m'x + b'$인 $x$가 $(b' - b)(m - m')^{-1}$ 하나이므로 두 직선은 한 점에서 만난다. $q \ge 2$이므로 한 점에서만 만나는 두 직선은 서로 다르고, 서로 만나지 않는 두 직선도 공집합이 아니므로 서로 다르다. 그러므로 직선들은 모두 서로 다르고, 두 직선이 평행한 것은 정확히 둘 다 앞의 꼴이거나 기울기가 같은 뒤의 꼴일 때이다.

**(6)의 증명.** (4)에 의해 만나지 않는 두 직선 $L$, $M$이 있다. $L$에서 서로 다른 두 점, $M$에서 서로 다른 두 점을 잡으면 네 점은 서로 다르다. 이 가운데 세 점을 고르면 두 점은 $L$에 있고 하나는 $M$에 있거나, 두 점은 $M$에 있고 하나는 $L$에 있다. 앞의 경우 세 점을 지나는 직선이 있으면 (다)에 의해 그 직선은 $L$이고, $L \cap M = \emptyset$에 어긋난다. 뒤의 경우에도 $L$과 $M$의 자리를 바꾸어 같은 모순을 얻는다.
:::

## 예시와 반례

:::example[점이 네 개인 평면]
$n = 2$이고 $X = \{1, 2, 3, 4\}$이면 직선은 원소가 두 개인 부분집합 여섯 개 전부입니다. 평행류는 $\{1, 2\}$와 $\{3, 4\}$, $\{1, 3\}$과 $\{2, 4\}$, $\{1, 4\}$와 $\{2, 3\}$의 세 개입니다. 사각형의 두 대각선도 여기서는 만나지 않으므로 평행합니다.
:::

:::example[점이 아홉 개인 평면]
$\mathbb{Z}_3^2$의 점 $(x, y)$를 $xy$로 줄여 쓰면 네 평행류는 다음과 같습니다.

| 평행류 | 직선 |
|---|---|
| $x = c$ | $\{00, 01, 02\}$, $\{10, 11, 12\}$, $\{20, 21, 22\}$ |
| 기울기 $0$ | $\{00, 10, 20\}$, $\{01, 11, 21\}$, $\{02, 12, 22\}$ |
| 기울기 $1$ | $\{00, 11, 22\}$, $\{01, 12, 20\}$, $\{02, 10, 21\}$ |
| 기울기 $2$ | $\{00, 12, 21\}$, $\{01, 10, 22\}$, $\{02, 11, 20\}$ |

줄마다 아홉 점이 한 번씩 나옵니다. 직선은 모두 $12 = 3^2 + 3$개입니다.
:::

:::counterexample[점이 일곱 개인 평면의 평행]
"두 점을 지나는 직선이 하나"라는 것만으로는 평행선이 생기지 않습니다. 위수 $2$인 유한 사영평면은 점이 $7$개, 직선마다 점이 $3$개이고 두 점을 지나는 직선이 하나이지만, 서로 다른 두 직선이 언제나 만나므로 직선 밖의 점을 지나 그 직선과 만나지 않는 직선이 없습니다. (3)은 $|X| = n^2$이라는 조건에서 나옵니다.
:::

:::counterexample[평행선이 여럿인 경우]
$X$가 원소가 다섯 개인 집합이고 직선이 원소가 두 개인 부분집합 전부이면 두 점을 지나는 직선은 하나입니다. 그러나 직선 $\{1, 2\}$ 밖의 점 $3$을 지나고 이 직선과 만나지 않는 직선은 $\{3, 4\}$와 $\{3, 5\}$의 두 개입니다. $\{3, 4\}$와 $\{3, 5\}$는 모두 $\{1, 2\}$와 만나지 않지만 서로 만나므로, 만나지 않는다는 관계도 추이적이 아닙니다.
:::

## 확인 질문

:::check[위수가 $4$인 유한 아핀평면에서 직선 하나와 만나고 그 직선과 다른 직선은 몇 개입니까?]
$16$개입니다. 직선은 모두 $4^2 + 4 = 20$개이고, 그 직선과 평행한 직선은 자신까지 $4$개입니다. 직선 위의 점 $4$개마다 다른 직선이 $5 - 1 = 4$개씩 지난다고 세어도 $16$개입니다.
:::

:::check[평행류가 서로 다른 세 직선은 언제나 한 점에서 만납니까?]
아닙니다. 점이 네 개인 평면에서 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$은 평행류가 서로 다르고, 둘씩은 한 점에서 만나지만 셋을 모두 지나는 점은 없습니다.
:::
