---
title: 몫환, 직곱, 행렬환의 근기
title_en: The Radical of Quotients, Products and Matrix Rings
aliases: [행렬환의 제이컵슨 근기, 몫환의 근기, 직곱의 근기, 근기를 법으로 한 가역원, Jacobson radical of a matrix ring, lifting units modulo the radical]
kind: theorem
field: ring-theory
msc: ["16N20", "16S50"]
level: undergrad
summary: 근기로 나눈 환은 근기가 0이고, 근기에 포함되는 아이디얼로 나누어도 가역원인지 아닌지가 달라지지 않는다. 직곱의 근기는 성분마다의 근기이고, 행렬환의 근기는 성분이 모두 근기에 속하는 행렬 전체이다.
requires: [ring, field, center-and-opposite-ring, jacobson-radical, division-ring, matrix-ring-over-a-ring, direct-product-of-rings, quotient-ring, ring-homomorphism, first-isomorphism-theorem-for-rings]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/Jacobson/Radical.lean:148, :152, :163, :177; Mathlib/RingTheory/Jacobson/Ideal.lean:437"
    checked: original
    note: "전사 준동형에 의한 근기의 상, 근기에 포함되는 아이디얼로 나눈 몫환의 근기, 근기로 나눈 환의 근기가 0 이라는 것, 근기에 포함되는 아이디얼로 나누어도 가역원인지가 그대로 읽힌다는 것이다. 마지막 것(Ideal.lean:437)은 가환환에서만 말한다. (1)과 (2)에 해당한다. 출처는 극대 왼쪽 아이디얼의 교집합으로 증명하고 이 항목은 원소로 증명한다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/LinearAlgebra/Matrix/Ideal.lean:99, :118, :377, :393"
    checked: original
    note: "행렬환의 근기를 정하는 정리이다. (4)에 해당한다. 출처는 성분 하나만 0 이 아닌 행렬부터 다루고, 이 항목은 열 하나만 0 이 아닐 수 있는 행렬을 한꺼번에 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. [[jacobson-radical|제이컵슨 근기]] $\operatorname{Jac}(R)$을 쓴다. 가역원은 [[field|가역원과 체]]의 것, 왼쪽 역원은 [[division-ring|나눗셈환]]의 것, 양쪽 아이디얼과 멱등원 $e$가 주는 환 $eRe$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. 행렬환과 $M_{n \times n}(I)$, $E_{i,j}$는 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이다.

1. (전사 준동형과 몫환)
   - (i) $R'$이 단위원 $1 \ne 0$을 갖는 환이고 $\varphi : R \to R'$이 $\varphi(1) = 1$인 전사 [[ring-homomorphism|환 준동형]]이면 $\varphi(\operatorname{Jac}(R)) \subseteq \operatorname{Jac}(R')$이다. 이에 더해 $\operatorname{Ker} \varphi \subseteq \operatorname{Jac}(R)$이면 $\varphi(\operatorname{Jac}(R)) = \operatorname{Jac}(R')$이고 $\varphi^{-1}(\operatorname{Jac}(R')) = \operatorname{Jac}(R)$이다. 특히 $\varphi$가 환 동형사상이면 그렇다.
   - (ii) $I$가 $R$의 양쪽 아이디얼이고 $I \subseteq \operatorname{Jac}(R)$이면 [[quotient-ring|몫환]] $R/I$의 근기는 $\operatorname{Jac}(R)/I$이다. 특히 $\operatorname{Jac}(R/\operatorname{Jac}(R)) = \{0\}$이다.
2. (가역원) $I$가 $R$의 양쪽 아이디얼이고 $I \subseteq \operatorname{Jac}(R)$이라 하자. $x \in R$이 왼쪽 역원을 갖는 것은 정확히 $x + I$가 $R/I$에서 왼쪽 역원을 가질 때이고, $x$가 $R$의 가역원인 것은 정확히 $x + I$가 $R/I$의 가역원일 때이다.
3. (직곱) $h$가 자연수이고 $R_1, \dots, R_h$가 단위원 $1 \ne 0$을 갖는 환의 열이면, [[direct-product-of-rings|환의 직곱]]에서
   $$
   \begin{aligned}
   &\operatorname{Jac}\Bigl(\prod_{i=1}^{h} R_i\Bigr) \\
   &\quad = \prod_{i=1}^{h} \operatorname{Jac}(R_i)
   \end{aligned}
   $$
   이다. 오른쪽은 모든 $i$에서 $i$번째 성분이 $\operatorname{Jac}(R_i)$에 속하는 원소 전체이다.
4. (행렬환) $n$이 자연수이면 $\operatorname{Jac}(M_{n \times n}(R)) = M_{n \times n}(\operatorname{Jac}(R))$이다.
5. (멱등원) $e \in R$이 $0$이 아닌 멱등원이면
   $$
   \begin{aligned}
   \operatorname{Jac}(eRe) &= eRe \cap \operatorname{Jac}(R) \\
   &= \{exe : x \in \operatorname{Jac}(R)\}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. We use the Jacobson radical $\operatorname{Jac}(R)$. Units are those of the entry on units and fields, left inverses are those of the entry on division rings, and two-sided ideals and the ring $eRe$ given by an idempotent $e$ are those of the entry on the center and the opposite ring. Matrix rings, $M_{n \times n}(I)$ and $E_{i,j}$ are those of the entry on matrix rings over a ring.

1. (Surjective homomorphisms and quotient rings)
   - (i) If $R'$ is a ring with identity $1 \ne 0$ and $\varphi : R \to R'$ is a surjective ring homomorphism with $\varphi(1) = 1$, then $\varphi(\operatorname{Jac}(R)) \subseteq \operatorname{Jac}(R')$. If moreover $\operatorname{Ker} \varphi \subseteq \operatorname{Jac}(R)$, then $\varphi(\operatorname{Jac}(R)) = \operatorname{Jac}(R')$ and $\varphi^{-1}(\operatorname{Jac}(R')) = \operatorname{Jac}(R)$. In particular this holds when $\varphi$ is a ring isomorphism.
   - (ii) If $I$ is a two-sided ideal of $R$ with $I \subseteq \operatorname{Jac}(R)$, then the radical of the quotient ring $R/I$ is $\operatorname{Jac}(R)/I$. In particular $\operatorname{Jac}(R/\operatorname{Jac}(R)) = \{0\}$.
2. (Units) Let $I$ be a two-sided ideal of $R$ with $I \subseteq \operatorname{Jac}(R)$. An element $x \in R$ has a left inverse exactly when $x + I$ has a left inverse in $R/I$, and $x$ is a unit of $R$ exactly when $x + I$ is a unit of $R/I$.
3. (Direct products) If $h$ is a natural number and $R_1, \dots, R_h$ are rings with identity $1 \ne 0$, then in the direct product of rings
   $$
   \begin{aligned}
   &\operatorname{Jac}\Bigl(\prod_{i=1}^{h} R_i\Bigr) \\
   &\quad = \prod_{i=1}^{h} \operatorname{Jac}(R_i).
   \end{aligned}
   $$
   The right-hand side consists of all elements whose $i$-th component lies in $\operatorname{Jac}(R_i)$ for every $i$.
4. (Matrix rings) If $n$ is a natural number, then $\operatorname{Jac}(M_{n \times n}(R)) = M_{n \times n}(\operatorname{Jac}(R))$.
5. (Idempotents) If $e \in R$ is a nonzero idempotent, then
   $$
   \begin{aligned}
   \operatorname{Jac}(eRe) &= eRe \cap \operatorname{Jac}(R) \\
   &= \{exe : x \in \operatorname{Jac}(R)\}.
   \end{aligned}
   $$
:::

## 직관

근기는 환에서 떼어 내고 싶은 부분입니다. 떼어 낸 뒤에 또 떼어 낼 것이 생기면 곤란한데, (1)은 그런 일이 없다고 말합니다. $R/\operatorname{Jac}(R)$의 근기는 $\{0\}$입니다.

(2)는 떼어 내도 잃지 않는 것이 무엇인지 말합니다. $x$가 가역원인지는 $x$를 근기로 나눈 몫에서 보아도 알 수 있습니다. 숫자의 끝자리만 보고 홀수인지 아는 것과 비슷합니다. $\mathbb{Z}_8$에서 $[a]$가 가역원인지는 $a$가 홀수인지, 곧 근기 $\{[0], [2], [4], [6]\}$으로 나눈 몫 $\mathbb{Z}_2$에서 $0$이 아닌지로 정해집니다.

(3)과 (4)는 근기를 실제로 셈하게 해 줍니다. 행렬환에서는 성분마다 $R$의 근기를 넣으면 됩니다. $R$이 나눗셈환이면 근기가 $\{0\}$이므로 행렬환의 근기도 $\{O\}$입니다.

## 증명

:::idea
$x$의 상이 $R/I$에서 왼쪽 역원을 가지면 $yx = 1 - j$, $j \in I$이고, $1 - j$는 가역원이다. 행렬환에서는 열 하나만 $0$이 아닐 수 있는 행렬 $X$에 대해 $I_n - X$의 왼쪽 역행렬을 적는다.
:::

:::hint
(4)에서 $X$가 $l$번째 열 말고는 모두 $0$이고 그 열의 성분이 $x_1, \dots, x_n$이면, $E_{i,l}X = x_lE_{i,l}$이다. $I_n + \sum_i y_iE_{i,l}$ 꼴의 왼쪽 역행렬을 찾아보라.
:::

:::hint
(5)에서 $x \in eRe$이면 $ex = x = xe$이다. $1 - rx$의 역원과 $e - (ere)x$의 역원 사이를 오가 보라.
:::

:::proof
$J = \operatorname{Jac}(R)$로 쓴다.

**2의 증명.** $yx = 1$이면 $(y + I)(x + I) = 1 + I$이다. 거꾸로 $(y + I)(x + I) = 1 + I$이면 $j = 1 - yx \in I \subseteq J$이고 $yx = 1 - j$는 [[jacobson-radical|제이컵슨 근기]]의 (2)의 (i)에 의해 가역원이다. 따라서 $(1 - j)^{-1}y$가 $x$의 왼쪽 역원이다. $x + I$가 가역원이라 하고 $y + I$를 그 역원이라 하자. 방금 보인 대로 $x$는 왼쪽 역원을 갖고, $1 - xy \in I$이므로 $xy$도 가역원이고 $y(xy)^{-1}$이 $x$의 오른쪽 역원이다. [[division-ring|나눗셈환]]의 (2)의 (i)에 의해 $x$는 가역원이다.

**1의 증명.** (i) $x \in J$이고 $r' \in R'$이라 하자. $\varphi(r) = r'$인 $r$과 $u(1 - rx) = 1$인 $u$가 있으므로 $\varphi(u)(1 - r'\varphi(x)) = 1$이다. 따라서 $\varphi(x) \in \operatorname{Jac}(R')$이다.

$K = \operatorname{Ker} \varphi \subseteq J$라 하고 $\varphi(x) \in \operatorname{Jac}(R')$이라 하자. $r \in R$이면 $\varphi(1 - rx)$는 왼쪽 역원을 갖는다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 $R/K \cong R'$이므로 $(1 - rx) + K$도 왼쪽 역원을 갖고, (2)에 의해 $1 - rx$도 그렇다. 따라서 $x \in J$이고 $\varphi^{-1}(\operatorname{Jac}(R')) \subseteq J$이다. 반대쪽 포함은 첫 문장이다. $\varphi$가 전사이므로 $\operatorname{Jac}(R') = \varphi(\varphi^{-1}(\operatorname{Jac}(R'))) = \varphi(J)$이다.

(ii) $I \subseteq J \ne R$이므로 $R/I$는 $1 \ne 0$인 환이다. (i)을 표준 준동형 $R \to R/I$에 쓰면 된다. 둘째 문장은 $I = J$인 때이다.

**3의 증명.** $x = (x_1, \dots, x_h)$라 하자. $x$가 직곱의 근기에 속하는 것은 모든 $r = (r_1, \dots, r_h)$에서 $1 - rx$가 왼쪽 역원을 갖는 것이다. 곱셈을 성분마다 하므로 이것은 모든 $i$에서 $1 - r_ix_i$가 왼쪽 역원을 갖는 것이다. $r_1, \dots, r_h$는 서로 상관없이 잡을 수 있으므로 이것은 모든 $i$에서 $x_i \in \operatorname{Jac}(R_i)$라는 것과 같다.

**4의 증명.** $S = M_{n \times n}(R)$이라 하자. [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (ii)에 의해 $\operatorname{Jac}(S) = M_{n \times n}(I)$인 $R$의 양쪽 아이디얼 $I$가 있다. $x \in I$, $r \in R$이라 하자. $xE_{1,1} \in \operatorname{Jac}(S)$이므로 $U(I_n - rxE_{1,1}) = I_n$인 $U \in S$가 있다. 양쪽의 $(1, 1)$ 성분을 비교하면 $U_{1,1}(1 - rx) = 1$이다. 따라서 $x \in J$이고 $\operatorname{Jac}(S) \subseteq M_{n \times n}(J)$이다.

거꾸로 $1 \le l \le n$일 때, $l$번째 열의 성분은 $J$에 속하고 다른 성분은 모두 $0$인 행렬 전체를 $\mathcal{L}_l$이라 하자. $J$가 왼쪽 아이디얼이므로 $\mathcal{L}_l$은 $S$의 왼쪽 아이디얼이다. $X = \sum_{i=1}^{n} x_iE_{i,l} \in \mathcal{L}_l$이라 하자. $x_l \in J$이므로 $w = (1 - x_l)^{-1}$이 있다. $Y = I_n + \sum_{i=1}^{n} x_iwE_{i,l}$이라 하면 $E_{i,l}X = x_lE_{i,l}$이므로
$$
\begin{aligned}
&Y(I_n - X) = I_n + \sum_{i=1}^{n} c_iE_{i,l}, \\
&c_i = -x_i + x_iw - x_iwx_l \\
&\quad\ = -x_i + x_iw(1 - x_l) = 0
\end{aligned}
$$
이다. 곧 $\mathcal{L}_l$의 모든 원소 $X$에서 $I_n - X$는 왼쪽 역원을 가지므로, 제이컵슨 근기의 (2)의 (ii)에 의해 $\mathcal{L}_l \subseteq \operatorname{Jac}(S)$이다. $M_{n \times n}(J)$의 모든 원소는 $\mathcal{L}_1, \dots, \mathcal{L}_n$의 원소를 하나씩 더한 것이므로 $M_{n \times n}(J) \subseteq \operatorname{Jac}(S)$이다.

**5의 증명.** $x \in eRe$이면 $x = exe$이므로 $eRe \cap J = \{exe : x \in J\}$이다($J$는 양쪽 아이디얼이다). $x \in eRe \cap J$이고 $r \in eRe$라 하자. $u(1 - rx) = 1$인 $u \in R$을 잡으면 $rx = (rx)e$이므로 $(1 - rx)e = e - rx = e(e - rx)$이고
$$
\begin{aligned}
(eue)(e - rx) &= eu(1 - rx)e \\
&= e
\end{aligned}
$$
이다. 따라서 $x \in \operatorname{Jac}(eRe)$이다.

거꾸로 $x \in \operatorname{Jac}(eRe)$이고 $r \in R$이라 하자. $ex = x$이므로 $(ere)x = erx$이고, $v(e - erx) = e$인 $v \in eRe$가 있다. $ve = v$이므로 $v(1 - rx) = v(e - erx) = e$이다. $xe = x$이므로
$$
\begin{aligned}
&(1 + rxv)(1 - rx) \\
&\quad = 1 - rx + rxe = 1
\end{aligned}
$$
이다. 따라서 $x \in J$이다.
:::

## 예시와 반례

:::example[$M_{2 \times 2}(\mathbb{Z}_4)$의 근기]
$\operatorname{Jac}(\mathbb{Z}_4) = \{[0], [2]\}$입니다. (4)에 의해 $M_{2 \times 2}(\mathbb{Z}_4)$의 근기는 모든 성분이 $[0]$이거나 $[2]$인 행렬 $16$개입니다. 근기로 나눈 몫은 $M_{2 \times 2}(\mathbb{Z}_2)$와 동형입니다. (2)에 의해 $\mathbb{Z}_4$ 위의 $2 \times 2$ 행렬이 가역인지는 성분을 $\mathbb{Z}_2$로 옮긴 행렬이 가역인지로 정해집니다.
:::

:::counterexample[전사 준동형이 근기를 근기 위로 보내지 않는 예]
정수를 $\mathbb{Z}_4$의 원소로 보내는 준동형 $\mathbb{Z} \to \mathbb{Z}_4$는 전사입니다. $\operatorname{Jac}(\mathbb{Z}) = \{0\}$의 상은 $\{[0]\}$이지만 $\operatorname{Jac}(\mathbb{Z}_4) = \{[0], [2]\}$입니다. 핵 $4\mathbb{Z}$가 $\mathbb{Z}$의 근기에 포함되지 않기 때문에 (1)의 (i)의 둘째 문장을 쓸 수 없습니다.
:::

:::counterexample[부분환의 근기]
$1$을 품는 부분환 $S \subseteq R$에서 $S \cap \operatorname{Jac}(R)$과 $\operatorname{Jac}(S)$는 다를 수 있습니다. $R = \mathbb{Q}$이고 $S$가 분모를 홀수로 쓸 수 있는 유리수 전체이면 $\operatorname{Jac}(\mathbb{Q}) = \{0\}$이지만 $2 \in \operatorname{Jac}(S)$입니다. $r \in S$이면 $1 - 2r$은 분자와 분모를 모두 홀수로 쓸 수 있어 $S$에서 가역원이기 때문입니다. (5)의 $eRe$에서는 이런 일이 없습니다.
:::

## 확인 질문

:::check[$\operatorname{Jac}(R) = \{0\}$이면 $\operatorname{Jac}(M_{n \times n}(R))$은 무엇인가?]
(4)에 의해 $M_{n \times n}(\{0\}) = \{O\}$입니다. 예를 들어 $M_{n \times n}(\mathbb{Z})$의 근기는 $\{O\}$입니다. $\mathbb{Z}$는 반단순환이 아니지만 근기는 $\{0\}$입니다.
:::

:::check[$k$가 체일 때 $\mathbb{Z}_4 \times k$에서 $([1], 0)$과 $([3], 1)$은 가역원인가?]
근기는 (3)에 의해 $\{[0], [2]\} \times \{0\}$이고 몫은 $\mathbb{Z}_2 \times k$와 동형입니다. 두 원소의 상은 $([1], 0)$과 $([1], 1)$이므로 (2)에 의해 앞의 것은 가역원이 아니고 뒤의 것은 가역원입니다.
:::
