---
title: 평탄성의 방정식 판정
title_en: Equational Criterion for Flatness
aliases: [평탄성의 관계식 판정, 자명한 관계, 관계식으로 본 평탄 가군, equational criterion for flatness, trivial relation, syzygy criterion for flatness]
kind: theorem
field: ring-theory
msc: ["13C11", "13D02"]
level: undergrad
summary: "가군이 평탄한 것은 원소들 사이의 일차 관계식이 모두 환 안의 관계식에서 온다는 것과 같다. 평탄 가군에서는 유한 개의 관계식을 한꺼번에 이렇게 설명할 수 있고, 유한 표시 가군에서 평탄 가군으로 가는 준동형은 모두 길이가 유한한 기저가 있는 자유 가군을 거친다."
requires: [mathematical-induction, integers-modulo-n, field, polynomial-ring-in-several-variables, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, direct-sum-of-modules, matrix-over-a-ring, matrix-product-over-a-ring, free-module, cokernel-of-a-matrix, finitely-presented-module, tensor-product-of-modules, vanishing-of-tensors, flat-module, ideal-criterion-for-flatness]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Flat modules and flat ring maps 절(Section 00H9), 자명한 관계의 정의와 Lemma 00HK, algebra.tex:8987–9041; Characterizing flatness 절(Section 058C), Lemma 058D, algebra.tex:19607–19645; Lemma 058E, algebra.tex:19647–19659"
    checked: original
    note: "정의와 (2)가 같다. 출처는 관계의 핵을 텐서곱하는 계산을 증명 안에서 하고, 이 항목은 그 계산을 '텐서가 0이 되는 조건'에서 빌린다. 058D 의 (1)과 (4)가 같다는 것이 (4)이고, 관계를 하나씩 처리하는 귀납도 같다. 058E 가 (5)이다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "8장 1절, Definition 1.1, p.446; 보기 5)와 Proposition 1.2, p.447; Theorem 1.3, p.448"
    checked: original
    note: "출처는 (2)의 조건을 평탄 가군의 정의로 삼는다. Proposition 1.2 가 (3)이고 증명도 관계식을 하나씩 처리하는 같은 방법이다. Theorem 1.3 이 (5)이며 증명은 독자에게 맡긴다. 보기 5)는 두 부정원 사이의 관계가 다항식환에서는 설명되고 아이디얼에서는 설명되지 않는다고 적는다."
  - ref: mathlib4-modules
    loc: "Mathlib/RingTheory/Flat/EquationalCriterion.lean:67–77, 118–172, 198–201, 257–282"
    checked: original
    note: "자명한 관계의 정의와 (2), 준동형으로 적은 꼴이 있다. (4)와 (5)의 한쪽 방향은 exists_factorization_of_comp_eq_zero_of_free 와 exists_factorization_of_finitePresentation 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$이 $R$-가군이라 하자. $R$-준동형은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 생성과 $\operatorname{span}_R$, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. $R^n$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고 $e_1, \dots, e_n$과 행렬은 [[matrix-over-a-ring|가환환 위의 행렬]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이고, 평탄하다는 말은 [[flat-module|평탄 가군]]의 것이다.

**자명한 관계.** $n \ge 0$이고 $f_1, \dots, f_n \in R$, $x_1, \dots, x_n \in M$이라 하자. $\sum_{i=1}^{n} f_i x_i = 0_M$일 때 이 등식을 $M$의 **관계**(relation)라 한다. 이 관계가 **자명하다**(trivial)는 것은 정확히, $0$ 이상인 정수 $k$와 $y_1, \dots, y_k \in M$과 $a_{ij} \in R$($1 \le i \le n$, $1 \le j \le k$)가 있어
$$
\begin{aligned}
x_i &= \sum_{j=1}^{k} a_{ij} y_j \quad (1 \le i \le n), \\
0 &= \sum_{i=1}^{n} f_i a_{ij} \quad (1 \le j \le k)
\end{aligned}
$$
인 것이다. 둘째 줄은 $R$ 안의 등식이다. 이것은 $f_1, \dots, f_n$과 $x_1, \dots, x_n$이 [[vanishing-of-tensors|텐서가 0이 되는 조건]]의 뜻에서 자명하게 $0$이 된다는 것과 같은 말이다.

다음이 성립한다.

1. (텐서로 읽기) 두 줄의 등식이 성립하면 $\sum_{i=1}^{n} f_i x_i = 0_M$이다. $\sum_{i=1}^{n} f_i x_i = 0_M$이고 $I = \operatorname{span}_R(f_1, \dots, f_n)$이면, 이 관계가 자명한 것은 정확히 $I \otimes_R M$에서 $\sum_{i=1}^{n} f_i \otimes x_i = 0$일 때이다.
2. (방정식 판정) $M$이 평탄한 것은 정확히 $M$의 모든 관계가 자명할 때이다.
3. (유한 개의 관계를 한꺼번에) $M$이 평탄하고 $p$, $n$이 자연수이며 $F = (f_{l,i}) \in M_{p \times n}(R)$와 $x_1, \dots, x_n \in M$이 모든 $l \in \{1, \dots, p\}$에서 $\sum_{i=1}^{n} f_{l,i} x_i = 0_M$을 만족한다고 하자. 그러면 자연수 $k$와 $A = (a_{i,j}) \in M_{n \times k}(R)$와 $y_1, \dots, y_k \in M$이 있어 $FA$는 영행렬이고 모든 $i$에서 $x_i = \sum_{j=1}^{k} a_{i,j} y_j$이다. 행렬의 곱은 [[matrix-product-over-a-ring|가환환 위의 행렬의 곱]]의 것이다.
4. (준동형으로 읽기) $M$이 평탄한 것은 정확히 다음이 성립할 때이다. 모든 $n \ge 0$과 $R$-준동형 $T : R^n \to M$과 $\operatorname{Ker} T$에 포함되는 $R^n$의 유한생성 부분가군 $K$에 대하여, 자연수 $k$와 $R$-준동형 $U : R^n \to R^k$, $T' : R^k \to M$이 있어 $T = T' \circ U$이고 $K \subseteq \operatorname{Ker} U$이다.
5. (유한 표시 가군에서 오는 준동형) $M$이 평탄한 것은 정확히 다음이 성립할 때이다. 모든 [[finitely-presented-module|유한 표시]] $R$-가군 $P$와 $R$-준동형 $\varphi : P \to M$에 대하여, 자연수 $k$와 $R$-준동형 $\beta : P \to R^k$, $\gamma : R^k \to M$이 있어 $\varphi = \gamma \circ \beta$이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$ be an $R$-module. $R$-homomorphisms are those of module homomorphisms, $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism, and generation, $\operatorname{span}_R$ and finite generation are those of generated submodules and finitely generated modules. $R^n$ is that of finite direct sums of modules, and $e_1, \dots, e_n$ and matrices are those of matrices over a commutative ring. Tensor products are those of the tensor product of modules, and flatness is that of flat modules.

**Trivial relations.** Let $n \ge 0$, $f_1, \dots, f_n \in R$ and $x_1, \dots, x_n \in M$. When $\sum_{i=1}^{n} f_i x_i = 0_M$, this equation is called a **relation** in $M$. The relation is **trivial** if and only if there are an integer $k \ge 0$, elements $y_1, \dots, y_k \in M$ and $a_{ij} \in R$ ($1 \le i \le n$, $1 \le j \le k$) with
$$
\begin{aligned}
x_i &= \sum_{j=1}^{k} a_{ij} y_j \quad (1 \le i \le n), \\
0 &= \sum_{i=1}^{n} f_i a_{ij} \quad (1 \le j \le k).
\end{aligned}
$$
The second line consists of equations in $R$. This says the same as that $f_1, \dots, f_n$ and $x_1, \dots, x_n$ vanish trivially in the sense of when a tensor vanishes.

The following hold.

1. (Reading as tensors) If the equations in the two lines hold, then $\sum_{i=1}^{n} f_i x_i = 0_M$. If $\sum_{i=1}^{n} f_i x_i = 0_M$ and $I = \operatorname{span}_R(f_1, \dots, f_n)$, this relation is trivial if and only if $\sum_{i=1}^{n} f_i \otimes x_i = 0$ in $I \otimes_R M$.
2. (Equational criterion) $M$ is flat if and only if every relation in $M$ is trivial.
3. (Finitely many relations at once) Let $M$ be flat, let $p$, $n$ be natural numbers, and let $F = (f_{l,i}) \in M_{p \times n}(R)$ and $x_1, \dots, x_n \in M$ satisfy $\sum_{i=1}^{n} f_{l,i} x_i = 0_M$ for every $l \in \{1, \dots, p\}$. Then there are a natural number $k$, $A = (a_{i,j}) \in M_{n \times k}(R)$ and $y_1, \dots, y_k \in M$ such that $FA$ is the zero matrix and $x_i = \sum_{j=1}^{k} a_{i,j} y_j$ for every $i$. Matrix products are those of matrix products over a commutative ring.
4. (Reading as homomorphisms) $M$ is flat if and only if the following holds. For all $n \ge 0$, every $R$-homomorphism $T : R^n \to M$ and every finitely generated submodule $K$ of $R^n$ contained in $\operatorname{Ker} T$, there are a natural number $k$ and $R$-homomorphisms $U : R^n \to R^k$, $T' : R^k \to M$ with $T = T' \circ U$ and $K \subseteq \operatorname{Ker} U$.
5. (Homomorphisms from finitely presented modules) $M$ is flat if and only if the following holds. For every finitely presented $R$-module $P$ and every $R$-homomorphism $\varphi : P \to M$, there are a natural number $k$ and $R$-homomorphisms $\beta : P \to R^k$, $\gamma : R^k \to M$ with $\varphi = \gamma \circ \beta$.
:::

## 직관

$R^k$ 안에서는 원소 사이의 관계식이 어디서 오는지 분명합니다. 성분마다 보면 모두 $R$ 안의 등식입니다. 자명한 관계는 $M$의 관계식 가운데 이렇게 설명되는 것입니다. $x_1, \dots, x_n$을 다른 원소 $y_1, \dots, y_k$로 고쳐 쓰고 나면, 관계식이 성립하는 까닭이 $y_j$들의 성질이 아니라 계수들의 계산 $\sum_i f_i a_{ij} = 0$에 있습니다.

$M$에 $M$만의 관계식이 있으면 평탄하지 않습니다. $\mathbb{Z}_2$에서 $2 \cdot [1] = [0]$은 $\mathbb{Z}$의 계산으로 설명되지 않습니다. $[1]$을 다른 원소의 일차결합으로 고쳐 써도 계수에 $2$를 곱해 $0$이 되려면 계수가 $0$이어야 하기 때문입니다. $\mathbb{Q}$에서 $2 \cdot \frac{3}{4} - 3 \cdot \frac{1}{2} = 0$은 다릅니다. $y = \frac{1}{4}$로 두면 $\frac{3}{4} = 3y$, $\frac{1}{2} = 2y$이고, 관계식은 정수의 등식 $2 \cdot 3 - 3 \cdot 2 = 0$에서 나옵니다.

(4)와 (5)는 같은 말을 준동형으로 적은 것입니다. 유한 표시 가군 $P$에서 $M$으로 가는 준동형은 유한 개의 원소와 그 사이의 유한 개의 관계식을 $M$ 안에서 고르는 일입니다. $M$이 평탄하면 그 관계식들을 한꺼번에 설명하는 $R^k$가 있어 준동형이 $R^k$를 거쳐 갑니다.

## 증명

:::idea
(1)은 텐서가 0이 되는 조건을 아이디얼 $I$와 그 생성원에 쓴 것이다. 여기에 아이디얼 판정을 더하면 (2)가 된다. 관계가 여럿이면 하나를 설명한 뒤 남은 관계를 새 원소들의 관계로 바꾸어 되풀이한다.
:::

:::hint
$f_1, \dots, f_n$은 $I$를 생성한다. $I \otimes_R M$의 텐서 $\sum_i f_i \otimes x_i$에 텐서가 0이 되는 조건의 (2)를 써 보라.
:::

:::hint
(3)에서 첫 관계로 $x_i = \sum_j a_{i,j} y_j$를 얻었다. 둘째 관계 $\sum_i f_{2,i} x_i = 0$은 $y_j$들 사이의 어떤 관계인가?
:::

:::hint
(5)에서는 $P = \operatorname{Coker} A$로 두고 생성원의 상 $\varphi(e_j + K_A)$들이 만족하는 관계를 적어 보라.
:::

:::proof
**(1)** 두 줄의 등식이 성립하면 $\sum_i f_i x_i = \sum_j \bigl(\sum_i f_i a_{ij}\bigr) y_j = 0_M$이다. 둘째 문장은 텐서가 0이 되는 조건의 (2)를 $R$-가군 $I$와 $M$, 열 $f_1, \dots, f_n$과 $x_1, \dots, x_n$에 쓴 것이다. $f_1, \dots, f_n$은 $I$를 생성하고, 정의의 등식 $\sum_i a_{ij} f_i = 0$은 $I$에서 읽으나 $R$에서 읽으나 같다.

**(2)** [[ideal-criterion-for-flatness|평탄성의 아이디얼 판정]]의 (2)에 의해 $M$이 평탄한 것은 정확히 모든 관계 $\sum_i f_i x_i = 0_M$에서 $\operatorname{span}_R(f_1, \dots, f_n) \otimes_R M$의 원소 $\sum_i f_i \otimes x_i$가 $0$일 때이다. (1)에 의해 이것은 모든 관계가 자명하다는 것이다.

**(3)** 자명한 관계의 $k$는 늘 자연수로 잡을 수 있다. $k = 0$이면 모든 $x_i$가 $0_M$이므로 $k = 1$, $y_1 = 0_M$, $a_{i1} = 0$으로 바꾸면 된다. $p$에 관한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $p = 1$이면 (2)이다.

$p \ge 2$이고 $p - 1$에서 성립한다고 하자. $F$의 처음 $p - 1$개의 행이 이루는 행렬을 $F'$, 마지막 행을 $(g_1, \dots, g_n)$이라 하자. 귀납 가정에 의해 $F'A' = 0$이고 $x_i = \sum_{j=1}^{q} a'_{i,j} z_j$인 $A' \in M_{n \times q}(R)$와 $z_1, \dots, z_q \in M$이 있다. 마지막 관계는
$$
\begin{aligned}
0_M = \sum_{i=1}^{n} g_i x_i &= \sum_{j=1}^{q} h_j z_j, \\
h_j &= \sum_{i=1}^{n} g_i a'_{i,j}
\end{aligned}
$$
이므로 $z_1, \dots, z_q$의 관계이다. (2)에 의해 $B = (b_{j,l}) \in M_{q \times k}(R)$와 $y_1, \dots, y_k \in M$이 있어 $z_j = \sum_{l=1}^{k} b_{j,l} y_l$이고 모든 $l$에서 $\sum_{j=1}^{q} h_j b_{j,l} = 0$이다. $A = A'B$라 하자. $x_i = \sum_{l=1}^{k} a_{i,l} y_l$이다. $F'A = (F'A')B = 0$이고, $(g_1, \dots, g_n)A$의 $l$번째 성분은 $\sum_j h_j b_{j,l} = 0$이므로 $FA$는 영행렬이다.

**(4)** $M$이 평탄하다고 하자. $n = 0$이면 $k = 1$로 두고 $U$, $T'$을 영 준동형으로 잡는다. $n \ge 1$이라 하고 $x_i = T(e_i)$라 하자. $K$를 생성하는 열 $c_1, \dots, c_p$를 잡는다. 필요하면 $0$을 덧붙여 $p \ge 1$로 한다. $c_l = \sum_{i=1}^{n} f_{l,i} e_i$로 쓰면 $T(c_l) = 0_M$이므로 (3)의 가정이 성립한다. (3)의 $k$, $A$, $y_1, \dots, y_k$를 잡고, [[free-module|자유 가군과 기저의 보편 성질]]의 (2)로 모든 $i$에서 $U(e_i) = \sum_{j=1}^{k} a_{i,j} e_j$, 모든 $j$에서 $T'(e_j) = y_j$인 $R$-준동형 $U : R^n \to R^k$와 $T' : R^k \to M$을 정한다. $T'(U(e_i)) = x_i = T(e_i)$이므로 $T = T' \circ U$이고
$$
U(c_l) = \sum_{j=1}^{k} \Bigl(\sum_{i=1}^{n} f_{l,i} a_{i,j}\Bigr) e_j = 0
$$
이므로 $K \subseteq \operatorname{Ker} U$이다.

거꾸로 조건이 성립하고 $\sum_{i=1}^{n} f_i x_i = 0_M$이 관계라 하자. $n = 0$이면 $k = 0$으로 자명하다. $n \ge 1$이면 $T(e_i) = x_i$인 $T : R^n \to M$과 $c = \sum_i f_i e_i$, $K = Rc$에 조건을 써서 $U$, $T'$을 얻는다. $U(e_i) = \sum_{j=1}^{k} a_{ij} e_j$, $y_j = T'(e_j)$로 두면 $x_i = T'(U(e_i)) = \sum_j a_{ij} y_j$이고, $U(c) = 0$의 $j$번째 성분은 $\sum_i f_i a_{ij} = 0$이다. 그러므로 관계는 자명하고, (2)에 의해 $M$은 평탄하다.

**(5)** $M$이 평탄하고 $P$가 유한 표시 $R$-가군이라 하자. 유한 표시 가군의 (1)의 (iii)에 의해 자연수 $m$, $q$와 $D = (d_{j,l}) \in M_{m \times q}(R)$가 있어 $P \cong \operatorname{Coker} D$이다. 동형사상을 앞에 합성하면 되므로 $P = \operatorname{Coker} D$라 해도 된다. $e_j$의 류를 $v_j$, $x_j = \varphi(v_j)$라 하자. [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (1)에 의해 모든 $l$에서 $\sum_{j=1}^{m} d_{j,l} v_j = 0$이므로 $\sum_{j=1}^{m} d_{j,l} x_j = 0_M$이다. (3)에 의해 자연수 $k$와 $a_{j,s} \in R$와 $y_1, \dots, y_k \in M$이 있어 $x_j = \sum_{s=1}^{k} a_{j,s} y_s$이고 모든 $l$, $s$에서 $\sum_{j=1}^{m} d_{j,l} a_{j,s} = 0$이다. $R^k$의 원소 $w_j = \sum_{s=1}^{k} a_{j,s} e_s$는 모든 $l$에서 $\sum_j d_{j,l} w_j = 0$을 만족하므로, 행렬의 여핵과 제시의 (2)에 의해 모든 $j$에서 $\beta(v_j) = w_j$인 $R$-준동형 $\beta : P \to R^k$가 있다. $\gamma(e_s) = y_s$인 $\gamma : R^k \to M$을 잡으면 $\gamma(\beta(v_j)) = x_j = \varphi(v_j)$이고, $v_1, \dots, v_m$이 $P$를 생성하므로 $\varphi = \gamma \circ \beta$이다.

거꾸로 조건이 성립하고 $\sum_{i=1}^{n} f_i x_i = 0_M$이 $n \ge 1$인 관계라 하자. 열이 $(f_1, \dots, f_n)$ 하나인 $n \times 1$ 행렬 $D$에 대하여 $P = \operatorname{Coker} D$는 유한 표시이고, 행렬의 여핵과 제시의 (2)에 의해 $\varphi(v_i) = x_i$인 $R$-준동형 $\varphi : P \to M$이 있다. $\varphi = \gamma \circ \beta$로 쓰고 $\beta(v_i) = \sum_{j=1}^{k} a_{ij} e_j$, $y_j = \gamma(e_j)$로 두면 $x_i = \sum_j a_{ij} y_j$이다. $\sum_i f_i v_i = 0$에 $\beta$를 쓰면 모든 $j$에서 $\sum_i f_i a_{ij} = 0$이다. 그러므로 관계는 자명하다. $n = 0$인 관계는 $k = 0$으로 자명하므로 (2)에 의해 $M$은 평탄하다.
:::

## 예시와 반례

:::example[같은 관계식이 환에서는 자명하고 아이디얼에서는 자명하지 않다]
$F$가 [[field|체]]이고 $R = F[X, Y]$가 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 합시다. $Y \cdot X + (-X) \cdot Y = 0$은 $f_1 = Y$, $f_2 = -X$, $x_1 = X$, $x_2 = Y$인 관계식입니다.

$M = R$에서는 $k = 1$, $y_1 = 1$, $a_{11} = X$, $a_{21} = Y$로 자명합니다. $Y \cdot X - X \cdot Y = 0$이기 때문입니다.

$M$이 아이디얼 $I = \{Xp + Yq : p, q \in R\}$이면 자명하지 않습니다. $Ya_{1j} = Xa_{2j}$이면 $a_{1j}$의 단항식은 모두 $X$를 인수로 가지므로 $a_{1j} = Xc_j$로 쓰입니다. 그러면 $X = \sum_j a_{1j}y_j = X\sum_j c_jy_j$에서 $\sum_j c_jy_j = 1$이 되는데, 왼쪽은 $I$의 원소이고 $1 \notin I$입니다. $y_1 = 1$을 $I$에서 쓸 수 없다는 것이 문제입니다. (2)에 의해 $I$는 평탄하지 않습니다.
:::

:::example[두 관계를 한꺼번에 설명하기]
$R = \mathbb{Z}$, $M = \mathbb{Q}$이고 $x_1 = \frac{1}{2}$, $x_2 = \frac{1}{3}$, $x_3 = \frac{1}{6}$이라 합시다. 두 관계 $2x_1 - 3x_2 = 0$과 $x_2 - 2x_3 = 0$이 있습니다. $k = 1$, $y_1 = \frac{1}{6}$이고 $A$의 성분이 위에서부터 $3$, $2$, $1$이면 $x_i = a_{i,1}y_1$이고 $2 \cdot 3 - 3 \cdot 2 = 0$, $2 - 2 \cdot 1 = 0$입니다.
:::

:::counterexample[평탄하지 않은 가군으로 가는 준동형]
$R = \mathbb{Z}$이고 $M = P = \mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]])라 합시다. $P$는 유한 표시이지만 항등함수 $P \to M$은 $\mathbb{Z}^k$를 거치지 못합니다. $\beta : \mathbb{Z}_2 \to \mathbb{Z}^k$가 준동형이면 $2\beta([1]) = \beta([0]) = 0$이므로 $\beta([1]) = 0$이고, $\gamma \circ \beta$는 영 준동형이기 때문입니다. (5)에 의해 $\mathbb{Z}_2$는 평탄하지 않습니다.
:::

## 확인 질문

:::check[$M$이 평탄하고 $n = 1$이면 (2)는 무엇을 말하는가?]
$fx = 0_M$이면 $x = \sum_j a_jy_j$이고 모든 $j$에서 $fa_j = 0$입니다. 곧 $x$는 $f$를 없애는 스칼라들의 배수의 합입니다. $f$를 없애는 스칼라가 $0$뿐이면 $x = 0_M$입니다. 평탄성의 아이디얼 판정의 (3)과 같은 내용입니다.
:::

:::check[(3)에서 관계마다 따로 설명하는 것과 한꺼번에 설명하는 것은 무엇이 다른가?]
따로 설명하면 관계마다 다른 $y$들과 다른 계수가 나옵니다. (3)은 $y_1, \dots, y_k$와 행렬 $A$ 하나로 모든 관계를 설명합니다. (5)에서 준동형 $\beta$ 하나를 만들려면 생성원의 상 $w_j$들이 $P$의 모든 관계식을 함께 만족해야 하므로 한꺼번에 설명하는 것이 필요합니다.
:::
