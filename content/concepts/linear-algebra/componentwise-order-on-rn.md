---
title: ℝⁿ 의 성분별 순서
title_en: Componentwise Order on ℝⁿ
aliases: [성분별 부등식, 벡터의 부등식, 음이 아닌 벡터, componentwise order, vector inequality, nonnegative vector]
kind: definition
field: linear-algebra
msc: ["15A39"]
level: undergrad
summary: ℝⁿ 의 두 원소 x, y 에 대해 모든 성분에서 x_k ≤ y_k 일 때 x ≤ y 로, 모든 성분에서 x_k < y_k 일 때 x < y 로 쓴다. ≤ 는 부분순서이고 n ≥ 2 이면 전순서가 아니다. 합과 0 이상인 배수, 성분이 0 이상인 행렬, 0 이상인 벡터와의 내적이 이 순서를 지킨다는 것, 0 이상인 두 벡터의 내적이 0 이면 자리마다 한쪽이 0 이라는 것을 증명한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, real-function-space, finite-sum-of-vectors, sum-over-a-finite-set, standard-basis, matrix, matrix-vector-product, matrix-product, standard-inner-product, partial-order, stochastic-matrix, rn-identifications-and-concatenation]
sources:
  - ref: nathanson-polytopes-farkas
    loc: "1. Notation, p.1"
    checked: original
    note: "출처는 두 열벡터 u, v 에 대해 모든 성분에서 u_i ≤ v_i 일 때 u ≤ v 로 쓰고, v ≥ 0 인 벡터를 nonnegative, v ≤ 0 인 벡터를 nonpositive 라 한다. 이 항목의 정의가 이것이다. 출처는 t ≥ 0 일 때 배수가 순서를 지킨다는 것((2)의 (ii)), u ≤ 0 이고 v ≥ 0 이면 두 벡터의 곱의 합이 0 이하라는 것((4)와 같은 계산), 모든 성분이 0 이하인 행렬 A 와 v ≥ 0 에서 Av ≤ 0 이라는 것((3)과 같은 계산)을 증명 없이 적는다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, p.4; 4 The theorems of Gordan and Ville, (20), (21), p.9"
    checked: original
    note: "출처는 x ≥ 0 과 같은 벡터나 행렬 사이의 부등식이 모든 성분 사이에서 성립하는 것이라고 약속한다('hold between all components'). 엄격한 부등식 < 도 식 (20), (21)(p.9)에서 모든 성분 사이의 것으로 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$이 자연수라 하자. $x \in \mathbb{R}^n$의 $k$번째 값을 $x_k$로 쓰고, $\mathbb{R}^n$의 영벡터를 실수 $0$과 같은 글자 $0$으로 쓴다. 실수의 순서 $\le$, $<$는 [[real-order-axioms|실수의 순서]]의 것이고, $e_1, \dots, e_n$은 [[standard-basis|표준기저]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다.

**성분별 순서.** $x, y \in \mathbb{R}^n$이라 하자.

- $x \le y$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $x_k \le y_k$일 때이다. 이 관계를 $\mathbb{R}^n$의 **성분별 순서**(componentwise order)라 한다. $y \ge x$는 $x \le y$를 뜻한다.
- $x < y$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $x_k < y_k$일 때이다. $y > x$는 $x < y$를 뜻한다. 곧 $x < y$는 **모든** 성분에서 엄격한 부등식이고, "$x \le y$이고 $x \ne y$"와 다른 말이다((1)의 (iii)).

특히 $x \ge 0$은 $x$의 모든 성분이 $0$ 이상이라는 뜻이고, $x > 0$은 모든 성분이 양수라는 뜻이다.

다음이 성립한다. 아래에서 $x, y, z, w \in \mathbb{R}^n$이고 $t$는 실수이다. 행렬의 $M \ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서의 것으로, $M$의 모든 성분이 $0$ 이상이라는 뜻이다.

1. (순서로서의 성질)
   - (i) $\le$는 $\mathbb{R}^n$ 위의 [[partial-order|부분순서]]이다. $n = 1$이면 전순서이고, $n \ge 2$이면 전순서가 아니다.
   - (ii) 첫째 열이 $x$인 $n \times 1$ 행렬을 $X$, 첫째 열이 $y$인 $n \times 1$ 행렬을 $Y$라 하자. $x \le y$인 것은 정확히 확률벡터와 전이행렬 항목의 뜻으로 $X \le Y$일 때이고, $x < y$인 것은 정확히 $Y - X > O$일 때이다.
   - (iii) $x < y$이면 $x \le y$이고 $x \ne y$이다. 거꾸로 "$x \le y$이고 $x \ne y$이면 $x < y$"는 $n = 1$일 때 모든 $x$, $y$에서 성립하고, $n \ge 2$일 때는 $x = 0$, $y = e_1$에서 성립하지 않는다.
2. (합과 배수)
   - (i) $x \le y$이고 $z \le w$이면 $x + z \le y + w$이다.
   - (ii) $x \le y$이고 $t \ge 0$이면 $tx \le ty$이다. $x \le y$이고 $t \le 0$이면 $ty \le tx$이다.
   - (iii) $x \le y$, $0 \le y - x$, $-y \le -x$는 서로 같은 말이다.
   - (iv) $x < y$이고 $z \le w$이면 $x + z < y + w$이다. $x < y$이고 $t > 0$이면 $tx < ty$이다. $x < y$이고 $y \le z$이면 $x < z$이고, $x \le y$이고 $y < z$이면 $x < z$이다.
3. (행렬) $q$가 자연수이고 $M$이 $q \times n$ [[matrix|행렬]]이라 하자.
   - (i) $M \ge O$이고 $x \le y$이면 $Mx \le My$이다. 특히 $M \ge O$이고 $x \ge 0$이면 $Mx \ge 0$이다.
   - (ii) $M \ge O$인 것은 정확히 $x \ge 0$인 모든 $x \in \mathbb{R}^n$에서 $Mx \ge 0$일 때이다.
4. (내적) $x \le y$이고 $z \ge 0$이면 $\langle x, z \rangle \le \langle y, z \rangle$이다. 특히 $x \ge 0$이고 $z \ge 0$이면 $\langle x, z \rangle \ge 0$이다.
5. (내적이 $0$인 경우) $x \ge 0$이고 $z \ge 0$이라 하자.
   - (i) $\langle x, z \rangle = 0$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $x_k = 0$이거나 $z_k = 0$일 때이다.
   - (ii) $x > 0$이고 $z \ne 0$이면 $\langle x, z \rangle > 0$이다.
6. (내적으로 판정) $a, b \in \mathbb{R}^n$이라 하자. $a \le b$인 것은 정확히 $x \ge 0$인 모든 $x \in \mathbb{R}^n$에서 $\langle a, x \rangle \le \langle b, x \rangle$일 때이다. 특히 $a \ge 0$인 것은 정확히 $x \ge 0$인 모든 $x$에서 $\langle a, x \rangle \ge 0$일 때이다.
7. (이어 붙인 벡터) $m$이 자연수이고 $u, v \in \mathbb{R}^m$이라 하자. $x \frown u$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이다. $x \frown u \le y \frown v$인 것은 정확히 $x \le y$이고 $u \le v$일 때이고, $x \frown u < y \frown v$인 것은 정확히 $x < y$이고 $u < v$일 때이다. 특히 $x \frown u \ge 0$인 것은 정확히 $x \ge 0$이고 $u \ge 0$일 때이다.
8. (음이 아닌 두 벡터의 차) $x = p - q$이고 $p \ge 0$, $q \ge 0$, $\langle p, q \rangle = 0$인 $p, q \in \mathbb{R}^n$이 있다. $k$번째 값이 $\max\{x_k, 0\}$인 $p$와 $k$번째 값이 $\max\{-x_k, 0\}$인 $q$가 그런 벡터이다.
:::

:::english
Let $n$ be a natural number. The $k$-th value of $x \in \mathbb{R}^n$ is written $x_k$, and the zero vector of $\mathbb{R}^n$ is written $0$, like the real number. The order $\le$, $<$ of the real numbers is as in the entry on the order of the reals, $e_1, \dots, e_n$ is the standard basis and $\langle \cdot, \cdot \rangle$ is the standard inner product.

**Componentwise order.** Let $x, y \in \mathbb{R}^n$.

- $x \le y$ holds exactly when $x_k \le y_k$ for every $k \in \{1, \dots, n\}$. This relation is the **componentwise order** on $\mathbb{R}^n$. We write $y \ge x$ for $x \le y$.
- $x < y$ holds exactly when $x_k < y_k$ for every $k \in \{1, \dots, n\}$, and $y > x$ means $x < y$. So $x < y$ is a strict inequality in **every** component; it is not the same as "$x \le y$ and $x \ne y$" (see (1)(iii)).

In particular $x \ge 0$ means that every component of $x$ is nonnegative, and $x > 0$ means that every component is positive.

The following hold for $x, y, z, w \in \mathbb{R}^n$ and real $t$. For matrices, $M \ge O$ means that all entries of $M$ are nonnegative.

1. (As an order) (i) $\le$ is a partial order on $\mathbb{R}^n$; it is total for $n = 1$ and not total for $n \ge 2$. (ii) Let $X$, $Y$ be the $n \times 1$ matrices whose first columns are $x$, $y$. Then $x \le y$ exactly when $X \le Y$ in the componentwise order of matrices, and $x < y$ exactly when $Y - X > O$. (iii) If $x < y$, then $x \le y$ and $x \ne y$. The converse "$x \le y$ and $x \ne y$ imply $x < y$" holds for all $x$, $y$ when $n = 1$ and fails for $x = 0$, $y = e_1$ when $n \ge 2$.
2. (Sums and multiples) (i) If $x \le y$ and $z \le w$, then $x + z \le y + w$. (ii) If $x \le y$ and $t \ge 0$, then $tx \le ty$; if $x \le y$ and $t \le 0$, then $ty \le tx$. (iii) $x \le y$, $0 \le y - x$ and $-y \le -x$ are equivalent. (iv) If $x < y$ and $z \le w$, then $x + z < y + w$. If $x < y$ and $t > 0$, then $tx < ty$. If $x < y \le z$ or $x \le y < z$, then $x < z$.
3. (Matrices) Let $M$ be a $q \times n$ matrix. (i) If $M \ge O$ and $x \le y$, then $Mx \le My$; in particular $M \ge O$ and $x \ge 0$ give $Mx \ge 0$. (ii) $M \ge O$ exactly when $Mx \ge 0$ for every $x \in \mathbb{R}^n$ with $x \ge 0$.
4. (Inner product) If $x \le y$ and $z \ge 0$, then $\langle x, z \rangle \le \langle y, z \rangle$. In particular $x \ge 0$ and $z \ge 0$ give $\langle x, z \rangle \ge 0$.
5. (Vanishing inner product) Let $x \ge 0$ and $z \ge 0$. (i) $\langle x, z \rangle = 0$ exactly when for every $k$ we have $x_k = 0$ or $z_k = 0$. (ii) If $x > 0$ and $z \ne 0$, then $\langle x, z \rangle > 0$.
6. (Test by inner products) Let $a, b \in \mathbb{R}^n$. Then $a \le b$ exactly when $\langle a, x \rangle \le \langle b, x \rangle$ for every $x \ge 0$. In particular $a \ge 0$ exactly when $\langle a, x \rangle \ge 0$ for every $x \ge 0$.
7. (Concatenation) Let $u, v \in \mathbb{R}^m$ and let $x \frown u$ be the concatenation. Then $x \frown u \le y \frown v$ exactly when $x \le y$ and $u \le v$, and $x \frown u < y \frown v$ exactly when $x < y$ and $u < v$. In particular $x \frown u \ge 0$ exactly when $x \ge 0$ and $u \ge 0$.
8. (Difference of nonnegative vectors) There are $p, q \in \mathbb{R}^n$ with $x = p - q$, $p \ge 0$, $q \ge 0$ and $\langle p, q \rangle = 0$. The vectors with $k$-th values $\max\{x_k, 0\}$ and $\max\{-x_k, 0\}$ have these properties.
:::

## 직관

여러 과목의 점수표 두 장을 견줄 때, 모든 과목에서 한쪽이 다른 쪽보다 낮거나 같으면 $x \le y$라고 쓰는 것입니다. 과목마다 우열이 갈리면 두 점수표는 비교되지 않습니다. 그래서 실수의 순서와 달리 $n \ge 2$이면 "$x \le y$가 아니다"에서 "$y < x$이다"를 끌어낼 수 없습니다. 연립부등식을 다룰 때 가장 자주 하는 실수가 이것입니다.

실수의 부등식을 다루던 규칙 가운데 덧셈과 $0$ 이상인 배수는 성분마다 그대로 옮겨집니다. 부등식 여러 개에 $0$ 이상인 수를 곱해 더하면 새 부등식이 된다는 것도 성분이 $0$ 이상인 행렬을 왼쪽에 곱하는 일로 적을 수 있습니다((3)). 행렬에 음의 성분이 있으면 그 자리에서 부등호의 방향이 뒤집히므로 이 규칙을 쓸 수 없습니다.

$0$ 이상인 두 벡터의 내적은 $0$ 이상인 수들의 합입니다. 그 합이 $0$이면 어느 항도 양수일 수 없으므로 자리마다 두 성분 가운데 적어도 하나가 $0$입니다((5)). 성분의 부호를 가정하지 않으면 $\langle (1, 1), (1, -1) \rangle = 0$처럼 항들이 서로 지워질 수 있습니다.

## 증명

:::idea
모두 성분마다 실수의 부등식을 쓰는 것이다. 행렬에 관한 (3)은 벡터를 열이 하나인 행렬로 보아 행렬의 성분별 순서에서 얻고, 내적에 관한 (4), (5)는 $0$ 이상인 항의 합의 성질에서 얻는다. (3)의 (ii)와 (6)의 역방향은 $x = e_k$를 넣는다.
:::

:::hint
(5)의 (i)에서 어떤 $k$에서 $x_k > 0$이고 $z_k > 0$이라고 해 봅시다. 나머지 항이 모두 $0$ 이상이면 합은 얼마 이상입니까?
:::

:::proof
[[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 성질 (2)의 (iii)"처럼 쓴다. 길이 $n$인 실수의 열의 합 $a_1 + \cdots + a_n$은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (ii)에 의해 $\{1, \dots, n\}$ 위의 합과 같으므로, 그 항목의 (4), (5)를 이 합에 쓴다.

**(1)의 증명.** (i) 모든 $k$에서 $x_k \le x_k$이므로 $x \le x$이다. $x \le y$이고 $y \le x$이면 모든 $k$에서 $x_k = y_k$이므로(순서의 성질 (1)의 (ii)) $x = y$이다. $x \le y$이고 $y \le z$이면 모든 $k$에서 $x_k \le z_k$이다(순서의 성질 (1)의 (v)). 따라서 $\le$는 반사적이고 반대칭적이고 추이적이다. $n = 1$이면 $x \le y$는 $x_1 \le y_1$과 같은 말이므로 순서의 성질 (1)의 (iv)에 의해 어느 두 원소도 비교 가능하다. $n \ge 2$이면 $e_1$과 $e_2$의 첫째 값은 $1$과 $0$, 둘째 값은 $0$과 $1$이고 $0 < 1$이므로 $e_1 \le e_2$도 $e_2 \le e_1$도 성립하지 않는다.

(ii) $X$의 $(k, 1)$ 성분은 $x_k$이고 $Y$의 $(k, 1)$ 성분은 $y_k$이다. 따라서 $X \le Y$는 모든 $k$에서 $x_k \le y_k$라는 것이다. $Y - X$의 $(k, 1)$ 성분은 $y_k - x_k$이므로 $Y - X > O$는 모든 $k$에서 $0 < y_k - x_k$, 곧 $x_k < y_k$라는 것이다(순서의 성질 (3)의 (i)).

(iii) $x < y$이면 모든 $k$에서 $x_k < y_k$이므로 $x_k \le y_k$이고, $x_1 \ne y_1$이므로 $x \ne y$이다. $n = 1$이고 $x \le y$, $x \ne y$이면 $x_1 \le y_1$이고 $x_1 \ne y_1$이므로 $x_1 < y_1$이다. $n \ge 2$이면 $0 \le e_1$이고 $0 \ne e_1$이지만 둘째 값이 둘 다 $0$이므로 $0 < e_1$이 아니다.

**(2)의 증명.** 모두 성분마다 확인한다. (i)은 순서의 성질 (2)의 (iii), (ii)는 순서의 성질 (4)의 (iii), (iii)은 순서의 성질 (3)의 (i)과 (iii)이다. (iv)의 첫 문장은 순서의 성질 (2)의 (iv), 둘째 문장은 순서의 성질 (4)의 (i), 셋째 문장은 순서의 성질 (1)의 (v)이다.

**(3)의 증명.** (i) $X$, $Y$를 (1)의 (ii)의 행렬이라 하자. [[matrix-product|행렬의 곱]]의 정의에 의해 $MX$는 첫째 열이 $Mx$인 $q \times 1$ 행렬이고 $MY$는 첫째 열이 $My$인 $q \times 1$ 행렬이다. $x \le y$이면 $X \le Y$이고, $M \ge O$이므로 확률벡터와 전이행렬의 (4)의 (i)에 의해 $MX \le MY$이다. (1)의 (ii)를 $\mathbb{R}^q$에 쓰면 $Mx \le My$이다. $0 \le x$에 쓰면 $0 = M0 \le Mx$이다.

(ii) $M \ge O$이면 (i)의 둘째 문장이다. 거꾸로 $x \ge 0$인 모든 $x$에서 $Mx \ge 0$이라 하자. $k \in \{1, \dots, n\}$이면 $e_k \ge 0$이고 $Me_k$는 $M$의 $k$번째 열이므로([[matrix-vector-product|행렬과 벡터의 곱]]의 (3)) $M$의 $k$번째 열의 값은 모두 $0$ 이상이다. 따라서 $M \ge O$이다.

**(4)의 증명.** 모든 $k$에서 $x_k \le y_k$이고 $z_k \ge 0$이므로 $x_k z_k \le y_k z_k$이다(순서의 성질 (4)의 (iii)). 유한집합 위의 합의 (4)의 (ii)에 의해 $\langle x, z \rangle \le \langle y, z \rangle$이다. $x \ge 0$이면 $0 \le x$에 이것을 써서 $0 = \langle 0, z \rangle \le \langle x, z \rangle$이다.

**(5)의 증명.** (i) 모든 $k$에서 $x_k = 0$이거나 $z_k = 0$이면 모든 항 $x_k z_k$가 $0$이므로 합은 $0$이다([[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)). 거꾸로 어떤 $k$에서 $x_k \ne 0$이고 $z_k \ne 0$이라 하자. 두 수는 $0$ 이상이므로 양수이고 $x_k z_k > 0$이다((W4)). 모든 $j$에서 $x_j z_j \ge 0$이므로(순서의 성질 (4)의 (iv)) 유한집합 위의 합의 (5)의 (iii)을 $E = \{k\}$에 쓰면 $\langle x, z \rangle \ge x_k z_k > 0$이다. 따라서 $\langle x, z \rangle = 0$이면 그런 $k$가 없다.

(ii) (4)에 의해 $\langle x, z \rangle \ge 0$이다. $\langle x, z \rangle = 0$이라 하면 (i)에 의해 모든 $k$에서 $x_k = 0$이거나 $z_k = 0$인데 $x_k > 0$이므로 $z_k = 0$이다. 이것은 $z \ne 0$과 어긋난다.

**(6)의 증명.** $a \le b$이고 $x \ge 0$이면 (4)에 의해 $\langle a, x \rangle \le \langle b, x \rangle$이다. 거꾸로 $x \ge 0$인 모든 $x$에서 이 부등식이 성립하면, $x = e_k \ge 0$을 넣어 $a_k = \langle a, e_k \rangle \le \langle b, e_k \rangle = b_k$를 얻는다(표준내적의 (2)). 특히 부분은 $a$와 $b$의 자리에 $0$과 $a$를 넣은 것이다.

**(7)의 증명.** $x \frown u$의 $i$번째 값은 $i \le n$이면 $x_i$이고 $i = n + j$ ($1 \le j \le m$)이면 $u_j$이다. 따라서 $n + m$개의 부등식은 $x$와 $y$ 사이의 $n$개와 $u$와 $v$ 사이의 $m$개로 나뉜다. $0 = 0 \frown 0$이므로(이어 붙인 벡터의 (4)의 (ii)) 마지막 문장이 나온다.

**(8)의 증명.** $p$, $q$를 진술의 벡터라 하자. [[absolute-value|절댓값]]의 (10)에 의해 $p_k \ge 0$이고 $q_k \ge 0$이다. $x_k \ge 0$이면 $-x_k \le 0$이므로 $p_k = x_k$, $q_k = 0$이고, $x_k < 0$이면 $-x_k > 0$이므로 $p_k = 0$, $q_k = -x_k$이다. 두 경우 모두 $p_k - q_k = x_k$이고 $p_k q_k = 0$이다. 따라서 $x = p - q$이고 (5)의 (i)에 의해 $\langle p, q \rangle = 0$이다.
:::

## 예시와 반례

:::example[$(1, 2, 0)$과 $(3, 2, 1)$, $(4, 3, 1)$의 비교]
$\mathbb{R}^3$에서 $x = (1, 2, 0)$, $y = (3, 2, 1)$, $w = (4, 3, 1)$이라 합시다. 성분마다 $1 \le 3$, $2 \le 2$, $0 \le 1$이므로 $x \le y$이고, 둘째 성분이 같으므로 $x < y$는 아닙니다. $1 < 4$, $2 < 3$, $0 < 1$이므로 $x < w$입니다. $y \le w$이지만 셋째 성분이 같으므로 $y < w$는 아닙니다.

$M = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 3 & 0 \end{pmatrix}$은 성분이 모두 $0$ 이상이고 $Mx = (1, 6)$, $My = (5, 6)$이므로 (3)의 말대로 $Mx \le My$입니다.
:::

:::example[내적이 $0$인 $(2, 0, 5)$와 $(0, 7, 0)$]
두 벡터는 모두 $0$ 이상이고 내적은 $2 \cdot 0 + 0 \cdot 7 + 5 \cdot 0 = 0$입니다. (5)의 (i)대로 첫째와 셋째 자리에서는 뒤의 벡터가, 둘째 자리에서는 앞의 벡터가 $0$입니다. 두 벡터 모두 영벡터는 아니며, (5)의 (ii)의 가정 "$x > 0$"은 어느 쪽을 $x$로 두어도 성립하지 않습니다.
:::

:::counterexample[$M = \begin{pmatrix} 1 & -1 \end{pmatrix}$과 부등식 $(0, 0) \le (0, 1)$]
$M$은 $1 \times 2$ 행렬이고 $x = (0, 0)$, $y = (0, 1)$이면 $x \le y$입니다. 그런데 $Mx$의 값은 $0$, $My$의 값은 $-1$이므로 $Mx \le My$가 아닙니다. (3)의 (i)에서 $M \ge O$라는 가정을 빼면 결론이 깨지는 예입니다.
:::

## 확인 질문

:::check[$x = (1, 0)$, $y = (0, 1)$일 때 $x \le y$가 아니라는 것에서 $y \le x$를 끌어낼 수 있습니까?]
끌어낼 수 없습니다. 둘째 성분이 $1$과 $0$이므로 $y \le x$도 성립하지 않습니다. $n \ge 2$이면 성분별 순서는 전순서가 아니어서((1)의 (i)) "$x \le y$가 아니다"는 "$x_k > y_k$인 $k$가 하나는 있다"만을 뜻합니다.
:::

:::check[$x \ge 0$, $z \ge 0$이고 $\langle x, z \rangle = 0$이면 $x$나 $z$ 가운데 하나는 영벡터입니까?]
그렇지 않습니다. $\mathbb{R}^2$에서 $x = e_1$, $z = e_2$이면 두 벡터는 $0$ 이상이고 내적이 $0$이지만 둘 다 영벡터가 아닙니다. (5)의 (i)은 자리마다 한쪽이 $0$이라는 것이고, 어느 쪽이 $0$인지는 자리마다 다를 수 있습니다. $n = 1$이면 자리가 하나이므로 한쪽이 영벡터입니다.
:::
