---
title: 모듈러 군은 자유곱이다
title_en: The Modular Group as a Free Product
aliases: [모듈러 군, 정수 성분의 2 × 2 특수선형군과 자유곱, SL₂(ℤ), PSL₂(ℤ), 정수 성분의 특수선형군, modular group, special linear group over the integers, projective special linear group over the integers]
kind: theorem
field: group-theory
msc: ["20E06", "20H05"]
level: undergrad
summary: 성분이 정수이고 행렬식이 1 인 2 × 2 행렬의 군은 위수가 4 와 6 인 두 행렬로 생성된다. 이 군을 단위행렬과 그 부호를 바꾼 행렬로 나눈 몫군은 원소가 둘인 군과 셋인 군의 자유곱과 동형이다. 따라서 정수 행렬마다 두 행렬의 곱으로 적는 방법이 하나로 정해지고, 유한한 위수는 1, 2, 3, 4, 6 뿐이다.
requires: [set, set-operations, function, injective-surjective-bijective, strong-induction, divisibility, division-theorem, real-number-arithmetic, order-properties-of-reals, matrix, matrix-vector-product, matrix-product, general-linear-group, special-linear-group, determinant-over-a-commutative-ring, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, number-groups, subgroup, power-in-a-group, order-of-an-element, subgroup-generated-by-a-subset, normal-subgroup, quotient-group, homomorphism-through-a-quotient, symmetric-group, group-action, group-presentation, presentations-of-abelian-group-examples, free-group-of-integer-matrices, free-product-of-groups, normal-form-in-free-products, free-product-examples, ping-pong-for-free-products]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Example 4.2, p. 10, Corollary 4.12 다음의 보기, p. 14; 7절의 Example 7.21, p. 27"
    checked: original
    note: "Example 4.2 는 위수가 2 와 3 인 두 순환군의 자유곱이 PSL(2, Z) 와 같다고 적고, 증명은 하지 않으며 'the second one is more difficult' 라고만 한다. (4)가 이것이다. Example 7.21 도 같은 등식으로 시작한다. 출처의 PSL(2, Z) 가 이 항목의 몫군 SL₂(ℤ)/E 이고, 이 항목은 이 몫군에 따로 기호를 두지 않는다. p. 14 의 보기는 표시 ⟨a, b | aᵐ = bⁿ⟩ 의 군에서 aᵐ = bⁿ 이 중심에 있고, 그것이 생성하는 부분군으로 나누면 두 순환군의 자유곱이 되며 이 자유곱의 중심은 자명하다고 적는다. (2)의 M² = N³ = −I₂ 로 나누는 (4), 그리고 반례 '몫군으로 가지 않은 $SL_2(\\mathbb{Z})$ 자신'과 같은 발상이다."
  - ref: mathlib4-free-groups
    loc: "CoprodI.lean:792–909 (lift_injective_of_ping_pong)"
    checked: original
    note: "(4)의 증명에서 단사임을 보이는 데 쓰는 핑퐁 보조정리와 자유곱의 근거이다. 행렬의 군은 이 범위에 나오지 않는다."
  - ref: judson-abstract-algebra
    loc: "3장 연습문제 43, p. 43"
    checked: original
    note: "성분이 정수이고 행렬식이 1 인 2 × 2 행렬 전체 SL₂(Z) 가 SL₂(R) 의 부분군인지 증명하거나 반증하라는 문제이다. (1)의 첫 문장이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]]의 것이고 $I_2$는 그 항등원인 단위행렬이다. 거듭제곱과 위수는 [[power-in-a-group|군의 거듭제곱]]과 [[order-of-an-element|원소의 위수]]의 것, $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것, 몫군은 [[quotient-group|몫군]]의 것이다. 자유곱 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 딸린 준동형은 [[free-product-of-groups|자유곱]]의 것이고, $s$, $t$는 [[free-product-examples|자유곱의 예]]의 (4)의 것이다. 곧 $s$는 $\mathbb{Z}_2$의 $[1]$의, $t$는 $\mathbb{Z}_3$의 $[1]$의 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$에서의 상이다. "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다.

$$
\begin{aligned}
SL_2(\mathbb{Z}) = \{&A \in SL_2(\mathbb{R}) : A \text{의} \\
&\text{성분은 모두 정수}\}
\end{aligned}
$$
로 쓰고, 이 항목에서 $E = \{I_2, -I_2\}$,
$$
M = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad
N = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}
$$
으로 둔다.

다음이 성립한다.

1. (군) $SL_2(\mathbb{Z})$는 $SL_2(\mathbb{R})$의 부분군이고, $E$는 $SL_2(\mathbb{Z})$의 [[normal-subgroup|정규부분군]]이다. 몫군 $SL_2(\mathbb{Z})/E$를 **모듈러 군**(modular group)이라 한다.
2. (두 행렬) $M, N \in SL_2(\mathbb{Z})$이고 $M^2 = N^3 = -I_2$이다. $\operatorname{ord}(M) = 4$이고 $\operatorname{ord}(N) = 6$이다. 또
   $$
   \begin{aligned}
   NM^{-1} &= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \\
   M^{-1}N &= \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}
   \end{aligned}
   $$
   이다.
3. (생성) $\langle \{M, N\} \rangle = SL_2(\mathbb{Z})$이다. 두 행렬 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$도 $SL_2(\mathbb{Z})$를 생성한다.
4. (자유곱) $s$를 $ME$로, $t$를 $NE$로 보내는 동형사상
   $$
   \Phi : \mathbb{Z}_2 \amalg \mathbb{Z}_3 \to SL_2(\mathbb{Z})/E
   $$
   가 정확히 하나 있다. 따라서 $a \ne b$이면 $SL_2(\mathbb{Z})/E$는 $a$에서 $ME$, $b$에서 $NE$를 값으로 하는 함수로 표시 $\langle a, b \mid a^2 = 1,\ b^3 = 1 \rangle$을 갖는다.
5. (원소의 꼴) 모든 $A \in SL_2(\mathbb{Z})$에 대하여, $\delta \in \{1, -1\}$, 정수 $n \ge 0$과 $k_0, k_n \in \{0, 1, 2\}$, $k_1, \dots, k_{n-1} \in \{1, 2\}$로서
   $$
   \begin{aligned}
   A = \delta\,&N^{k_0}\,M\,N^{k_1}\,M \\
   &\cdots M\,N^{k_n}
   \end{aligned}
   $$
   인 것이 정확히 하나 있다. $n$은 $M$이 나오는 횟수이고, $n = 0$이면 $A = \delta N^{k_0}$이다.
6. (유한한 위수) $SL_2(\mathbb{Z})$의 원소의 위수가 유한하면 그 위수는 $1$, $2$, $3$, $4$, $6$ 가운데 하나이고, 이 다섯은 모두 나온다.
:::

:::english
$SL_2(\mathbb{R})$ is the special linear group and $I_2$ is the identity matrix, its identity element. Powers, orders, $\langle S \rangle$ and quotient groups are as in their entries. The free product $\mathbb{Z}_2 \amalg \mathbb{Z}_3$ and its attached homomorphisms are those of the free product of two groups, and $s$, $t$ are those of item (4) of the examples of free products: the images in $\mathbb{Z}_2 \amalg \mathbb{Z}_3$ of $[1] \in \mathbb{Z}_2$ and of $[1] \in \mathbb{Z}_3$. "Has the presentation via $\varphi$" is that of a group defined by generators and relations.

Write $SL_2(\mathbb{Z})$ for the set of all $A \in SL_2(\mathbb{R})$ whose entries are all integers. In this entry let $E = \{I_2, -I_2\}$ and
$$
M = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad
N = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}.
$$

The following hold.

(1) (The group) $SL_2(\mathbb{Z})$ is a subgroup of $SL_2(\mathbb{R})$, and $E$ is a normal subgroup of $SL_2(\mathbb{Z})$. The quotient group $SL_2(\mathbb{Z})/E$ is called the modular group.

(2) (Two matrices) $M, N \in SL_2(\mathbb{Z})$ and $M^2 = N^3 = -I_2$. We have $\operatorname{ord}(M) = 4$ and $\operatorname{ord}(N) = 6$. Moreover $NM^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ and $M^{-1}N = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$.

(3) (Generation) $\langle \{M, N\} \rangle = SL_2(\mathbb{Z})$. The two matrices $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ and $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ also generate $SL_2(\mathbb{Z})$.

(4) (Free product) There is exactly one isomorphism $\Phi : \mathbb{Z}_2 \amalg \mathbb{Z}_3 \to SL_2(\mathbb{Z})/E$ sending $s$ to $ME$ and $t$ to $NE$. Hence, if $a \ne b$, $SL_2(\mathbb{Z})/E$ has the presentation $\langle a, b \mid a^2 = 1,\ b^3 = 1 \rangle$ via the function with value $ME$ at $a$ and $NE$ at $b$.

(5) (Form of the elements) For every $A \in SL_2(\mathbb{Z})$ there is exactly one choice of $\delta \in \{1, -1\}$, an integer $n \ge 0$, $k_0, k_n \in \{0, 1, 2\}$ and $k_1, \dots, k_{n-1} \in \{1, 2\}$ with
$$
\begin{aligned}
A = \delta\,&N^{k_0}\,M\,N^{k_1}\,M \\
&\cdots M\,N^{k_n}.
\end{aligned}
$$
Here $n$ is the number of occurrences of $M$, and $A = \delta N^{k_0}$ if $n = 0$.

(6) (Finite orders) If an element of $SL_2(\mathbb{Z})$ has finite order, its order is one of $1$, $2$, $3$, $4$, $6$, and all five occur.
:::

## 직관

$M$은 평면을 $90$도 돌리는 행렬이고, $N$은 여섯 번 되풀이하면 제자리로 오는 행렬입니다. 성분이 정수이고 행렬식이 $1$인 행렬은 끝없이 많은데, 이 두 행렬만 곱해서 모두 만들 수 있습니다. 방법은 [[division-theorem|나눗셈 정리]]로 최대공약수를 구하는 계산과 같습니다. 첫째 열이 $(a, c)$인 행렬에 $NM^{-1}$의 거듭제곱을 곱하면 $a$에서 $c$의 배수를 뺄 수 있고, $M$을 곱하면 두 성분의 자리를 바꿀 수 있습니다. 되풀이하면 $c$가 $0$이 됩니다.

$M^2$과 $N^3$은 둘 다 $-I_2$입니다. 그래서 $SL_2(\mathbb{Z})$ 안에서 두 행렬은 아무 약속 없는 사이가 아닙니다. $-I_2$를 항등원으로 놓는 몫군으로 가면 $M$은 두 번, $N$은 세 번 만에 항등원이 되고, 정리는 그 밖의 등식이 하나도 없다고 말합니다.

등식이 더 없다는 것은 [[ping-pong-for-free-products|자유곱의 핑퐁 보조정리]]로 봅니다. 평면을 두 축으로 나누어 두 성분의 부호가 같은 벡터와 다른 벡터를 두 진영으로 놓습니다. $90$도 돌리면 부호가 같던 벡터는 다르게 됩니다. 반대로 부호가 다른 벡터는 $N$이나 $N^2$을 곱하면 부호가 같아집니다. $v$와 $-v$는 언제나 같은 진영에 있으므로 $-I_2$를 무시해도 됩니다.

## 증명

:::idea
생성은 첫째 열의 아래 성분의 절댓값에 대한 귀납법으로 보인다. 자유곱은 벡터 $v$와 $-v$를 한데 묶은 짝의 집합에 몫군을 작용시키고, 두 성분의 곱의 부호로 두 부분집합을 정해 핑퐁 보조정리를 쓴다.
:::

:::hint
$U = NM^{-1}$이라 하자. 첫째 열이 $(a, c)$이고 $c > 0$인 행렬 $A$에 대하여 $U^{-q}A$의 첫째 열은 무엇인가? $a$를 $c$로 나눈 몫을 $q$로 잡으면 어떻게 되는가?
:::

:::hint
$v_1v_2 < 0$일 때 $Nv$와 $N^2v$의 두 성분의 곱은 양수인가?
:::

:::proof
$2 \times 2$ 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2)로, 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)의 $ad - bc$로 계산한다. $\mathbb{R}^2$의 원소 $v$의 두 값을 $v_1$, $v_2$로 쓴다. 정수끼리의 합, 차, 곱은 정수이다.

**(1)** $I_2 \in SL_2(\mathbb{Z})$이다. $A, B \in SL_2(\mathbb{Z})$이면 $AB \in SL_2(\mathbb{R})$이고 그 성분은 정수의 곱의 합이므로 정수이다. $A^{-1}$의 성분은 [[special-linear-group|특수선형군]]의 (4)에 의해 $A$의 성분이거나 그 부호를 바꾼 것이므로 정수이다. 따라서 $SL_2(\mathbb{Z})$는 부분군이다. $-I_2$의 행렬식은 $(-1)(-1) - 0 = 1$이고 $(-I_2)^2 = I_2$이므로 $E$는 부분군이다. 모든 $A$에서 $A(-I_2) = -A = (-I_2)A$이므로 $A(-I_2)A^{-1} = -I_2$이고 $E$는 정규부분군이다.

**(2)** 두 행렬의 행렬식은 $0 - (-1) = 1$이다. 곱을 계산하면
$$
\begin{aligned}
M^2 &= \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}, \\
N^2 &= \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}, \\
N^3 &= N \cdot N^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}
\end{aligned}
$$
이다. $M^4 = I_2$이고 $M$, $M^2 = -I_2$는 $I_2$가 아니며 $M^3 = -M \ne I_2$이므로 $\operatorname{ord}(M) = 4$이다. $N^6 = I_2$이므로 $\operatorname{ord}(N)$은 $6$의 양의 약수이고(원소의 위수의 (2)), $N$, $N^2$, $N^3$은 $I_2$가 아니므로 $\operatorname{ord}(N) = 6$이다. $M^{-1} = -M$이므로 $NM^{-1} = -NM$, $M^{-1}N = -MN$이고, 계산하면 진술의 두 행렬이다.

**(3)** $U = NM^{-1}$, $H = \langle \{M, N\} \rangle$이라 하자. $H \subseteq SL_2(\mathbb{Z})$이고 $U, -I_2 \in H$이다. [[free-group-of-integer-matrices|두 행렬이 생성하는 자유군]]의 (1)에 의해 모든 정수 $k$에서 $U^k = \begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$이다. $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{Z})$이면 $A \in H$임을 $|c|$에 대한 [[strong-induction|강한 귀납법]]으로 보인다.

$c = 0$이면 $ad = 1$이므로 $a = d = 1$이거나 $a = d = -1$이다. 앞의 경우 $A = U^b$이고 뒤의 경우 $A = -U^{-b} = (-I_2)U^{-b}$이므로 $A \in H$이다.

$c \ne 0$이라 하자. $-A = (-I_2)A$이므로 $A \in H$인 것과 $-A \in H$인 것은 같고, 따라서 $c > 0$이라 해도 된다. [[division-theorem|나눗셈 정리]]에 의해 $a = qc + r$, $0 \le r < c$인 정수 $q$, $r$이 있다. $U^{-q}A$의 첫째 열의 두 성분은 $a - qc = r$과 $c$이고, 여기에 왼쪽에서 $M$을 곱하면 첫째 열의 두 성분은 $-c$와 $r$이 된다. $|r| < |c|$이므로 귀납 가정에 의해 $MU^{-q}A \in H$이고, 따라서 $A \in H$이다.

둘째 문장을 보이자. $V = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$라 하고 $H' = \langle \{U, V\} \rangle$이라 하자. 두 행렬이 생성하는 자유군의 (4)에 의해 $UV^{-1}U = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = M^{-1}$이므로 $M \in H'$이고, $N = UM \in H'$이다. 그러므로 $SL_2(\mathbb{Z}) = H \subseteq H' \subseteq SL_2(\mathbb{Z})$이다.

**(4)** $\Gamma = SL_2(\mathbb{Z})/E$라 하자. $s$와 $t$는 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$을 생성하므로([[free-product-of-groups|자유곱]]의 (1)) 그런 $\Phi$는 많아야 하나이다. $(ME)^2 = (-I_2)E = E$이고 $(NE)^3 = (-I_2)E = E$이므로, [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (i)과 생성원과 관계로 정한 군의 (3)에 의해 $f([1]) = ME$인 준동형 $f : \mathbb{Z}_2 \to \Gamma$와 $g([1]) = NE$인 준동형 $g : \mathbb{Z}_3 \to \Gamma$가 있다. $\Phi$를 $f$와 $g$를 합친 준동형이라 하자.

*작용.* $v \in \mathbb{R}^2$에 대하여 $[v] = \{v, -v\}$로 쓰고 $Y = \{[v] : v \in \mathbb{R}^2\}$라 하자. $[v] = [w]$이면 $w = v$이거나 $w = -v$이고, $A \in SL_2(\mathbb{Z})$이면 $A(-v) = -Av$이므로 $[Av] = [Aw]$이다. 따라서 $A \cdot [v] = [Av]$로 함수가 정해지고, $I_2v = v$, $(AB)v = A(Bv)$이므로 이것은 $SL_2(\mathbb{Z})$의 $Y$ 위의 작용이다. 이 작용이 정하는 준동형 $\theta : SL_2(\mathbb{Z}) \to S_Y$에서 $(-I_2) \cdot [v] = [-v] = [v]$이므로 $E \subseteq \operatorname{Ker} \theta$이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $AE$를 $\theta(A)$로 보내는 준동형 $\Gamma \to S_Y$가 있고, [[group-action|군의 작용]]의 (3)에 의해 $\Gamma$는 $Y$에 $(AE) \cdot [v] = [Av]$로 작용한다.

*두 부분집합.* $v$와 $-v$에서 두 성분의 곱은 같으므로
$$
\begin{aligned}
Y_1 &= \{[v] \in Y : v_1v_2 < 0\}, \\
Y_2 &= \{[v] \in Y : v_1v_2 > 0\}
\end{aligned}
$$
가 정해진다. $Y_1 \cap Y_2 = \emptyset$이고 $[(1, 1)] \in Y_2$이므로 $Y_1 \ne Y_2$이다. [[ping-pong-for-free-products|자유곱의 핑퐁 보조정리]]의 두 군과 두 준동형을 $\mathbb{Z}_2$, $\mathbb{Z}_3$과 $f$, $g$로, $X_A$와 $X_B$를 $Y_1$과 $Y_2$로 두면 (가)가 성립한다. (나)–(라)를 확인한다.

(나) $\mathbb{Z}_2$의 항등원이 아닌 원소는 $[1]$뿐이다. $v_1v_2 > 0$이면 $Mv = (-v_2, v_1)$의 두 성분의 곱은 $-v_1v_2 < 0$이다.

(다) $\mathbb{Z}_3$의 항등원이 아닌 원소는 $[1]$과 $[2]$이고 $g([2]) = N^2E$이다. $v_1v_2 < 0$이라 하자. $Nv = (v_1 - v_2, v_1)$과 $N^2v = (-v_2, v_1 - v_2)$의 두 성분의 곱은 각각
$$
\begin{aligned}
(v_1 - v_2)v_1 &= v_1^2 - v_1v_2, \\
-v_2(v_1 - v_2) &= v_2^2 - v_1v_2
\end{aligned}
$$
이고, 제곱은 $0$ 이상이고 $-v_1v_2 > 0$이므로 둘 다 양수이다.

(라) $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 자명군이 아니고 $\mathbb{Z}_3$의 원소는 셋이다.

따라서 그 항목의 (1)에 의해 $\Phi$는 단사이다. (3)에 의해 $M$과 $N$이 $SL_2(\mathbb{Z})$를 생성하므로 $ME$와 $NE$는 $\Gamma$를 생성하고(부분집합으로 생성한 부분군의 (6)), $\Phi$는 전사이다. 표시에 관한 문장은 [[free-product-examples|자유곱의 예]]의 (3)에서 $m = 2$, $n = 3$으로 둔 것을 $\Phi$로 옮긴 것이다.

**(5)** $A \in SL_2(\mathbb{Z})$라 하자. 자유곱의 예의 (4)의 (i)과 (4)에 의해, 진술의 범위에 있는 $n$과 $k_0, \dots, k_n$으로서 $C = N^{k_0}M \cdots MN^{k_n}$일 때 $AE = CE$인 것이 정확히 하나 있다. $AE = CE$는 $A = C$이거나 $A = -C$라는 것과 같다. $C \ne -C$이므로 $\delta$는 정확히 하나이다.

**(6)** $A \in SL_2(\mathbb{Z})$의 위수가 유한하면 $AE$의 위수도 유한하다. 그것을 $d$라 하면 (4)와 자유곱의 예의 (6)의 (i)에 의해 $d \mid 2$이거나 $d \mid 3$이므로 $d \in \{1, 2, 3\}$이다. $A^d \in E$이므로 $A^{2d} = I_2$이고, $A$의 위수는 $2d$, 곧 $2$, $4$, $6$ 가운데 하나를 나눈다. 따라서 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다. $I_2$, $-I_2$, $M$, $N$의 위수는 $1$, $2$, $4$, $6$이다. $(-N)^3 = -N^3 = I_2$이고, $-N$과 $(-N)^2 = N^2$은 $I_2$가 아니므로 $-N$의 위수는 $3$이다.
:::

## 예시와 반례

:::example[행렬 하나를 두 행렬의 곱으로 적기]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$에 (3)의 증명을 그대로 해 봅시다. $U = NM^{-1}$이고, $2 = 2 \cdot 1 + 0$이므로 $q = 2$, $r = 0$입니다.
$$
\begin{aligned}
U^{-2}A &= \begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix}, \\
MU^{-2}A &= \begin{pmatrix} -1 & -1 \\ 0 & -1 \end{pmatrix} = -U
\end{aligned}
$$
이므로 $A = -U^2M^{-1}U = U^2MU$입니다. $U = -NM$과 $M^2 = -I_2$를 넣어 정리하면
$$
\begin{aligned}
U^2MU &= (NM)(NM)M(-NM) \\
&= NMN^2M
\end{aligned}
$$
입니다. (5)의 꼴로는 $\delta = 1$, $n = 2$이고 $(k_0, k_1, k_2) = (1, 2, 0)$입니다.
:::

:::example[밀기 행렬의 거듭제곱]
$U = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = -NM$이므로 자연수 $k$에서 $U^k = (-1)^k(NM)^k$입니다. (5)의 꼴에서 $M$은 $k$번 나옵니다. 성분은 $k$에 비례해서 커질 뿐인데, 두 행렬의 곱으로 적은 길이도 똑같이 $k$에 비례합니다. $UE$는 자유곱에서 $ts$에 해당하고, 정규형으로 보아도 위수가 무한합니다.
:::

:::counterexample[몫군으로 가지 않은 $SL_2(\mathbb{Z})$ 자신]
$M$의 위수가 $4$, $N$의 위수가 $6$이라고 해서 $SL_2(\mathbb{Z})$가 $\mathbb{Z}_4 \amalg \mathbb{Z}_6$과 동형인 것은 아닙니다. $-I_2$는 모든 행렬과 교환되고 $I_2$가 아닌데, [[normal-form-in-free-products|자유곱의 정규형]]의 (4)의 (iii)에 의해 $\mathbb{Z}_4 \amalg \mathbb{Z}_6$의 중심의 원소는 항등원뿐입니다. 두 순환 부분군이 $M^2 = N^3$에서 만나기 때문에 생기는 차이입니다.
:::

:::counterexample[행렬식의 조건을 가역이라는 것으로 바꾸면]
$\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$은 성분이 정수이고 $GL_2(\mathbb{R})$의 원소이지만, 역행렬의 $(1, 1)$ 성분은 $\tfrac{1}{2}$입니다. 그래서 성분이 정수인 가역행렬 전체는 $GL_2(\mathbb{R})$의 부분군이 아닙니다. 행렬식이 $1$이면 역행렬을 구할 때 나눗셈이 필요 없습니다.
:::

## 확인 질문

:::check[$SL_2(\mathbb{Z})/E$에 위수가 $6$인 원소가 있는가?]
없습니다. (4)와 [[free-product-examples|자유곱의 예]]의 (6)의 (i)에 의해 위수가 $6$인 원소가 있으려면 $6$이 $2$나 $3$을 나누어야 합니다. $N$의 위수는 $6$이지만 $NE$의 위수는 $3$입니다. $-I_2$를 항등원으로 놓으면서 반으로 줄었습니다.
:::

:::check[두 성분의 곱이 $0$인 벡터는 증명에서 어떻게 다루어지는가?]
다루지 않습니다. 핑퐁 보조정리의 두 부분집합은 $Y$를 다 덮지 않아도 됩니다. 예컨대 $v = (1, 0)$이면 $Mv = (0, 1)$이고 $Nv = (1, 1)$입니다. $[v]$는 $Y_1$에도 $Y_2$에도 속하지 않으므로 (나)와 (다)는 이 짝에 대해 아무것도 요구하지 않습니다.
:::
