---
title: 체 위의 사원수 대수
title_en: Quaternion Algebras over a Field
aliases: [일반 사원수 대수, 일반화된 사원수 대수, quaternion algebra, generalized quaternion algebra]
kind: definition
field: ring-theory
msc: ["16K20", "11R52"]
level: undergrad
summary: 표수가 2가 아닌 체에서 제곱이 정해진 두 원소가 서로 부호만 바꾸며 교환하도록 만든 4차원 대수를 사원수 대수라 한다. 이런 대수가 있다는 것, 그 관계를 만족하는 두 원소가 있는 대수에는 언제나 들어간다는 것, 중심 단순 대수라는 것을 증명하고 실수의 사원수와 2×2 행렬대수가 그 예임을 보인다.
requires: [field, characteristic-of-a-ring, center-and-opposite-ring, tensor-algebra, polynomial-ring, basis-of-quotient-of-polynomial-ring, matrix-ring-over-a-ring, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, simple-ring, central-simple-algebra, splitting-by-a-finite-extension, base-change-of-an-algebra, ring-homomorphism, quaternion, division-ring]
proof: full
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Definition 7.1, Theorem 7.2, p.83–84; Definition 7.4, Remark 7.5, p.84–85; Lemma 7.12, p.86"
    checked: original
    note: "출처는 4차원 중심 단순 대수를 사원수 대수라 하고, 두 원소로 만든 기저가 있다는 것을 정리로 증명한다. 이 항목은 기저와 곱셈표가 있는 대수를 사원수 대수라 하고, 두 정의가 같다는 것은 이 항목의 진술에 넣지 않는다. 있다는 것을 출처는 곱셈표를 적고 직접 계산하면 된다고 말하며, 이 항목은 가환환 위의 2×2 행렬 안에서 찾는다. 그 행렬은 Remark 7.5 의 c)에서 출처가 나눗셈대수를 이차 확대체 위의 행렬환에 넣는 것과 같은 발상이고, 여기서는 a 가 제곱일 때도 쓰려고 체 대신 다항식환의 몫환을 쓴다. (4)의 같은 대수들 가운데 (b, a), 제곱을 곱한 것, (1, a) 는 Lemma 7.12 의 a)–c)에 있고 출처는 노름 형식으로 보인다. 예시 '행렬대수를 보는 두 방법'에서 제곱이 단위행렬인 두 행렬은 Theorem 7.2 의 증명이 행렬대수에서 고르는 것과 같다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "5절 Constructive rereading of a proof by Becher, Some results about quaternion algebras, Theorem 5.2 (1)–(3), p.12"
    checked: original
    note: "기저와 곱셈표로 정하는 방식과 (4)의 진술이다. 출처의 네 번째 기저 γ 는 이 항목의 l 이고, 출처는 중심 단순 대수라는 것과 Theorem 5.2 를 증명 없이 적는다. 첫째 확인 질문의 동형은 Theorem 5.2 의 (2)에 있다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/Algebra/QuaternionBasis.lean:42, 114, 125, 142, 180"
    checked: original
    note: "(2)의 보편 성질이다. 출처는 세 원소 i, j, k 와 관계식을 묶은 구조가 사원수 대수에서 나가는 대수 준동형과 일대일로 대응한다는 것을 가환환 위에서, 계수가 셋인 더 일반적인 곱셈으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $a, b \in k^{\times}$라 하자. $k^{\times}$는 $k$의 $0$이 아닌 원소 전체이다. $k$-대수와 $k \subseteq Z(A)$로 보는 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 것이고, 기저와 차원은 [[basis-over-a-field|체 위의 기저와 좌표]]와 [[dimension-over-a-field|체 위의 차원]]의 것이다. 중심 단순 대수는 [[central-simple-algebra|중심 단순 대수]], 차수 $\deg$는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]], 스칼라 확대는 [[base-change-of-an-algebra|대수의 스칼라 확대]], 행렬대수 $M_{2 \times 2}(k)$는 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이다.

**사원수 대수.** 벡터공간 $k^4$의 표준기저를 차례로 $1$, $i$, $j$, $l$로 쓴다. $k^4$에 다음을 만족하고 자리마다 $k$-선형인 곱셈을 준다. $1$은 양쪽에서 곱해도 상대를 바꾸지 않고, $i$, $j$, $l$의 곱은 다음 표와 같다. 왼쪽 원소가 왼쪽 인수, 위쪽 원소가 오른쪽 인수이다.
$$
\begin{array}{r|ccc}
 & i & j & l \\ \hline
i & a & l & aj \\
j & -l & b & -bi \\
l & -aj & bi & -ab
\end{array}
$$
표의 $a$, $b$, $-ab$는 $a1$, $b1$, $-ab1$이다. 이 곱셈을 준 $k^4$를 $\operatorname{Quat}_k(a, b)$로 쓴다. 어떤 $a, b \in k^{\times}$에 대한 $\operatorname{Quat}_k(a, b)$와 동형인 $k$-대수를 $k$ 위의 **사원수 대수**(quaternion algebra)라 한다.

다음이 성립한다. $Q = \operatorname{Quat}_k(a, b)$이다.

1. (대수이다) $Q$는 단위원이 $1$인 $4$차원 $k$-대수이고
   $$
   \begin{gathered}
   i^2 = a, \quad j^2 = b, \\
   ij = l = -ji
   \end{gathered}
   $$
   이다.
2. (보편 성질) $A$가 $k$-대수이고 $x, y \in A$가 $x^2 = a$, $y^2 = b$, $xy = -yx$를 만족한다고 하자.
   - (i) $f(i) = x$, $f(j) = y$인 $k$-대수 준동형 $f : Q \to A$가 정확히 하나 있고, $f$는 단사이다. 따라서 $1, x, y, xy$는 $k$ 위에서 일차독립이다.
   - (ii) $\dim_k A = 4$이면 $f$는 동형사상이고 $1, x, y, xy$는 $A$의 기저이다.
3. (중심 단순 대수) $Q$는 $k$ 위의 중심 단순 대수이고 $\deg Q = 2$이다.
4. (같은 대수) $s, t \in k^{\times}$이면 $k$-대수로서 다음이 성립한다.
   - (i) $Q \cong \operatorname{Quat}_k(b, a)$이고 $Q \cong \operatorname{Quat}_k(a, -ab)$이다.
   - (ii) $Q \cong \operatorname{Quat}_k(as^2, bt^2)$이다.
   - (iii) $\operatorname{Quat}_k(1, b) \cong M_{2 \times 2}(k)$이다. 따라서 $a$나 $b$가 $k$의 원소의 제곱이면 $Q \cong M_{2 \times 2}(k)$이다.
5. (실수와 스칼라 확대)
   - (i) $\mathbb{R}$-대수로서 $\operatorname{Quat}_{\mathbb{R}}(-1, -1) \cong \mathbf{H}$이다. $\mathbf{H}$는 [[quaternion|사원수]] 전체이고, 동형사상은 $i$, $j$, $l$을 $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$로 보낸다.
   - (ii) $K$가 체이고 $\eta : k \to K$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $K$의 표수도 $2$가 아니고 $K$-대수로서
     $$
     Q_K \cong \operatorname{Quat}_K(\eta(a), \eta(b))
     $$
     이다. 동형사상은 $\operatorname{Quat}_K(\eta(a), \eta(b))$의 $i$, $j$, $l$을 $1 \otimes i$, $1 \otimes j$, $1 \otimes l$로 보낸다.
:::

:::english
Let $k$ be a field of characteristic different from $2$ and let $a, b \in k^{\times}$, where $k^{\times}$ is the set of nonzero elements of $k$. $k$-algebras and the convention $k \subseteq Z(A)$ are those of (6) of the entry on the center and the opposite ring, and bases and dimension are those of the entries over a field. Central simple algebras, the degree $\deg$, base change and the matrix algebra $M_{2 \times 2}(k)$ are those of the corresponding entries.

**Quaternion algebras.** Write $1$, $i$, $j$, $l$ for the standard basis of the vector space $k^4$, in this order. Give $k^4$ the multiplication that is $k$-linear in each place and satisfies the following: multiplying by $1$ on either side changes nothing, and the products of $i$, $j$, $l$ are given by the table below, with the left factor on the left and the right factor on top.
$$
\begin{array}{r|ccc}
 & i & j & l \\ \hline
i & a & l & aj \\
j & -l & b & -bi \\
l & -aj & bi & -ab
\end{array}
$$
Here $a$, $b$, $-ab$ stand for $a1$, $b1$, $-ab1$. The space $k^4$ with this multiplication is denoted by $\operatorname{Quat}_k(a, b)$. A $k$-algebra isomorphic to $\operatorname{Quat}_k(a, b)$ for some $a, b \in k^{\times}$ is called a **quaternion algebra** over $k$.

The following hold, where $Q = \operatorname{Quat}_k(a, b)$.

1. (It is an algebra) $Q$ is a $k$-algebra of dimension $4$ with identity $1$, and
   $$
   \begin{gathered}
   i^2 = a, \quad j^2 = b, \\
   ij = l = -ji.
   \end{gathered}
   $$
2. (Universal property) Let $A$ be a $k$-algebra and suppose that $x, y \in A$ satisfy $x^2 = a$, $y^2 = b$ and $xy = -yx$.
   - (i) There is exactly one homomorphism of $k$-algebras $f : Q \to A$ with $f(i) = x$ and $f(j) = y$, and $f$ is injective. Hence $1, x, y, xy$ are linearly independent over $k$.
   - (ii) If $\dim_k A = 4$, then $f$ is an isomorphism and $1, x, y, xy$ is a basis of $A$.
3. (Central simple) $Q$ is a central simple algebra over $k$, and $\deg Q = 2$.
4. (Equal algebras) If $s, t \in k^{\times}$, the following hold as $k$-algebras.
   - (i) $Q \cong \operatorname{Quat}_k(b, a)$ and $Q \cong \operatorname{Quat}_k(a, -ab)$.
   - (ii) $Q \cong \operatorname{Quat}_k(as^2, bt^2)$.
   - (iii) $\operatorname{Quat}_k(1, b) \cong M_{2 \times 2}(k)$. Hence $Q \cong M_{2 \times 2}(k)$ if $a$ or $b$ is the square of an element of $k$.
5. (The reals and base change)
   - (i) As $\mathbb{R}$-algebras, $\operatorname{Quat}_{\mathbb{R}}(-1, -1) \cong \mathbf{H}$. Here $\mathbf{H}$ is the ring of all quaternions, and the isomorphism sends $i$, $j$, $l$ to $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$.
   - (ii) If $K$ is a field and $\eta : k \to K$ is a ring homomorphism with $\eta(1) = 1$, then the characteristic of $K$ is also different from $2$ and, as $K$-algebras,
     $$
     Q_K \cong \operatorname{Quat}_K(\eta(a), \eta(b)).
     $$
     The isomorphism sends $i$, $j$, $l$ of $\operatorname{Quat}_K(\eta(a), \eta(b))$ to $1 \otimes i$, $1 \otimes j$, $1 \otimes l$.
:::

## 직관

실수의 사원수 $\mathbf{H}$에서 $\mathbf{i}^2 = -1$, $\mathbf{j}^2 = -1$의 두 $-1$을 다른 수로 바꾸면 어떻게 될까요? 남은 규칙은 $ij = -ji$ 하나이고, 곱셈표의 나머지는 이 세 규칙에서 저절로 나옵니다. 이를테면 $il = i(ij) = i^2j = aj$입니다. 그래서 사원수 대수를 다룰 때는 표를 외우지 않고 세 규칙만 기억하면 됩니다.

(2)는 이것을 정확히 말한 것입니다. 어떤 $k$-대수에서든 세 규칙을 만족하는 $x$, $y$를 찾으면 그 안에 $\operatorname{Quat}_k(a, b)$가 통째로 들어 있습니다. $4$차원 대수라면 두 원소를 찾는 것만으로 어떤 대수인지 알게 됩니다. (4)와 (5)는 모두 알맞은 두 원소를 찾는 일입니다.

$a$와 $b$를 바꾸면 대수가 달라질 수도 있고 그대로일 수도 있습니다. $a$에 제곱을 곱하는 것은 $i$를 늘이는 일일 뿐이므로 대수가 바뀌지 않습니다. 또 $a$가 제곱이면 행렬대수가 되어, $\mathbf{H}$와 달리 $0$이 아닌데 곱하면 $0$이 되는 원소들이 생깁니다.

표수가 $2$이면 $-1 = 1$이라 규칙 $ij = -ji$가 $i$와 $j$가 교환한다는 말이 되어 버립니다. 그래서 이 정의에서는 표수가 $2$인 체를 뺍니다.

## 증명

:::idea
결합법칙을 표에서 하나씩 확인하는 대신, 이미 환인 $2 \times 2$ 행렬 속에 같은 표를 만족하는 네 원소를 놓는다. 단순하고 중심이 $k$뿐이라는 것은 $i$와 $j$를 양쪽에서 곱해 계수의 부호를 바꾸어 더하면 보인다. 이때 $2$로 나눈다.
:::

:::hint
$X^2 - a$로 나눈 몫환 $S$에서 $X$의 잉여류를 $\theta$라 하고, $i$를 $\operatorname{diag}(\theta, -\theta)$에 대응시켜 본다. $a$가 제곱이어도 $S$는 가환환이다.
:::

:::hint
(3)에서 $a^{-1}iqi$의 계수는 $q$의 계수와 부호가 어떻게 다른가?
:::

:::hint
(4)에서 $Q \cong \operatorname{Quat}_k(a, -ab)$를 보이려면 $i$와 $l$을 본다.
:::

:::proof
$2 = 1 + 1 \in k$는 $0$이 아니므로 역원이 있다.

**1의 증명.** $S = k[X]/(X^2 - a)k[X]$라 하고 $X$의 잉여류를 $\theta$라 하자. $k[X]$는 [[polynomial-ring|다항식환]]이다. [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 $1, \theta$는 $k$ 위의 벡터공간 $S$의 기저이고, $\theta^2 = a$이다. 특히 $S \ne \{0\}$이고, 환의 중심과 중심화, 반대환의 (6)의 (iv)에 의해 $S$는 가환환인 $k$-대수이다. $S$가 체인지는 쓰지 않는다. 환 위의 행렬환의 (8)에 의해 $M_{2 \times 2}(S)$는 $k$-대수이다. 그 원소
$$
\begin{gathered}
I = \begin{pmatrix} \theta & 0 \\ 0 & -\theta \end{pmatrix}, \quad
J = \begin{pmatrix} 0 & b \\ 1 & 0 \end{pmatrix}, \\
L = IJ = \begin{pmatrix} 0 & b\theta \\ -\theta & 0 \end{pmatrix}
\end{gathered}
$$
를 둔다. 직접 곱하면 $I^2 = a$, $J^2 = b$이고
$$
JI = \begin{pmatrix} 0 & -b\theta \\ \theta & 0 \end{pmatrix} = -L
$$
이다. 이제 $k$-대수의 결합법칙과 $IJ = L = -JI$를 쓰면
$$
\begin{aligned}
IL &= I^2J = aJ, \\
LI &= -JI^2 = -aJ, \\
LJ &= IJ^2 = bI, \\
JL &= -J^2I = -bI, \\
L^2 &= (IJ)L = I(JL) \\
&= -bI^2 = -ab
\end{aligned}
$$
이다. 이 다섯 등식을 이끄는 데는 $I^2 = a$, $J^2 = b$, $IJ = L = -JI$만 썼다. 이 계산을 (†)라 하자.

$x, y, z, w \in k$일 때 $x1 + yi + zj + wl$을
$$
\begin{aligned}
&xI_2 + yI + zJ + wL \\
&\quad = \begin{pmatrix} x + y\theta & b(z + w\theta) \\ z - w\theta & x - y\theta \end{pmatrix}
\end{aligned}
$$
로 보내는 함수 $\Psi : k^4 \to M_{2 \times 2}(S)$는 $k$-선형사상이다. 오른쪽이 $O$이면 첫째 열에서 $x + y\theta = 0$, $z - w\theta = 0$이고 $1, \theta$가 기저이므로 $x = y = z = w = 0$이다. 곧 $\Psi$는 단사이다. 표와 (†)에 의해 기저의 원소 $u$, $v$마다 $\Psi(uv) = \Psi(u)\Psi(v)$이고, 두 쪽이 $u$와 $v$ 각각에 대하여 선형이므로 이 등식은 모든 $u, v \in k^4$에서 성립한다.

$u, v, w \in k^4$이면 $\Psi((uv)w) = \Psi(u)\Psi(v)\Psi(w) = \Psi(u(vw))$이고 $\Psi$가 단사이므로 $(uv)w = u(vw)$이다. 분배법칙과 $(cu)v = c(uv) = u(cv)$($c \in k$)는 곱셈이 자리마다 선형이라는 것이고, $1$은 정의에 의해 단위원이다. 따라서 $k^4$는 이 곱셈으로 단위원을 갖는 환이고, [[tensor-algebra|텐서 대수]]의 (1)의 (ii)에 의해 $k$-대수이다. 차원은 $4$이고, 세 등식은 표에 있다.

**3의 증명.** $q = x + yi + zj + wl \in Q$라 하자($x, y, z, w \in k$). 표에 의해
$$
\begin{aligned}
iq - qi &= 2wa\,j + 2z\,l, \\
jq - qj &= -2wb\,i - 2y\,l
\end{aligned}
$$
이다. $q \in Z(Q)$이면 두 식이 모두 $0$이고, $2$와 $a$는 $0$이 아니므로 $z = w = 0$, $y = 0$이다. 곧 $q = x \in k$이다. 거꾸로 $k \subseteq Z(Q)$이므로 $Z(Q) = k$이다.

$\mathfrak{a} \ne \{0\}$이 $Q$의 양쪽 아이디얼이고 $q = x + yi + zj + wl \in \mathfrak{a}$가 $0$이 아니라 하자. $qi$, $qj$, $ql$의 기저 원소 $1$의 계수는 차례로 $ay$, $bz$, $-abw$이다. $x$, $y$, $z$, $w$ 가운데 $0$이 아닌 것이 있으므로 $q$, $qi$, $qj$, $ql$ 가운데 $1$의 계수가 $0$이 아닌 것이 있고, 넷은 모두 $\mathfrak{a}$에 속한다. 그것으로 $q$를 바꾸어 $x \ne 0$이라 하자. 표에 의해 $i1i = a$, $iii = ai$, $iji = -aj$, $ili = -al$이므로
$$
a^{-1}iqi = x + yi - zj - wl
$$
이고, $q' = q + a^{-1}iqi = 2x + 2yi \in \mathfrak{a}$이다. $jij = -bi$이므로 $b^{-1}jq'j = 2x - 2yi$이고, 따라서 $q' + b^{-1}jq'j = 4x \in \mathfrak{a}$이다. $4x$는 $k$의 $0$이 아닌 원소이므로 가역원이고 $\mathfrak{a} = Q$이다. 곧 $Q$는 [[simple-ring|단순환]]이다. $Q$는 유한차원이므로 중심 단순 대수이고, $\dim_k Q = 4 = 2^2$이므로 유한 확대에서의 분해와 차수의 (2)에 의해 $\deg Q = 2$이다.

**2의 증명.** (i) $z = xy$로 두자. $1 \in Q$를 $1 \in A$로, $i$, $j$, $l$을 $x$, $y$, $z$로 보내는 $k$-선형사상을 $f : Q \to A$라 하자. $x^2 = a$, $y^2 = b$, $xy = z = -yx$이므로 (†)에서 $I$, $J$, $L$을 $x$, $y$, $z$로 바꾼 등식이 $A$에서 성립한다. 따라서 기저의 원소 $u$, $v$마다 $f(uv) = f(u)f(v)$이고, 두 쪽이 자리마다 선형이므로 $f$는 환 준동형이다. 텐서 대수의 (1)의 (iii)에 의해 $f$는 $k$-대수 준동형이다. $f'$도 $f'(i) = x$, $f'(j) = y$인 $k$-대수 준동형이면 $f'(1) = 1$, $f'(l) = f'(i)f'(j) = xy$이므로 $f' = f$이다. (3)에 의해 $Q$는 단순환이므로 단순환의 (4)에 의해 $f$는 단사이다. 단사인 선형사상은 일차독립인 열을 일차독립인 열로 보내므로 $1, x, y, xy$는 일차독립이다.

(ii) $\dim_k Q = 4 = \dim_k A$이고 $f$가 단사이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $f$는 전단사이고 기저를 기저로 보낸다.

**4의 증명.** 모두 (2)의 (ii)를 $4$차원인 대수에 쓴다. (i) $Q$에서 $x = j$, $y = i$로 두면 $x^2 = b$, $y^2 = a$, $xy = -yx$이므로 $\operatorname{Quat}_k(b, a) \cong Q$이다. $x = i$, $y = l$로 두면 $x^2 = a$, $y^2 = -ab$이고 표에 의해 $il = aj = -li$이므로 $\operatorname{Quat}_k(a, -ab) \cong Q$이다.

(ii) $x = si$, $y = tj$로 두면 $x^2 = as^2$, $y^2 = bt^2$이고 $xy = st\,ij = -yx$이다.

(iii) $M_{2 \times 2}(k)$는 $4$차원이다. 그 원소 $x = \operatorname{diag}(1, -1)$과
$$
y = \begin{pmatrix} 0 & b \\ 1 & 0 \end{pmatrix}
$$
에 대하여 $x^2 = 1$, $y^2 = b$이고
$$
xy = \begin{pmatrix} 0 & b \\ -1 & 0 \end{pmatrix} = -yx
$$
이다. $a = s^2$이면 $s \ne 0$이고 (ii)에 의해 $Q \cong \operatorname{Quat}_k(1, b)$이다. $b$가 제곱이면 (i)에 의해 $a$와 $b$를 바꾸어 같은 결론을 얻는다.

**5의 증명.** (i) [[division-ring|나눗셈환]]의 (5)에 의해 $\mathbf{H}$는 $4$차원 $\mathbb{R}$-대수이고, 사원수의 (3)에 의해 $\mathbf{i}^2 = \mathbf{j}^2 = -\mathbf{1}$, $\mathbf{i}\mathbf{j} = \mathbf{k} = -\mathbf{j}\mathbf{i}$이다. (2)의 (ii)를 쓴다.

(ii) $\eta$는 단사이므로 $\eta(2) \ne 0$이고, $K$의 표수는 $2$가 아니며 $\eta(a), \eta(b) \in K^{\times}$이다. 대수의 스칼라 확대의 (1)의 (i)에 의해 $\dim_K Q_K = 4$이고, (1)의 (ii)에 의해 $(1 \otimes i)^2 = 1 \otimes a = \eta(a)$, $(1 \otimes j)^2 = \eta(b)$, $(1 \otimes i)(1 \otimes j) = 1 \otimes l = -(1 \otimes j)(1 \otimes i)$이다. $K$ 위에서 (2)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[$\operatorname{Quat}_{\mathbb{Q}}(2, 5)$에서 곱하기]
$i^2 = 2$, $j^2 = 5$, $l^2 = -10$입니다. $q = 1 + i$와 $r = j + l$을 곱하면
$$
\begin{aligned}
qr &= j + l + ij + il \\
&= j + l + l + 2j = 3j + 2l, \\
rq &= j + l + ji + li \\
&= j + l - l - 2j = -j
\end{aligned}
$$
입니다. 두 곱이 다릅니다.
:::

:::example[행렬대수를 보는 두 방법]
$M_{2 \times 2}(\mathbb{R})$는 $\operatorname{Quat}_{\mathbb{R}}(1, 1)$이기도 하고 $\operatorname{Quat}_{\mathbb{R}}(1, -1)$이기도 합니다. 앞의 것은 $x = \operatorname{diag}(1, -1)$과 $y^2 = I_2$인 행렬 $y$로, 뒤의 것은 같은 $x$와 90도 회전 행렬 $y$로 본 것입니다. $a$와 $b$는 대수만으로 정해지는 수가 아닙니다.
:::

:::counterexample[$b = 0$을 허용하면 단순환이 아닐 수 있다]
$M_{3 \times 3}(\mathbb{Q})$에서
$$
\begin{gathered}
i = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{pmatrix}, \\
j = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\end{gathered}
$$
이라 하겠습니다. $i^2 = 1$, $j^2 = 0$이고 $ij = j$, $ji = -j$이므로 $ij = -ji$입니다. 그런데 $1, i, j, ij$는 $ij = j$라서 일차독립이 아닙니다. $b \ne 0$이라는 가정이 없으면 (2)의 (i)이 거짓이 됩니다. 이 $i$와 $j$가 생성하는 부분대수에서 $j$의 배수 전체는 $0$도 전체도 아닌 양쪽 아이디얼입니다.
:::

## 확인 질문

:::check[$\operatorname{Quat}_k(a, b) \cong \operatorname{Quat}_k(b, -ab)$인가?]
그렇습니다. (4)의 (i)을 두 번 쓰면 $\operatorname{Quat}_k(a, b) \cong \operatorname{Quat}_k(b, a) \cong \operatorname{Quat}_k(b, -ba)$입니다. $j$와 $l$을 두 원소로 잡은 것입니다.
:::

:::check[$\operatorname{Quat}_{\mathbb{C}}(a, b)$는 어떤 대수인가?]
복소수는 모두 어떤 복소수의 제곱이므로 (4)의 (iii)에 의해 언제나 $M_{2 \times 2}(\mathbb{C})$와 동형입니다.
:::

:::check[증명에서 표수가 2가 아니라는 가정은 어디에 쓰이는가?]
(3)에서 씁니다. 교환자 $iq - qi$의 계수 $2wa$, $2z$가 $0$일 때 $w = z = 0$이라고 한 곳과, 아이디얼의 원소 $4x$가 $0$이 아니라고 한 곳입니다. (2)의 단사성도 (3)을 거쳐 이 가정에 기댑니다. (5)의 (ii)에서는 이 가정으로 $K$의 표수도 $2$가 아니라는 것을 얻어, $K$ 위에서 같은 정의를 쓸 수 있게 합니다.
:::
