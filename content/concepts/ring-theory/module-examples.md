---
title: 가군의 예
title_en: Examples of Modules
aliases: [ℤ_m 위의 ℤ_n-가군, ℤₙ-가군의 예, examples of modules]
kind: proposition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 덧셈군 ℤ_m 위에 ℤ_n-가군 구조가 있는 것은 정확히 m 이 n 을 나눌 때이고, 그 스칼라배는 [q]·[a] = [qa] 이다. ℤ-가군 ℤᵏ 에서는 0 이 아닌 정수를 곱해 0 이 되는 원소가 0 뿐이지만, ℤ-가군 ℤ_m 에서는 m[1] = [0] 이다. 환 R 을 R-가군으로 볼 때 같은 성질은 R 이 정역이라는 것이다.
requires: [divisibility, congruence-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, power-in-a-group, ring, ring-examples, integral-domain, field, matrix-over-a-ring, module, modules-vector-spaces-and-abelian-groups]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Modules and Algebras 절의 Modules 소절: 'Examples of Modules'(ex-modules), source/main.ptx:13443–13481; 'ℤ/n Modules'(exe-zn-modules), 13543–13563. Intro to Groups 장, Order and Power 절: 'Order'(ex-order), 1621–1650. Qualifying Exams 부록, May 2019 Section II 의 Problem 5, 27398–27408"
    checked: original
    note: "(1)은 출처 연습문제 'ℤ/n Modules' 의 (1)(13550)을 아벨군 ℤ_m 에 쓴 것이다. 그 연습문제는 '모든 x 에서 nx = 0 인 아벨군 M 은 (j̄, m) ↦ jm 으로 ℤ/n-가군' 이라는 것과 그 역(13557)을 증명하게 하고(반례 '덧셈군 $\\mathbb{Z}_6$ 위에 $\\mathbb{Z}_4$-가군 구조가 없는 예' 는 그 역 (2)를 4 · [1]_6 ≠ [0]_6 에 쓰는 것과 같은 발상이다), (1)의 'm 이 n 을 나눈다' 는 n · [1]_m = [n]_m 이 영일 조건으로 이 항목이 셈한 것이다(검색어 'Z/m', 'divid', '\\mid', '\\Z/n' 로 원본 전체를 찾았고, 모듈 장에서 ℤ/m 꼴은 'ℤ/n Modules' 와 Hom_ℤ(ℤ/n, ℤ/m) 의 연습문제(14086)뿐이다). (1)의 m = n 인 경우가 ℤ_n 을 자기 곱셈으로 본 ℤ_n-가군과 같다는 것은 'Examples of Modules' 의 둘째 예(환 R 은 환의 곱셈으로 자기 자신 위의 가군, 13452)와 이어진다. (2)의 (ii)는 출처 예 'Order'(ex-order)의 '|1| = n in ℤ/n'(1632)과 같은 내용이고, (2)의 (i)의 k = 1 인 경우는 같은 예에서 덧셈군 ℤ 의 영이 아닌 원소는 위수가 무한하다는 문장(1638)과 같은 내용이며, 그 각주(1639)가 이 성질을 torsion-free 라 부른다. 출처는 부록 'Qualifying Exams' 의 May 2019 Problem 5(27401)에서 ℤ-가군이 torsion-free 인 것을 'rm = 0 인 영이 아닌 정수 r 이 있는 m 은 0 뿐' 으로 정의하고, 14708 에서 torsion 가군을 정의한다. (2)의 (i)의 ℤᵏ 는 같은 블록의 마지막 예인 '표준 자유 가군' Rⁿ(13469–13475)에서 R = ℤ 로 둔 것이다. 예시 '$\\mathbb{Z}_6$-가군 $\\mathbb{Z}_3$' 은 (1)의 m = 3, n = 6 인 경우이고, 출처 연습문제 'ℤ/n Modules' 의 구성 (j̄, m) ↦ jm 을 그대로 계산한 것이다. 예시 '$\\mathbb{Z}$-가군 $M_{2 \\times 3}(\\mathbb{Z})$에서 세 배 하기' 는 출처 'Abelian Groups are ℤ-modules'(thm-abelian-groups-are-z-modules, 13518–13541)의 정의식 nm = m + ⋯ + m (n > 0)을 행렬의 덧셈군에 쓴 것이다. 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z}_4$에서 $q[2]_4 = [0]_4$인 정수 $q$는?' 의 계산은 출처 예 'Order'(ex-order)의 1645 줄('In the additve group ℤ/6, the element 2 has order 3, as 2+2=4 and 2+2+2=0', 원문의 철자 그대로)과 같은 종류의 덧셈군 계산이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
[[module|가군]]의 정의와 표기, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 약속(아벨군은 정수배 $n \cdot a$를 스칼라배로 하는 $\mathbb{Z}$-가군)을 쓴다. 이 항목에서는 법이 둘인 [[integers-modulo-n|법 n의 정수]]를 한 식에 쓰므로, 자연수 $m$과 정수 $k$에 대하여 $\mathbb{Z}_m$의 원소 $[k]$를 $[k]_m$으로 쓴다.

1. ($\mathbb{Z}_m$ 위의 $\mathbb{Z}_n$-가군 구조) $n \ge 2$인 정수와 자연수 $m$에 대하여, 덧셈군 $(\mathbb{Z}_m, +)$ 위에 $\mathbb{Z}_n$-가군 구조가 있는 것은 정확히 $m$이 $n$을 나눌 때([[divisibility|나누어떨어짐]])이다. 그때 그 구조는 하나뿐이고, 모든 정수 $q$, $a$에서
   $$
   [q]_n [a]_m = [qa]_m
   $$
   이다. 특히 $m = n$이면 이것은 [[module|가군]]의 (3)의 (i)로 본 $\mathbb{Z}_n$-가군 $\mathbb{Z}_n$의 스칼라배, 곧 환 $\mathbb{Z}_n$의 곱셈이다. $m = 1$이면 $\mathbb{Z}_1 = \{[0]_1\}$은 영가군이다.
2. (곱해서 영원이 되는 스칼라)
   - (i) $k$가 자연수이고 $\mathbb{Z}^k$를 [[module|가군]]의 (3)의 (ii)의 $\mathbb{Z}$-가군으로 보자. $q$가 $0$이 아닌 정수이고 $x \in \mathbb{Z}^k$에서 $qx = 0$이면 $x = 0$이다.
   - (ii) $m \ge 2$이면 $\mathbb{Z}$-가군 $\mathbb{Z}_m$에서 $m[1]_m = [0]_m$이고, $m \ne 0$, $[1]_m \ne [0]_m$이다.
   - (iii) $R$가 단위원을 갖는 가환환이고 $R$를 [[module|가군]]의 (3)의 (i)로 $R$-가군으로 보자. 모든 $r \in R$와 모든 $x \in R$에서 "$rx = 0$이면 $r = 0$이거나 $x = 0$"인 것은 정확히 $R$가 [[integral-domain|정역]]일 때이다.
:::

:::english
We use the definition and notation of the entry on modules and the convention of (2) of the entry on modules, vector spaces and abelian groups (an abelian group is a $\mathbb{Z}$-module with the integer multiples $n \cdot a$ as scalar multiplication). Since integers modulo two different moduli appear in one formula in this entry, for a natural number $m$ and an integer $k$ we write the element $[k]$ of $\mathbb{Z}_m$ as $[k]_m$.

1. ($\mathbb{Z}_n$-module structures on $\mathbb{Z}_m$) For an integer $n \ge 2$ and a natural number $m$, the additive group $(\mathbb{Z}_m, +)$ has a $\mathbb{Z}_n$-module structure exactly when $m$ divides $n$. In that case the structure is unique, and for all integers $q$, $a$,
   $$
   [q]_n [a]_m = [qa]_m.
   $$
   In particular, if $m = n$, this is the scalar multiplication of the $\mathbb{Z}_n$-module $\mathbb{Z}_n$ of (3)(i) of the entry on modules, that is, the multiplication of the ring $\mathbb{Z}_n$. If $m = 1$, $\mathbb{Z}_1 = \{[0]_1\}$ is a zero module.
2. (Scalars whose product is zero)
   - (i) Let $k$ be a natural number and regard $\mathbb{Z}^k$ as the $\mathbb{Z}$-module of (3)(ii) of the entry on modules. If $q$ is a nonzero integer and $x \in \mathbb{Z}^k$ satisfies $qx = 0$, then $x = 0$.
   - (ii) If $m \ge 2$, then in the $\mathbb{Z}$-module $\mathbb{Z}_m$ we have $m[1]_m = [0]_m$, while $m \ne 0$ and $[1]_m \ne [0]_m$.
   - (iii) Let $R$ be a commutative ring with unity, regarded as an $R$-module by (3)(i) of the entry on modules. The statement "for all $r \in R$ and all $x \in R$, if $rx = 0$ then $r = 0$ or $x = 0$" holds exactly when $R$ is an integral domain.
:::

## 직관

같은 아벨군도 어떤 환의 가군이 될 수 있는지는 아벨군의 모양이 정합니다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (3)에 의해 $\mathbb{Z}_n$-가군이 되려면 모든 원소를 $n$번 더해 $0$이 되어야 합니다. $\mathbb{Z}_m$에서는 $[1]_m$을 $n$번 더한 $[n]_m$이 $0$인지만 보면 되고, 그것은 $m$이 $n$을 나눈다는 것입니다. 시계 비유로 말하면, 눈금이 $m$개인 시계에서 $n$칸을 돌면 제자리로 와야 $\mathbb{Z}_n$의 "배율"을 쓸 수 있습니다.

(2)는 체 위의 벡터공간과 가군이 갈라지는 자리를 정수 스칼라에서 다시 봅니다. 체 위에서는 영이 아닌 스칼라를 곱해 영벡터가 되는 벡터가 영벡터뿐입니다. $\mathbb{Z}^k$는 이 성질을 그대로 가지지만, $\mathbb{Z}_m$은 $\mathbb{Z}$-가군으로서 영이 아닌 원소 $[1]_m$을 영이 아닌 정수 $m$으로 지웁니다. 스칼라가 정수라는 것은 같아도 가군의 모양에 따라 결과가 다릅니다.

## 증명

:::idea
(1)은 가군과 벡터공간·아벨군의 (3)의 판정에서 $n \cdot [a]_m = [na]_m$이 모든 $a$에서 영인지를 $a = 1$에서 보는 것이다. (2)는 성분마다의 계산과 동치류의 계산이다.
:::

:::proof
**1의 증명.** $n \ge 2$이므로 $\mathbb{Z}_n$은 단위원을 갖는 가환환이다([[ring-examples|환의 예]]의 (3)). [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (3)의 (iii)에 의해 $(\mathbb{Z}_m, +)$ 위에 $\mathbb{Z}_n$-가군 구조가 있는 것은 정확히 모든 $[a]_m \in \mathbb{Z}_m$에서 $n \cdot [a]_m = [0]_m$일 때이고, 그 구조는 하나뿐이다. [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $n \cdot [a]_m = [na]_m$이다.

$m$이 $n$을 나눈다고 하자. $n = mc$인 정수 $c$가 있으므로 모든 정수 $a$에서 $na - 0 = m(ca)$이고, [[congruence-modulo-n|법 n 합동]]의 정의에 의해 $na \equiv 0 \pmod m$이다. [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]에 의해 $[na]_m = [0]_m$이다. $\mathbb{Z}_m$의 모든 원소는 어떤 정수 $a$의 $[a]_m$이므로([[integers-modulo-n|법 n의 정수]]) 조건이 성립한다.

거꾸로 모든 $a$에서 $[na]_m = [0]_m$이면 $a = 1$에서 $[n]_m = [0]_m$이고, 동치류가 같을 조건에 의해 $n \equiv 0 \pmod m$, 곧 $m$이 $n - 0 = n$을 나눈다.

그 구조의 값은 가군과 벡터공간·아벨군의 (3)의 (ii)에 의해 $[q]_n [a]_m = q \cdot [a]_m = [qa]_m$이다(군의 거듭제곱의 (7)). $m = n$이면 환 $\mathbb{Z}_n$의 곱셈은 $[q]_n[a]_n = [qa]_n$이므로([[integers-modulo-n|법 n의 정수]]의 (2)) 같은 함수이다. $m = 1$이면 [[integers-modulo-n|법 n의 정수]]의 (5)에 의해 $\mathbb{Z}_1 = \{[0]_1\}$은 원소가 하나이므로 [[module|가군]]의 (4)에 의해 영가군이다. 이때 $1$은 모든 $n$을 나누므로 앞의 판정과도 맞는다.

**2의 증명.** (i) $x = (x_1, \dots, x_k)$라 하자. [[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (iii)에 의해 $qx$의 $j$번째 값은 $q x_j$이고, $qx = 0 = (0, \dots, 0)$이므로 같은 항목의 (1)의 (i)에 의해 모든 $j$에서 $q x_j = 0$이다. [[field|체]]의 (4)에 의해 $\mathbb{Z}$는 정역이고 $q \ne 0$이므로 [[integral-domain|정역]]의 정의에 의해 모든 $j$에서 $x_j = 0$이다. 따라서 $x = (0, \dots, 0) = 0$이다.

(ii) 가군과 벡터공간·아벨군의 (2)의 (iv)에 의해 $m[1]_m = [m \cdot 1]_m = [m]_m$이고, $m - 0 = m \cdot 1$이므로 $m \equiv 0 \pmod m$이어서 $[m]_m = [0]_m$이다. $m \ge 2$이므로 $m \ne 0$이고, [[integers-modulo-n|법 n의 정수]]의 (1)에서 $0 \le 0 < 1 \le m - 1$이므로 $[1]_m \ne [0]_m$이다.

(iii) 가군의 (3)의 (i)에 의해 $R$-가군 $R$의 스칼라배 $rx$는 환 $R$의 곱이고 영원은 $0$이다. 따라서 주어진 문장은 "모든 $r, x \in R$에서 $rx = 0$이면 $r = 0$이거나 $x = 0$"이라는 환에 대한 문장이고, $R$가 단위원을 갖는 가환환이므로 [[integral-domain|정역]]의 정의에 의해 이것은 정확히 $R$가 정역일 때이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$-가군 $\mathbb{Z}_3$]
$3$은 $6$을 나누므로 (1)에 의해 덧셈군 $\mathbb{Z}_3$ 위에 $\mathbb{Z}_6$-가군 구조가 하나 있고, 그 스칼라배는 $[q]_6 [a]_3 = [qa]_3$이다. 예컨대
$$
\begin{aligned}
[5]_6 [2]_3 &= [10]_3 = [1]_3, \\
[4]_6 [2]_3 &= [8]_3 = [2]_3
\end{aligned}
$$
이다. 스칼라 $[3]_6$은 영이 아니지만 모든 원소를 지운다. $[3]_6 [a]_3 = [3a]_3 = [0]_3$이기 때문이다. 같은 덧셈군을 자기 곱셈으로 $\mathbb{Z}_3$-가군으로 보면, 스칼라 $[c]_3$이 $[1]_3$을 지우는 것은 $[c]_3 [1]_3 = [c]_3$이 영일 때뿐이므로 모든 원소를 지우는 스칼라는 영인 스칼라뿐이다.
:::

:::example[$\mathbb{Z}$-가군 $M_{2 \times 3}(\mathbb{Z})$에서 세 배 하기]
[[module|가군]]의 (3)의 (iii)에 의해 $M_{2 \times 3}(\mathbb{Z})$는 성분마다의 스칼라배로 $\mathbb{Z}$-가군이다.
$$
A = \begin{pmatrix} 1 & -2 & 0 \\ 4 & 3 & -1 \end{pmatrix}
$$
이면 성분마다 $3$을 곱한 스칼라배는
$$
3A = \begin{pmatrix} 3 & -6 & 0 \\ 12 & 9 & -3 \end{pmatrix}
$$
이다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (ii)에 의해 이것은 덧셈군에서의 정수배 $3 \cdot A = A + A + A$와 같아야 하고, 실제로 $A + A + A$의 각 성분은 $a_{j,k} + a_{j,k} + a_{j,k} = 3a_{j,k}$이다. 덧셈군 $M_{2 \times 3}(\mathbb{Z})$ 위의 $\mathbb{Z}$-가군 구조는 이것 하나뿐이다.
:::

:::counterexample[덧셈군 $\mathbb{Z}_6$ 위에 $\mathbb{Z}_4$-가군 구조가 없는 예]
$6$은 $4$를 나누지 않으므로 (1)에 의해 덧셈군 $\mathbb{Z}_6$ 위에는 $\mathbb{Z}_4$-가군 구조가 없다. 직접 보면, 그런 구조가 있다면 가군과 벡터공간·아벨군의 (3)의 (i)에 의해 $4 \cdot [1]_6 = [0]_6$이어야 하지만 $4 \cdot [1]_6 = [4]_6 \ne [0]_6$이다. 덧셈군 $\mathbb{Z}_6$은 $\mathbb{Z}_6$-가군($m = n = 6$), $\mathbb{Z}_{12}$-가군($6$이 $12$를 나눈다)은 되지만 $\mathbb{Z}_4$-가군은 되지 않는다.
:::

## 확인 질문

:::check[$\mathbb{Z}_6$-가군 $\mathbb{Z}_6^2$에서 $[3]([2], [3])$은 무엇인가?]
$([0], [3])$이다(이 질문의 동치류는 모두 법 $6$). [[module|가군]]의 (3)의 (ii)에 의해 스칼라배는 성분마다의 곱이고, $\mathbb{Z}_6$에서 $[3][2] = [6] = [0]$, $[3][3] = [9] = [3]$이다. 결과는 영원이 아니지만 첫째 성분이 영이 되었다.
:::

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_4$에서 $q[2]_4 = [0]_4$인 정수 $q$는?]
정확히 짝수이다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $q[2]_4 = [2q]_4$이고, 이것이 $[0]_4$인 것은 정확히 $4$가 $2q$를 나눌 때, 곧 $2q = 4c$인 정수 $c$가 있을 때이다. 그것은 $q = 2c$, 곧 $q$가 짝수일 때이다.
:::
