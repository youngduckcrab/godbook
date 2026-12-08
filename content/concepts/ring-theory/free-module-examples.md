---
title: 자유 가군의 예와 반례
title_en: Examples and Non-examples of Free Modules
aliases: [자유 가군의 예, 자유가 아닌 가군, R의 기저, R²의 기저, ℤ의 기저는 1과 −1, ℤ-가군 ℚ는 자유 가군이 아니다, examples of free modules]
kind: proposition
field: ring-theory
msc: ["13C10"]
level: undergrad
summary: R-가군 R의 기저는 가역원 하나로 된 열뿐이고, R²의 두 원소 (a, b), (c, d)가 기저인 것은 ad − bc가 가역원일 때이다. R/I는 I가 {0}이나 R일 때만 자유 가군이고, ℤ-가군 ℚ는 두 원소만 있어도 일차종속이지만 자유 가군이 아니다. ℤ₆-가군 ℤ₆의 부분가군 {[0], [2], [4]}처럼 자유 가군의 부분가군이 자유 가군이 아닐 수 있다.
requires: [set, function, field, matrix-over-a-ring, ring-examples, integral-domain, integers-modulo-n, ideal, rational-numbers-field, finite-sums-in-a-ring, module, modules-vector-spaces-and-abelian-groups, submodule, generated-submodule, submodule-examples, quotient-module, cyclic-module-and-annihilator, module-homomorphism, independence-and-basis-of-modules, free-module]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Generated Modules and Linear Independence 절의 Linear Independence 소절: 'One Element Subsets of R-Modules'(ex-one-element-subsets-of-r-mods), source/main.ptx:14667–14680; '{3} Linearly Independent in ℤ'(exe-3-linearly-independent-in-z), 14682–14689. Free Modules 절의 Bases 소절: 'Free Modules'(ex-free-modules), 14824–14862; 'Bases are not Unique'(ex-bases-are-not-unique), 14876–14896; 주의 14907–14922. Rank 소절: 'Bases of ideals in commutative rings'(prop-bases-of-ideals-in-commutative-rings), 15219–15241"
    checked: original
    note: "출처 'Bases are not Unique' 는 가역원 하나가 R 의 기저라는 것(14880)과 모든 r ∈ R 에서 {(1, 0), (r, 1)} 이 R² 의 기저라는 것(14886–14890)을 증명 없이 적는다. (1)의 (i)의 한 방향과 (2)의 '특히' 문장이다. 출처 'Free Modules' 의 넷째 항목(14853–14857)은 I 가 0 도 R 도 아닌 아이디얼이면 R/I 가 자유 가군이 아니라고 적고, 그 근거로 바로 앞의 'One Element Subsets of R-Modules'(14672–14678)가 I ≠ 0 이면 R/I 의 공집합이 아닌 부분집합이 모두 일차종속이라고 보인 것을 든다. (3)의 한 방향이다. 출처 '{3} Linearly Independent in ℤ' 는 {3} 이 ℤ 에서 일차독립이지만 ℤ 를 생성하지 않고, {3, 5} 는 ℤ 를 생성하지만 5·3 + (−3)·5 = 0 이라 일차독립이 아니라고 적는다(14684–14687). 그 뒤의 주의(14907–14922)는 {3} 을 기저로 늘릴 수 없다는 근거로 n ≠ 3 인 {3, n} 이 n·3 + (−3)·n = 0 으로 일차종속이라는 것만 들고, {3, 5} 의 부분집합 가운데 기저가 없다고 적으며, ℤ 의 기저가 {1} 과 {−1} 둘뿐이라고 증명 없이 적는다. (4)는 이것을 길이가 정해진 열로 적은 것이고 (1)의 (iii)으로 증명한다. (1)의 (ii)의 길이 2 이상인 열의 일차종속은 주의의 n·3 + (−3)·n = 0 과 같은 꼴의 관계 x₂x₁ + (−x₁)x₂ = 0 을 쓴다. 'Bases of ideals in commutative rings' 의 첫 문항(15223–15228)은 0 이 아닌 아이디얼 I 가 자유 가군인 것은 I = R·a 이고 a 가 영인자가 아닐 때라고 증명하라고 한다. (6)의 정역 D 의 Da 는 그 한 방향을 정역에 쓴 것이고, (6)의 ℤ₆ 의 부분가군 {[0], [2], [4]} 는 a = [2] 가 영인자인 경우이다. 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z}_4$와 $\\mathbb{Z}_4$-가군 $\\mathbb{Z}_4$는 자유 가군인가?' 의 앞 절반은 'Free Modules' 의 넷째 항목을 R = ℤ, I = 4ℤ 에 쓴 것이고, 뒤 절반은 'Bases are not Unique' 의 첫 항목을 단위원 [1] 에 쓴 것이다. 확인 질문 '$\\mathbb{Z}^2$에서 $(2, 3)$, $(c, d)$가 기저가 되는 $(c, d)$를 하나 들면?' 의 마지막 문장은 주의(14909–14912)의 {3} 과 견준 것이다."
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Example 13.2 (p.158–159)"
    checked: original
    note: "(5)의 'ℤ-가군 ℚ 는 자유 가군이 아니다' 는 출처 Example 13.2 가 덧셈군 ℚ 가 유한생성이 아님을 보이는 것에 기댄다. 이 항목은 그 사실을 부분가군과 유한생성의 예 항목의 (2)의 (i)로 인용한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이라 하자. 일차독립, 일차종속, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이고, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것이다. $R^2$의 원소는 [[matrix-over-a-ring|가환환 위의 행렬]]의 표기로 $(x_1, x_2)$로 쓴다. 환 $A$는 [[module|가군]]의 (3)의 (i)로 $A$-가군으로 보고, 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본다. 가역원은 [[field|가역원과 체]]의 것, 몫가군 $R/I$는 [[quotient-module|몫가군]]의 것, $\operatorname{Ann}_R$은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다.

1. ($R$-가군 $R$의 기저)
   - (i) 길이 $1$인 열 $u$가 $R$-가군 $R$의 기저인 것은 정확히 $u$가 $R$의 가역원일 때이다.
   - (ii) 길이가 $2$ 이상인 $R$의 원소의 열은 일차종속이다. 따라서 길이가 $1$이 아닌 열은 $R$-가군 $R$의 기저가 아니다.
   - (iii) 특히 $\mathbb{Z}$-가군 $\mathbb{Z}$의 기저는 길이 $1$인 열 $1$과 $-1$ 둘뿐이다.
2. ($R^2$의 두 원소) $a, b, c, d \in R$이고 $\Delta = ad - bc$라 하자. 열 $(a, b)$, $(c, d)$가 $R^2$의 기저인 것은 정확히 $\Delta$가 $R$의 가역원일 때이다. 그때 $u = \Delta^{-1}$로 두면 모든 $(p, q) \in R^2$의 좌표벡터는 $(u(dp - cq),\ u(aq - bp))$이다. 특히 모든 $r \in R$에서 $(1, 0)$, $(r, 1)$은 $R^2$의 기저이고, $\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $(a, b)$, $(c, d)$가 기저인 것은 정확히 $ad - bc$가 $1$ 또는 $-1$일 때이다.
3. ($R/I$) $I$가 $R$의 [[ideal|아이디얼]]이면, $R$-가군 $R/I$가 자유 가군인 것은 정확히 $I = \{0\}$이거나 $I = R$일 때이다. 특히 $n \ge 2$인 정수 $n$에 대하여 $\mathbb{Z}$-가군 $\mathbb{Z}_n$은 자유 가군이 아니다.
4. ($\mathbb{Z}$의 열 $3$과 $3, 5$) $\mathbb{Z}$-가군 $\mathbb{Z}$에서 길이 $1$인 열 $3$은 일차독립이지만, $3$을 항으로 갖는 $\mathbb{Z}$의 기저는 없다. 열 $3, 5$는 $\mathbb{Z}$를 생성하지만, $3, 5$와 길이 $0$인 열, $3$, $5$는 어느 것도 $\mathbb{Z}$의 기저가 아니다.
5. ($\mathbb{Z}$-가군 $\mathbb{Q}$) [[rational-numbers-field|유리수체]] $\mathbb{Q}$의 덧셈군을 $\mathbb{Z}$-가군으로 보자. $q \in \mathbb{Q}$이고 $q \ne 0$이면 길이 $1$인 열 $q$는 일차독립이다. 길이가 $2$ 이상인 $\mathbb{Q}$의 원소의 열은 일차종속이다. $\mathbb{Z}$-가군 $\mathbb{Q}$는 자유 가군이 아니다.
6. (부분가군) 
   - (i) $D$가 [[integral-domain|정역]]이고 $a \in D$, $a \ne 0$이면 $D$-가군 $D$의 부분가군 $Da$는 길이 $1$인 기저 $a$를 갖는 자유 가군이다.
   - (ii) [[ring-examples|환의 예]]의 (3)의 환 $\mathbb{Z}_6$에 대하여 $\mathbb{Z}_6$-가군 $\mathbb{Z}_6$은 자유 가군이지만, 그 부분가군 $\mathbb{Z}_6[2] = \{[0], [2], [4]\}$는 자유 가군이 아니다.
:::

:::english
Let $R$ be a commutative ring with identity. Linear independence, linear dependence and bases are those of the entry on linear independence and bases in modules, and free modules are those of the entry on free modules. Elements of $R^2$ are written $(x_1, x_2)$ as in the entry on matrices over a commutative ring. A ring $A$ is viewed as an $A$-module by (3)(i) of the entry on modules, and an abelian group as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups. Units are those of the entry on units and fields, quotient modules $R/I$ those of the entry on quotient modules, and $\operatorname{Ann}_R$ that of the entry on cyclic modules and annihilators.

1. (Bases of the $R$-module $R$)
   - (i) A sequence $u$ of length $1$ is a basis of the $R$-module $R$ exactly when $u$ is a unit of $R$.
   - (ii) Every sequence of elements of $R$ of length at least $2$ is linearly dependent. Hence no sequence of length other than $1$ is a basis of the $R$-module $R$.
   - (iii) In particular, the bases of the $\mathbb{Z}$-module $\mathbb{Z}$ are exactly the two sequences $1$ and $-1$ of length $1$.
2. (Two elements of $R^2$) Let $a, b, c, d \in R$ and $\Delta = ad - bc$. The sequence $(a, b)$, $(c, d)$ is a basis of $R^2$ exactly when $\Delta$ is a unit of $R$. Then, with $u = \Delta^{-1}$, the coordinate vector of every $(p, q) \in R^2$ is $(u(dp - cq),\ u(aq - bp))$. In particular, $(1, 0)$, $(r, 1)$ is a basis of $R^2$ for every $r \in R$, and in the $\mathbb{Z}$-module $\mathbb{Z}^2$ the sequence $(a, b)$, $(c, d)$ is a basis exactly when $ad - bc$ is $1$ or $-1$.
3. ($R/I$) If $I$ is an ideal of $R$, the $R$-module $R/I$ is free exactly when $I = \{0\}$ or $I = R$. In particular, for an integer $n \ge 2$ the $\mathbb{Z}$-module $\mathbb{Z}_n$ is not free.
4. (The sequences $3$ and $3, 5$ in $\mathbb{Z}$) In the $\mathbb{Z}$-module $\mathbb{Z}$ the sequence $3$ of length $1$ is linearly independent, but no basis of $\mathbb{Z}$ has $3$ as a term. The sequence $3, 5$ generates $\mathbb{Z}$, but none of $3, 5$, the sequence of length $0$, $3$ and $5$ is a basis of $\mathbb{Z}$.
5. (The $\mathbb{Z}$-module $\mathbb{Q}$) View the additive group of the field $\mathbb{Q}$ of rational numbers as a $\mathbb{Z}$-module. If $q \in \mathbb{Q}$ and $q \ne 0$, the sequence $q$ of length $1$ is linearly independent. Every sequence of elements of $\mathbb{Q}$ of length at least $2$ is linearly dependent. The $\mathbb{Z}$-module $\mathbb{Q}$ is not free.
6. (Submodules)
   - (i) If $D$ is an integral domain and $a \in D$, $a \ne 0$, then the submodule $Da$ of the $D$-module $D$ is free with the basis $a$ of length $1$.
   - (ii) For the ring $\mathbb{Z}_6$ of (3) of the entry on examples of rings, the $\mathbb{Z}_6$-module $\mathbb{Z}_6$ is free, but its submodule $\mathbb{Z}_6[2] = \{[0], [2], [4]\}$ is not free.
:::

## 직관

체 위의 유한차원 벡터공간에서는 영이 아닌 벡터 하나가 늘 일차독립이고, 일차독립인 열은 기저로 늘릴 수 있으며, 생성하는 열에서 기저를 골라낼 수 있습니다. 가군에서는 이 셋이 모두 깨질 수 있습니다. (4)의 $3$은 일차독립이지만 $\mathbb{Z}$의 기저는 $1$과 $-1$뿐이라 $3$을 품는 기저가 없고, $3, 5$는 생성하지만 그 안에 기저가 없습니다.

가역원이 기준이 되는 까닭은 (1)과 (2)에서 같습니다. 기저는 일차결합 사상이 동형사상인 열이고, $R$에서 $R$로 가는 "곱하기 $u$"가 되돌릴 수 있는 것은 $u$로 나눌 수 있을 때입니다. $R^2$에서는 $2 \times 2$ 행렬의 역행렬을 만들 때 $ad - bc$로 나누어야 하므로, 이 수가 가역원이어야 합니다.

(5)는 "일차독립인 열이 길지 않다"는 것과 "자유 가군이다"가 다르다는 것을 보이고, (6)은 자유 가군의 부분가군이 자유 가군이 아닐 수 있다는 것을 보입니다. $\mathbb{Q}$에서는 일차독립인 열이 길이 $1$을 넘지 못하지만, $\mathbb{Q}$ 전체를 원소 하나로 생성할 수는 없으므로 기저가 없습니다. $\mathbb{Z}_6$에서는 $\mathbb{Z}_6$ 자신이 자유 가군인데 그 부분가군이 자유 가군이 아닙니다. 정역 $D$ 위에서는 (6)의 (i)과 $D0 = \{0\}$에 의해 $D$-가군 $D$의 순환 부분가군이 모두 자유 가군이므로 이런 일이 거기서는 일어나지 않습니다.

## 증명

:::idea
기저인지는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)로, 모든 원소가 계수 하나로만 쓰이는지를 직접 풀어 본다. 자유 가군이 아니라는 것은 [[free-module|자유 가군과 기저의 보편 성질]]의 (5)로, 영이 아닌 스칼라가 가군 전체를 죽이는 것을 보이거나, 유한생성이 아니라는 것으로 보인다.
:::

:::hint
(2)의 앞 방향은 $(1, 0) = x(a, b) + y(c, d)$, $(0, 1) = z(a, b) + w(c, d)$로 쓰고, 성분으로 얻은 네 등식에서 $(xa + yc)(zb + wd) - (xb + yd)(za + wc)$를 두 가지로 계산한다.
:::

:::proof
**1의 증명.** (i) $u$가 기저이면 $1 \in R = Ru$이므로 $1 = ru$인 $r \in R$가 있고, $R$가 가환이므로 $u$는 가역원이다. 거꾸로 $u$가 가역원이면 $ru = 0$일 때 $r = r(uu^{-1}) = (ru)u^{-1} = 0$이므로 $\operatorname{Ann}_R(u) = \{0\}$이고, 모든 $r \in R$가 $r = (ru^{-1})u \in Ru$이므로 $R = Ru$이다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (4)의 (ii)에 의해 $u$는 기저이다.

(ii) $x_1, \dots, x_m$이 $m \ge 2$인 $R$의 원소의 열이라 하자. $x_1 = 0$이면 같은 항목의 (4)의 (iii)에 의해 일차종속이다. $x_1 \ne 0$이면 $r_1 = x_2$, $r_2 = -x_1$이고 $k \ge 3$에서 $r_k = 0$인 $r \in R^m$을 잡는다. $R$가 가환이므로 $\sum_{k=1}^{m} r_k x_k = x_2x_1 - x_1x_2 = 0$이고 $r_2 = -x_1 \ne 0$이므로 열은 일차종속이다. 단위원을 갖는 환은 $0 \ne 1$이므로 $R$-가군 $R$는 영가군이 아니고, 같은 항목의 (4)의 (i)에 의해 길이 $0$인 열은 $R$의 기저가 아니다. 길이 $2$ 이상인 열은 일차종속이므로 기저가 아니다.

(iii) [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}$의 가역원은 $1$과 $-1$이므로 (i), (ii)에서 나온다.

**2의 증명.** $(p, q) \in R^2$와 $s, t \in R$에 대하여 $s(a, b) + t(c, d) = (p, q)$인 것은 정확히
$$
sa + tc = p, \quad sb + td = q
$$
일 때이다([[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (i)). 이때 $R$가 가환이므로
$$
\begin{aligned}
d(sa + tc) - c(sb + td) &= s\Delta, \\
a(sb + td) - b(sa + tc) &= t\Delta
\end{aligned}
$$
이고, 따라서 $s\Delta = dp - cq$, $t\Delta = aq - bp$이다.

$\Delta$가 가역원이라 하자. 위의 계산에 의해 $s(a, b) + t(c, d) = (p, q)$이면 $s = u(dp - cq)$, $t = u(aq - bp)$이다. 거꾸로 $s$, $t$를 이렇게 두면
$$
\begin{aligned}
sa + tc &= u(adp - acq + acq - bcp) \\
&= u\Delta p = p, \\
sb + td &= u(bdp - bcq + adq - bdp) \\
&= u\Delta q = q
\end{aligned}
$$
이다. 따라서 모든 $(p, q)$가 꼭 한 가지 계수로 쓰이고, [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)에 의해 $(a, b)$, $(c, d)$는 기저이며, 같은 항목의 (3)에 의해 좌표벡터는 $(s, t)$이다.

거꾸로 기저라 하자. $(1, 0) = x(a, b) + y(c, d)$, $(0, 1) = z(a, b) + w(c, d)$인 $x, y, z, w \in R$가 있으므로
$$
\begin{aligned}
xa + yc &= 1, & xb + yd &= 0, \\
za + wc &= 0, & zb + wd &= 1
\end{aligned}
$$
이다. $R$가 가환이므로 전개하면
$$
\begin{aligned}
&(xa + yc)(zb + wd) \\
&\quad - (xb + yd)(za + wc) \\
&\quad = (ad - bc)(xw - yz)
\end{aligned}
$$
이고, 왼쪽은 $1 \cdot 1 - 0 \cdot 0 = 1$이다. 따라서 $\Delta(xw - yz) = 1$이고 $\Delta$는 가역원이다.

$(1, 0)$, $(r, 1)$이면 $\Delta = 1 \cdot 1 - 0 \cdot r = 1$이다. $R = \mathbb{Z}$이면 가역원과 체의 (2)의 (i)에 의해 $\Delta$가 가역원인 것은 $\Delta$가 $1$ 또는 $-1$일 때이다.

**3의 증명.** $I = \{0\}$이면 [[quotient-module|몫가군]]의 (5)에 의해 $R \cong R/\{0\}$이고, $R$는 자유 가군이므로 [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $R/\{0\}$도 자유 가군이다. $I = R$이면 몫가군의 (6)의 (iii)에 의해 $R/R$은 영가군이고, 자유 가군의 (1)에 의해 자유 가군이다.

$I \ne \{0\}$이고 $I \ne R$라 하자. [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (5)에 의해 $\operatorname{Ann}_R(R/I) = I \ne \{0\}$이다. [[ideal|아이디얼]]의 (4)에 의해 $1 \notin I$이므로 몫가군의 (2)에 의해 $1 + I \ne I$이고, $R/I$는 영가군이 아니다. 자유 가군의 (5)에 의해 $R/I$는 자유 가군이 아니다.

$n \ge 2$이면 몫가군의 (7)의 (ii)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}_n$은 $\mathbb{Z}/n\mathbb{Z}$와 같다. $n \in n\mathbb{Z}$이고 $n \ne 0$이므로 $n\mathbb{Z} \ne \{0\}$이고, $1$은 $n$의 배수가 아니므로 $n\mathbb{Z} \ne \mathbb{Z}$이다. 앞 문단에 의해 자유 가군이 아니다.

**4의 증명.** [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이고 $3 \ne 0$이므로 $\operatorname{Ann}_{\mathbb{Z}}(3) = \{0\}$이며, 가군의 일차독립과 기저의 (4)의 (ii)에 의해 열 $3$은 일차독립이다. (1)의 (iii)에 의해 $\mathbb{Z}$의 기저는 열 $1$과 $-1$뿐이고 그 어느 항도 $3$이 아니다. $1 = 2 \cdot 3 + (-1) \cdot 5$이므로 $1 \in \operatorname{span}_{\mathbb{Z}}(3, 5)$이고, [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (1)에 의해 모든 정수 $r$에서 $r = r \cdot 1 \in \operatorname{span}_{\mathbb{Z}}(3, 5)$이다. 나열한 네 열은 (1)의 (iii)의 두 열 어느 것과도 다르므로 기저가 아니다.

**5의 증명.** 유리수체의 (5)에 의해 정수 $n$과 $x \in \mathbb{Q}$에 대하여 스칼라배 $n \cdot x$는 곱 $nx$이다. $q \ne 0$이고 $nq = 0$이면 체 $\mathbb{Q}$에서 $n = 0$이므로 $\operatorname{Ann}_{\mathbb{Z}}(q) = \{0\}$이고, 가군의 일차독립과 기저의 (4)의 (ii)에 의해 열 $q$는 일차독립이다.

$q_1, \dots, q_m$이 $m \ge 2$인 $\mathbb{Q}$의 원소의 열이라 하자. $q_1 = 0$이면 같은 항목의 (4)의 (iii)에 의해 일차종속이다. $q_1 \ne 0$이면 유리수체의 (3)에 의해 $dq_1$과 $dq_2$가 정수인 자연수 $d$가 있다. $r_1 = dq_2$, $r_2 = -dq_1$이고 $k \ge 3$에서 $r_k = 0$인 $r \in \mathbb{Z}^m$을 잡으면
$$
\sum_{k=1}^{m} r_k q_k = dq_2q_1 - dq_1q_2 = 0
$$
이고 $d \ne 0$, $q_1 \ne 0$이므로 $r_2 \ne 0$이다. 따라서 열은 일차종속이다.

[[submodule-examples|부분가군과 유한생성의 예]]의 (2)의 (i)에 의해 $\mathbb{Z}$-가군 $\mathbb{Q}$는 유한생성이 아니다. 자유 가군의 기저는 가군을 생성하는 유한한 길이의 열이므로 $\mathbb{Q}$는 자유 가군이 아니다.

**6의 증명.** (i) 생성한 부분가군과 유한생성 가군의 (2)의 (ii)에 의해 $Da = \operatorname{span}_D(a)$이고, 같은 항목의 (1)에 의해 이것은 $D$의 [[submodule|부분가군]]이다. $ra = 0$이면 $a \ne 0$이고 $D$가 정역이므로 $r = 0$이다. 곧 $\operatorname{Ann}_D(a) = \{0\}$이고, 가군의 일차독립과 기저의 (4)의 (ii)에 의해 열 $a$는 일차독립이다. 같은 항목의 (7)에 의해 $a$는 $D$-가군 $Da$의 기저이다.

(ii) $\mathbb{Z}_6$-가군 $\mathbb{Z}_6$은 자유 가군과 기저의 보편 성질의 (1)에 의해 자유 가군이다. $P = \mathbb{Z}_6[2]$라 하면 $P$의 원소는 $[r][2] = [2r]$($r \in \mathbb{Z}$)이므로 $P = \{[0], [2], [4]\}$이다. $[2] \ne [0]$이므로 $P$는 영가군이 아니다. $[3][2] = [6] = [0]$이므로 $[3] \in \operatorname{Ann}_{\mathbb{Z}_6}([2])$이고, 순환 가군과 소멸 아이디얼의 (2)에 의해 $\operatorname{Ann}_{\mathbb{Z}_6}(P) = \operatorname{Ann}_{\mathbb{Z}_6}([2])$는 $[3] \ne [0]$을 품는다. 자유 가군과 기저의 보편 성질의 (5)에 의해 $P$는 자유 가군이 아니다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^2$의 기저 $(3, 5)$, $(1, 2)$의 좌표]
$a = 3$, $b = 5$, $c = 1$, $d = 2$이면 $\Delta = 3 \cdot 2 - 5 \cdot 1 = 1$이므로 (2)에 의해 $(3, 5)$, $(1, 2)$는 $\mathbb{Z}^2$의 기저이다. $u = 1$이고, $(1, 0)$의 좌표벡터는 $(2 \cdot 1 - 1 \cdot 0,\ 3 \cdot 0 - 5 \cdot 1) = (2, -5)$이다. 확인하면 $2(3, 5) - 5(1, 2) = (6 - 5, 10 - 10) = (1, 0)$이다. 같은 식으로 $(0, 1)$의 좌표벡터는 $(-1, 3)$이고 $-(3, 5) + 3(1, 2) = (0, 1)$이다.
:::

:::example[성분이 모두 가역원이 아닌 $\mathbb{Z}_6^2$의 기저]
$\mathbb{Z}_6$-가군 $\mathbb{Z}_6^2$에서 $([2], [3])$, $([3], [2])$를 보자. $[2]$와 $[3]$은 $[2][3] = [0]$이므로 가역원이 아니다([[field|가역원과 체]]의 (3)). 그러나 $\Delta = [4] - [9] = [-5] = [1]$이므로 (2)에 의해 이 열은 기저이다. $u = [1]$이고, $([1], [0])$의 좌표벡터는 $([2], [-3]) = ([2], [3])$이다. 확인하면 $[2]([2], [3]) + [3]([3], [2]) = ([13], [12]) = ([1], [0])$이다.
:::

:::counterexample[$\Delta \ne 0$이어도 기저가 아닌 예]
$\mathbb{Z}^2$에서 $(1, 1)$, $(1, -1)$은 $\Delta = 1 \cdot (-1) - 1 \cdot 1 = -2$이다. $-2 \ne 0$이지만 $\mathbb{Z}$의 가역원이 아니므로 (2)에 의해 기저가 아니다. 실제로 $s(1, 1) + t(1, -1) = (1, 0)$이면 $s + t = 1$, $s - t = 0$이므로 $2s = 1$이 되어 정수 해가 없다. 같은 두 원소는 $\mathbb{Q}$-가군 $\mathbb{Q}^2$에서는 기저이다. $-2$가 $\mathbb{Q}$의 가역원이기 때문이다.
:::

## 역사와 맥락

출처는 ℤ의 기저가 $\{1\}$과 $\{-1\}$ 둘뿐이라는 것과 $\{3, 5\}$의 부분집합 가운데 기저가 없다는 것을 증명 없이 적습니다. 이 항목은 (1)에서 $R$-가군 $R$의 기저를 가역원으로 모두 찾아 두 사실을 함께 얻습니다. (2)의 판정은 $2 \times 2$ 행렬의 행렬식이 가역원인지를 묻는 것과 같습니다. 이 항목은 행렬식을 쓰지 않고 $ad - bc$를 직접 계산합니다.

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_4$와 $\mathbb{Z}_4$-가군 $\mathbb{Z}_4$는 자유 가군인가?]
$\mathbb{Z}$-가군 $\mathbb{Z}_4$는 (3)에 의해 자유 가군이 아니다. $4$가 모든 원소를 $[0]$으로 보내기 때문이다. $\mathbb{Z}_4$-가군 $\mathbb{Z}_4$는 (1)의 (i)에 의해 길이 $1$인 기저 $[1]$을 갖는 자유 가군이다. 같은 아벨군이라도 스칼라의 환에 따라 답이 다를 수 있다.
:::

:::check[$\mathbb{Z}^2$에서 $(2, 3)$, $(c, d)$가 기저가 되는 $(c, d)$를 하나 들면?]
(2)에 의해 $2d - 3c$가 $1$ 또는 $-1$이면 된다. 예컨대 $(c, d) = (1, 2)$이면 $2 \cdot 2 - 3 \cdot 1 = 1$이다. $\mathbb{Z}$의 $3$과 달리 $\mathbb{Z}^2$의 $(2, 3)$은 기저로 늘릴 수 있다.
:::
