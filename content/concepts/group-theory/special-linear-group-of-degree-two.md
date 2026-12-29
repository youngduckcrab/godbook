---
title: 체 위의 SL₂
title_en: The Group SL₂ over a Field
aliases: [체 위의 특수선형군 SL₂, SL₂(F), 유한체 위의 SL₂, 행렬식이 1인 2 × 2 행렬의 군, SL₂의 생성원, SL₂의 교환자 부분군, special linear group of degree two, SL2 over a field, SL2(q)]
kind: theorem
field: group-theory
msc: ["20G40", "20H25", "20D06"]
level: undergrad
summary: 아무 체 F 위에서 행렬식이 1인 2 × 2 행렬의 군 SL₂(F)를 정의하고, 두 종류의 기본행렬로 생성된다는 것, 중심이 {I₂, −I₂}라는 것, 원소의 개수가 q(q² − 1)이라는 것을 증명한다. F에 원소가 넷 이상 있으면 SL₂(F)는 자신의 교환자 부분군과 같고, 원소가 둘이나 셋이면 교환자 부분군의 원소는 3개와 8개이다.
requires: [group, subgroup, subgroup-examples, normal-subgroup, group-homomorphism, homomorphism-kernel-and-image, quotient-group, lagrange-theorem, order-of-an-element, order-of-cyclic-subgroup, order-divides-group-order, index-two-subgroup-is-normal, subgroup-generated-by-a-subset, normal-closure, commutator-subgroup, field, integral-domain, ring-basic-properties, double-counting, number-of-elements-is-unique, number-of-elements-of-finite-vector-space, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, elementary-matrix-over-a-ring, invertible-matrix-over-a-domain, special-linear-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "3장 Groups, 3.3 Subgroups, Example 3.26 (p.38); 3.5 Exercises, 연습문제 9 (p.41); 6장 Cosets and Lagrange’s Theorem, 6.5 Exercises, 연습문제 6 (p.79); 11장 Homomorphisms, 11.1 Group Homomorphisms, Example 11.6 (p.135)"
    checked: original
    note: "출처 Example 3.26 은 실수 성분에서 행렬식이 1 인 2 × 2 행렬의 집합 SL2 (R) 이 GL2 (R) 의 부분군임을 보이고 (1)의 역행렬의 식을 적는다. Example 11.6 은 SL2 (R) 이 준동형 det 의 핵이라고 적는다. (1)은 같은 논법을 아무 체에서 쓴 것이다. 연습문제 9 는 SL2 (R) 의 두 원소의 곱의 행렬식이 1 임을 증명하게 한다. 6장의 연습문제 6 은 GL2 (R) 에서 SL2 (R) 의 왼쪽 잉여류와 지표를 묻는다. 확인 질문 '$|F| = q$일 때 $GL_2(F)$의 원소는 몇 개인가?'의 풀이가 유한체에서 같은 잉여류를 센다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.24절 Representations of GL2 (Fq ), 4.24.2 1-dimensional representations, Proposition 4.70 과 그 증명 (p.70)"
    checked: original
    note: "출처 Proposition 4.70 은 G = GL2 (Fq ) 의 교환자 부분군이 SL2 (Fq ) 라는 것이고, 이 항목의 (7)은 군 SL₂(F) 자신의 교환자 부분군에 관한 것이라 다른 진술이다. 그 증명은 행이 (1, 1), (0, 1)인 행렬, 대각성분이 a, a⁻¹ 인 대각행렬, 행이 (1, 0), (1, 1)인 행렬이 SL2 (Fq ) 를 생성한다고 적고 이 세 행렬을 교환자로 쓴다. (3)은 대각행렬 없이 두 종류의 기본행렬만으로 생성한다는 꼴이다."
  - ref: macdonald-modern-algebra
    loc: "Normal Subgroups 절, The New Normal, 예 Normal Subgroups (ex-normal-examples), main.ptx:5320, 5361; 연습문제 Special Linear Quotients (exe-gl-sl-iso)와 그 풀이, main.ptx:5694–5717"
    checked: original
    note: "출처는 실수 성분의 SL₂ 가 GL₂ 의 정규부분군이라는 것을 예의 하나로 적는다. (1)의 첫 문장을 실수에서 말한 것이다. 뒤의 연습문제는 GL_n/SL_n 이 체의 곱셈군과 동형임을 보이게 하며, 풀이는 왼쪽 위 성분이 x 이고 나머지 대각성분이 1 인 행렬을 쓴다. 확인 질문 '$|F| = q$일 때 $GL_2(F)$의 원소는 몇 개인가?'의 풀이도 n = 2 에서 같은 행렬을 쓴다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "22장 Characters of the group GL2(q), Exercise 22.1, 22.2, 22.3 (p.101)"
    checked: original
    note: "출처는 q ≥ 5 가 홀수인 유한체만 다룬다. Exercise 22.2 는 두 종류의 기본행렬이 SL₂(q) 를 생성한다는 것을, c ≠ 0 인 행렬을 이 항목의 (3)의 증명과 같은 세 기본행렬의 곱으로 써서 보이게 한다. Exercise 22.1 은 원소의 개수를 '|SL₂(q)| = (q² − 1)(q − 1)' 로, Exercise 22.3 은 교환자 부분군을 '[SL₂(q), SL₂(q)] = 1' 로 적는다. 앞의 값은 (6)의 q(q² − 1) 과 다르고, 뒤의 것은 (7)의 결론과 어긋난다. (6)과 (7)은 이 항목에서 직접 증명한다. Exercise 22.1 의 det 가 전사이고 핵이 SL₂(q) 라는 물음은 확인 질문 '$|F| = q$일 때 $GL_2(F)$의 원소는 몇 개인가?'의 풀이가 쓰는 사실이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]라 하자. $F^{\times}$와 역원 $a^{-1}$은 [[field|가역원과 체]], $M_{2 \times 2}(F)$와 단위행렬 $I_2$, $\operatorname{diag}(d_1, d_2)$는 [[matrix-over-a-ring|환 위의 행렬]], 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 군 $GL_2(F)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], 기본행렬 $R_{k,j}(c)$는 [[elementary-matrix-over-a-ring|환 위의 기본행렬]]의 것이다. 생성한 부분군 $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], $\operatorname{Ncl}_G(S)$는 [[normal-closure|정규닫힘]], $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]], 중심은 [[subgroup-examples|부분군의 예]]의 (5)의 것이고, $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이다.

$$
\begin{aligned}
SL_2(F) = \{&A \in M_{2 \times 2}(F) : \\
&\det A = 1\}
\end{aligned}
$$
로 쓰고 $F$ 위의 $2$차 **특수선형군**(special linear group)이라 한다. $b, c \in F$와 $a \in F^{\times}$에 대하여
$$
\begin{aligned}
u(b) &= R_{1,2}(b) = \begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix}, \\
l(c) &= R_{2,1}(c) = \begin{pmatrix} 1 & 0 \\ c & 1 \end{pmatrix}, \\
h(a) &= \begin{pmatrix} a & 0 \\ 0 & a^{-1} \end{pmatrix}, \\
w &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}
\end{aligned}
$$
으로 두고 $U = \{u(b) : b \in F\}$라 하자.

다음이 성립한다.

1. (군) $SL_2(F)$는 $GL_2(F)$의 [[normal-subgroup|정규부분군]]이다. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$이면 $ad - bc = 1$이고 $A^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$이다. $F$가 $\mathbb{R}$이나 $\mathbb{C}$이면 $SL_2(F)$는 [[special-linear-group|특수선형군]]의 $n = 2$인 경우와 같은 군이다.
2. (기본 계산) $u(b)$, $l(c)$, $h(a)$, $w$는 모두 $SL_2(F)$의 원소이고, $b, b' \in F$, $a \in F^{\times}$이면
   $$
   \begin{aligned}
   u(b)u(b') &= u(b + b'), \\
   w\,u(b)\,w^{-1} &= l(-b), \\
   h(a)\,u(b)\,h(a)^{-1} &= u(a^2 b)
   \end{aligned}
   $$
   이다. $u(b) = u(b')$인 것은 정확히 $b = b'$일 때이다. 따라서 $U$는 $SL_2(F)$의 아벨 부분군이고 $u(b)^{-1} = u(-b)$이다.
3. (생성) $\{u(b) : b \in F\} \cup \{l(c) : c \in F\}$는 $SL_2(F)$를 생성한다. 또 $\operatorname{Ncl}_{SL_2(F)}(U) = SL_2(F)$이다. 곧 $U$를 포함하는 $SL_2(F)$의 정규부분군은 $SL_2(F)$뿐이다.
4. (중심) $SL_2(F)$의 중심은 $\{I_2, -I_2\}$이다. $1 + 1 = 0$이면 $-I_2 = I_2$이어서 중심의 원소는 하나이고, $1 + 1 \ne 0$이면 둘이다.
5. (위수가 $2$인 원소) $1 + 1 \ne 0$이면 $SL_2(F)$에서 위수가 $2$인 원소는 $-I_2$ 하나뿐이다.
6. (원소의 개수) $F$가 유한집합이고 $|F| = q$이면 $SL_2(F)$는 유한군이고 $|SL_2(F)| = q(q^2 - 1)$이다.
7. (교환자 부분군) $a \in F^{\times}$, $b \in F$이면
   $$
   \begin{aligned}
   &h(a)\,u(b)\,h(a)^{-1}u(b)^{-1} \\
   &\quad = u\bigl((a^2 - 1)b\bigr)
   \end{aligned}
   $$
   이다. $F$에 서로 다른 네 원소가 있으면($F$가 무한집합이어도 된다) $\langle \operatorname{Comm}(SL_2(F)) \rangle = SL_2(F)$이다.
8. (원소가 둘이나 셋인 체) $|F| = 2$이면 $\langle \operatorname{Comm}(SL_2(F)) \rangle$는 원소가 $3$개인 부분군이다. $|F| = 3$이면 $\langle \operatorname{Comm}(SL_2(F)) \rangle$는 $I_2$, $-I_2$와 $d = -a$인 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$ 전체로 이루어진, 원소가 $8$개인 부분군이다. 두 경우 모두 교환자 부분군은 $SL_2(F)$가 아니다.
:::

:::english
Let $F$ be a field. The unit group $F^{\times}$ and inverses $a^{-1}$, the set $M_{2 \times 2}(F)$ with $I_2$ and $\operatorname{diag}(d_1, d_2)$, products of matrices, the determinant $\det$, the group $GL_2(F)$ and the elementary matrices $R_{k,j}(c)$ are those of the corresponding entries. So are the generated subgroup $\langle S \rangle$, the normal closure $\operatorname{Ncl}_G(S)$, the commutator subgroup $\langle \operatorname{Comm}(G) \rangle$, the center, and the number of elements $|A|$.

We write
$$
\begin{aligned}
SL_2(F) = \{&A \in M_{2 \times 2}(F) : \\
&\det A = 1\}
\end{aligned}
$$
and call it the **special linear group** of degree $2$ over $F$. For $b, c \in F$ and $a \in F^{\times}$ put
$$
\begin{aligned}
u(b) &= R_{1,2}(b) = \begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix}, \\
l(c) &= R_{2,1}(c) = \begin{pmatrix} 1 & 0 \\ c & 1 \end{pmatrix}, \\
h(a) &= \begin{pmatrix} a & 0 \\ 0 & a^{-1} \end{pmatrix}, \\
w &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}
\end{aligned}
$$
and let $U = \{u(b) : b \in F\}$.

The following hold.

1. (A group) $SL_2(F)$ is a normal subgroup of $GL_2(F)$. If $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$, then $ad - bc = 1$ and $A^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$. If $F$ is $\mathbb{R}$ or $\mathbb{C}$, then $SL_2(F)$ is the same group as the case $n = 2$ of the entry on the special linear group.
2. (Basic computations) The matrices $u(b)$, $l(c)$, $h(a)$, $w$ all belong to $SL_2(F)$, and for $b, b' \in F$, $a \in F^{\times}$
   $$
   \begin{aligned}
   u(b)u(b') &= u(b + b'), \\
   w\,u(b)\,w^{-1} &= l(-b), \\
   h(a)\,u(b)\,h(a)^{-1} &= u(a^2 b).
   \end{aligned}
   $$
   We have $u(b) = u(b')$ if and only if $b = b'$. Hence $U$ is an abelian subgroup of $SL_2(F)$ and $u(b)^{-1} = u(-b)$.
3. (Generation) The set $\{u(b) : b \in F\} \cup \{l(c) : c \in F\}$ generates $SL_2(F)$. Moreover $\operatorname{Ncl}_{SL_2(F)}(U) = SL_2(F)$; that is, the only normal subgroup of $SL_2(F)$ containing $U$ is $SL_2(F)$.
4. (Center) The center of $SL_2(F)$ is $\{I_2, -I_2\}$. If $1 + 1 = 0$, then $-I_2 = I_2$ and the center has one element; if $1 + 1 \ne 0$, it has two.
5. (Elements of order $2$) If $1 + 1 \ne 0$, then $-I_2$ is the only element of order $2$ in $SL_2(F)$.
6. (Number of elements) If $F$ is finite and $|F| = q$, then $SL_2(F)$ is a finite group and $|SL_2(F)| = q(q^2 - 1)$.
7. (Commutator subgroup) For $a \in F^{\times}$ and $b \in F$,
   $$
   \begin{aligned}
   &h(a)\,u(b)\,h(a)^{-1}u(b)^{-1} \\
   &\quad = u\bigl((a^2 - 1)b\bigr).
   \end{aligned}
   $$
   If $F$ has four distinct elements ($F$ may be infinite), then $\langle \operatorname{Comm}(SL_2(F)) \rangle = SL_2(F)$.
8. (Fields with two or three elements) If $|F| = 2$, then $\langle \operatorname{Comm}(SL_2(F)) \rangle$ is a subgroup with $3$ elements. If $|F| = 3$, then $\langle \operatorname{Comm}(SL_2(F)) \rangle$ is the subgroup with $8$ elements consisting of $I_2$, $-I_2$ and all $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$ with $d = -a$. In both cases the commutator subgroup is not $SL_2(F)$.
:::

## 직관

$SL_2(F)$의 원소는 네 성분이 $ad - bc = 1$이라는 식 하나로 묶인 행렬입니다. 그래서 유한체 위에서 개수를 세기가 쉽습니다. 첫째 열은 영벡터만 아니면 되므로 $q^2 - 1$가지이고, 첫째 열을 정하면 둘째 열의 조건은 두 미지수의 일차방정식 하나라 해가 $q$개입니다((6)).

행 줄임을 떠올리면 (3)도 자연스럽습니다. 한 행에 다른 행의 몇 배를 더하는 연산은 행렬식을 바꾸지 않고, 그 연산만으로 행렬식이 $1$인 행렬을 단위행렬까지 줄일 수 있습니다. 행에 수를 곱하는 연산은 필요하지 않습니다.

(7)의 핵심은 대각행렬 $h(a)$로 켤레를 취하면 $u(b)$의 $b$가 $a^2$배가 된다는 것입니다. $a^2 \ne 1$인 $a \ne 0$이 하나라도 있으면 $U$의 모든 원소가 교환자가 되고, $U$의 켤레들이 군 전체를 생성하므로 교환자 부분군이 전체가 됩니다. $a^2 = 1$인 $a$는 $1$과 $-1$뿐이니 $0$, $1$, $-1$이 아닌 원소가 있기만 하면 됩니다. 원소가 둘이나 셋인 체에는 그런 원소가 없고, 실제로 결론이 거짓입니다((8)). 다음의 두 항목은 (3), (4), (7)만으로 $SL_2(F)$의 정규부분군을 모두 찾아냅니다.

## 증명

:::idea
(1)과 (2)는 $2 \times 2$ 행렬의 계산입니다. (3)은 $c \ne 0$인 행렬을 $u(x)\,l(c)\,u(y)$ 꼴로 쓰고, $c = 0$인 행렬은 $l(1)$을 곱해 앞의 경우로 바꿉니다. (4)는 $u(1)$, $l(1)$과 교환된다는 조건만으로 충분합니다. (6)은 첫째 열로 나누어 셉니다. (8)은 원소가 $3$개, $8$개인 정규부분군을 직접 찾아 그 몫군이 아벨군임을 보고, 거꾸로 그 부분군이 교환자로 생성됨을 봅니다.
:::

:::hint
(3)에서 $l(c)u(y)$를 먼저 계산하고 왼쪽에 $u(x)$를 곱해 보세요. 첫째 열과 둘째 행을 맞추면 나머지 한 성분은 $ad - bc = 1$ 때문에 저절로 맞습니다.
:::

:::hint
(8)의 $|F| = 3$에서는 $d = -a$라는 조건이 $A^{-1} = -A$와 같다는 것을 먼저 보세요. 그러면 이 조건이 켤레를 취해도 유지됩니다.
:::

:::proof
$F$는 [[integral-domain|정역]]이므로([[field|가역원과 체]]의 (3)) $xy = 0$이면 $x = 0$이거나 $y = 0$이다. 행렬의 곱의 계산은 [[matrix-product-over-a-ring|환 위의 행렬의 곱]]의 정의와 [[ring-basic-properties|환의 기본 성질]]의 부호 계산대로 하고, $\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)이다.

**(1)** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$의 행렬식이 $1$이고 $B = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$라 하자. $AB$와 $BA$를 계산하면 둘 다 대각성분이 $ad - bc = 1$이고 나머지 성분이 $0$이다. 따라서 $A$는 가역이고 $A^{-1} = B$이다. 곧 $SL_2(F) \subseteq GL_2(F)$이다. [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (4), (6)에 의해 $A$에서의 값이 $\det A$인 함수 $GL_2(F) \to F^{\times}$는 [[group-homomorphism|군 준동형]]이고 $SL_2(F)$는 그 [[homomorphism-kernel-and-image|핵]]이다. 준동형의 핵은 정규부분군이다([[normal-subgroup|정규부분군]]의 (4)). $F$가 $\mathbb{R}$이나 $\mathbb{C}$이면 [[special-linear-group|특수선형군]]의 $SL_2(F)$도 $\det A = 1$인 $A \in M_{2 \times 2}(F)$ 전체이고, 연산은 둘 다 행렬의 곱이다.

**(2)** 네 행렬의 행렬식은 각각 $1$, $1$, $aa^{-1} = 1$, $0 \cdot 0 - 1 \cdot (-1) = 1$이다. 첫 등식은 곱을 계산한 것이다. (1)에 의해 $w^{-1} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $h(a)^{-1} = h(a^{-1})$이고
$$
\begin{aligned}
&w\,u(b)\,w^{-1} \\
&\quad = \begin{pmatrix} 0 & 1 \\ -1 & -b \end{pmatrix} \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \\
&\quad = \begin{pmatrix} 1 & 0 \\ -b & 1 \end{pmatrix}, \\
&h(a)\,u(b)\,h(a)^{-1} \\
&\quad = \begin{pmatrix} a & ab \\ 0 & a^{-1} \end{pmatrix} \begin{pmatrix} a^{-1} & 0 \\ 0 & a \end{pmatrix} \\
&\quad = \begin{pmatrix} 1 & a^2 b \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이다. $(1, 2)$ 성분을 비교하면 $u(b) = u(b')$인 것은 정확히 $b = b'$일 때이다. $u(0) = I_2$이고 $u(b)u(-b) = u(0) = I_2$이므로 $u(b)^{-1} = u(-b)$이다. $U$는 $I_2$를 원소로 갖고 곱과 역원에 대해 닫혀 있으므로 부분군이고, $b + b' = b' + b$이므로 아벨군이다.

**(3)** $H = \langle \{u(b) : b \in F\} \cup \{l(c) : c \in F\} \rangle$이라 하고 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$라 하자.

$c \ne 0$인 경우. $x = (a - 1)c^{-1}$, $y = (d - 1)c^{-1}$로 두면 $cy + 1 = d$이고 $1 + xc = a$이므로
$$
\begin{aligned}
&u(x)\,l(c)\,u(y) \\
&\quad = \begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & y \\ c & d \end{pmatrix} \\
&\quad = \begin{pmatrix} a & y + xd \\ c & d \end{pmatrix}
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
c(y + xd) &= (d - 1) + (a - 1)d \\
&= ad - 1 = bc
\end{aligned}
$$
이고 $c \ne 0$이므로 $y + xd = b$이다. 따라서 $A = u(x)\,l(c)\,u(y) \in H$이다.

$c = 0$인 경우. $ad = 1$이므로 $a \ne 0$이다. $l(1)A$의 $(2, 1)$ 성분은 $a + c = a \ne 0$이므로 앞의 경우에 의해 $l(1)A \in H$이고, $l(1) \in H$이므로 $A = l(1)^{-1}\bigl(l(1)A\bigr) \in H$이다. 따라서 $H = SL_2(F)$이다.

$N = \operatorname{Ncl}_{SL_2(F)}(U)$는 $U$를 포함하는 정규부분군이다([[normal-closure|정규닫힘]]의 (1)). (2)에 의해 모든 $c \in F$에서 $l(c) = w\,u(-c)\,w^{-1} \in N$이다. 따라서 $N$은 모든 $u(b)$와 $l(c)$를 원소로 갖는 부분군이고, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $SL_2(F) = H \subseteq N$이다. $U$를 포함하는 정규부분군은 정규닫힘의 (1)에 의해 $N$을 포함하므로 $SL_2(F)$이다.

**(4)** $-I_2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$의 행렬식은 $1$이고, 모든 $A$에서 $(-I_2)A = -A = A(-I_2)$이므로 $I_2$와 $-I_2$는 중심에 든다. 거꾸로 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$가 중심의 원소라 하자.
$$
\begin{aligned}
A\,u(1) &= \begin{pmatrix} a & a + b \\ c & c + d \end{pmatrix}, \\
u(1)A &= \begin{pmatrix} a + c & b + d \\ c & d \end{pmatrix}
\end{aligned}
$$
가 같으므로 $c = 0$이고 $a = d$이다. 또 $A\,l(1)$의 $(1, 1)$ 성분은 $a + b$이고 $l(1)A$의 $(1, 1)$ 성분은 $a$이므로 $b = 0$이다. $ad - bc = 1$에서 $a^2 = 1$이고, $(a - 1)(a + 1) = 0$이므로 $a = 1$이거나 $a = -1$이다. 따라서 $A = I_2$이거나 $A = -I_2$이다. $-I_2 = I_2$인 것은 정확히 $-1 = 1$, 곧 $1 + 1 = 0$일 때이다.

**(5)** $1 + 1 \ne 0$이라 하자. (4)에 의해 $-I_2 \ne I_2$이고 $(-I_2)(-I_2) = I_2$이므로 $-I_2$의 위수는 $2$이다. 거꾸로 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$의 위수가 $2$라 하자. $A^2 = I_2$이므로 $A = A^{-1}$이고, (1)에 의해 $a = d$, $b = -b$, $c = -c$이다. $(1 + 1)b = 0$이고 $1 + 1 \ne 0$이므로 $b = 0$이고, 같은 까닭으로 $c = 0$이다. $a^2 = ad - bc = 1$이므로 (4)에서처럼 $A = I_2$이거나 $A = -I_2$이다. $I_2$의 위수는 $1$이므로 $A = -I_2$이다.

**(6)** $V = F^2 - \{(0, 0)\}$이라 하면 [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소의 개수]]의 (2)에 의해 $|F^2| = q^2$이므로 $|V| = q^2 - 1$이다. $A \in SL_2(F)$의 첫째 열 $(a, c)$는 $V$의 원소이다($a = c = 0$이면 $ad - bc = 0$이다). 행렬은 두 열로 정해지므로, $SL_2(F)$의 원소는
$$
\begin{aligned}
R = \{&\bigl((a, c), (b, d)\bigr) \in V \times F^2 : \\
&ad - bc = 1\}
\end{aligned}
$$
의 원소와 일대일로 대응한다. $(a, c) \in V$를 고정하고 $ad - bc = 1$인 $(b, d)$의 개수를 센다. $a \ne 0$이면 각 $b \in F$마다 $d = a^{-1}(1 + bc)$ 하나가 있으므로 $q$개이다. $a = 0$이면 $c \ne 0$이고 조건은 $b = -c^{-1}$이며 $d$는 아무 원소나 되므로 $q$개이다. [[double-counting|두 가지로 세기]]의 (4)에 의해 $|SL_2(F)| = |R| = (q^2 - 1)q$이다.

**(7)** (2)에 의해 왼쪽은 $u(a^2 b)u(-b) = u(a^2 b - b)$이다. $F$에 서로 다른 네 원소가 있다고 하자. $a \in F$가 $a = 0$이거나 $a^2 = 1$이면 $a$는 $0$, $1$, $-1$ 가운데 하나이므로, $a \ne 0$이고 $a^2 \ne 1$인 $a \in F$가 있다. $a^2 - 1 \in F^{\times}$이므로 모든 $t \in F$에서 $b = (a^2 - 1)^{-1}t$로 두면 $u(t)$는 $h(a)$와 $u(b)$의 교환자이다. 따라서 $U \subseteq \langle \operatorname{Comm}(SL_2(F)) \rangle$이다. 교환자 부분군은 정규부분군이므로([[commutator-subgroup|교환자 부분군]]의 (2)) (3)에 의해 $SL_2(F)$이다.

**(8)** $C = \langle \operatorname{Comm}(SL_2(F)) \rangle$라 하자.

$|F| = 2$라 하자. $F = \{0, 1\}$이고 $1 + 1 = 0$이며, (6)에 의해 $|SL_2(F)| = 6$이다. $A = u(1)l(1) = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$이면 $A^2 = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$, $A^3 = I_2$이고 $A \ne I_2$, $A^2 \ne I_2$이므로 $A$의 위수는 $3$이다. $\langle A \rangle$는 원소가 $3$개인 부분군이고([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)) 지표가 $2$이므로 정규부분군이다([[index-two-subgroup-is-normal|지표가 2인 부분군]]의 (3)). 몫군 $SL_2(F)/\langle A \rangle$의 원소의 개수는 소수 $2$이므로 몫군은 순환군이고([[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)) 아벨군이다. 교환자 부분군의 (3)에 의해 $C \subseteq \langle A \rangle$이다. 한편 $l(1)u(1) = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} \ne A$이므로 $SL_2(F)$는 아벨군이 아니고, 교환자 부분군의 (4)에 의해 $C \ne \{I_2\}$이다. 원소가 $3$개인 군의 부분군은 $\{I_2\}$와 자기 자신뿐이므로(원소의 위수와 군의 위수의 (3)) $C = \langle A \rangle$이고 $|C| = 3$이다.

$|F| = 3$이라 하자. $F = \{0, 1, -1\}$이고 $1 + 1 = -1$이다($1 + 1$이 $0$이면 $-1 = 1$이 되어 원소가 셋이 아니고, $1 + 1 = 1$이면 $1 = 0$이다). (6)에 의해 $|SL_2(F)| = 24$이다.
$$
\begin{aligned}
Q = \{I_2, -I_2\} \cup \{&A \in SL_2(F) : \\
&d = -a\}
\end{aligned}
$$
라 하자($a$, $d$는 $A$의 대각성분이다). $A \in SL_2(F)$에 대하여 (1)에 의해 $A^{-1} = -A$인 것은 정확히 $d = -a$일 때이다. $B \in SL_2(F)$이고 $A^{-1} = -A$이면 $(BAB^{-1})^{-1} = BA^{-1}B^{-1} = -BAB^{-1}$이므로, 모든 $B \in SL_2(F)$에서 $BQB^{-1} \subseteq Q$이다.

$Q$의 원소를 센다. $d = -a$이면 $ad - bc = 1$은 $bc = -1 - a^2$이다. $a = 0$이면 $bc = -1$이고 $(b, c)$는 $(1, -1)$, $(-1, 1)$이다. $a = 1$이거나 $a = -1$이면 $bc = -(1 + 1) = 1$이고 $(b, c)$는 $(1, 1)$, $(-1, -1)$이다. 곧 $d = -a$인 원소는 $6$개이고, $I_2$와 $-I_2$는 $1 \ne -1$이므로 여기에 들지 않는다. 따라서 $|Q| = 8$이다. $v = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$로 두면 $wv = \begin{pmatrix} 1 & -1 \\ -1 & -1 \end{pmatrix}$이고, 위의 여섯 원소는 $w$, $-w$, $v$, $-v$, $wv$, $-wv$이다. 이 원소들은 $A^{-1} = -A$를 만족하므로 $w^2 = v^2 = -I_2$이고, $(wv)^{-1} = -wv$와 $(wv)^{-1} = v^{-1}w^{-1} = (-v)(-w) = vw$에서 $vw = -wv$이다. 이 등식들로 $Q$의 두 원소의 곱은 $I_2$, $w$, $v$, $wv$ 가운데 하나에 $I_2$나 $-I_2$를 곱한 것이므로 $Q$는 곱에 대해 닫혀 있고, 역원에 대해서도 닫혀 있다. 따라서 $Q$는 $SL_2(F)$의 정규부분군이다.

몫군 $SL_2(F)/Q$의 원소는 $3$개이므로([[quotient-group|몫군]]의 (5)) 위에서처럼 아벨군이고 $C \subseteq Q$이다. 거꾸로 (2)에 의해
$$
\begin{aligned}
&u(1)\,w\,u(1)^{-1}w^{-1} \\
&\quad = u(1)\,l(1) = \begin{pmatrix} -1 & 1 \\ 1 & 1 \end{pmatrix}, \\
&l(1)\,w\,l(1)^{-1}w^{-1} \\
&\quad = l(1)\,u(1) = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
이다. 첫 줄은 $u(1)^{-1} = u(-1)$과 $w\,u(-1)\,w^{-1} = l(1)$을 쓴 것이고, 둘째 줄은 $l(-1) = w\,u(1)\,w^{-1}$과 $w^2 = -I_2$에서 $w\,l(-1)\,w^{-1} = w^2 u(1) w^{-2} = u(1)$인 것을 쓴 것이다. 두 교환자는 각각 $-wv$와 $v$이므로 $v \in C$이고 $w = (wv)v^{-1}$에서 $-w = (-wv)v^{-1} \in C$이다. 따라서 $w^2 = (-w)(-w) = -I_2 \in C$이고 $C$는 $w$, $v$, $-I_2$를 원소로 갖는 부분군이므로 $Q \subseteq C$이다. 곧 $C = Q$이다.

$3 \ne 6$이고 $8 \ne 24$이므로 두 경우 모두 $C \ne SL_2(F)$이다.
:::

## 예시와 반례

:::example[원소가 다섯인 체에서]
$F = \mathbb{Z}_5$이면 (6)에 의해 $|SL_2(\mathbb{Z}_5)| = 5 \cdot 24 = 120$입니다. 네 원소가 넘으므로 (7)을 쓸 수 있습니다. $a = [2]$이면 $a^2 - 1 = [3]$이고 $[3]^{-1} = [2]$이므로, 교환자로 $u([1])$을 얻으려면 $b = [2]$로 두면 됩니다. 실제로 $h([2])u([2])h([2])^{-1} = u([4] \cdot [2]) = u([3])$이고 여기에 $u([2])^{-1} = u([-2])$를 곱하면 $u([1])$입니다. 이 군은 원소가 $120$개이면서 위수가 $2$인 원소가 $-I_2$ 하나뿐입니다((5)).
:::

:::example[네 성분이 모두 0이 아닌 행렬을 기본행렬로 쓰기]
$\mathbb{Z}_7$ 위에서 $A = \begin{pmatrix} [2] & [3] \\ [3] & [5] \end{pmatrix}$는 $[10] - [9] = [1]$이므로 $SL_2(\mathbb{Z}_7)$의 원소입니다. $[3]^{-1} = [5]$이므로 (3)의 증명의 식에서 $x = [1] \cdot [5] = [5]$, $y = [4] \cdot [5] = [6]$이고 $A = u([5])\,l([3])\,u([6])$입니다. $l([3])u([6])$의 행은 $([1], [6])$과 $([3], [19]) = ([3], [5])$이고, 첫째 행에 둘째 행의 $[5]$배를 더하면 $([16], [31]) = ([2], [3])$이 됩니다.
:::

:::counterexample[원소가 셋인 체에서는 대각행렬이 도와주지 않는다]
$F = \mathbb{Z}_3$이면 $0$이 아닌 $a$는 $[1]$과 $[-1]$뿐이고 $a^2 - [1] = [0]$입니다. 그래서 (7)의 교환자 $u((a^2 - 1)b)$는 모두 $I_2$입니다. 이것만으로 교환자 부분군이 작다고 말할 수는 없지만, (8)에 의해 실제로 교환자 부분군은 원소가 $8$개이고 $u([1])$은 그 원소가 아닙니다. $u([1])$의 대각성분은 $[1]$, $[1]$이라 $d = -a$가 아니고, $u([1])$은 $I_2$도 $-I_2$도 아니기 때문입니다.
:::

## 확인 질문

:::check[$|F| = 4$일 때 $SL_2(F)$에서 위수가 $2$인 원소는 하나뿐인가?]
아닙니다. 원소가 넷인 체에서는 $1 + 1 = 0$이므로 (5)의 가정이 성립하지 않습니다. $b \ne 0$이면 $u(b) \ne I_2$이고 $u(b)^2 = u(b + b) = u(0) = I_2$이므로, $0$이 아닌 세 원소 $b$에 대한 $u(b)$는 서로 다른 위수 $2$인 원소입니다. $1 + 1 = 0$인 까닭은 이렇습니다. 덧셈군 $F$의 원소가 $4$개이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $1 + 1 + 1 + 1 = 0$이고, 왼쪽은 $(1 + 1)(1 + 1)$이며 체는 정역이기 때문입니다.
:::

:::check[$|F| = q$일 때 $GL_2(F)$의 원소는 몇 개인가?]
$(q - 1) \cdot q(q^2 - 1)$개입니다. (1)의 증명에서 $SL_2(F)$는 준동형 $\det : GL_2(F) \to F^{\times}$의 핵입니다. $\det A = \det B$인 것은 정확히 $A^{-1}B \in SL_2(F)$일 때이므로 $SL_2(F)$의 왼쪽 잉여류는 행렬식의 값마다 하나씩 있습니다. $t \in F^{\times}$이면 $\det \operatorname{diag}(t, 1) = t$이므로 값은 $q - 1$개가 모두 나오고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|GL_2(F)| = (q - 1) \cdot |SL_2(F)|$입니다.
:::
