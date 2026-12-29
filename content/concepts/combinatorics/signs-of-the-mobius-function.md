---
title: 기하 순서격자의 뫼비우스 함수의 부호
title_en: Signs of the Möbius Function of a Geometric Lattice
aliases: [뫼비우스 함수의 부호, 특성다항식의 계수의 부호, signs of the Möbius function]
kind: theorem
field: combinatorics
msc: ["06A07", "06C10", "05B35"]
level: undergrad
summary: 기하 순서격자의 뫼비우스 함수의 값은 결코 0 이 아니고, 부호는 두 원소의 랭크의 차가 짝수이면 양, 홀수이면 음이다. 따라서 고리가 없는 매트로이드의 특성다항식은 최고차항부터 상수항까지 계수가 하나도 0 이 아니고 부호가 번갈아 바뀐다.
requires: [order-lattice, geometric-lattice, mobius-function-of-a-poset, matroid, bases-of-a-matroid, rank-function-of-a-matroid, loops-and-parallel-elements, characteristic-polynomial-of-a-matroid, polynomial-ring, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction, covering-relation-and-hasse-diagram, weisner-theorem, lattice-of-flats, geometric-lattices-and-simple-matroids]
proof: full
sources:
  - ref: godsil-introduction-to-the-moebius-function
    loc: "16 Corollary 16.3, p.26; 14 Lemma 14.3, p.23–24; 17 Theorem 17.1, p.28–29"
    checked: original
    note: "Corollary 16.3 이 (1)이다. 원자의 여원을 쓰는 귀납이라는 큰 줄기가 같다. 이 출처는 모듈러 원소에 관한 정리에서 뫼비우스 함수의 식을 얻고, 여기서는 바이스너의 정리에서 얻는다. 증명에서 상한이 최대 원소가 되는 원소가 있음을 보이는 부분은 Lemma 14.3 의 생각과 같다. 출처는 그 증명의 한 단계를 'r(a ∨ p) = r(a ∨ q) and therefore a ≤ a ∨ p' 라고 적고, 이 항목은 그 단계를 다르게 적는다. Theorem 17.1 은 (2)의 계수의 절댓값을 끊긴 회로를 포함하지 않는 독립집합의 개수로 적는다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "7.3 Lemma 7.11, p.30"
    checked: original
    note: "고리가 없는 매트로이드의 플랫에 대해, 원소 하나를 포함하지 않고 바로 아래에 있는 플랫의 합으로 뫼비우스 함수를 적는다. (1)의 증명에 나오는 식을 플랫의 말로 쓴 것이다. 이 문헌도 바이스너의 정리에서 얻는다고 적는다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "6.3.2 Theorem 6.3.4, p.98–99"
    checked: original
    note: "초평면 배치의 특성다항식의 계수의 부호가 번갈아 바뀐다는 것이다. 삭제와 축약에 관한 귀납으로 증명된다고 적는다. (2)와 겹치며, 계수가 0 이 아니라는 것까지는 적지 않고 0 이상으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
순서격자와 $\vee$, $0_L$, $1_L$은 [[order-lattice|순서격자]], 원자와 기하 순서격자, 랭크 $\rho_L$은 [[geometric-lattice|기하 순서격자]], $\mu_L$은 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이다. 매트로이드는 [[matroid]], $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 특성다항식 $\operatorname{Ch}_M$은 [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 것이고, 다항식의 계수는 [[polynomial-ring|다항식환]], 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 다음이 성립한다.

1. (부호) $L$이 기하 순서격자이고 $x, y \in L$, $x \preceq y$이면
   $$
   (-1)^{\rho_L(y) - \rho_L(x)}\, \mu_L(x, y) > 0
   $$
   이다. 특히 $\mu_L(x, y) \ne 0$이다.
2. (특성다항식의 계수) $M$이 고리가 없는 매트로이드이고 $r = r(M)$이라 하자. $0 \le k \le r$인 정수 $k$마다 $\operatorname{Ch}_M$의 $X^{r-k}$의 계수를 $c_k$라 하면 $(-1)^k c_k > 0$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Lattices with $\vee$, $0_L$, $1_L$ are as in the entry on lattices in the sense of order theory, atoms, geometric lattices and the rank $\rho_L$ as in the entry on geometric lattices, and $\mu_L$ as in the entry on the Möbius function of a partially ordered set. Matroids are as in their entry, $r(M)$ as in the entry on bases of a matroid, the rank $r_M$ as in the entry on the rank function of a matroid, loops as in the entry on loops and parallel elements, and the characteristic polynomial $\operatorname{Ch}_M$ as in its entry. Coefficients of polynomials are as in the entry on polynomial rings, and the integer powers $(-1)^k$ as in the entry on divisors of prime powers. The following hold.

1. (Signs) If $L$ is a geometric lattice, $x, y \in L$ and $x \preceq y$, then
   $$
   (-1)^{\rho_L(y) - \rho_L(x)}\, \mu_L(x, y) > 0.
   $$
   In particular, $\mu_L(x, y) \ne 0$.
2. (Coefficients of the characteristic polynomial) Let $M$ be a matroid without loops and let $r = r(M)$. For each integer $k$ with $0 \le k \le r$, let $c_k$ be the coefficient of $X^{r-k}$ in $\operatorname{Ch}_M$. Then $(-1)^k c_k > 0$.

For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

부분집합의 순서격자에서 뫼비우스 함수의 값은 원소를 하나 더할 때마다 부호가 바뀌는 $\pm 1$입니다. 기하 순서격자에서는 크기는 여러 가지가 되지만 부호의 규칙은 그대로 남습니다. 한 층을 올라갈 때마다 부호가 바뀝니다.

까닭은 바이스너의 정리에 있습니다. 원자 $a$를 하나 고르면 $\mu_L(0_L, 1_L)$은 $x \vee a = 1_L$이고 $1_L$이 아닌 $x$에서의 값을 모두 더해 부호를 바꾼 것입니다. 기하 순서격자에서는 원자 하나를 보태면 많아야 한 층 올라가므로, 이런 $x$는 모두 꼭대기 바로 아래층에 있습니다. 그 층의 값들은 귀납에 의해 부호가 모두 같아 더해도 서로 지워지지 않습니다.

더하는 항이 하나도 없으면 값이 $0$이 될 것입니다. 그래서 이런 $x$가 적어도 하나 있다는 것을 따로 보여야 하고, 여기서 모든 원소가 원자들의 상한이라는 조건을 씁니다.

## 증명

:::idea
구간도 기하 순서격자이므로 $x = 0_L$, $y = 1_L$일 때만 보면 된다. 랭크에 관한 귀납으로, 원자 하나를 골라 바이스너의 정리의 (2)를 쓴다.
:::

:::hint
$x \ne 1_L$이고 $a$가 원자이며 $x \vee a = 1_L$이면 $x$의 랭크는 얼마입니까?
:::

:::hint
$a$ 이상이 아닌 원소 가운데 극대인 $x$를 잡으십시오. $x \vee a \ne 1_L$이라면 $x \vee a$ 이하가 아닌 원자 $b$가 있습니다. $x \vee a$와 $x \vee b$를 견주어 보십시오.
:::

:::proof
**(1)의 증명.** $I = [x, y]$라 하자. [[geometric-lattice|기하 순서격자]]의 (4)에 의해 $I$는 기하 순서격자이고 $0_I = x$, $1_I = y$, $\rho_I(1_I) = \rho_L(y) - \rho_L(x)$이다. [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (3)의 (i)에 의해 $\mu_I(x, y) = \mu_L(x, y)$이다. 따라서 모든 기하 순서격자 $L$에서 $n = \rho_L(1_L)$일 때
$$
(-1)^n \mu_L(0_L, 1_L) > 0
$$
임을 보이면 된다. $n$에 관한 [[mathematical-induction|귀납법]]을 쓴다.

$n = 0$이면 $0_L = 1_L$이고 $\mu_L(0_L, 1_L) = 1$이다. $n \ge 1$이고 $n - 1$에서 성립한다고 하자. $0_L \ne 1_L$이므로 $L$에는 원자가 있다([[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (2)의 (ii)). 원자 $a$를 하나 잡고
$$
T = \{x \in L - \{1_L\} : x \vee a = 1_L\}
$$
이라 하자. $a \ne 0_L$이므로 [[weisner-theorem|바이스너의 정리]]의 (2)에 의해
$$
\mu_L(0_L, 1_L) = -\sum_{x \in T} \mu_L(0_L, x)
$$
이다.

$x \in T$라 하자. $a \preceq x$이면 $x = x \vee a = 1_L$이 되므로 $a \preceq x$가 아니다. 기하 순서격자의 (1)의 (ii)에 의해 $x \lessdot x \vee a = 1_L$이고 $\rho_L(x) = n - 1$이다. 구간 $[0_L, x]$는 최대 원소의 랭크가 $n - 1$인 기하 순서격자이고 그 위의 뫼비우스 함수의 값은 $L$에서의 값과 같으므로, 귀납 가정에 의해 $(-1)^{n-1} \mu_L(0_L, x) > 0$이다.

$T \ne \emptyset$임을 보인다. $D = \{x \in L : a \preceq x \text{가 아니다}\}$는 $0_L$을 원소로 갖는 유한집합이므로 극대 원소 $x$가 있다(바로 위에서 덮는 관계의 (1)의 (i)). $a \preceq 1_L$이므로 $x \ne 1_L$이다. $x \vee a \ne 1_L$이라고 가정하자. $1_L$은 원자 전체의 상한이므로 $b \preceq x \vee a$가 아닌 원자 $b$가 있다. $b \preceq x$가 아니므로 $x \lessdot x \vee b$이고, $x$가 $D$의 극대 원소이므로 $x \vee b \notin D$, 곧 $a \preceq x \vee b$이다. 따라서 $x \vee a \preceq x \vee b$이다. $x \lessdot x \vee a$이고 $x \lessdot x \vee b$이므로 $x \vee a = x \vee b$이고 $b \preceq x \vee a$이다. 이것은 $b$를 잡은 방법에 어긋난다. 그러므로 $x \vee a = 1_L$이고 $x \in T$이다.

위의 식에 $(-1)^n$을 곱하면
$$
\begin{aligned}
&(-1)^n \mu_L(0_L, 1_L) \\
&\quad = \sum_{x \in T} (-1)^{n-1} \mu_L(0_L, x)
\end{aligned}
$$
이고, 오른쪽은 공집합이 아닌 유한집합 위에서 양의 정수를 더한 것이므로 양수이다.

**(2)의 증명.** $L = \mathscr{L}(M)$을 [[lattice-of-flats|플랫의 순서격자]]라 하자. $L$은 기하 순서격자이고 $\rho_L(F) = r_M(F)$이다([[geometric-lattices-and-simple-matroids|기하 순서격자와 단순 매트로이드]]의 (1)). 특성다항식의 (2)의 (i)에 의해 $c_k$는 $r_M(F) = k$인 플랫 $F$ 위에서 $\mu_L(\emptyset, F)$를 더한 것이고, (1)에 의해 각 항에 $(-1)^k$를 곱한 것은 양수이다. $\emptyset$에서 바탕 집합까지 $\lessdot$로 이은 열은 길이가 $r$이고 그 $k$번째 항의 랭크는 $k$이므로($0$번째부터 센다) 랭크가 $k$인 플랫이 있다. 따라서 $(-1)^k c_k > 0$이다.
:::

## 예시와 반례

:::example[파노 매트로이드의 특성다항식]
[[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 (6)에서 $F_7$의 특성다항식은 $X^3 - 7X^2 + 14X - 8$입니다. 계수 $1$, $-7$, $14$, $-8$의 부호가 번갈아 바뀝니다. $7$은 랭크가 $1$인 플랫의 개수이고, $14$는 랭크가 $2$인 플랫 일곱 개에서 값이 $2$씩인 것을 더한 것입니다.
:::

:::counterexample[원자들의 상한이라는 조건이 없는 경우]
원소가 셋인 사슬 $0 \prec m \prec 1$에서는 $\mu(0, 1) = 0$입니다. $\lessdot$로 이은 열의 길이는 모두 같지만 $1$이 원자들의 상한이 아니라서 기하 순서격자가 아닙니다. 원자 $m$을 잡으면 $x \vee m = 1$이고 $x \ne 1$인 $x$가 없습니다. 증명에서 $T \ne \emptyset$을 따로 보인 까닭이 여기 있습니다.
:::

:::counterexample[덮는 조건이 없는 경우]
$\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{1, 2, 3\}$에 포함으로 순서를 준 순서격자에서는 모든 원소가 원자들의 상한입니다. $\mu(\emptyset, \{1, 2\}) = 1$이므로 $\mu(\emptyset, \{1, 2, 3\}) = -(1 - 3 + 1) = 1$입니다. 그런데 $\emptyset$에서 $\{1, 2, 3\}$까지 $\lessdot$로 이은 열은 길이가 $2$인 것과 $3$인 것이 모두 있어서, 층의 수로 부호를 정한다는 말부터 뜻을 잃습니다.
:::

## 확인 질문

:::check[고리가 없는 랭크 $r$의 매트로이드의 특성다항식에는 $0$이 아닌 계수가 몇 개 있는가?]
$r + 1$개입니다. 차수가 $r$이므로 $X^r$부터 상수항까지 $r + 1$개의 자리가 있고 (2)에 의해 모두 $0$이 아닙니다. 랭크가 $0$이고 고리가 없으면 바탕 집합이 공집합이고 다항식은 $1$입니다.
:::

:::check[특성다항식의 근 가운데 음수가 있을 수 있는가?]
고리가 없으면 없습니다. $t > 0$이라 하고 $X = -t$를 넣으면 $X^{r-k}$의 항은 $c_k (-1)^{r-k} t^{r-k}$이고, 그 부호는 $(-1)^k (-1)^{r-k} = (-1)^r$로 모두 같습니다. 모든 항이 $0$이 아니고 부호가 같으므로 합은 $0$이 아닙니다.
:::
