---
title: 유한생성 아벨군의 예
title_en: Examples of Finitely Generated Abelian Groups
aliases: [꼬임 부분이 원소 12개인 유한생성 아벨군, ℤ² 를 원소 하나로 생성한 부분군으로 나눈 몫, examples of finitely generated abelian groups, quotient of Z^2 by a cyclic subgroup]
kind: proposition
field: ring-theory
msc: ["20K25"]
level: undergrad
summary: 꼬임 부분의 원소가 12개이고 자유 계수가 1 인 유한생성 아벨군은 동형인 것을 빼면 ℤ₁₂ × ℤ 와 ℤ₂, ℤ₆, ℤ 의 직곱 둘뿐이다. 둘 다 0 은 아닌 정수 a, b 와 g = gcd(a, b) 에 대하여 ℤ² 를 (a, b) 가 생성하는 부분군으로 나눈 몫은 g = 1 이면 ℤ 와, g ≥ 2 이면 ℤ_g × ℤ 와 동형이다.
requires: [bezout-identity, cokernel-of-a-matrix, direct-sum-of-modules, equivalent-matrices, external-direct-product, finite-direct-product, finite-products-in-a-commutative-ring, finitely-generated-abelian-group, fundamental-theorem-of-finitely-generated-abelian-groups, generated-submodule, greatest-common-divisor, group-isomorphism, invertible-matrix-over-a-domain, number-groups, number-of-elements-is-unique, presentations-of-abelian-groups, quotient-group, quotient-module, smith-normal-form]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Group Products 장, Finitely Generated Abelian Groups 절: 'Abelian Groups of Order $75$', source/main.ptx:9885–9913"
    checked: original
    note: "출처의 예는 원소가 75개인 아벨군을 75 의 소수의 거듭제곱의 곱으로의 분해 75 = 3 · 5 · 5, 75 = 3 · 25 로 나누어 ℤ/25 × ℤ/3 과 ℤ/5 × ℤ/5 × ℤ/3 의 둘로 분류하고(9897–9899), 두 군이 동형이 아님을 원소의 위수와 기본정리의 유일성으로 보인다(9904–9913). (1)은 같은 일을 꼬임 부분의 원소의 개수와 자유 계수가 주어진 유한생성 아벨군에 대해, 불변 인자의 열로 하는 것이다."
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, May 2019 절의 Section II: Rings, Modules, and Linear Algebra 소절: Problem 5, source/main.ptx:27398–27453; June 2010 절의 Section II: Rings and Fields 소절: Problem 5, 32714–32856"
    checked: original
    note: "출처의 문제는 ℤ-가군 (ℤ ⊕ ℤ)/⟨(7, 11)⟩ 이 꼬임 없음을 보이라고 한다(27401–27406). gcd(7, 11) = 1 이므로 (2)의 g = 1 인 경우이다. 출처의 첫 풀이(27412–27422)는 7 과 11 이 r 을 나누지 못한다는 것으로 따지고, 둘째 풀이 '(ALTERNATE SOLUTION)'(27424–27449)은 (rx, ry) = (7k, 11k) 에서 11x = 7y 를 얻은 뒤 '7 and 11 are each prime' 이라며 7 | x, 11 | y 로 따진다. 같은 부록 June 2010 Problem 5 의 둘째 물음(32714–32856)은 원소가 400개이고 ℤ 위의 소멸 아이디얼이 20 으로 생성되는 아벨군이 동형인 것을 빼고 몇 개인지 묻는데, 확인 질문 '꼬임 부분의 원소가 8개이고 자유 계수가 2 인 유한생성 아벨군은 동형인 것을 빼고 몇 개인가?'와 같이 가능한 열을 세는 발상이다."
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Smith Normal Form 절의 Proof and Uniqueness of Smith Normal Form 소절: 'Matrix GCD of Ring Elements'(lem-gcd-two-by-two), source/main.ptx:17223–17276"
    checked: original
    note: "출처의 보조정리는 주 아이디얼 정역 R 의 x, y 에 대하여 P(x, y)ᵀ = (gcd(x, y), 0)ᵀ 인 가역 2 × 2 행렬 P 가 있다고 진술하고, ax + by = gcd(x, y) 인 a, b 로 첫 행을 잡아 행 연산 하나를 더해 증명한다(17226–17264). (2)의 증명의 P 는 같은 것을 ℤ 에서 베주 항등식과 둘째 행 (−b′, a′) 로 한 번에 적은 것이다."
  - ref: judson-abstract-algebra
    loc: "13.1 Finite Abelian Groups, Example 13.1 (p.158), Example 13.5 (pp.159–160)"
    checked: original
    note: "출처의 예는 ℤ × ℤ_n 이 무한군이지만 {(1, 0), (0, 1)} 로 유한생성된다고 적는다. (1)의 ℤ₁₂ × ℤ 는 같은 꼴의 군이다. Example 13.5 는 원소가 540 = 2^2 · 3^3 · 5 개인 아벨군을 소수의 거듭제곱의 곱으로 나누어 여섯 가지로 분류하며, (1)에서 꼬임 부분(원소 12개)을 분류하는 것과 같은 발상이다."
  - ref: judson-abstract-algebra
    loc: "13.4 Exercises, 연습문제 1 (p.165)"
    checked: original
    note: "출처의 연습문제는 원소가 40개 이하인 아벨군을 동형인 것을 빼고 모두 찾으라고 한다. (1)의 꼬임 부분의 분류(원소 12개)와 확인 질문 '꼬임 부분의 원소가 8개이고 자유 계수가 2 인 유한생성 아벨군은 동형인 것을 빼고 몇 개인가?' 의 꼬임 부분의 셈(원소 8개)은 이 연습문제의 원소 12개, 8개인 경우와 같은 셈이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
아벨군은 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓴다. 유한생성 아벨군, 꼬임 부분 $G_{\mathrm{tor}}$는 [[finitely-generated-abelian-group|유한생성 아벨군]]의 것이고, $\mathcal{Z}(d; r)$, 불변 인자의 열과 자유 계수는 [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 것이다. 직곱은 [[finite-direct-product|여러 군의 직곱]]과 [[external-direct-product|두 군의 직곱]]의 것, 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것, 몫군은 [[quotient-group|몫군]]의 것이다. 덧셈군 $\mathbb{Z}^2$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고 그 원소를 $(a, b)$로 쓴다. $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다.

1. (꼬임 부분의 원소가 12개이고 자유 계수가 1인 군) $G$가 유한생성 아벨군이고, $G_{\mathrm{tor}}$의 원소가 $12$개이며, $G$의 자유 계수가 $1$이라 하자. 그러면 $G \cong \mathcal{Z}(12; 1)$이거나 $G \cong \mathcal{Z}(2, 6; 1)$이고, 둘이 함께 성립하지는 않는다. 여기서 $\mathcal{Z}(12; 1) \cong \mathbb{Z}_{12} \times \mathbb{Z}$이고, $\mathcal{Z}(2, 6; 1)$의 덧셈군은 $\mathbb{Z}_2$, $\mathbb{Z}_6$, $\mathbb{Z}$의 직곱이다. 거꾸로 $\mathcal{Z}(12; 1)$과 $\mathcal{Z}(2, 6; 1)$은 모두 꼬임 부분의 원소가 $12$개이고 자유 계수가 $1$인 유한생성 아벨군이다.
2. ($\mathbb{Z}^2$를 원소 하나로 생성한 부분군으로 나눈 몫) $a$, $b$가 둘 다 $0$은 아닌 정수이고 $g = \gcd(a, b)$라 하자. 몫군 $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle$은 유한생성 아벨군이고 자유 계수가 $1$이며, 그 꼬임 부분의 원소는 $g$개이다. $g = 1$이면 $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle \cong \mathbb{Z}$이고, $g \ge 2$이면 $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle \cong \mathbb{Z}_g \times \mathbb{Z}$이다. 특히 이 몫에서 $0$이 아닌 모든 원소의 위수가 무한한 것은 정확히 $g = 1$일 때이다.
:::

:::english
Abelian groups are written additively as in the entry on groups of numbers. Finitely generated abelian groups and the torsion part $G_{\mathrm{tor}}$ are those of the entry on finitely generated abelian groups, and $\mathcal{Z}(d; r)$, the sequence of invariant factors and the free rank are those of the entry on the fundamental theorem of finitely generated abelian groups. Direct products are those of the entries on the direct product of several groups and of two groups, isomorphism and $\cong$ are those of the entry on isomorphisms of groups, and quotient groups are those of the entry on quotient groups. The additive group $\mathbb{Z}^2$ is that of the entry on finite direct sums of modules, with elements written $(a, b)$. $\gcd$ is that of the entry on the greatest common divisor.

1. (Torsion part with $12$ elements and free rank $1$) Let $G$ be a finitely generated abelian group such that $G_{\mathrm{tor}}$ has $12$ elements and $G$ has free rank $1$. Then $G \cong \mathcal{Z}(12; 1)$ or $G \cong \mathcal{Z}(2, 6; 1)$, and not both. Here $\mathcal{Z}(12; 1) \cong \mathbb{Z}_{12} \times \mathbb{Z}$, and the additive group of $\mathcal{Z}(2, 6; 1)$ is the direct product of $\mathbb{Z}_2$, $\mathbb{Z}_6$, $\mathbb{Z}$. Conversely, $\mathcal{Z}(12; 1)$ and $\mathcal{Z}(2, 6; 1)$ are both finitely generated abelian groups whose torsion part has $12$ elements and whose free rank is $1$.
2. (Quotient of $\mathbb{Z}^2$ by a subgroup generated by one element) Let $a$, $b$ be integers, not both $0$, and $g = \gcd(a, b)$. The quotient group $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle$ is a finitely generated abelian group of free rank $1$ whose torsion part has $g$ elements. If $g = 1$ then $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle \cong \mathbb{Z}$, and if $g \ge 2$ then $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle \cong \mathbb{Z}_g \times \mathbb{Z}$. In particular, every nonzero element of this quotient has infinite order exactly when $g = 1$.
:::

## 직관

기본정리에 의해 유한생성 아벨군은 불변 인자의 열 $d_1 \mid d_2 \mid \cdots \mid d_s$(모두 $2$ 이상)와 자유 계수 $r$로 정해집니다. 그래서 "어떤 군들이 있는가"를 묻는 것은 그런 열을 늘어놓는 일이 됩니다. (1)에서는 곱이 $12$이고 차례로 나누어떨어지는 열이 $12$와 $2, 6$ 둘뿐이라는 셈이 전부입니다.

(2)는 생성원 둘에 관계 $a \cdot (\text{첫째}) + b \cdot (\text{둘째}) = 0$ 하나를 건 군입니다. 관계 하나로는 생성원 둘을 다 묶지 못하므로 $\mathbb{Z}$ 하나가 남고, 관계의 계수의 최대공약수 $g$만큼의 꼬임이 생깁니다. $(7, 11)$처럼 서로소이면 꼬임이 없고, $(4, 6)$처럼 공약수 $2$가 있으면 $\mathbb{Z}_2$가 붙습니다.

## 증명

:::proof
**(1)의 증명.** [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)의 $s$, $r$, $d_1, \dots, d_s$를 잡으면 $r$는 $G$의 자유 계수이므로 $r = 1$이고, 같은 항목의 (6)에 의해 $G_{\mathrm{tor}}$의 원소는 $d_1 \cdots d_s$개이다. [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]에 의해 $d_1 \cdots d_s = 12$이다. 모든 $d_i$는 $2$ 이상이고 $d_1 \mid d_2 \mid \cdots \mid d_s$이다. 양의 정수 $c$, $c'$에서 $c \mid c'$이면 $c \le c'$이므로 $d_1 \le d_2 \le \cdots \le d_s$이다.

- $s = 0$이면 곱은 빈 곱 $1$이므로 $12$가 아니다.
- $s = 1$이면 $d_1 = 12$이다.
- $s = 2$이면 $d_1^2 \le d_1 d_2 = 12$이므로 $d_1 \in \{2, 3\}$이다. $d_1 = 2$이면 $d_2 = 6$이고 $2 \mid 6$이다. $d_1 = 3$이면 $d_2 = 4$인데 $3 \nmid 4$이다. 그래서 $d_1 = 2$, $d_2 = 6$뿐이다.
- $s \ge 3$이면, $d_1 = 2$인 경우 $d_2$, $d_3$도 $2$의 배수이므로 $d_1 d_2 d_3$은 $8$의 배수이고, $d_1 \cdots d_s = (d_1 d_2 d_3)(d_4 \cdots d_s)$([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (3))도 $8$의 배수인데 $8 \nmid 12$이다. $d_1 \ge 3$인 경우 모든 $d_i$가 $3$ 이상이므로 $d_1 \cdots d_s \ge 3^3 = 27 > 12$이다. 어느 쪽이든 곱이 $12$일 수 없다.

따라서 $(s, d) = (1, (12))$이거나 $(s, d) = (2, (2, 6))$이고, 기본정리의 (3)의 (ii)에 의해 $G \cong \mathcal{Z}(12; 1)$이거나 $G \cong \mathcal{Z}(2, 6; 1)$이다. 두 열 $12$와 $2, 6$은 모두 기본정리의 (3)의 (i)을 만족하고 길이가 다르므로, 같은 (3)의 유일성에 의해 $\mathcal{Z}(12; 1)$과 $\mathcal{Z}(2, 6; 1)$은 동형이 아니다(동형이면 [[group-isomorphism|군의 동형]]을 이어 한 군 $G$에 두 열이 모두 (3)의 (i), (ii)를 만족하게 된다). 그래서 둘이 함께 성립하지 않는다. $\mathcal{Z}(12; 1) \cong \mathbb{Z}_{12} \times \mathbb{Z}$와 $\mathcal{Z}(2, 6; 1)$을 직곱으로 읽는 것은 기본정리의 (1)이다.

거꾸로, 첫째 열이 $(12, 0)$인 $A_1 \in M_{2 \times 1}(\mathbb{Z})$와 첫째 열이 $(2, 0, 0)$, 둘째 열이 $(0, 6, 0)$인 $A_2 \in M_{3 \times 2}(\mathbb{Z})$는 그 자체로 영이 아닌 대각성분이 양수인 [[smith-normal-form|스미스 표준형]]이다($2 \mid 6$). 대각성분에 $1$이 없으므로 [[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]의 (1)의 $p$는 $0$이고, 같은 (1)의 (i)에 의해 $\operatorname{Coker} A_1$, $\operatorname{Coker} A_2$는 유한생성 아벨군이며 $\operatorname{Coker} A_1 \cong \mathcal{Z}(12; 1)$, $\operatorname{Coker} A_2 \cong \mathcal{Z}(2, 6; 1)$이다. [[finitely-generated-abelian-group|유한생성 아벨군]]의 (4)에 의해 $\mathcal{Z}(12; 1)$과 $\mathcal{Z}(2, 6; 1)$은 유한생성 아벨군이다. 항등사상으로 기본정리의 (3)의 (i), (ii)가 $\mathcal{Z}(12; 1)$에서는 $s = 1$, $d_1 = 12$, $r = 1$로, $\mathcal{Z}(2, 6; 1)$에서는 $s = 2$, $d = (2, 6)$, $r = 1$로 성립하므로, 같은 (3)에 의해 자유 계수는 둘 다 $1$이고, 기본정리의 (6)에 의해 꼬임 부분의 원소는 각각 $12$개, $2 \cdot 6 = 12$개이다.

**(2)의 증명.** $g$는 $a$와 $b$의 공약수이므로 $a = g a'$, $b = g b'$인 정수 $a'$, $b'$가 있고, $1$은 $a$와 $b$의 공약수이므로 $g \ge 1$이다. [[bezout-identity|베주 항등식]]에 의해 $ua + vb = g$인 정수 $u$, $v$가 있다. $g(ua' + vb') = ua + vb = g$이고 $g \ne 0$이므로 $ua' + vb' = 1$이다.

$A \in M_{2 \times 1}(\mathbb{Z})$를 첫째 열이 $(a, b)$인 행렬이라 하고
$$
P = \begin{pmatrix} u & v \\ -b' & a' \end{pmatrix}
$$
로 두면 $\det P = ua' + vb' = 1$이므로 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (8)에 의해 $P \in GL_2(\mathbb{Z})$이다. 또
$$
\begin{aligned}
PA &= \begin{pmatrix} ua + vb \\ -b'a + a'b \end{pmatrix} \\
&= \begin{pmatrix} g \\ -b'ga' + a'gb' \end{pmatrix} \\
&= \begin{pmatrix} g \\ 0 \end{pmatrix}
\end{aligned}
$$
이다. $1 \times 1$ 단위행렬 $I_1$은 가역이므로 $PAI_1 = PA$는 $A$와 [[equivalent-matrices|동치인 행렬]]이다. $PA$는 $(1, 1)$ 성분이 $g \ne 0$이고 다른 성분이 $0$이므로, $t = 1$, $d'_1 = g$인 [[smith-normal-form|스미스 표준형]]이고 그 영이 아닌 대각성분은 양수이다. 따라서 $PA$는 $A$의 스미스 표준형이다.

[[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (iii)에 의해 $K_A = \operatorname{span}_{\mathbb{Z}}((a, b)) = \langle \{(a, b)\} \rangle$이고, [[quotient-module|몫가군]]의 (7)의 (ii)에 의해 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 $\operatorname{Coker} A$는 몫군 $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle$이다. [[presentations-of-abelian-groups|정수 행렬이 제시하는 아벨군]]의 (1)을 $m = 2$, $t = 1$에 쓰면 $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle$은 유한생성 아벨군이고 자유 계수는 $m - t = 1$이다.

- $g = 1$이면 같은 (1)의 $p$는 $1$이고 $s = 0$이므로 $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle \cong \mathcal{Z}(d; 1)$이고, 기본정리의 (1)에 의해 $s = 0$이면 $\mathcal{Z}(d; 1) = \mathbb{Z}^1$이다. [[finite-direct-product|여러 군의 직곱]]의 (2)와 [[direct-sum-of-modules|가군의 유한 직합]]의 (1)에 의해 $\mathbb{Z}^1 \cong \mathbb{Z}$이다.
- $g \ge 2$이면 $p = 0$이고 $s = 1$, $d_1 = g$이므로 $\mathbb{Z}^2 / \langle \{(a, b)\} \rangle \cong \mathcal{Z}(g; 1)$이고, 기본정리의 (1)에 의해 이것은 $\mathbb{Z}_g \times \mathbb{Z}$와 동형이다.

두 경우 모두 기본정리의 (6)에 의해 꼬임 부분의 원소는 $d_1 \cdots d_s$개, 곧 $g = 1$이면 빈 곱 $1$개, $g \ge 2$이면 $g$개이다. 어느 경우든 $g$개이다. 유한생성 아벨군의 (2)에 의해 $0$이 아닌 모든 원소의 위수가 무한한 것은 정확히 꼬임 부분이 $\{0\}$, 곧 원소가 $1$개일 때이므로 정확히 $g = 1$일 때이다.
:::

## 예시와 반례

:::example[ℤ² 를 (4, 6) 이 생성하는 부분군으로 나눈 몫]
$\gcd(4, 6) = 2$이므로 (2)에 의해 $\mathbb{Z}^2 / \langle \{(4, 6)\} \rangle \cong \mathbb{Z}_2 \times \mathbb{Z}$입니다. 꼬임 부분의 $0$이 아닌 원소를 직접 찾아보면 $(2, 3) + \langle \{(4, 6)\} \rangle$입니다. $(2, 3)$은 $(4, 6)$의 정수배가 아니므로 이 잉여류는 $0$이 아니고, $2 \cdot (2, 3) = (4, 6)$이므로 그 $2$배는 $0$입니다. (2)의 증명의 $P$는 $u = -1$, $v = 1$($-4 + 6 = 2$), $a' = 2$, $b' = 3$에서
$$
P = \begin{pmatrix} -1 & 1 \\ -3 & 2 \end{pmatrix}, \quad P \begin{pmatrix} 4 \\ 6 \end{pmatrix} = \begin{pmatrix} 2 \\ 0 \end{pmatrix}
$$
이고 $\det P = -2 + 3 = 1$입니다.
:::

:::counterexample[꼬임 부분과 원소의 위수만으로는 군이 정해지지 않는다]
$\mathbb{Z}_{12}$와 $\mathbb{Z}_{12} \times \mathbb{Z}$는 둘 다 꼬임 부분이 $\mathbb{Z}_{12}$와 동형이고(원소 $12$개), 위수가 유한한 원소의 위수로 나오는 수도 $12$의 양의 약수 전체로 같습니다. 그러나 앞의 것은 유한군이고 뒤의 것은 무한군이므로 동형이 아닙니다. (1)에서 자유 계수를 $1$로 정해 둔 까닭입니다. 거꾸로 자유 계수만 정하면 꼬임 부분이 갈라 놓습니다. $\mathbb{Z}_{12} \times \mathbb{Z}$와 $\mathbb{Z}_2$, $\mathbb{Z}_6$, $\mathbb{Z}$의 직곱은 자유 계수와 꼬임 부분의 원소의 개수가 같지만 (1)에 의해 동형이 아닙니다.
:::

## 확인 질문

:::check[ℤ² 를 (6, 9) 가 생성하는 부분군으로 나눈 몫은 무엇과 동형인가?]
$\gcd(6, 9) = 3$이므로 (2)에 의해 $\mathbb{Z}_3 \times \mathbb{Z}$와 동형입니다. 꼬임 부분은 원소가 $3$개이고, 예컨대 $(2, 3) + \langle \{(6, 9)\} \rangle$의 위수는 $3$입니다.
:::

:::check[꼬임 부분의 원소가 8개이고 자유 계수가 2 인 유한생성 아벨군은 동형인 것을 빼고 몇 개인가?]
(1)의 증명과 같이 곱이 $8$이고 모두 $2$ 이상이며 차례로 나누어떨어지는 열을 세면 $8$; $2, 4$; $2, 2, 2$의 셋입니다. 그래서 $\mathcal{Z}(8; 2)$, $\mathcal{Z}(2, 4; 2)$, $\mathcal{Z}(2, 2, 2; 2)$의 세 개이고, 서로 동형이 아닙니다.
:::
