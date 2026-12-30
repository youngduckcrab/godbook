---
title: 밀도 정리
title_en: The Density Theorem
aliases: [제이컵슨 밀도 정리, 제이컵슨의 조밀성 정리, 단순가군의 밀도 정리, 이중 자기준동형환, Jacobson density theorem, density theorem, double endomorphism ring, bicommutant of a module]
kind: theorem
field: ring-theory
msc: ["16D60", "16S50"]
level: undergrad
summary: 반단순가군의 자기준동형과 모두 교환하는 덧셈군의 준동형은 유한 개의 원소에서는 환의 원소 하나를 곱하는 것과 같다. 단순가군에서는 자기준동형환 위에서 일차독립인 원소들을 환의 원소 하나로 아무 원소들로나 보낼 수 있다. 가군이 자기준동형환 위에서 유한생성이면 그런 준동형은 모두 환의 원소를 곱하는 것이다.
requires: [ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, simple-left-module, modules-over-a-division-ring, semisimple-module, matrix-ring-over-a-ring, center-and-opposite-ring, division-ring, first-isomorphism-theorem-for-rings, polynomial-ring, dimension-over-a-field]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Basic.lean:564, :576"
    checked: original
    note: "반단순가군에서의 밀도 정리와, 자기준동형환 위에서 유한생성일 때의 전사이다. (1)과 (3)에 해당하고, 원소의 열이 생성하는 순환 부분가군으로의 사영을 쓰는 증명의 줄거리도 같다. 출처의 반단순가군은 단순가군이 무한히 많이 드는 것도 포함한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Corollary 1.17 아래의 Remark, p.9; Corollary 2.4, Theorem 2.5, p.24"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 유한차원 기약 표현에서 일차독립인 벡터들을 아무 벡터들로나 보내는 원소가 있다는 것과 대수가 선형사상 전체로 전사라는 것을 증명한다. (2)는 아무 환의 단순가군에서 자기준동형환 위의 일차독립을 가정하고, 원소의 개수에 관한 귀납으로 증명한다. 예시 '평면의 회전과 확대'의 대수와 가군은 Remark 의 실수체 위의 복소수와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이고 $M$이 영가군이 아닌 왼쪽 $R$-가군이라 하자. [[left-module|왼쪽 가군]]의 유한생성과 $\operatorname{Ann}_R(M)$, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]을 쓴다. $E = \operatorname{End}_R(M)$이라 하고, 그 항목의 (1)의 (ii)에 의해 $M$을 $\varphi x = \varphi(x)$로 왼쪽 $E$-가군으로 본다. 단순가군은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고 [[semisimple-module|반단순가군]]은 단순 부분가군 유한 개의 합이다. $M$이 단순가군이면 [[simple-left-module|단순가군]]의 (3)의 (iii)에 의해 $E$는 [[division-ring|나눗셈환]]이고, $E$ 위의 일차독립과 $\dim_E$는 [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 것이다.

$r \in R$에 대하여 $x$를 $rx$로 보내는 함수 $M \to M$을 $\lambda(r)$로 쓴다. 모든 $\varphi \in E$에서 $\varphi(rx) = r\varphi(x)$이므로 $\lambda(r) \in \operatorname{End}_E(M)$이고, $\lambda : R \to \operatorname{End}_E(M)$은 $1$을 $1$로 보내는 환 준동형이며 그 핵은 $\operatorname{Ann}_R(M)$이다.

1. (유한 개의 원소에서) $M$이 반단순가군이고 $f \in \operatorname{End}_E(M)$이라 하자. $n$이 $0$ 이상인 정수이고 $x_1, \dots, x_n \in M$이면, 모든 $i$에서 $f(x_i) = rx_i$인 $r \in R$이 있다.
2. (단순가군) $M$이 단순가군이고 $n$이 $0$ 이상인 정수이며 $x_1, \dots, x_n \in M$이 $E$ 위에서 일차독립이라 하자. 그러면 모든 $y_1, \dots, y_n \in M$에 대하여, 모든 $i$에서 $rx_i = y_i$인 $r \in R$이 있다.
3. (유한생성일 때) $M$이 반단순가군이고 왼쪽 $E$-가군으로 유한생성이면 $\lambda$는 전사이고 $R/\operatorname{Ann}_R(M) \cong \operatorname{End}_E(M)$이다. $k$가 체이고 $R$이 $k$-대수이며 $M$이 $k$ 위에서 [[dimension-over-a-field|유한차원]]이면 $M$은 왼쪽 $E$-가군으로 유한생성이고, 이 동형은 $k$-대수의 동형이다.
4. (행렬환) $M$이 단순가군이고 왼쪽 $E$-가군으로 유한생성이며 $n = \dim_E M$이라 하자. 그러면 $n \ge 1$이고
   $$
   \begin{aligned}
   R/\operatorname{Ann}_R(M) &\cong \operatorname{End}_E(M) \\
   &\cong M_{n \times n}(E^{\mathrm{op}})
   \end{aligned}
   $$
   이다. 행렬환과 반대환은 [[matrix-ring-over-a-ring|환 위의 행렬환]]과 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $k$가 체이고 $R$이 $k$-대수이면 이 동형은 $k$-대수의 동형이다.
:::

:::english
Let $R$ be a ring with identity and $M$ a nonzero left $R$-module. We use finite generation and $\operatorname{Ann}_R(M)$ from the entry on left modules, homomorphisms of left modules, and endomorphism rings of left modules. Put $E = \operatorname{End}_R(M)$, and by (1)(ii) of the entry on endomorphism rings regard $M$ as a left $E$-module by $\varphi x = \varphi(x)$. Simple modules are those of the entry on composition series of a left module, and a semisimple module is a sum of finitely many simple submodules. If $M$ is simple, then $E$ is a division ring by (3)(iii) of the entry on simple modules, and linear independence over $E$ and $\dim_E$ are those of the entry on modules over a division ring.

For $r \in R$ write $\lambda(r)$ for the function $M \to M$ sending $x$ to $rx$. Since $\varphi(rx) = r\varphi(x)$ for all $\varphi \in E$, we have $\lambda(r) \in \operatorname{End}_E(M)$, and $\lambda : R \to \operatorname{End}_E(M)$ is a ring homomorphism sending $1$ to $1$ with kernel $\operatorname{Ann}_R(M)$.

1. (On finitely many elements) Let $M$ be semisimple and $f \in \operatorname{End}_E(M)$. If $n$ is an integer with $n \ge 0$ and $x_1, \dots, x_n \in M$, there is $r \in R$ with $f(x_i) = rx_i$ for all $i$.
2. (Simple modules) Let $M$ be simple, $n$ an integer with $n \ge 0$, and let $x_1, \dots, x_n \in M$ be linearly independent over $E$. Then for all $y_1, \dots, y_n \in M$ there is $r \in R$ with $rx_i = y_i$ for all $i$.
3. (The finitely generated case) If $M$ is semisimple and finitely generated as a left $E$-module, then $\lambda$ is surjective and $R/\operatorname{Ann}_R(M) \cong \operatorname{End}_E(M)$. If $k$ is a field, $R$ is a $k$-algebra and $M$ is finite-dimensional over $k$, then $M$ is finitely generated as a left $E$-module, and this is an isomorphism of $k$-algebras.
4. (Matrix rings) Let $M$ be simple and finitely generated as a left $E$-module, and put $n = \dim_E M$. Then $n \ge 1$ and
   $$
   \begin{aligned}
   R/\operatorname{Ann}_R(M) &\cong \operatorname{End}_E(M) \\
   &\cong M_{n \times n}(E^{\mathrm{op}}).
   \end{aligned}
   $$
   The matrix ring and the opposite ring are those of the entries on matrix rings over a ring and on the center and the opposite ring. If $k$ is a field and $R$ is a $k$-algebra, these are isomorphisms of $k$-algebras.
:::

## 직관

$R$의 원소를 곱하는 함수 $\lambda(r)$은 $M$의 자기준동형과 모두 교환합니다. 거꾸로 자기준동형과 모두 교환하는 함수 $f$를 주면 그것이 어떤 $\lambda(r)$인지 물을 수 있습니다. 밀도 정리는 "유한 개의 원소만 보면 그렇다"고 답합니다. 유한 개의 원소로 구별할 수 없을 만큼 $\lambda(R)$이 $\operatorname{End}_E(M)$ 안에 빽빽하다는 뜻에서 밀도라는 이름이 붙었습니다. 가군이 유한 개의 원소로 정해지는 크기이면 정말로 모든 $f$가 $\lambda(r)$입니다.

단순가군에서는 더 눈에 보이는 꼴이 됩니다. 단순가군이라는 것은 $0$이 아닌 원소 하나를 아무 원소로나 보낼 수 있다는 것입니다. (2)는 여러 원소를 한꺼번에, 서로 독립이기만 하면 아무 데로나 보낼 수 있다고 말합니다. 독립이라는 조건은 꼭 있어야 합니다. $x_2 = \varphi(x_1)$이면 $rx_2 = \varphi(rx_1)$이므로 $x_1$이 가는 곳이 $x_2$가 가는 곳을 정합니다. 이런 관계는 $E$의 원소가 만드는 것뿐이라는 것이 정리의 내용입니다.

(4)는 단순가군 하나에서 나눗셈환 위의 행렬환이 나오는 길을 보여 줍니다. 곱의 순서 때문에 $E$가 아니라 $E^{\mathrm{op}}$ 위의 행렬환입니다.

## 증명

:::idea
(1)은 원소 $n$개를 $M^n$의 원소 하나로 묶는다. $M^n$은 반단순가군이므로 그 원소가 생성하는 부분가군으로의 사영이 있고, 이 사영은 $E$의 원소를 성분으로 하는 행렬이어서 $f$를 성분마다 쓴 것과 교환한다. (2)는 $n$에 관한 귀납이다. $x_1, \dots, x_{n-1}$을 $0$으로 보내면서 $x_n$은 $0$으로 보내지 않는 $r$이 없다면 $x_n$이 $x_1, \dots, x_{n-1}$의 $E$-일차결합이 된다.
:::

:::hint
(1)에서 $x = (x_1, \dots, x_n) \in M^n$이라 하고 $\pi(x) = x$인 사영 $\pi$의 양쪽에 $f$를 성분마다 쓴다.
:::

:::hint
(2)에서 그런 $r$이 없으면 $(rx_1, \dots, rx_{n-1})$이 $rx_n$을 정한다. 귀납 가정에 의해 이것은 $M^{n-1}$ 전체에서 정해진 준동형이다.
:::

:::proof
**1의 증명.** $n = 0$이면 조건이 없으므로 $r = 0$으로 충분하다. $n \ge 1$이라 하고 $x \in M^n$을 $i$번째 성분이 $x_i$인 원소라 하자. [[semisimple-module|반단순가군]]의 (3)의 (ii)에 의해 $M^n$은 반단순가군이고, 그 항목의 (2)에 의해 부분가군 $Rx$는 여가군을 갖는다. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (3)에 의해 $\operatorname{Ran} \pi = Rx$이고 $\pi \circ \pi = \pi$인 $R$-준동형 $\pi : M^n \to M^n$이 있다. $x \in Rx$이므로 $\pi(x) = x$이다.

[[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (4)의 (i)에 의해 $\pi_{i,j} \in E$가 있어 모든 $y \in M^n$에서 $\pi(y)_i = \sum_{j=1}^{n} \pi_{i,j}(y_j)$이다. $y$를 $i$번째 성분이 $f(y_i)$인 원소로 보내는 함수 $M^n \to M^n$을 $\hat{f}$라 하자. $f$는 $E$-준동형이므로
$$
\begin{aligned}
\hat{f}(\pi(y))_i &= f\Bigl(\sum_{j=1}^{n} \pi_{i,j}(y_j)\Bigr) \\
&= \sum_{j=1}^{n} \pi_{i,j}(f(y_j)) \\
&= \pi(\hat{f}(y))_i
\end{aligned}
$$
이다. 곧 $\hat{f} \circ \pi = \pi \circ \hat{f}$이다. $\hat{f}(x) = \hat{f}(\pi(x)) = \pi(\hat{f}(x)) \in Rx$이므로 $\hat{f}(x) = rx$인 $r \in R$이 있고, 성분을 읽으면 모든 $i$에서 $f(x_i) = rx_i$이다.

**2의 증명.** $n$에 관한 귀납법을 쓴다. $n = 0$이면 조건이 없다. $n \ge 1$이고 $n - 1$에서 성립한다고 하자.

먼저 모든 $j \in \{1, \dots, n\}$에 대하여, $i \ne j$이면 $r_jx_i = 0$이고 $r_jx_j \ne 0$인 $r_j \in R$이 있음을 보인다. 번호를 바꾸어도 일차독립이므로 $j = n$이라 해도 된다. 그런 $r$이 없다고 하자. 곧
$$
\begin{aligned}
&rx_1 = \cdots = rx_{n-1} = 0 \text{이면} \\
&\quad rx_n = 0
\end{aligned}
$$
이라 하자. $x_1, \dots, x_{n-1}$도 일차독립이므로 귀납 가정에 의해 $M^{n-1}$의 모든 원소는 어떤 $r \in R$에 대하여 $(rx_1, \dots, rx_{n-1})$이다. $(rx_1, \dots, rx_{n-1}) = (r'x_1, \dots, r'x_{n-1})$이면 $r - r'$에 위의 조건을 써서 $rx_n = r'x_n$이다. 따라서
$$
g(rx_1, \dots, rx_{n-1}) = rx_n
$$
인 함수 $g : M^{n-1} \to M$이 정해지고, $g$는 $R$-준동형이다. 자기준동형환 항목의 (4)의 (i)에 의해 $\varphi_1, \dots, \varphi_{n-1} \in E$가 있어 $g(y) = \sum_{i=1}^{n-1} \varphi_i(y_i)$이다. $r = 1$로 두면 $x_n = \sum_{i=1}^{n-1} \varphi_ix_i$이므로 $x_1, \dots, x_n$이 일차독립이라는 것에 어긋난다. ($n = 1$이면 $M^0 = \{0\}$이고 이 등식은 $x_1 = 0$이다.)

이제 $y_1, \dots, y_n \in M$이라 하자. $M$은 단순가군이고 $r_jx_j \ne 0$이므로 단순가군의 (1)에 의해 $s_jr_jx_j = y_j$인 $s_j \in R$이 있다. $r = \sum_{j=1}^{n} s_jr_j$라 하면 $rx_i = \sum_j s_jr_jx_i = s_ir_ix_i = y_i$이다.

**3의 증명.** $x_1, \dots, x_n$이 왼쪽 $E$-가군 $M$을 생성한다고 하자. $f \in \operatorname{End}_E(M)$이면 (1)에 의해 모든 $i$에서 $f(x_i) = \lambda(r)(x_i)$인 $r \in R$이 있다. $f$와 $\lambda(r)$은 둘 다 $E$-준동형이고 생성하는 열에서 값이 같으므로 $f = \lambda(r)$이다. 핵이 $\operatorname{Ann}_R(M)$이므로 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]에 의해 동형을 얻는다.

$R$이 $k$-대수이면 $E$도 $k$-대수이고 $c \in k$는 $M$에 $c$배로 작용한다. 따라서 $k$ 위에서 $M$을 생성하는 유한 열은 $E$ 위에서도 $M$을 생성한다. $\lambda(cr) = c\lambda(r)$이므로 $\lambda$는 $k$-대수 준동형이다.

**4의 증명.** 단순가군은 반단순가군이므로 앞의 동형은 (3)이다. $M \ne \{0\}$이므로 $n \ge 1$이고, 나눗셈환 위의 가군의 (1)의 (iii)에 의해 왼쪽 $E$-가군으로 $M \cong E^n$이다. 자기준동형환 항목의 (1)의 (iii)과 (4)의 (iii)을 환 $E$에 쓰면 $\operatorname{End}_E(M) \cong \operatorname{End}_E(E^n) \cong M_{n \times n}(E^{\mathrm{op}})$이다. $k$-대수일 때는 그 항목의 (6)이다.
:::

## 예시와 반례

:::example[평면의 회전과 확대]
$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $R = \{aI_2 + bA : a, b \in \mathbb{R}\}$, $M = \mathbb{R}^2$이라 하겠습니다. $M$에는 불변인 직선이 없으므로 단순가군입니다. $E$는 $A$와 교환하는 실행렬 전체이고, 계산하면 $E = R$입니다. $M$은 $E$ 위에서 $1$차원입니다. (3)에 의해 $\operatorname{End}_E(M)$의 원소는 모두 $R$의 원소로 곱하는 것이고, 이것은 $M_{2 \times 2}(\mathbb{R})$보다 작습니다.
:::

:::counterexample[$\mathbb{R}$ 위에서만 일차독립이면 부족할 수 있다]
같은 $R$과 $M$에서 $e_1$, $e_2$는 $\mathbb{R}$ 위에서 일차독립이지만 $e_2 = Ae_1$이고 $A \in E$이므로 $E$ 위에서는 일차종속입니다. $re_1 = e_1$이고 $re_2 = 0$인 $r \in R$은 없습니다. $r = aI_2 + bA$이면 $re_1 = e_1$에서 $r = I_2$이기 때문입니다. (2)의 일차독립은 $E$ 위의 것이어야 합니다.
:::

:::counterexample[유한생성이 아니면 $\lambda$가 전사가 아닐 수 있다]
$V$를 [[polynomial-ring|다항식환]] $\mathbb{R}[X]$를 $\mathbb{R}$ 위의 벡터공간으로 본 것이라 하고, $i, j \ge 0$마다 $p$를 $\operatorname{coef}_j(p)X^i$로 보내는 선형사상을 $P_{i,j}$라 하겠습니다. $P_{i,j}$들의 유한 일차결합과 항등함수의 스칼라배를 더한 것 전체를 $R$이라 하면, $P_{i,j}P_{l,m}$은 $j = l$이면 $P_{i,m}$, 아니면 $0$이므로 $R$은 환입니다. $p \ne 0$이고 $\operatorname{coef}_j(p) = a \ne 0$이면 $a^{-1}P_{i,j}p = X^i$이므로 $V$는 단순가군입니다. $\varphi \in E$이면
$$
\begin{aligned}
\varphi(X^i) &= \varphi(P_{i,0}1) = P_{i,0}\varphi(1) \\
&= \operatorname{coef}_0(\varphi(1))X^i
\end{aligned}
$$
이므로 $E = \mathbb{R}$입니다. $X$를 곱하는 선형사상 $f$는 $\operatorname{End}_E(V)$에 속합니다. 그런데 $r \in R$이 항등함수의 $c$배와 $P_{i,j}$들의 유한 일차결합의 합이면, 충분히 큰 $m$에서 $rX^m = cX^m$입니다. $X \cdot X^m = X^{m+1}$이므로 $f$는 $R$의 원소로 곱하는 것이 아닙니다. (1)은 여기서도 성립합니다. 다항식 몇 개만 보면 $f$와 같은 $r$이 있습니다.
:::

## 확인 질문

:::check[(2)에서 $n = 1$이면 무엇을 말하는가?]
$x_1$이 일차독립이라는 것은 $x_1 \ne 0$이라는 것이므로, $0$이 아닌 원소는 $R$의 원소를 곱해 아무 원소로나 보낼 수 있다는 말입니다. 곧 $Rx_1 = M$이고, 단순가군의 판정 그 자체입니다.
:::

:::check[$k$가 체이고 $R = k$, $M = k^n$이면 $E$와 $\operatorname{End}_E(M)$은 무엇인가?]
$E = \operatorname{End}_k(k^n)$은 $n$차 행렬 전체와 동형입니다. $\operatorname{End}_E(k^n)$은 모든 행렬과 교환하는 선형사상 전체이고, (3)에 의해 $\lambda(k)$, 곧 스칼라배 전체입니다. 행렬환의 중심이 스칼라행렬뿐이라는 것과 같은 말입니다.
:::
